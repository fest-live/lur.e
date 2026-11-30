/*
 * Runtime proof: Astro island renderer for LUR.E.
 * Run: node ./scripts/run-astro-tests.mjs
 *
 * WHY: the server renderer must work WITHOUT a DOM (Astro SSR runs in Node).
 * The client entrypoint needs a DOM — it is checked structurally here.
 */
import renderer, {
    lureComponent,
    isLureComponent,
    describeLureTree,
    serializeLureTree,
} from "../src/lure/astro/astro-server.ts";

const results = [];
const check = (name, ok, detail = "") => {
    results.push({ name, ok, detail });
    console.log(`${ok ? "PASS" : "FAIL"} — ${name}${detail ? ` (${detail})` : ""}`);
};

// 1. check() recognises a LUR.E component and rejects others.
const Component = lureComponent((props) => ({ tag: "div", attrs: { class: props?.cls ?? "box" }, children: [] }));
check("check() accepts a lureComponent", await renderer.check(Component, {}, {}, {}) === true);
check("check() rejects a plain function", await renderer.check(function plain() {}, {}, {}, {}) === false);
check("isLureComponent() is symmetric", isLureComponent(Component) === true);

// 2. renderToStaticMarkup serializes a tree without a DOM.
const markup = await renderer.renderToStaticMarkup(
    Component,
    { cls: "panel" },
    {},
    { displayName: "Panel", hydrate: "load" },
);
check("renderToStaticMarkup emits the tag", markup.html === '<div class="panel"></div>', markup.html);
check("hydrated island carries the marker attr", markup.attrs?.["data-lure-astro"] === "Panel", JSON.stringify(markup.attrs));

// 3. A non-hydrated island has no marker attr.
const staticMarkup = await renderer.renderToStaticMarkup(Component, { cls: "x" }, {}, { displayName: "Panel" });
check("static island has no marker attr", staticMarkup.attrs?.["data-lure-astro"] === undefined);

// 4. describeLureTree / serializeLureTree handle text and escaping.
const tree = describeLureTree({ nodeType: 1, tagName: "P", attributes: [], childNodes: [{ nodeType: 3, data: "a < b & c" }] });
check("text is escaped", serializeLureTree(tree) === "<p>a &lt; b &amp; c</p>", serializeLureTree(tree));

// 5. Void elements are not closed.
const voidTree = describeLureTree({ nodeType: 1, tagName: "IMG", attributes: [], childNodes: [] });
check("void element stays self-closing", serializeLureTree(voidTree) === "<img>", serializeLureTree(voidTree));

// 6. A failing component must not throw out of the renderer.
const broken = lureComponent(() => { throw new Error("boom"); });
const brokenMarkup = await renderer.renderToStaticMarkup(broken, {}, {}, {});
check("failing island renders empty instead of throwing", brokenMarkup.html === "");

// 7. The client entrypoint is a factory returning a hydrator.
const { default: hydrate } = await import("../src/lure/astro/astro-client.ts");
check("client entrypoint default-exports a factory", typeof hydrate === "function");

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
