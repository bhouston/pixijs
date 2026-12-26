import type { float64, uint32 } from '@rattlescript/core';
/**
 * Intermediate build data for smooth graphics geometry generation.
 * Accumulates vertex positions and joint type information during shape building.
 * @category scene
 * @internal
 */
export class SmoothBuildData
{
    /** Flat array of vertex positions [x0, y0, x1, y1, ...] */
    public verts: float64[] = [];
    /** Joint type for each vertex (JOINT_TYPE enum values, possibly OR'd with cap flags) */
    public joints: float64[] = [];
    /** Total vertex count after segment packing */
    public vertexSize: uint32 = 0;
    /** Total index count after segment packing */
    public indexSize: uint32 = 0;

    /**
     * @ensures empty: this.verts.length === 0 && this.joints.length === 0
     * @ensures sizes: this.vertexSize === 0 && this.indexSize === 0
     */
    public clear(): void
    {
        this.verts.length = 0;
        this.joints.length = 0;
        this.vertexSize = 0;
        this.indexSize = 0;
    }

    /**
     * @ensures empty: this.verts.length === 0 && this.joints.length === 0
     * @ensures kept: Object.is(this.vertexSize, old(this.vertexSize)) && Object.is(this.indexSize, old(this.indexSize))
     */
    public destroy(): void
    {
        this.verts.length = 0;
        this.joints.length = 0;
    }
}
