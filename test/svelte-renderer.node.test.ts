/*
 * Runtime proof: the Svelte custom renderer contract on the LUR.E node set.
 * Run: node ./scripts/run-svelte-renderer-tests.mjs
 *
 * WHY: the contract is a fixed shape (Svelte drives it). Every method must
 * behave exactly as documented — a wrong `insert`/`remove` silently corrupts
 * the tree.
 */

// LUR.E is a DOM framework, so the renderer needs a DOM. jsdom is CJS — load
// it through a dynamic import and publish the globals before importing LUR.E.
const { JSDOM } = await import("jsdom");
const dom = new JSDOM(`<!doctype html><html><head></head><body></body></html>`);
for (const key of ["window", "document", "Node", "Element", "HTMLElement", "DocumentFragment", "Text", "Comment", "Event", "CustomEvent", "MutationObserver"]) {
    (globalThis as any)[key] = (dom.window as any)[key];
}

const { default: renderer, createLureRenderer } = await import("../src/lure/svelte/renderer.ts");

const results = [];
const check = (name, ok, detail = "") => {
    results.push({ name, ok, detail });
    console.log(`${ok ? "PASS" : "FAIL"} — ${name}${detail ? ` (${detail})` : ""}`);
};

// The renderer is a plain object — `createRenderer()` returns it unchanged.
check("renderer is a plain object", typeof renderer === "object" && renderer !== null);
check("createLureRenderer returns the renderer", createLureRenderer() === renderer);

/* ------------------------------------------------------------------ *
 * Nodes
 * ------------------------------------------------------------------ */

const fragment = renderer.createFragment();
check("createFragment → fragment", renderer.getNodeType(fragment) === "fragment");

const element = renderer.createElement("panel");
check("createElement → element", renderer.getNodeType(element) === "element");
check("createElement keeps the tag name", element.name === "panel");

const text = renderer.createText("hello");
check("createText → text", renderer.getNodeType(text) === "text");
check("getText returns the payload", renderer.getText(text) === "hello");

const comment = renderer.createComment("anchor");
check("createComment → comment", renderer.getNodeType(comment) === "comment");
check("getText works for a comment", renderer.getText(comment) === "anchor");

renderer.setText(text, "world");
check("setText updates the payload", renderer.getText(text) === "world");

/* ------------------------------------------------------------------ *
 * Attributes
 * ------------------------------------------------------------------ */

renderer.setAttribute(element, "title", "greeting");
check("setAttribute stores the raw value", renderer.getAttribute(element, "title") === "greeting");
check("hasAttribute is true after set", renderer.hasAttribute(element, "title") === true);

// INVARIANT: Svelte uses hasAttribute, so an attribute may be SET and hold null.
renderer.setAttribute(element, "data-null", null);
check("hasAttribute is true for a null-valued attribute",
    renderer.hasAttribute(element, "data-null") === true);
check("getAttribute returns null for a null-valued attribute",
    renderer.getAttribute(element, "data-null") === null);

check("hasAttribute is false for an unknown attribute",
    renderer.hasAttribute(element, "missing") === false);

renderer.removeAttribute(element, "title");
check("removeAttribute clears the attribute", renderer.hasAttribute(element, "title") === false);

// A number must NOT be stringified in the node set — Svelte passes raw values.
renderer.setAttribute(element, "tabindex", 3);
check("a numeric attribute stays a number in the node set",
    renderer.getAttribute(element, "tabindex") === 3);

/* ------------------------------------------------------------------ *
 * Tree
 * ------------------------------------------------------------------ */

const root = renderer.createFragment();
const a = renderer.createElement("a");
const b = renderer.createElement("b");
const c = renderer.createElement("c");

renderer.insert(root, a, null);
renderer.insert(root, b, null);
renderer.insert(root, c, null);

check("insert appends at the end without an anchor",
    root.children.length === 3 && root.children[0] === a && root.children[2] === c);
check("getFirstChild", renderer.getFirstChild(root) === a);
check("getLastChild", renderer.getLastChild(root) === c);
check("getParent", renderer.getParent(a) === root);
check("getNextSibling", renderer.getNextSibling(a) === b);
check("getNextSibling of the last child is null", renderer.getNextSibling(c) === null);

// Insert before an anchor.
const d = renderer.createElement("d");
renderer.insert(root, d, b);
check("insert places the node before the anchor",
    root.children.indexOf(d) === 1 && root.children[2] === b);

// Moving an existing node must not duplicate it.
renderer.insert(root, a, null);
check("re-inserting moves the node instead of duplicating it",
    root.children.length === 4 && root.children.filter((n) => n === a).length === 1);

// Inserting a fragment inserts its CHILDREN and leaves the fragment empty.
const bag = renderer.createFragment();
const e1 = renderer.createElement("e1");
const e2 = renderer.createElement("e2");
renderer.insert(bag, e1, null);
renderer.insert(bag, e2, null);
const before = root.children.length;
renderer.insert(root, bag, null);
check("inserting a fragment inserts its children",
    root.children.length === before + 2 && root.children.includes(e1) && root.children.includes(e2));
check("the fragment is left empty", bag.children.length === 0);

// remove detaches synchronously.
renderer.remove(e2);
check("remove detaches the node", root.children.includes(e2) === false);
check("remove clears the parent link", renderer.getParent(e2) === null);

/* ------------------------------------------------------------------ *
 * Events
 * ------------------------------------------------------------------ */

const button = renderer.createElement("button");
renderer.addEventListener(button, "click", () => {});
check("addEventListener registers the listener",
    button.listeners.get("click")?.size === 1);

const handler = () => {};
renderer.addEventListener(button, "press", handler);
check("a second event type is tracked separately", button.listeners.get("press")?.size === 1);
renderer.removeEventListener(button, "press", handler);
check("removeEventListener drops the listener",
    button.listeners.get("press") === undefined);

/* ------------------------------------------------------------------ *
 * DOM materialisation
 * ------------------------------------------------------------------ */

// `createElement` returns a LUR.E proxy — the real node is under `.element`.
const real = (node) => node.dom?.element ?? node.dom;

const host = renderer.createElement("div");
const child = renderer.createElement("span");
renderer.insert(host, child, null);
check("insert materialises into the DOM",
    real(host)?.childNodes?.length === 1 && real(host).childNodes[0] === real(child),
    `childNodes=${real(host)?.childNodes?.length}`);

const before2 = renderer.createElement("em");
renderer.insert(host, before2, child);
check("insert before an anchor materialises in order",
    real(host)?.childNodes?.[1] === real(child),
    `order=${Array.from(real(host)?.childNodes ?? []).map((n) => n.nodeName).join(",")}`);

renderer.remove(before2);
check("remove detaches from the DOM",
    real(host)?.childNodes?.length === 1 &&
    !Array.from(real(host)?.childNodes ?? []).includes(real(before2)));

/* ------------------------------------------------------------------ *
 * Crossings
 * ------------------------------------------------------------------ */

const embedded = renderer.embed({ host: null, parent: null });
check("embed returns a container", embedded.container != null);
check("embed container is a fragment node",
    renderer.getNodeType(embedded.container) === "fragment");
check("embed returns a destroy callback", typeof embedded.destroy === "function");

let embedThrew = false;
try {
    renderer.embed({ host: {}, parent: null });
} catch {
    embedThrew = true;
}
check("embed rejects a non-DOM host", embedThrew === true);

const hosted = renderer.host({ guest: null });
check("host returns a node", hosted.node != null);
check("host returns a container", hosted.container != null);

let hostThrew = false;
try {
    renderer.host({ guest: {} });
} catch {
    hostThrew = true;
}
check("host rejects a non-DOM guest", hostThrew === true);

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
