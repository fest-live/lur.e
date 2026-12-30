/*
 * Filename: Renderer.ts
 * FullPath: modules/projects/lur.e/src/design/color/Renderer.ts
 * FIND:html-in-canvas
 * TAG:html-in-canvas,dom-canvas-layers
 * WHY: HTML-in-Canvas layer host. Modern Chrome 157 API (`canvas content="drawable"`,
 *      `drawable` children, `paint` event, `drawElementImage`) with the older
 *      `layoutsubtree` / `drawElement` draft and plain-DOM fallback.
 * INVARIANT: canvas grid follows devicePixelContentBox (capped like image.ts);
 *            DOM stays the single source of layout, accessibility and pointer hit target.
 */
import { getCorrectOrientation, orientationNumberMap, whenAnyScreenChanges } from "@fest-lib/dom";

const MAX_CANVAS_DIMENSION = 4096;
const MAX_CANVAS_PIXELS = 8_388_608;

export type HtmlCanvasMode = "canvas" | "fallback";
export type HtmlCanvasOrientation = "none" | "attrs";

export type HtmlInCanvasOptions = {
    /** Stack layer name (`wallpaper`, `items`, `windows`, `top`). */
    layer?: string;
    className?: string;
    /** `attrs` keeps data-orient/orient/--orient in sync and redraws; it does not rotate content. */
    orientation?: HtmlCanvasOrientation;
    /** Initial element moved into the host (optional; host can also be used as a mount target). */
    content?: HTMLElement | null;
    /** Legacy hit-test region for the direct child; modern 2d drawElementImage updates geometry itself. */
    interactive?: boolean;
    ariaLabel?: string;
    onOrient?: (orientation: number) => void;
    /** Optional clipped underlay painter (CSS px relative to contentEl) before drawable content. */
    paintUnderlay?: (ctx: CanvasRenderingContext2D, contentEl: HTMLElement) => void;
};

export type HtmlInCanvasLayer = {
    /** Canvas in supported browsers, plain div fallback otherwise. */
    host: HTMLElement;
    canvas: HTMLCanvasElement | null;
    mode: HtmlCanvasMode;
    modern: boolean;
    setContent: (el: HTMLElement | null) => void;
    redraw: () => void;
    dispose: () => void;
};

const currentOrientNumber = (): number => {
    try {
        return orientationNumberMap?.[getCorrectOrientation()] ?? 0;
    } catch {
        return 0;
    }
};

const clampBuffer = (pxW: number, pxH: number): { width: number; height: number } => {
    let width = Math.max(1, pxW);
    let height = Math.max(1, pxH);
    const maxDim = Math.max(width, height);
    if (maxDim > MAX_CANVAS_DIMENSION) {
        const scale = MAX_CANVAS_DIMENSION / maxDim;
        width *= scale;
        height *= scale;
    }
    const pixels = width * height;
    if (pixels > MAX_CANVAS_PIXELS) {
        const scale = Math.sqrt(MAX_CANVAS_PIXELS / pixels);
        width *= scale;
        height *= scale;
    }
    return { width: Math.max(1, Math.floor(width)), height: Math.max(1, Math.floor(height)) };
};

const fitBuffer = (cssW: number, cssH: number, dpr: number): { width: number; height: number } =>
    clampBuffer(Math.round(cssW * dpr), Math.round(cssH * dpr));

const markLayer = (host: HTMLElement, mode: HtmlCanvasMode, layer?: string): void => {
    host.classList.add("u2-canvas-layer");
    if (mode === "fallback") host.classList.add("u2-fallback");
    else host.classList.add("u2-implement");
    host.dataset.domCanvasMode = mode;
    if (layer) host.dataset.domCanvasLayer = layer;
};

const supportsModern = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D | null): boolean => {
    try {
        return Boolean(
            (canvas as any).content === "drawable" &&
                ctx &&
                typeof (ctx as any).drawElementImage === "function"
        );
    } catch {
        return false;
    }
};

export const supportsHtmlInCanvas = (): boolean => {
    if (typeof document === "undefined") return false;
    try {
        const canvas = document.createElement("canvas");
        canvas.setAttribute("content", "drawable");
        if ((canvas as any).content !== "drawable") return false;
        const ctx = canvas.getContext("2d");
        return Boolean(
            ctx &&
                (typeof (ctx as any).drawElementImage === "function" ||
                    typeof (ctx as any).drawElement === "function")
        );
    } catch {
        return false;
    }
};

export const createHtmlInCanvasLayer = (options: HtmlInCanvasOptions = {}): HtmlInCanvasLayer => {
    const modernAttr = typeof document !== "undefined" ? (() => {
        try {
            const probe = document.createElement("canvas");
            probe.setAttribute("content", "drawable");
            return (probe as any).content === "drawable";
        } catch {
            return false;
        }
    })() : false;

    const canvas = document.createElement("canvas");
    if (modernAttr) canvas.setAttribute("content", "drawable");
    if (!modernAttr) {
        (canvas as any).layoutsubtree = true;
        canvas.setAttribute("layoutsubtree", "true");
    }
    const ctx = canvas.getContext("2d") as (CanvasRenderingContext2D & {
        drawElementImage?: (el: Element, dx: number, dy: number, dw?: number, dh?: number) => void;
        drawElement?: (el: Element, dx: number, dy: number, dw?: number, dh?: number) => void;
        setHitTestRegions?: (regions: Array<{ element: Element; rect: { x: number; y: number; width: number; height: number } }>) => void;
        reset?: () => void;
        clearElementGeometry?: (el: Element) => void;
    }) | null;
    const modern = supportsModern(canvas, ctx);
    if (!modern && !modernAttr) {
        (canvas as any).layoutsubtree = true;
        canvas.setAttribute("layoutsubtree", "true");
    }
    const legacy = !modern && Boolean(ctx && typeof ctx.drawElement === "function");

    if (!ctx || (!modern && !legacy)) {
        const fallback = document.createElement("div");
        if (options.className) fallback.className = options.className;
        markLayer(fallback, "fallback", options.layer);
        if (options.ariaLabel) fallback.setAttribute("aria-label", options.ariaLabel);
        if (options.content) fallback.append(options.content);
        const applyOrientFallback = (): void => {
            const orientation = currentOrientNumber();
            const value = String(orientation);
            fallback.setAttribute("data-orient", value);
            fallback.style.setProperty("--orient", value);
            options.onOrient?.(orientation);
        };
        applyOrientFallback();
        const stopOrientFallback =
            options.orientation === "attrs" ? whenAnyScreenChanges(applyOrientFallback) : null;
        return {
            host: fallback,
            canvas: null,
            mode: "fallback",
            modern: false,
            setContent: (el) => {
                if (el) fallback.replaceChildren(el);
            },
            redraw: () => undefined,
            dispose: () => {
                stopOrientFallback?.();
            },
        };
    }

    if (options.className) canvas.className = options.className;
    markLayer(canvas, "canvas", options.layer);
    canvas.setAttribute("role", "presentation");
    canvas.dataset.domCanvasModern = modern ? "1" : "0";
    if (options.ariaLabel) canvas.setAttribute("aria-label", options.ariaLabel);
    /*
     * Keep the host box-neutral: callers apply flex/layout classes to `canvas`;
     * only sizing guards live here so canvas remains a drop-in layer host.
     */
    canvas.style.setProperty("inline-size", "100%");
    canvas.style.setProperty("block-size", "100%");
    canvas.style.setProperty("min-inline-size", "0");
    canvas.style.setProperty("min-block-size", "0");
    canvas.style.setProperty("max-inline-size", "none");
    canvas.style.setProperty("max-block-size", "none");
    canvas.style.setProperty("box-sizing", "border-box");
    canvas.style.setProperty("overflow", "hidden");
    /*
     * WHY: normalize sets `:where(canvas) { font-size:0; line-height:0 }`; this canvas
     * is a layout host, so views must inherit normal typography from ui-window/body.
     */
    canvas.style.setProperty("font-size", "inherit");
    canvas.style.setProperty("line-height", "inherit");
    canvas.style.setProperty("font-family", "inherit");

    let disposed = false;
    let contentEl: HTMLElement | null = null;
    let contentObserver: MutationObserver | null = null;
    let hostObserver: MutationObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let rafId = 0;
    let lastWarned = false;

    const markDrawable = (el: HTMLElement): void => {
        if (modern) el.setAttribute("drawable", "");
    };

    const clearDrawable = (el: HTMLElement | null): void => {
        if (!el) return;
        try {
            ctx.clearElementGeometry?.(el);
        } catch {
            /* initial snapshot not recorded yet */
        }
        if (modern) el.removeAttribute("drawable");
    };

    const draw = (): void => {
        if (disposed || !contentEl || !contentEl.isConnected || !canvas.isConnected) return;
        const rect = contentEl.getBoundingClientRect();
        const cssW = contentEl.offsetWidth || rect.width || canvas.clientWidth;
        const cssH = contentEl.offsetHeight || rect.height || canvas.clientHeight;
        if (!(cssW > 0.5 && cssH > 0.5) || !(canvas.width > 0 && canvas.height > 0)) return;
        try {
            /*
             * WHY: contain-fit with uniform scale preserves the element aspect ratio
             * when the canvas box/buffer differs from the drawable subtree size.
             */
            const scale = Math.min(canvas.width / cssW, canvas.height / cssH);
            const drawW = cssW * scale;
            const drawH = cssH * scale;
            const offsetX = (canvas.width - drawW) / 2;
            const offsetY = (canvas.height - drawH) / 2;
            if (typeof ctx.reset === "function") {
                ctx.reset();
            } else {
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
            ctx.save();
            ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
            if (options.paintUnderlay) {
                try {
                    options.paintUnderlay(ctx, contentEl);
                } catch {
                    /* optional canvas backdrop underlay */
                }
            }
            if (modern) {
                ctx.drawElementImage?.(contentEl, 0, 0, cssW, cssH);
            } else {
                ctx.drawElement?.(contentEl, 0, 0, cssW, cssH);
                if (options.interactive !== false && typeof ctx.setHitTestRegions === "function") {
                    ctx.setHitTestRegions([{
                        element: contentEl,
                        rect: {
                            x: offsetX,
                            y: offsetY,
                            width: drawW,
                            height: drawH,
                        },
                    }]);
                }
            }
            ctx.restore();
        } catch (err) {
            if (!lastWarned) {
                lastWarned = true;
                console.warn("[html-in-canvas] draw failed", err);
            }
        }
    };

    const requestDraw = (): void => {
        if (disposed) return;
        if (modern) {
            try {
                (canvas as any).requestPaint?.();
            } catch {
                /* paint not ready */
            }
            return;
        }
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
            rafId = 0;
            if (!disposed) draw();
        });
    };

    const onPaint = (): void => {
        draw();
    };
    if (modern) canvas.addEventListener("paint", onPaint);

    const setContent = (el: HTMLElement | null): void => {
        if (disposed && el) return;
        if (contentEl === el) return;
        clearDrawable(contentEl);
        contentObserver?.disconnect();
        contentObserver = null;
        contentEl = el;
        if (!contentEl) return;
        markDrawable(contentEl);
        /*
         * Legacy executors repaint on a frame loop; the observer keeps the dirty
         * flag cheap without mutating DOM. Modern API dispatches `paint` itself.
         */
        if (!modern && typeof MutationObserver === "function") {
            contentObserver = new MutationObserver(() => requestDraw());
            contentObserver.observe(contentEl, {
                subtree: true,
                childList: true,
                characterData: true,
                attributes: true,
            });
        }
        requestDraw();
    };

    const adoptHostChild = (): void => {
        const first = Array.from(canvas.children).find((node): node is HTMLElement => node instanceof HTMLElement) ?? null;
        setContent(first);
    };

    if (options.content) {
        canvas.append(options.content);
        setContent(options.content);
    } else if (typeof MutationObserver === "function") {
        hostObserver = new MutationObserver(() => adoptHostChild());
        hostObserver.observe(canvas, { childList: true });
        adoptHostChild();
    }

    const updateSize = (entry?: ResizeObserverEntry): void => {
        const box = canvas.getBoundingClientRect();
        const cssW = entry?.contentRect.width || box.width || canvas.clientWidth;
        const cssH = entry?.contentRect.height || box.height || canvas.clientHeight;
        if (!(cssW > 0.5 && cssH > 0.5)) return;
        const dpr = window.devicePixelRatio || 1;
        const dpc = entry?.devicePixelContentBoxSize?.[0];
        let width: number;
        let height: number;
        if (dpc && dpc.inlineSize > 0 && dpc.blockSize > 0) {
            const fitted = clampBuffer(dpc.inlineSize, dpc.blockSize);
            width = fitted.width;
            height = fitted.height;
        } else {
            const fitted = fitBuffer(cssW, cssH, dpr);
            width = fitted.width;
            height = fitted.height;
        }
        if (canvas.width !== width) canvas.width = width;
        if (canvas.height !== height) canvas.height = height;
        requestDraw();
    };

    if (typeof ResizeObserver === "function") {
        resizeObserver = new ResizeObserver((entries) => {
            const entry = entries.find((item) => item.target === canvas) ?? entries[0];
            updateSize(entry);
        });
        try {
            resizeObserver.observe(canvas, { box: ["device-pixel-content-box"] as ResizeObserverOptions["box"] });
        } catch {
            try {
                resizeObserver.observe(canvas);
            } catch {
                /* ignore */
            }
        }
    }
    updateSize();

    if (!modern) {
        const tick = (): void => {
            rafId = 0;
            if (disposed) return;
            const visible = typeof canvas.checkVisibility === "function" ? canvas.checkVisibility() : canvas.isConnected;
            if (visible && contentEl) draw();
            if (!document.hidden) rafId = requestAnimationFrame(tick);
        };
        const onVisibility = (): void => {
            if (document.hidden) {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = 0;
            } else if (!rafId) {
                rafId = requestAnimationFrame(tick);
            }
        };
        document.addEventListener("visibilitychange", onVisibility);
        rafId = requestAnimationFrame(tick);
        // Stash cleanup via closure below.
        (canvas as HTMLElement & { __u2CanvasVisibilityCleanup?: () => void }).__u2CanvasVisibilityCleanup = () => {
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }

    const applyOrient = (): void => {
        const orientation = currentOrientNumber();
        const value = String(orientation);
        canvas.setAttribute("data-orient", value);
        canvas.setAttribute("orient", value);
        canvas.style.setProperty("--orient", value);
        if (contentEl) {
            contentEl.setAttribute("data-orient", value);
            contentEl.style.setProperty("--orient", value);
        }
        options.onOrient?.(orientation);
        requestDraw();
    };
    applyOrient();
    const stopOrient = options.orientation === "attrs" ? whenAnyScreenChanges(applyOrient) : null;

    return {
        host: canvas,
        canvas,
        mode: "canvas",
        modern,
        setContent,
        redraw: requestDraw,
        dispose: () => {
            if (disposed) return;
            disposed = true;
            stopOrient?.();
            hostObserver?.disconnect();
            contentObserver?.disconnect();
            resizeObserver?.disconnect();
            if (rafId) cancelAnimationFrame(rafId);
            rafId = 0;
            if (modern) canvas.removeEventListener("paint", onPaint);
            try {
                (canvas as HTMLElement & { __u2CanvasVisibilityCleanup?: () => void }).__u2CanvasVisibilityCleanup?.();
            } catch {
                /* ignore */
            }
            clearDrawable(contentEl);
            contentEl = null;
        },
    };
};

/**
 * Compatibility renderer: returns a canvas/layer host with an internal drawable
 * child. Prefer {@link createHtmlInCanvasLayer} for new code.
 */
export const makeRenderer = (options: HtmlInCanvasOptions = {}): HTMLElement => {
    const layer = createHtmlInCanvasLayer(options);
    if (!options.content) {
        const content = document.createElement("div");
        content.className = "u2-canvas-layer__content";
        content.style.cssText = "inline-size:100%;block-size:100%;min-inline-size:0;min-block-size:0;box-sizing:border-box;";
        layer.host.append(content);
        layer.setContent(content);
    }
    return layer.host;
};
