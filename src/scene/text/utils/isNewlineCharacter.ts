/**
 * @ensures implies(result, char.length === 1 || char.length === 2)
 * @ensures implies(result && char.length === 2, char === "\r\n")
 * @ensures implies(char === "\r\n" || char === "\n" || char === "\r", result)
 */
export function isNewlineCharacter(char: string): boolean
{
    return char === '\r' || char === '\n' || char === '\r\n';
}
