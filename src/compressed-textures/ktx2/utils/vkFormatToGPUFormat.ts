import type { COMPRESSED_TEXTURE_FORMATS } from '../types';
import type { uint32 } from '@rattlescript/core';

const vkFormatToGPUFormatMap: Record<number, COMPRESSED_TEXTURE_FORMATS> = {
    23: 'rgb8unorm', // VK_FORMAT_R8G8B8_UNORM
    37: 'rgba8unorm', // VK_FORMAT_R8G8B8A8_UNORM
    43: 'rgba8unorm-srgb', // VK_FORMAT_R8G8B8A8_SRGB
    // TODO add more!
};

/**
 * @param vkFormat
 * @internal
 * @ensures rgba8: implies(vkFormat === 37, result === 'rgba8unorm')
 * @ensures srgb: implies(vkFormat === 43, result === 'rgba8unorm-srgb')
 */
export function vkFormatToGPUFormat(vkFormat: uint32): COMPRESSED_TEXTURE_FORMATS
{
    const format = vkFormatToGPUFormatMap[vkFormat];

    if (format)
    {
        return format;
    }

    throw new Error(`Unsupported VkFormat: ${vkFormat}`);
}
