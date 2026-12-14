import { type FestDiagnostic } from "@fest-lib/core";
import { isLurDOMPatchInstalled, uninstallLurDOMPatch, installLurDOMPatch } from "../lure/context/Utils";
declare const diagnostic: FestDiagnostic;
/** Register LUR.E diagnostics. Called once from the package entry. */
export declare const installLureDiagnostics: () => (() => void);
export { diagnostic as lureDiagnostic };
/** Re-export so an app can flip the patch without importing the internals. */
export { installLurDOMPatch, uninstallLurDOMPatch, isLurDOMPatchInstalled };
//# sourceMappingURL=diagnostics.d.ts.map