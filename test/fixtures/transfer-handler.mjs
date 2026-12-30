// Copyright (c) 2026 Will Cohen
//
// Part of worker-router, under the Apache License v2.0 with LLVM Exceptions.
// See LICENSE for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception

// Test fixture for a result that moves to the caller. `init` takes
// `transfer` from the context that the bootstrap gives. After `bytes(n)`,
// `lastByteLength` gives 0 if the result moved, and `n` if the worker sent
// a copy.
let transfer;
let last;
export const handler = {
  init(_args, context) { transfer = context.transfer; },
  bytes(n) {
    last = new Uint8Array(n);
    return transfer(last, [last.buffer]);
  },
  lastByteLength() { return last.byteLength; },
};
