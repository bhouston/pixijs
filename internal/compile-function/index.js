// Compiles text into a function. This is the one place of PixiJS that runs text as code.
// It is a package of its own, so that a checker of PixiJS reads its declaration and not this body.
export function compileFunction(...args)
{
    // eslint-disable-next-line no-new-func -- PixiJS generates the code that uploads uniforms and particle data
    return new Function(...args);
}
