<h1 align="center">🌀 LUR.E</h1>
<p align="center"><img src="./assets/logo/logo-0.png" width="128" alt="LUR.E"></p>

<p align="center">
  <a href="https://www.npmjs.com/package/@fest-lib/lure"><img src="https://img.shields.io/npm/v/@fest-lib/lure?style=flat-square" alt="npm"></a>
  <a href="LICENSE"><img src="https://img.shields.io/npm/l/@fest-lib/lure?style=flat-square" alt="MIT"></a>
  <a href="https://github.com/fest-live/lur.e"><img src="https://img.shields.io/github/stars/fest-live/lur.e?style=flat-square" alt="stars"></a>
</p>

`@fest-lib/lure` — level 2 reactive DOM. Binds `@fest-lib/object` refs to real nodes (`E`, `H`, `M`, `Q`, `T`, `C`, `S`), forms, overlays, and drag. Web components and CSS-in-JS (`S`) are first-class.

```text
core · dom · object · uniform
 └── fest/lure        ← you are here
      └── icon · image · veela · fl-ui
```

## Install

```bash
npm install @fest-lib/core @fest-lib/dom @fest-lib/object @fest-lib/uniform @fest-lib/lure
```

Peers: `core`, `dom`, `object`, `uniform` (`>=0.1.0`). ESM, `sideEffects: true`.

```ts
import { E, H, M, Q, T } from "@fest-lib/lure";
import { observe, iterated } from "@fest-lib/object";

const el = E("div", {
    attributes: { id: "app" },
    classList: new Set(["box"]),
    style: { padding: "8px" },
    on: { click: () => console.log("hi") }
}, ["Hello"]);
document.body.append(el as Node);
```

## Factory map

| API | Role |
| --- | --- |
| `E(tag \| node, props, children)` | create / wrap + bind |
| `H\`html\`` / `H("<div>")` | parse HTML or tagged template |
| `M(list, mapFn)` | reactive list → nodes |
| `Q(selector, root?)` | live query wrapper |
| `T(string \| ref)` | text node |
| `C(ref, factory)` | swap node when ref changes |
| `S\`css\`` | controllable stylesheet |

`H` prefixes: `attr:*` attribute · `prop:*` property · `on:*` / `@*` event · `ref` / `ref:*` assign.

```ts
const items = iterated(["A", "B"]);
const list = H`<ul>${M(items, (x) => H`<li>${x}</li>`)}</ul>`;
items.push("C"); // DOM updates
```

## Triggers & overlays

Use these instead of ad-hoc listeners:

```ts
import {
    withTriggerModifiers,
    bindOutsideDismiss,
    resolvePlacement,
    registerTransientOverlay
} from "@fest-lib/lure";
```

- **TriggerCore** — `once` / `debounce` / `prevent` / `stop` / `capture` / `passive` via `withTriggerModifiers` and `E({ on })` tuples.
- **bindOutsideDismiss** — composed path, panel roots, Escape, idempotent cleanup.
- **resolvePlacement** / `placeOverlay` — CSS-anchor with JS fallback.
- **registerTransientOverlay** — same-kind overlays close LIFO.

Forms: `formLink` / `bindForms` / `FormBinding` (`bindFormControl`, `formRef`). Mount lifecycle is opt-in (`bindWhileConnected`).

```ts
import { bindDraggable } from "@fest-lib/lure";
bindDraggable(target, () => console.log("drag end"));
```

## Also in the package

OPFS / file helpers (`pickFile`, `saveFile`, markdown asset bind), clipboard, history, scrollbar, voice input, theme / color engines. Subpath: `@fest-lib/lure/markdown-assets`. JSX: `jsxFactory` → `createElement` (`@fest-lib/lure/src/lure/node/jsx-runtime`).

## Framework compatibility

LUR.E does not publish framework globals. Importing it does **not** define
`globalThis.createElement` / `Fragment` / `render` — those belong to whichever
JSX runtime the page actually uses (React, Preact, Solid, …). The classic
transform is opt-in:

```ts
import { installJsxGlobals } from "@fest-lib/lure/src/lure/node/jsx-runtime";
installJsxGlobals(); // returns a disposer
```

The `HTMLElement.prototype` DOM patch (it lets LUR.E proxies be passed to
native DOM APIs) is **not** installed on import either — it would change every
DOM call on the page. Install it once at boot if the app uses LUR.E alone:

```ts
import { installLurDOMPatch, uninstallLurDOMPatch } from "@fest-lib/lure";
installLurDOMPatch();
```

## Astro islands

`@fest-lib/lure/astro` registers LUR.E as an Astro renderer. The DOM model is
unchanged — the renderer only serializes a LUR.E tree to HTML on the server and
mounts it in the browser.

```js
// astro.config.mjs
import { defineConfig } from "astro/config";
import lure from "@fest-lib/lure/astro";

export default defineConfig({ integrations: [lure()] });
```

```ts
// my-component.ts
import { E, H, lureComponent } from "@fest-lib/lure";

export default lureComponent((props) =>
    E("div", { attributes: { class: props.cls } }, [H("<span>hi</span>")])
);
```

```astro
---
import MyComponent from "./my-component.ts";
---
<MyComponent cls="panel" client:load />
```

## Workspace

```bash
cd modules/projects/lur.e
npm test                 # linker, interaction, placement, overlay-host, trigger-core, form-binding, astro
npm run demo
npm run build
npm run publish
```

Typedoc: `npm run docs:md`. License: [MIT](LICENSE).
