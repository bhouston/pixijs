/**
 * @param src
 * @param isES300
 * @internal
 * @ensures same: implies(!isES300, result === src)
 * @ensures none: implies(!src.includes('#version 300 es'), result === src)
 * @ensures removed: implies(isES300 && src.includes('#version 300 es'), result.length === src.length - 15)
 */
export function stripVersion(src: string, isES300: boolean): string
{
    if (!isES300) return src;

    return src.replace('#version 300 es', '');
}
