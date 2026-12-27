/**
 * Compiles text into a function, as `new Function(...args)` does.
 *
 * The function that it returns runs text that nothing has checked. A checker that trusts this
 * declaration assumes that the compiled text replaces no built-in object, function or method, and no name of
 * PixiJS. The code of a custom particle property is part of such a text.
 * @param args - the names of the parameters, then the body
 */
export declare function compileFunction(...args: string[]): (...args: any[]) => any;
