/**
 * @param src
 * @param isES300
 * @internal
 * @ensures same: implies(!isES300, result === src)
 * @ensures first: implies(isES300, result === '#version 300 es\n' + src)
 */
export function insertVersion(src: string, isES300: boolean): string
{
    if (!isES300) return src;

    return `#version 300 es\n${src}`;
}
