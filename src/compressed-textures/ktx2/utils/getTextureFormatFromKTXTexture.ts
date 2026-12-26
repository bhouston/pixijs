import { glFormatToGPUFormat } from './glFormatToGPUFormat';
import { vkFormatToGPUFormat } from './vkFormatToGPUFormat';

import type { COMPRESSED_TEXTURE_FORMATS, KTXTexture } from '../types';

/**
 * @param ktxTexture
 * @internal
 * @ensures ktx2: implies(ktxTexture.classId === 2 && ktxTexture.vkFormat === 37, result === 'rgba8unorm')
 * @ensures ktx1: implies(ktxTexture.classId !== 2 && ktxTexture.glInternalformat === 33321, result === 'r8unorm')
 */
export function getTextureFormatFromKTXTexture(ktxTexture: KTXTexture): COMPRESSED_TEXTURE_FORMATS
{
    if (ktxTexture.classId === 2)
    {
        return vkFormatToGPUFormat(ktxTexture.vkFormat);
    }

    return glFormatToGPUFormat(ktxTexture.glInternalformat);
}
