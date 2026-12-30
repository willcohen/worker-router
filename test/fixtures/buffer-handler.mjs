// Copyright (c) 2026 Will Cohen
//
// Part of worker-router, under the Apache License v2.0 with LLVM Exceptions.
// See LICENSE for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception

// Test fixture for result retention: each call returns a new buffer of
// `n` bytes. With a large `n`, a retained result shows in
// process.memoryUsage().arrayBuffers.
export const handler = {
  bytes(n) { return new Uint8Array(n); },
};
