import { rm } from "node:fs/promises";
import { resolve } from "node:path";
import { spawn } from "node:child_process";
import { build } from "vite";

const root = resolve(import.meta.dirname, "..");
const outDir = resolve(root, ".tmp-tests/solid-renderer");
const entry = resolve(root, "test/solid-renderer.node.test.ts");
const output = resolve(outDir, "solid-renderer.node.test.mjs");

await rm(outDir, { recursive: true, force: true });

await build({
    root,
    configFile: false,
    logLevel: "warn",
    resolve: {
        alias: [
            { find: "@fest-lib/core", replacement: resolve(root, "../core.ts/src/index.ts") },
            { find: "@fest-lib/dom", replacement: resolve(root, "../dom.ts/src/index.ts") },
            { find: "@fest-lib/style-lib", replacement: resolve(root, "../style.ts/src/index.ts") },
            { find: "@fest-lib/object", replacement: resolve(root, "../object.ts/src/index.ts") },
            { find: "@fest-lib/uniform", replacement: resolve(root, "../uniform.ts/src/index.ts") },
        ],
    },
    build: {
        emptyOutDir: true,
        target: "esnext",
        minify: false,
        sourcemap: "inline",
        outDir,
        lib: {
            entry,
            formats: ["es"],
            fileName: () => "solid-renderer.node.test.mjs",
        },
        rollupOptions: {
            treeshake: {
                moduleSideEffects: true,
            },
            // jsdom is CJS and needs real Node builtins — keep it external.
            // @solidjs/universal is an OPTIONAL peer — never bundle it.
            external: [/^node:/, "jsdom", "@solidjs/universal", "solid-js", "@napi-rs/canvas", "skia-canvas", "canvas"],
        },
    },
});

await new Promise((resolveRun, rejectRun) => {
    const child = spawn(process.execPath, [output], {
        cwd: root,
        stdio: "inherit",
    });
    child.once("error", rejectRun);
    child.once("exit", (code) => code === 0 ? resolveRun(undefined) : rejectRun(new Error(`node exited with ${code}`)));
});
