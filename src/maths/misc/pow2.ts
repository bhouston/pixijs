import type { int, uint32 } from '@verifyscript/core';

// Taken from the bit-twiddle package

/**
 * Rounds to next power of two.
 * @function nextPow2
 * @param {number} v - input value
 * @returns {number} - next rounded power of two
 * @category maths
 * @advanced
 * @requires 0 <= v && v <= 1073741824
 * @ensures power: result >= 1 && (result & (result - 1)) === 0
 * @ensures notSmaller: result >= v
 * @ensures next: implies(v > 1, result >> 1 < v)
 */
export function nextPow2(v: int): uint32
{
    v += v === 0 ? 1 : 0;
    --v;
    v |= v >>> 1;
    v |= v >>> 2;
    v |= v >>> 4;
    v |= v >>> 8;
    v |= v >>> 16;

    return v + 1;
}

/**
 * Checks if a number is a power of two.
 * @function isPow2
 * @param {number} v - input value
 * @returns {boolean} `true` if value is power of two
 * @category maths
 * @advanced
 * @requires v <= 2147483647
 * @ensures power: result === (v === 1 || v === 2 || v === 4 || v === 8 || v === 16 || v === 32 || v === 64 || v === 128 || v === 256 || v === 512 || v === 1024 || v === 2048 || v === 4096 || v === 8192 || v === 16384 || v === 32768 || v === 65536 || v === 131072 || v === 262144 || v === 524288 || v === 1048576 || v === 2097152 || v === 4194304 || v === 8388608 || v === 16777216 || v === 33554432 || v === 67108864 || v === 134217728 || v === 268435456 || v === 536870912 || v === 1073741824)
 */
export function isPow2(v: uint32): boolean
{
    return !(v & (v - 1)) && (!!v);
}

/**
 * Computes ceil of log base 2
 * @function log2
 * @param {number} v - input value
 * @returns {number} logarithm base 2
 * @category maths
 * @advanced
 * @requires 1 <= v && v <= 2147483647
 * @ensures range: 0 <= result && result <= 30
 * @ensures floor: 1 << result <= v && v < 2 * (1 << result)
 */
export function log2(v: uint32): uint32
{
    let r = (v > 0xFFFF ? 1 : 0) << 4;

    v >>>= r;

    let shift = (v > 0xFF ? 1 : 0) << 3;

    v >>>= shift; r |= shift;
    shift = (v > 0xF ? 1 : 0) << 2;
    v >>>= shift; r |= shift;
    shift = (v > 0x3 ? 1 : 0) << 1;
    v >>>= shift; r |= shift;

    return r | (v >> 1);
}
