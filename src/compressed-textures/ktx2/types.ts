import type { TEXTURE_FORMATS } from '../../rendering/renderers/shared/texture/const';
import type { int, uint32 } from '@rattlescript/core';

/** @internal */
export type LIBKTXModuleCreator = (config: {
    locateFile: (file: string) => string
}) => {
    then: (result: (libktx: LIBKTXModule) => void) => void
};

/** @internal */
export interface KTXTexture
{
    getImageData(level: number, layer: number, face: number): Uint8Array;
    glInternalformat: uint32;
    vkFormat: uint32
    classId: int;
    numLevels: uint32;
    baseHeight: uint32;
    baseWidth: uint32;
    transcodeBasis(transcodeFormat: any, arg1: number): unknown;
    needsTranscoding: boolean;
    /** Frees the texture in the WebAssembly heap of the transcoder. */
    delete(): void;
}

/** @internal */
export interface LIBKTXModule
{
    ErrorCode: any;
    TranscodeTarget: any;
    ktxTexture: new (data: Uint8Array) => KTXTexture;
}

/** @internal */
export type COMPRESSED_TEXTURE_FORMATS = TEXTURE_FORMATS | 'rgb8unorm' | 'rgb8unorm-srgb';
