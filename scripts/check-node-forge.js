const assert = require('assert');
const { createRequire } = require('module');

// Resolve from the actual consumer so a nested vulnerable copy cannot be hidden
// by a safe top-level package.
const requireFromSelfsigned = createRequire(require.resolve('selfsigned'));
const forge = requireFromSelfsigned('node-forge');
const version = requireFromSelfsigned('node-forge/package.json').version;
const semver = require('semver');
assert(semver.gte(version, '1.4.3'), `selfsigned uses vulnerable node-forge ${version}`);

const lock = require('../package-lock.json');
let copies = 0;
function checkDependencies(dependencies) {
  for (const [name, dependency] of Object.entries(dependencies || {})) {
    if (name === 'node-forge') {
      copies++;
      assert(semver.gte(dependency.version, '1.4.3'),
        `Lockfile contains vulnerable node-forge ${dependency.version}`);
    }
    checkDependencies(dependency.dependencies);
  }
}
checkDependencies(lock.dependencies);
assert(copies > 0, 'Expected node-forge in the lockfile');

// The development server must still be able to generate and verify its cert.
const pem = require('selfsigned').generate(
  [{ name: 'commonName', value: 'localhost' }],
  { keySize: 2048, algorithm: 'sha256', days: 1 }
);
const cert = forge.pki.certificateFromPem(pem.cert);
assert(cert.verify(cert), 'Generated self-signed certificate must verify');

// Regression for GHSA-6qrw-m8cv-hcxf: a NULL with content is valid BER but
// non-canonical DigestInfo and must be rejected. A real e=3 RSA key exercises
// the default PKCS#1 v1.5 verifier; it is used only for this local test.
const keys = forge.pki.rsa.generateKeyPair({ bits: 1024, e: 3 });
const md = forge.md.sha256.create().update('node-forge security regression');
const digest = md.digest().getBytes();
const signature = keys.privateKey.sign(md);
assert(keys.publicKey.verify(digest, signature), 'Canonical signature must verify');

const malformedDigestInfo = forge.util.hexToBytes(
  '3033300f06096086480165030402010502beef0420'
) + digest;
const malformedSignature = keys.privateKey.sign(malformedDigestInfo, 'NONE');
assert.throws(
  () => keys.publicKey.verify(digest, malformedSignature),
  /DigestInfo/,
  'Non-canonical DigestInfo must be rejected'
);

// GHSA-6889-vf6x-f3g5, also fixed by the selected 1.4.3 release.
const identityKey = Buffer.alloc(32);
identityKey[0] = 1;
const identitySignature = Buffer.alloc(64);
identitySignature[0] = 1;
assert.strictEqual(forge.ed25519.verify({
  message: 'node-forge security regression',
  encoding: 'utf8',
  publicKey: identityKey,
  signature: identitySignature
}), false, 'Ed25519 signatures with a small-order identity key must be rejected');
console.log(`node-forge ${version}: lockfile, certificate generation, RSA, and Ed25519 regressions passed`);
