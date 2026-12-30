// Copyright (c) 2026 Will Cohen
//
// Part of worker-router, under the Apache License v2.0 with LLVM Exceptions.
// See LICENSE for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception

// Test fixture for the death of a browser worker. While the worker runs,
// it sends `alive` on a BroadcastChannel, and the page counts the
// messages. Each `hang...` call stays in flight. A moment later the worker
// throws outside the call, or closes itself.
const beat = new BroadcastChannel('worker-router-test-alive');
setInterval(() => beat.postMessage('alive'), 20);

export const handler = {
  ping() { return 'pong'; },
  hangThenThrow() {
    setTimeout(() => { throw new Error('worker-router-test: uncaught'); }, 10);
    return new Promise(() => {});
  },
  hangThenClose() {
    setTimeout(() => self.close(), 10);
    return new Promise(() => {});
  },
};
