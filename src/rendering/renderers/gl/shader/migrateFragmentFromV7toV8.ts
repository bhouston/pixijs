/**
 * @param fragmentShader
 * @internal
 * @ensures output: result.includes('out vec4 finalColor;')
 * @ensures kept: implies(!fragmentShader.includes('texture2D') && !fragmentShader.includes('gl_FragColor') && !fragmentShader.includes('varying'), result.includes(fragmentShader))
 */
export function migrateFragmentFromV7toV8(fragmentShader: string): string
{
    fragmentShader = fragmentShader
        .replaceAll('texture2D', 'texture')
        .replaceAll('gl_FragColor', 'finalColor')
        .replaceAll('varying', 'in');

    fragmentShader = `
        out vec4 finalColor;
    ${fragmentShader}
    `;

    return fragmentShader;
}
