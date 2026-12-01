# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.0.3] - 2026-12-01

### Added

- Re-export comlink `transfer`, so callers mark transferables against the
  same comlink instance the pool sends through.
- A weekly CI job runs the tests with the latest squint-cljs.

### Changed

- squint-cljs is a peer dependency, `>=0.16.215`, with no upper limit. A
  later squint release does not need a new worker-router release.
- The build uses squint-cljs 0.16.215, an exact devDependency.
- The esbuild devDependency is 0.28 and the Playwright devDependency is
  1.65.

## [0.0.2] - 2026-08-24

### Added

- Browser: a cross-origin `bootstrap` URL (for example a CDN copy of
  `worker-bootstrap.mjs`) now works, through a same-origin blob shim.

### Changed

- License is now Apache-2.0 WITH LLVM-exception (previously Apache-2.0).
- Bumped squint-cljs to 0.14.208.

## [0.0.1] - 2026-07-09

Initial release.

- `WorkerPool.create({size, bootstrap, handlers})`: a fixed-size pool of
  Web Workers (browser) or `worker_threads` (Node), each loading the same
  handler modules, exposed over Comlink.
- Three routing modes: `worker(i)` by index, `any()` least-loaded, and
  `claim()`/`release()` for durable placement.
- Lifecycle: ready handshake, per-handler `init`/`destroy`, idempotent
  `terminate()`, configurable `bootstrapTimeoutMs`/`shutdownTimeoutMs`.
  A worker that fails to boot rejects `create()`. A worker that dies later
  is routed around; calls to it reject instead of hanging, and an
  unexpected death is logged.
- TypeScript declarations. `comlink` and `squint-cljs/core.js` stay
  external to the published bundle; a bundler resolves them, or map them
  in an import map for browsers without one.

[Unreleased]: https://github.com/willcohen/worker-router/compare/0.0.3...HEAD
[0.0.3]: https://github.com/willcohen/worker-router/compare/0.0.2...0.0.3
[0.0.2]: https://github.com/willcohen/worker-router/compare/0.0.1...0.0.2
[0.0.1]: https://github.com/willcohen/worker-router/releases/tag/0.0.1
