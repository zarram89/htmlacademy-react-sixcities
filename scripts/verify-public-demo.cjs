const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { generatedFiles, publicFiles } = require('./public-demo-files.cjs');

const project = path.resolve(__dirname, '..');
const source = path.join(project, 'public');
const artifact = path.resolve(process.env.BUILD_PATH || 'build', 'public-demo');
const read = (directory, file) => fs.readFileSync(path.join(directory, file));

function regularFiles(directory, prefix = '') {
  return fs.readdirSync(path.join(directory, prefix), { withFileTypes: true }).flatMap((entry) => {
    const file = path.posix.join(prefix, entry.name);
    if (entry.isDirectory()) {
      return regularFiles(directory, file);
    }
    assert.ok(entry.isFile(), 'Expected a regular file: ' + file);
    return [file];
  });
}

const files = regularFiles(artifact);
const manifest = JSON.parse(read(artifact, 'asset-manifest.json'));
assert.deepEqual(
  files.sort(),
  [...publicFiles, ...generatedFiles(manifest, (file) => files.includes(file))].sort(),
  'The artifact must contain exactly the allowlisted files',
);
for (const file of publicFiles) {
  assert.deepEqual(read(artifact, file), read(source, file), 'Unexpected content: ' + file);
}
assert.ok(files.some((file) => file.endsWith('.js.LICENSE.txt')), 'Missing bundled JavaScript notices');

const legacy = regularFiles(source, 'img').map((file) => ({
  file,
  bytes: read(source, file),
}));
const leaflet = path.dirname(require.resolve('leaflet/package.json'));
const leafletImages = path.join(leaflet, 'dist', 'images');
const approvedImages = regularFiles(leafletImages).map((file) => read(leafletImages, file));
const leafletSource = read(leaflet, 'dist/leaflet-src.js').toString('utf8');
const emptyGif = leafletSource.match(/data:image\/gif;base64,([A-Za-z\d+/=]+)/)[1];
approvedImages.push(Buffer.from(emptyGif, 'base64'));
const layout = 'demo-media/layout.css';
const ratingStar = read(source, layout).toString('utf8').match(/"(data:image\/svg\+xml,[^"]+)"/)[1];

function verifyReference(owner, reference) {
  const file = reference.startsWith('/')
    ? reference.slice(1)
    : path.posix.join(path.posix.dirname(owner), reference);
  assert.ok(files.includes(file), 'Missing asset referenced from ' + owner + ': ' + reference);
}

function verifyImage(owner, uri) {
  const delimiter = uri.indexOf(',');
  assert.ok(delimiter > 0, 'Malformed image data URI in ' + owner);
  const header = uri.slice(0, delimiter);
  const payload = uri.slice(delimiter + 1);
  const bytes = header.endsWith(';base64')
    ? Buffer.from(payload, 'base64')
    : Buffer.from(decodeURIComponent(payload));
  for (const entry of legacy) {
    assert.ok(!bytes.equals(entry.bytes), 'Embedded course image in ' + owner + ': ' + entry.file);
  }
  assert.ok(
    (owner === layout && uri === ratingStar) || approvedImages.some((image) => image.equals(bytes)),
    'Unreviewed image data URI in ' + owner,
  );
}

for (const file of files) {
  const bytes = read(artifact, file);
  for (const entry of legacy) {
    assert.equal(bytes.indexOf(entry.bytes), -1, 'Embedded course image in ' + file + ': ' + entry.file);
  }
  if (!/\.(css|html|js|json|svg)$/.test(file)) {
    continue;
  }
  const content = bytes.toString('utf8');
  assert.doesNotMatch(content, /sourceMappingURL\s*=|css\/main\.css|(?:^|[^\w-])img\/[\w@.-]+|<symbol\b/i,
    'Legacy asset, sprite or source map in ' + file);
  assert.doesNotMatch(content, /htmlacademy\.pro|cartocdn\.com/i, 'Course API or tile URL in ' + file);
  for (const match of content.matchAll(/\bdemo-media\/[\w.-]+/g)) {
    verifyReference(file, '/' + match[0]);
  }
  if (file.endsWith('.svg')) {
    assert.doesNotMatch(content, /(?:xlink:)?href\s*=|<(?:image|foreignObject|script)\b/i,
      'External reference or embedded material in ' + file);
  }
  if (file.endsWith('.html')) {
    assert.match(content, /<base href="\/">/, 'Public demo must run at the site root');
    for (const [, attribute, reference] of content.matchAll(/\b(src|href)="([^"]+)"/g)) {
      if (attribute !== 'href' || reference !== '/') {
        verifyReference(file, reference);
      }
    }
  }
  const images = [];
  if (file.endsWith('.css')) {
    for (const [, doubleQuoted, singleQuoted, unquoted] of content.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/g)) {
      const reference = doubleQuoted ?? singleQuoted ?? unquoted;
      if (reference.startsWith('data:image/')) {
        images.push(reference);
      } else if (reference !== '#default#VML') {
        // Leaflet's legacy VML behavior is an Internet Explorer built-in, not a file.
        verifyReference(file, reference);
      }
    }
  } else {
    images.push(...(content.match(/data:image\/[\w.+-]+;base64,[A-Za-z\d+/=]+/g) || []));
  }
  assert.equal(images.length, (content.match(/data:image\//gi) || []).length, 'Unreviewed image encoding in ' + file);
  for (const uri of images) {
    verifyImage(file, uri);
  }
}

console.log(`Verified ${files.length} public files against ${legacy.length} excluded course images.`);
