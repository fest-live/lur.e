/*
 * Runtime proof: the `@solidjs/universal` RendererOptions contract on the
 * LUR.E node set.
 * Run: node ./scripts/run-solid-renderer-tests.mjs
 *
 * WHY: `createRenderer(options)` builds the whole Solid runtime from this
 * object, so a wrong method silently corrupts the tree. The contract is
 * checked against a reference model; the wiring to `@solidjs/universal` is
 * checked with a stub factory (the package is an optional peer).
 */

const { JSDOM } = await import("jsdom");
const dom = new JSDOM(`<!doctype html><html><head></head><body></body></html>`);
for (const key of ["window", "document", "Node", "Element", "HTMLElement", "DocumentFragment", "Text", "Comment", "Event", "CustomEvent", "MutationObserver"]) {
    (globalThis as any)[key] = (dom.window as any)[key];
}

const { lureSolidOptions, createLureSolidRenderer, addEventListener, removeEventListener } =
    await import("../src/lure/solid/renderer.ts");

const results = [];
const check = (name, ok, detail = "") => {
    results.push({ name, ok, detail });
    console.log(`${ok ? "PASS" : "FAIL"} — ${name}${detail ? ` (${detail})` : ""}`);
};

const R = lureSolidOptions;
const real = (node) => node.dom?.element ?? node.dom;

/* ------------------------------------------------------------------ *
 * Contract shape
 * ------------------------------------------------------------------ */

const REQUIRED = [
    "createElement", "createTextNode", "replaceText", "isTextNode",
    "setProperty", "insertNode", "removeNode", "getParentNode",
    "getFirstChild", "getNextSibling",
];
const missing = REQUIRED.filter((name) => typeof R[name] !== "function");
check("every required RendererOptions method is present", missing.length === 0, missing.join(","));
check("createSentinel is provided", typeof R.createSentinel === "function");
check("cleanupNodes is provided", typeof R.cleanupNodes === "function");

/* ------------------------------------------------------------------ *
 * Nodes
 * ------------------------------------------------------------------ */

const el = R.createElement("panel");
check("createElement returns a node", el != null && el.kind === "element");
check("createElement keeps the tag", el.name === "panel");

const text = R.createTextNode("hello");
check("createTextNode returns a text node", R.isTextNode(text) === true);
check("isTextNode is false for an element", R.isTextNode(el) === false);

R.replaceText(text, "world");
check("replaceText updates the payload", text.data === "world");
check("replaceText updates the DOM", real(text)?.data === "world");

const sentinel = R.createSentinel();
check("createSentinel returns a marker node", sentinel != null && sentinel.kind === "comment");

/* ------------------------------------------------------------------ *
 * Properties
 * ------------------------------------------------------------------ */

R.setProperty(el, "title", "greeting");
check("setProperty stores the value", el.attributes.get("title") === "greeting");
check("setProperty writes the DOM", real(el)?.getAttribute?.("title") === "greeting");

// A numeric property must stay a number in the node set (Solid passes raw values).
R.setProperty(el, "tabindex", 3);
check("a numeric property stays a number in the node set", el.attributes.get("tabindex") === 3);

// A null value removes the attribute.
R.setProperty(el, "title", null);
check("a null property removes the attribute", el.attributes.get("title") === null);

// staticProps on createElement.
const withProps = R.createElement("div", { class: "card", "data-id": "7" });
check("createElement applies staticProps", withProps.attributes.get("class") === "card");
check("createElement applies every staticProp", withProps.attributes.get("data-id") === "7");

/* ------------------------------------------------------------------ *
 * Tree
 * ------------------------------------------------------------------ */

const root = R.createElement("root");
const a = R.createElement("a");
const b = R.createElement("b");
const c = R.createElement("c");

R.insertNode(root, a);
R.insertNode(root, b);
R.insertNode(root, c);

check("insertNode appends without an anchor",
    root.children.length === 3 && root.children[0] === a && root.children[2] === c);
check("getFirstChild", R.getFirstChild(root) === a);
check("getParentNode", R.getParentNode(a) === root);
check("getNextSibling", R.getNextSibling(a) === b);
check("getNextSibling of the last child is undefined", R.getNextSibling(c) === undefined);
check("getParentNode of a detached node is undefined", R.getParentNode(el) === undefined);

// Insert before an anchor.
const d = R.createElement("d");
R.insertNode(root, d, b);
check("insertNode places the node before the anchor",
    root.children.indexOf(d) === 1 && root.children[2] === b);

// Re-inserting must MOVE, not duplicate.
R.insertNode(root, a);
check("re-inserting moves instead of duplicating",
    root.children.length === 4 && root.children.filter((n) => n === a).length === 1);

// DOM materialisation.
check("insertNode materialises into the DOM",
    real(root)?.childNodes?.length === 4, `childNodes=${real(root)?.childNodes?.length}`);

// removeNode detaches synchronously.
R.removeNode(root, b);
check("removeNode detaches from the node set", root.children.includes(b) === false);
check("removeNode detaches from the DOM",
    !Array.from(real(root)?.childNodes ?? []).includes(real(b)));

// cleanupNodes removes several at once.
const before = root.children.length;
R.cleanupNodes(root, [a, c]);
check("cleanupNodes removes every given node", root.children.length === before - 2);

/* ------------------------------------------------------------------ *
 * Events (host glue)
 * ------------------------------------------------------------------ */

const button = R.createElement("button");
addEventListener(button, "click", () => {});
check("addEventListener registers through LUR.E", button.listeners.get("click")?.size === 1);

const handler = () => {};
addEventListener(button, "press", handler);
removeEventListener(button, "press", handler);
check("removeEventListener drops the listener", button.listeners.get("press") === undefined);

/* ------------------------------------------------------------------ *
 * Wiring to @solidjs/universal
 * ------------------------------------------------------------------ */

let received = null;
const wired = await createLureSolidRenderer((options) => {
    received = options;
    return { render: () => () => {} } as any;
});
check("createLureSolidRenderer passes the options to the factory", received === R);
check("createLureSolidRenderer returns the wired renderer", typeof wired?.render === "function");

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
