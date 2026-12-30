# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.0.3] - 2026-12-29

### Added

- Re-export Comlink `transfer` from the package entrypoint.
- Pass `{ transfer }` as the second argument to handler factories and `handler.init`.

### Changed

- Move `squint-cljs` to `peerDependencies` (`>=0.16.215`, dev `0.16.220`). Upgrade `squint-cljs` from `0.14` or `0.15` first.
- Update `esbuild` (`0.28`) and `playwright` (`1.66`), and run the npm build scripts from `bb.edn`.
- Browser: terminate a worker after an uncaught error instead of leaving it running.
- Unify `pool.worker(i)` onto the same dispatching proxy as `pool.any()` (`typeof pool.worker(i)` is `"function"`).

### Fixed

- Release settled call results and `create()` `init` payloads instead of retaining them for the life of the worker.
- Browser: reject calls when a worker closes itself (`self.close()`), and call `event.preventDefault()` on contained worker errors.
- Avoid unhandled rejections from `JSON.stringify` on module proxies and from re-entrant `pool.terminate()` during argument preparation.
- Settle `pool.terminate()` promptly when a worker dies during `destroy()`, and keep Node alive until shutdown finishes.
- Replace DOM-only `Transferable[]` with `readonly object[]` in `index.d.ts`, add `prepack`, and list `types` before `import` in `exports`.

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
