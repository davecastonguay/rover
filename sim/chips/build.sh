#!/bin/sh
# Rebuilds encoder-motor.chip.wasm for Wokwi for VS Code.
# Needs clang with the wasm32 target and wasm-ld (LLVM 15 or newer).
# The wokwi.com editor builds the chip by itself, so web users skip this.
set -e
cd "$(dirname "$0")"
clang --target=wasm32-unknown-wasi -ffreestanding -nostdlib -O2 -Wall -Werror -Wno-unused-function \
  -Wl,--import-memory -Wl,--export-table -Wl,--no-entry \
  -o encoder-motor.chip.wasm encoder-motor.chip.c
echo "Built sim/chips/encoder-motor.chip.wasm"
