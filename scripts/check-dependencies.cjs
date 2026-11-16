const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const lock = JSON.parse(fs.readFileSync(path.join(__dirname, '../package-lock.json'), 'utf8'));
assert(lock.packages, 'Expected a modern npm lockfile');
const retired = ['node-forge', 'selfsigned', 'react-scripts', 'node-sass'];
for (const entry of Object.keys(lock.packages)) {
  for (const name of retired)
    assert(!entry.endsWith('node_modules/' + name), 'Retired dependency remains: ' + name);
}
console.log(
  'Dependency check passed: node-forge and the retired development-tool chain are absent.',
);
