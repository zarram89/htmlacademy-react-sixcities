const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { generatedFiles, publicFiles } = require('./public-demo-files.cjs');

const build = path.resolve(process.env.BUILD_PATH || 'build');
const artifact = path.join(build, 'public-demo');

// CRA copies public/ wholesale. The separately packaged child directory is the deployable site.
const result = spawnSync(process.execPath, [require.resolve('react-scripts/scripts/build')], {
  stdio: 'inherit',
  env: {
    ...process.env,
    REACT_APP_DATA_MODE: 'demo',
    PUBLIC_URL: '/',
    GENERATE_SOURCEMAP: 'false',
  },
});
if (result.error) {
  throw result.error;
}
if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

const manifest = JSON.parse(fs.readFileSync(path.join(build, 'asset-manifest.json'), 'utf8'));
const files = [
  ...generatedFiles(manifest, (file) => fs.existsSync(path.join(build, file))),
  ...publicFiles,
];

for (const file of files) {
  assert.ok(fs.lstatSync(path.join(build, file)).isFile(), 'Expected a regular file: ' + file);
}
fs.mkdirSync(artifact);
for (const file of files) {
  const target = path.join(artifact, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(build, file), target);
}

console.log(`Public demo artifact contains ${files.length} allowlisted files: ${artifact}`);
