// Copyright (c) 2026 Will Cohen
//
// Part of worker-router, under the Apache License v2.0 with LLVM Exceptions.
// See LICENSE for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception

// Test fixture for worker death during shutdown: destroy hard-exits the
// worker thread so terminate() must settle via the death waiter rather
// than waiting for shutdownTimeoutMs.
export const handler = {
  ping() { return 'pong'; },
};

export function destroy() {
  setTimeout(() => process.exit(1), 10);
  return new Promise(() => {});
}
