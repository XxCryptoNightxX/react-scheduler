# Interview Scheduler

## Setup

Install dependencies with `npm install`.

Use npm 8.3 or newer so the `node-forge` override is applied. The legacy
development tooling (including `node-sass` 4) is tested with Node 14.21.3 and
npm 8.19.4; Node 14 is end-of-life and is only a compatibility baseline, not
a production recommendation.

For a reproducible install and the targeted dependency security check:

```sh
npm ci --legacy-peer-deps
npm run test:security
```

The override pins the development server's transitive `node-forge` dependency
to 1.4.3 for [GHSA-6qrw-m8cv-hcxf](https://github.com/advisories/GHSA-6qrw-m8cv-hcxf).
The security check scans the lockfile and the copy loaded by `selfsigned`,
generates and verifies a development certificate, and checks that RSA signature
verification rejects a non-canonical DigestInfo. It also checks rejection of
Ed25519 signatures with a small-order identity key. This targeted fix does not
resolve other legacy-tooling advisories.

## Running Webpack Development Server

```sh
npm start
```

## Running Jest Test Framework

```sh
npm test
```

## Running Storybook Visual Testbed

```sh
npm run storybook
```
