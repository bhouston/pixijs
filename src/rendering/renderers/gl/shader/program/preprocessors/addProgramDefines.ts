/**
 * @param src
 * @param isES300
 * @param isFragment
 * @internal
 * @ensures same: implies(isES300, result === src)
 * @ensures defines: implies(!isES300, result.includes('#ifdef GL_ES'))
 * @ensures vertex: implies(!isES300 && !isFragment, result.includes(src))
 */
export function addProgramDefines(src: string, isES300: boolean, isFragment?: boolean)
{
    if (isES300) return src;

    if (isFragment)
    {
        src = src.replace('out vec4 finalColor;', '');

        return `

        #ifdef GL_ES // This checks if it is WebGL1
        #define in varying
        #define finalColor gl_FragColor
        #define texture texture2D
        #endif
        ${src}
        `;
    }

    return `

        #ifdef GL_ES // This checks if it is WebGL1
        #define in attribute
        #define out varying
        #endif
        ${src}
        `;
}
