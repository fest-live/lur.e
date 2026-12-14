/*
 * Filename: diagnostics.ts
 * FullPath: modules/projects/lur.e/src/runtime/diagnostics.ts
 * FIND:fest-diagnostics
 * TAG:lure,diagnostics,debug,repair
 * WHY: LUR.E keeps caches of reactive queries and can install a global DOM
 *      prototype patch. A stale query proxy or a leaked patch is invisible
 *      until an element stops updating — this module makes both observable
 *      and the patch reversible.
 * INVARIANT: `check()` is read-only; only `repair()` changes state.
 */

import {
    registerDiagnostics,
    type FestDiagnostic,
    type FestIssue,
    type FestRepairResult,
} from "@fest-lib/core";
import {
    isLurDOMPatchInstalled,
    uninstallLurDOMPatch,
    installLurDOMPatch,
} from "../lure/context/Utils";

const QUERY_CACHE_KEY = Symbol.for("lure.existsQueries");
const HOST_CACHE_KEY = Symbol.for("lure.alreadyUsed");
const PROP_STORE_KEY = Symbol.for("lur.e@propStore");
const CSM_KEY = Symbol.for("lur.e@CSM");

const bag = (key: symbol): any => (globalThis as any)[key];

const diagnostic: FestDiagnostic = {
    package: "@fest-lib/lure",

    check(): FestIssue[] {
        const issues: FestIssue[] = [];

        if (typeof document === "undefined") {
            issues.push({
                code: "lure.no-document",
                severity: "info",
                message: "No DOM available — LUR.E is loaded in a server / worker context.",
            });
            return issues;
        }

        // The prototype patch changes EVERY DOM call on the page. On a page
        // that mixes LUR.E with another framework it must not be installed.
        if (isLurDOMPatchInstalled()) {
            issues.push({
                code: "lure.dom-patch-installed",
                severity: "warning",
                message:
                    "The HTMLElement.prototype DOM patch is installed. It changes append / appendChild / " +
                    "insertBefore / … for EVERY framework on the page — call uninstallLurDOMPatch() " +
                    "when LUR.E is mixed with another framework.",
                repairable: true,
            });
        }

        return issues;
    },

    repair(): FestRepairResult {
        const fixed: string[] = [];
        const failed: { code: string; reason: string }[] = [];

        // The patch is opt-in by design — `repair()` must NOT install it.
        // It only removes a patch that was installed and left behind.
        if (isLurDOMPatchInstalled()) {
            try {
                uninstallLurDOMPatch();
                fixed.push("lure.dom-patch-installed");
            } catch (error) {
                failed.push({
                    code: "lure.dom-patch-installed",
                    reason: String((error as Error)?.message ?? error),
                });
            }
        }

        return { fixed, failed };
    },

    inspect(): Record<string, unknown> {
        return {
            hasDom: typeof document !== "undefined",
            domPatchInstalled: isLurDOMPatchInstalled(),
            queryCache: bag(QUERY_CACHE_KEY) instanceof WeakMap ? "present" : "missing",
            hostCache: bag(HOST_CACHE_KEY) instanceof WeakMap ? "present" : "missing",
            propStore: bag(PROP_STORE_KEY) instanceof WeakMap ? "present" : "missing",
            componentStyleMap: bag(CSM_KEY) instanceof WeakMap ? "present" : "missing",
        };
    },
};

/** Register LUR.E diagnostics. Called once from the package entry. */
export const installLureDiagnostics = (): (() => void) => registerDiagnostics(diagnostic);

export { diagnostic as lureDiagnostic };

/** Re-export so an app can flip the patch without importing the internals. */
export { installLurDOMPatch, uninstallLurDOMPatch, isLurDOMPatchInstalled };
