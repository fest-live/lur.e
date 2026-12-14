/**
 * Recursive JSON transformation helper for OPFS directories.
 *
 * WHY: bulk migrations and cleanup tasks often need to walk an existing OPFS
 * subtree, parse each JSON/JSOX file, transform the data, and write back only
 * when the normalized output actually changed.
 */
interface OpfsModifyOptions {
    dirPath: string;
    transform: (data: any, ctx: {
        path: string;
        name: string;
        fullPath: string;
    }) => any | Promise<any>;
    filter?: (name: string, fullPath: string) => boolean;
    indent?: number;
    dryRun?: boolean;
    prettyStable?: boolean;
}
/**
 * Walk a directory tree inside OPFS, apply a transform to every JSON-like file,
 * and optionally perform a dry run without writing changes.
 */
export declare function opfsModifyJson(options: OpfsModifyOptions): Promise<{
    processed: number;
    changed: number;
    errors: number;
}>;
export {};
//# sourceMappingURL=OPFSMod.d.ts.map