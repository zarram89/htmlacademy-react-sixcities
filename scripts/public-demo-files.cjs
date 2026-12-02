const assert = require('node:assert/strict');

const publicFiles = [
  'demo-media/living-room.svg', 'demo-media/studio.svg', 'demo-media/kitchen.svg',
  'demo-media/cityscape.svg', 'demo-media/host.svg', 'demo-media/guest.svg',
  'demo-media/wordmark.svg', 'demo-media/pin.svg', 'demo-media/pin-active.svg',
  'demo-media/empty.svg', 'demo-media/layout.css',
  'fonts/rubik-regular.woff2', 'fonts/rubik-medium.woff2', 'fonts/rubik-bold.woff2',
  'licenses/Rubik-OFL.txt', 'licenses/Leaflet-BSD-2-Clause.txt', 'licenses/SOURCES.txt',
];

function generatedFiles(manifest, exists) {
  const files = new Set(['index.html', 'asset-manifest.json']);
  for (const entry of Object.values(manifest.files)) {
    assert.match(entry, /^\/(?:index\.html|static\/(?:css\/[\w.-]+\.css|js\/[\w.-]+\.js))$/, 'Unexpected CRA asset');
    const file = entry.slice(1);
    files.add(file);
    if (file.endsWith('.js') && exists(file + '.LICENSE.txt')) {
      files.add(file + '.LICENSE.txt');
    }
  }
  for (const entry of manifest.entrypoints) {
    assert.ok(files.has(entry), 'Missing manifest entrypoint: ' + entry);
  }
  return [...files];
}

module.exports = { generatedFiles, publicFiles };
