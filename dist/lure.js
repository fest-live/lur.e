import { $avoidTrigger as Yr, $getValue as Xe, $set as ya, MOUNTED_FS_EVENT as Ph, MOUNTED_FS_HTTP_PATH as Pu, MOUNTED_FS_WS_PATH as Mh, Promised as _h, UUIDv4 as Mu, WRef as _u, afterYield as et, bindEvent as Dl, camelToKebab as Ah, canBeInteger as Th, clamp as Fl, contextify as Ch, createMountedFsId as Ka, cvt_cs_to_os as Rh, deref as Pe, getValue as Xn, handleListeners as ga, hasSchedulerYield as Oh, hasValue as qe, inProxy as zh, isMountedFsResponse as Vi, isNotEqual as dt, isObject as ht, isObservable as Pn, isPrimitive as le, isPromise as $h, isValidObj as Nh, isValueRef as Ye, normalizePrimitive as cr, registerDiagnostics as Ih, scheduleTask as Lh, storagePathCandidates as Dh, stripStorageScopePrefix as xt, toRef as tt, unref as Fh, withCtx as Hl } from "@fest-lib/core";
import { $affected as Qa, $trigger as Ln, $triggerControl as Hh, $triggerLess as jh, DoubleWeakMap as Au, addToCallChain as be, affected as Q, booleanRef as H1, booleanRef as Kt, computed as Dn, conditional as Wh, deref as qi, iterated as Tu, numberRef as j1, numberRef as w, observe as Fe, ref as mr, safe as Bh, stringRef as we, unaffected as Uh, unwrap as Za } from "@fest-lib/object";
import { DOMMixin as hs, MOCElement as ba, RAFBehavior as Vh, ROOT as ps, addEvent as $, addEvents as Mt, addRoot as si, bbh as qh, bbw as Xh, cbh as Yh, cbw as Jh, containsOrSelf as pn, createElementVanilla as Gh, doBorderObserve as Kh, doContentObserve as Qh, fixedClientZoom as Zh, getBoundingOrientRect as Fn, getCorrectOrientation as jl, getEventTarget as ep, handleAttribute as _e, handleDataset as $i, handleHidden as Cu, handleProperty as qt, handleStyleChange as D, includeSelf as Hs, indexOf as Ru, isElement as ge, isInFocus as wa, isValidParent as te, makeRAFCycle as Ou, namedStoreMaps as tp, observeAttribute as zu, observeAttributeBySelector as rp, observeBySelector as Cn, observeContentBox as np, orientOf as Wl, orientationNumberMap as Bl, readFixedOverlayViewport as ip, reflectBehaviors as sp, reflectMixins as op, reflectStores as ap, removeEvent as Mn, removeEvents as jr, setAttributesIfNull as lp, setChecked as dr, setIdleInterval as ms, updateAllMixins as Ul, whenAnyScreenChanges as cp } from "@fest-lib/dom";
import { UX_PRELOAD_HOST_CSS as up, addAdoptedSheetToElement as js, adoptedStyleSheetsCache as fp, appear as el, applyNormalizedInlineStyle as xa, bindStyle as oi, compileInlineStyleAttribute as dp, disappear as $u, dispatchLifecycleEvent as Ws, getAdoptedStyleRule as Nu, getPadding as tl, isStyleBinding as sr, loadAsAdopted as hp, loadCachedStyles as pp, makeHostLayerOrder as mp, pruneEmptyStyleAttribute as vp, scheduleEnsureHostStyles as Bs, setProperty as _n, setStyleProperty as Yt, waitElementAnimations as Iu } from "@fest-lib/style-lib";
import { QueuedWorkerChannel as yp, createWorkerChannel as gp } from "@fest-lib/uniform";
export * from "@fest-lib/style-lib";
var bp = class {
  animations = /* @__PURE__ */ new Map();
  transitions = /* @__PURE__ */ new Map();
  setAnimation(e, t) {
    this.animations.set(e, t);
  }
  getAnimation(e) {
    return this.animations.get(e);
  }
  cancelAnimation(e) {
    const t = this.animations.get(e);
    t && (t.cancel(), this.animations.delete(e));
  }
  setTransition(e, t, r) {
    const n = `${t} ${r.duration || 200}ms ${r.easing || "ease"} ${r.delay || 0}ms`;
    this.transitions.get(t) !== n && (this.transitions.set(t, n), this.updateElementTransitions(e));
  }
  updateElementTransitions(e) {
    const t = Array.from(this.transitions.values()).join(", ");
    e.style.transition = t;
  }
  clearTransitions(e) {
    this.transitions.clear(), e.style.transition = "";
  }
  cancelAll(e) {
    const t = Array.from(this.animations.values());
    for (const r of t) r.cancel();
    this.animations.clear(), this.clearTransitions(e);
  }
  getAnimations() {
    return this.animations;
  }
}, Xi = /* @__PURE__ */ new WeakMap();
function vs(e) {
  let t = Xi.get(e);
  return t || (t = new bp(), Xi.set(e, t)), t;
}
function wp(e, t, r, n = {}) {
  if (!e || !t) return;
  const i = vs(e), s = e.style.getPropertyValue(t) || getComputedStyle(e)[t], o = Xe(r);
  if (s === o) return;
  i.cancelAnimation(t);
  const a = [{ [t]: s }, { [t]: o }], l = {
    duration: n.duration || 200,
    easing: n.easing || "ease",
    delay: n.delay || 0,
    direction: n.direction || "normal",
    iterations: n.iterations || 1,
    fill: n.fill || "forwards"
  }, c = e.animate(a, l);
  i.setAnimation(t, c), c.addEventListener("finish", () => {
    i.cancelAnimation(t), e.style.setProperty(t, o);
  });
}
function xp(e, t, r, n = {}) {
  if (!e || !t) return;
  const i = vs(e), s = Xe(r);
  i.setTransition(e, t, n), e.style.setProperty(t, s);
}
function Sp(e, t, r, n = {}) {
  if (!e || !t) return;
  const i = vs(e), s = Xe(r), o = parseFloat(e.style.getPropertyValue(t)) || parseFloat(getComputedStyle(e)[t]) || 0;
  if (Math.abs(o - s) < 0.01) return;
  i.cancelAnimation(t);
  const a = n.stiffness || 100, l = n.damping || 10, c = n.mass || 1, u = n.velocity || 0;
  let d = o, p = u, f;
  const h = () => {
    const m = (-a * (d - s) + -l * p) / c;
    p += m * 0.016, d += p * 0.016;
    const v = t.includes("scale") || t.includes("opacity") ? d.toString() : `${d}px`;
    e.style.setProperty(t, v), Math.abs(d - s) > 0.01 || Math.abs(p) > 0.01 ? f = requestAnimationFrame(h) : (e.style.setProperty(t, t.includes("scale") || t.includes("opacity") ? s.toString() : `${s}px`), i.cancelAnimation(t));
  };
  i.setAnimation(t, { cancel: () => cancelAnimationFrame(f) }), f = requestAnimationFrame(h);
}
function Sa(e, t, r = {}) {
  if (!e || !t) return;
  const n = vs(e), i = [{}, {}];
  for (const [a, l] of Object.entries(t)) {
    const c = e.style.getPropertyValue(a) || getComputedStyle(e)[a], u = Xe(l);
    i[0][a] = c, i[1][a] = u;
  }
  for (const a of Object.keys(t)) n.cancelAnimation(a);
  const s = {
    duration: r.duration || 300,
    easing: r.easing || "ease-out",
    delay: r.delay || 0,
    direction: r.direction || "normal",
    iterations: r.iterations || 1,
    fill: r.fill || "forwards"
  }, o = e.animate(i, s);
  for (const a of Object.keys(t)) n.setAnimation(a, o);
  o.addEventListener("finish", () => {
    for (const a of Object.keys(t)) {
      n.cancelAnimation(a);
      const l = Xe(t[a]);
      e.style.setProperty(a, l);
    }
  });
}
function Yn(e, t, r, n = "animate", i = {}) {
  const s = tt(e), o = tt(r);
  if (n === "morph") {
    const a = t;
    return Sa(Pe(s), a, i), Q(r, (l) => {
      Sa(Pe(s), a, i);
    });
  } else {
    const a = t, l = n === "animate" ? wp : n === "transition" ? xp : Sp;
    return l(Pe(s), a, Xe(Pe(o)), i), Q(r, (c) => {
      l(Pe(s), a, c, i);
    });
  }
}
var kp = class Lu {
  steps = [];
  addStep(t, r = {}, n = 0) {
    return this.steps.push({
      properties: t,
      options: r,
      delay: n
    }), this;
  }
  async play(t) {
    for (const r of this.steps)
      r.delay && await new Promise((n) => setTimeout(n, r.delay)), await new Promise((n) => {
        Sa(t, r.properties, {
          ...r.options,
          fill: "forwards"
        }), setTimeout(n, r.options.duration || 200);
      });
  }
  static create() {
    return new Lu();
  }
}, Ep = {
  fade: {
    duration: 200,
    easing: "ease-in-out"
  },
  bounce: {
    duration: 400,
    easing: "cubic-bezier(0.68, -0.55, 0.265, 1.55)"
  },
  elastic: {
    duration: 600,
    easing: "cubic-bezier(0.68, -0.55, 0.265, 1.55)"
  },
  slideIn: (e) => ({
    duration: 300,
    easing: "ease-out",
    transform: `translate${e === "left" || e === "right" ? "X" : "Y"}(${e === "left" || e === "up" ? "-" : ""}100%)`
  }),
  scale: {
    duration: 200,
    easing: "ease-in-out"
  }
};
function Pp(e) {
  const t = Xi.get(e);
  t && (t.cancelAll(e), Xi.delete(e));
}
function Mp(e, t = "animate", r = {}) {
  const n = typeof e == "number" ? w(e) : we(e);
  return n.$animationType = t, n.$animationOptions = r, n;
}
var _p = {
  fill: "both",
  delay: 0,
  easing: "linear",
  rangeStart: "cover 0%",
  rangeEnd: "cover 100%",
  duration: 1
}, Ap = async (e, t = {}, r) => {
  if (!e || !r) return;
  const n = r instanceof ScrollTimeline || r instanceof ViewTimeline ? r : r?.timeline;
  if (n instanceof ScrollTimeline || n instanceof ViewTimeline) return e?.animate?.(t, {
    ..._p,
    timeline: n
  });
  const i = tt(e), s = tt(r), o = ([l, c]) => {
    const u = Pe(i);
    if (u) {
      const d = Pe(s)?.value || 0, p = c;
      _n(u, l, p[0] * (1 - d) + p[1] * d);
    }
  };
  Ou();
  const a = () => Object.entries(t)?.forEach?.(o);
  return Q(r, (l) => Lh(a));
}, Us = (e, t = 100) => typeof globalThis.requestIdleCallback == "function" ? globalThis.requestIdleCallback(e, { timeout: t }) : setTimeout(() => e({
  didTimeout: !1,
  timeRemaining: () => 0
}), 0), Tp = /* @__PURE__ */ Symbol.for("lur.e@bank"), V1 = globalThis[Tp] ??= new Au(), Cp = /* @__PURE__ */ Symbol.for("lur.e@elMap"), Sr = globalThis[Cp] ??= new Au(), Rp = /* @__PURE__ */ Symbol.for("lur.e@alives"), Op = globalThis[Rp] ??= new FinalizationRegistry((e) => e?.()), Hn = /* @__PURE__ */ Symbol.for("@mapped"), zp = /* @__PURE__ */ Symbol.for("@virtual"), Vl = /* @__PURE__ */ Symbol.for("@behavior"), rl = (e) => !!e && typeof e == "object" && "ref" in e && typeof e?.unbind == "function", q1 = (e, t, r) => {
  const n = tt(e), i = t?.[0] ?? t?.name;
  if (t?.[1] ?? t?.value, r) {
    const s = Q?.(t, (o, a, l) => {
      const c = tp?.get?.(i);
      r?.([
        o,
        a,
        l
      ], [
        n,
        t,
        c?.get(Pe(n))
      ]);
    });
    be(t, Symbol.dispose, s);
  }
  return e;
}, Du = (e, t) => {
  if (rl(t)) {
    t.bind?.();
    const i = () => t.unbind?.();
    return be(e, Symbol.dispose, i), i;
  }
  const r = {
    click: t,
    input: t,
    change: t
  };
  t?.({ target: e });
  const n = ga?.(e, "addEventListener", r);
  return be(e, Symbol.dispose, n), n;
}, $p = (e, t) => {
  if (t) for (let r of t) Du(e, r);
  return e;
}, Np = (e, t, r = "value") => {
  const n = tt(e), i = tt(t), s = (a) => {
    ya(i, "value", Pe(n)?.[r ?? "value"] ?? Xe(Pe(i)));
  }, o = {
    click: s,
    input: s,
    change: s
  };
  return s?.({ target: e }), ga?.(e, "addEventListener", o), ya(i, "value", e?.[r ?? "value"] ?? Xe(Pe(t))), () => ga?.(e, "removeEventListener", o);
}, Ip = (e, t, r = "") => {
  tt(e);
  const n = tt(t), i = Ah(r);
  return zu(e, i, (o) => {
    if (o.type == "attributes" && o.attributeName == i) {
      const a = o?.target?.getAttribute?.(o.attributeName), l = Pe(n), c = Xe(l);
      dt(o.oldValue, a) && l != null && (typeof l == "object" || typeof l == "function") && (dt(c, a) || c == null) && ya(l, "value", a);
    }
  });
}, Lp = (e, t, r) => {
  const n = Sr.get([e, t]);
  if (n) {
    const i = n[r]?.[1];
    delete n[r], i?.();
  }
}, Dp = (e, t, r, n) => {
  const i = Sr.getOrInsertComputed([e, t], () => ({}));
  return i?.[r]?.[1]?.(), i[r] = n, !0;
}, X1 = (e, t) => Sr.has([e, t]), Jn = (e, t, r, n, i, s) => {
  const o = rl(t) ? t : null;
  o && (o.bind?.(), t = o.ref);
  const a = tt(e);
  if (e = Pe(a), !e || !(e instanceof Node || e?.element instanceof Node)) return;
  let l;
  l && l?.abort?.(), l = new AbortController();
  const c = tt(t);
  n?.(e, r, t);
  const u = Q?.([t, "value"], (f, h, m) => {
    const v = Pe(c), b = Pe(i), k = Pe(a), x = Xe(v) ?? Xe(f);
    (!b || b?.[r] == v) && (typeof v?.[Vl] == "function" ? v?.[Vl]?.((_ = f) => n(k, r, x), [
      f,
      r,
      m
    ], [
      l?.signal,
      r,
      a
    ]) : n(k, r, x));
  });
  let d = null;
  typeof s == "boolean" && s && (n == _e && (d = Ip(e, t, r)), n == qt && (d = Np(e, t, r))), typeof s == "function" && (d = s(e, r, t));
  const p = () => {
    d?.disconnect?.(), d != null && typeof d == "function" && d?.(), o?.unbind?.(), u?.(), l?.abort?.(), Lp?.(e, n, r);
  };
  if (be(t, Symbol.dispose, p), Op.register(e, p), !Dp(e, n, r, [t, p])) return p;
}, ai = (e, t) => {
  const r = 'input:where([type="text"], [type="number"], [type="range"])', n = Hs(e, "input"), i = n?.name || e?.dataset?.name || "";
  if (t?.[i] != null || i in t) {
    if (t && n?.matches?.(r) && n.value != t[i] && Yr(t, () => {
      n.value = t[i], n.dispatchEvent(new Event("change", {
        bubbles: !0,
        cancelable: !0
      }));
    }, i), t) {
      const o = Hs(e, `input:where([type="radio"][name="${i}"][value="${t?.[i]}"])`);
      t && o && t[i] == o.value && !o.checked && Yr(t, () => {
        dr(o, t[i]);
      }, i);
    }
    const s = Hs(e, 'input:where([type="checkbox"])');
    t && s && t[i] != s.checked && Yr(t, () => {
      dr(s, t[i]);
    }, i);
  }
}, C = (e, t, r, n, i, s) => (n(e, t, rl(r) ? r.ref : r), Jn(e, r, t, n, i, s)), Y1 = (e = document.documentElement, t = ".u2-input", r = {}) => {
  r ??= Fe({});
  const n = new WeakRef(r), i = (c) => {
    const u = Pe(n);
    if (!u) return;
    const d = ep(c) ?? c?.target, p = d?.matches?.("input") ? d : d?.querySelector?.("input"), f = (d?.matches?.(t) ? d : p?.closest?.(t)) ?? p, h = p?.name || f?.name || f?.dataset?.name;
    if (u?.[h] != null || h in u) {
      if (p?.matches?.('input:where([type="text"], [type="number"], [type="range"])')) {
        const m = p.valueAsNumber != null && !isNaN(p.valueAsNumber) ? p.valueAsNumber : p.value;
        u[h] != m && (u[h] = m);
      }
      p?.matches?.('input[type="radio"]') && u[h] != p?.value && p?.checked && (u[h] = p.value), p?.matches?.('input[type="checkbox"]') && u[h] != p?.checked && (u[h] = p.checked);
    }
  }, s = () => Us(() => e.querySelectorAll(t).forEach((c) => ai(c, r)), 100), o = Cn(e, t, (c) => c.addedNodes.forEach((u) => Us(() => ai(r, u), 100))), a = Q?.(r, (c, u) => e.querySelectorAll(t).forEach((d) => ai(d, r)));
  Us(() => e.querySelectorAll(t).forEach((c) => ai(c, r)), 100), e.addEventListener("input", i), e.addEventListener("change", i), e.addEventListener("u2-appear", s);
  const l = new WeakRef(e);
  return be(r, Symbol.dispose, () => {
    const c = Pe(l);
    c?.removeEventListener?.("input", i), c?.removeEventListener?.("change", i), c?.removeEventListener?.("u2-appear", s), o?.disconnect?.(), a?.(), Uh(r);
  }), r;
}, Qe = (e, t, r, n = {}) => Yn(e, t, r, "animate", n), Et = (e, t, r, n = {}) => Yn(e, t, r, "transition", n), Ut = (e, t, r, n = {}) => Yn(e, t, r, "spring", n), Fp = (e, t, r = {}) => Yn(e, "", t, "morph", r), J1 = Mp, G1 = () => kp.create(), K1 = Pp, Q1 = (e, t, r, n = "instant", i = {}) => n === "instant" ? C(e, t, r, D) : (n === "animate" ? Qe : n === "transition" ? Et : Ut)(e, t, r, i), Z1 = (e, t) => {
  const r = [];
  return t.forEach((n, i) => {
    const s = n.delay || i * 50, o = {
      ...n.options,
      delay: (n.options?.delay || 0) + s
    }, a = Yn(e, n.property, n.value, n.animationType || "animate", o);
    r.push(a);
  }), () => r.forEach((n) => n?.());
}, ex = {
  fade: (e, t, r = 200) => Qe(e, "opacity", t, {
    duration: r,
    easing: "ease-in-out"
  }),
  slideX: (e, t, r = 300) => Qe(e, "transform", t, {
    duration: r,
    easing: "ease-out"
  }),
  slideY: (e, t, r = 300) => Qe(e, "transform", t, {
    duration: r,
    easing: "ease-out"
  }),
  scale: (e, t, r = 200) => Qe(e, "transform", t, {
    duration: r,
    easing: "ease-in-out"
  }),
  color: (e, t, r = 300) => Et(e, "color", t, {
    duration: r,
    easing: "ease-in-out"
  }),
  backgroundColor: (e, t, r = 300) => Et(e, "background-color", t, {
    duration: r,
    easing: "ease-in-out"
  }),
  bounce: (e, t, r) => Ut(e, t, r, {
    stiffness: 200,
    damping: 15
  }),
  elastic: (e, t, r) => Qe(e, t, r, Ep.elastic)
}, tx = (e, t, r) => {
  const n = tt(e), i = tt(t);
  let s = [];
  const o = (l) => {
    s.forEach((u) => u?.()), s = [];
    const c = l ? r.true : r.false;
    c && c.forEach((u) => {
      const d = Qe(Pe(n), u.property, u.value, u.options);
      s.push(d);
    });
  };
  o(Xe(Pe(i)));
  const a = Q(t, (l) => {
    o(!!l);
  });
  return () => {
    s.forEach((l) => l?.()), a?.();
  };
}, li = (e) => typeof e == "number" && Number.isFinite(e) ? `${e}px` : e, Hp = (e, t) => {
  if (!e) return () => {
  };
  const r = [C(e, "--client-x", li(t?.[0]), D), C(e, "--client-y", li(t?.[1]), D)];
  return t?.[2] != null && r.push(C(e, "--anchor-width", li(t?.[2]), D)), t?.[3] != null && r.push(C(e, "--anchor-height", li(t?.[3]), D)), () => r?.forEach?.((n) => n?.());
}, Fu = (e, t) => {
  if (!e) return () => {
  };
  let r = null, n = !1;
  const i = () => {
    if (!n) {
      if (!e.isConnected) {
        r && (r(), r = null);
        return;
      }
      if (!r) {
        const c = t();
        r = typeof c == "function" ? c : null;
      }
    }
  }, s = typeof document < "u" ? document.documentElement : null, o = e?.element ?? e, a = o instanceof Node ? o : null;
  if (!a) return () => {
  };
  const l = typeof MutationObserver < "u" && s ? new MutationObserver((c) => {
    for (const u of c) {
      const d = u.target;
      if (d === a || d instanceof Node && d.contains(a)) {
        i();
        return;
      }
      const p = [...Array.from(u?.addedNodes || []), ...Array.from(u?.removedNodes || [])];
      for (const f of p) if (f === a || f instanceof Node && f.contains(a)) {
        i();
        return;
      }
    }
  }) : null;
  return l && s && l.observe(s, {
    childList: !0,
    subtree: !0
  }), et(() => i()), () => {
    n = !0, l?.disconnect?.(), r?.(), r = null;
  };
}, Yi = {
  enabled: !1,
  host: null,
  zIndex: 2147483647
}, rx = (e) => {
  Object.assign(Yi, e);
}, ql = (e) => e === !0 || e != null && typeof e == "object" || Yi.enabled, jp = "data-lure-exit-layer", Wp = "data-exit-ghost", gr = null, Bp = (e = {}) => {
  const t = e.host ?? Yi.host;
  if (t) return t;
  const r = typeof document < "u" ? document : null;
  return r?.body ? (gr?.isConnected || (gr = r.createElement("div"), gr.setAttribute(jp, ""), gr.setAttribute("aria-hidden", "true"), Object.assign(gr.style, {
    position: "fixed",
    left: "0px",
    top: "0px",
    width: "0px",
    height: "0px",
    margin: "0px",
    padding: "0px",
    border: "none",
    overflow: "visible",
    pointerEvents: "none",
    zIndex: String(e.zIndex ?? Yi.zIndex)
  }), r.body.appendChild(gr)), gr) : null;
}, Up = (e) => {
  if (!e?.isConnected) return !0;
  const t = e;
  if (typeof t.checkVisibility != "function") {
    try {
      const n = getComputedStyle(e);
      if (n.display === "none" || n.visibility === "hidden" || n.visibility === "collapse") return !0;
    } catch {
    }
    return !1;
  }
  if (!t.checkVisibility({
    checkVisibilityCSS: !0,
    checkOpacity: !0,
    contentVisibilityAuto: !0,
    visibilityProperty: !0,
    opacityProperty: !0
  }) || e.getClientRects().length === 0) return !0;
  const r = typeof document < "u" ? document : null;
  if (r && typeof r.elementsFromPoint == "function") {
    const n = e.getBoundingClientRect();
    if (n.width > 0 && n.height > 0) {
      const i = r.elementsFromPoint(n.left + n.width / 2, n.top + n.height / 2)?.[0];
      if (i && i !== e && !e.contains(i)) return !0;
    }
  }
  return !1;
}, Vp = () => new Promise((e) => {
  (globalThis.requestAnimationFrame ?? ((t) => setTimeout(() => t(0), 0)))(() => e());
}), qp = (e, t) => {
  try {
    const r = getComputedStyle(e);
    for (let n = 0; n < r.length; n++) {
      const i = r[n], s = r.getPropertyValue(i);
      s && e.style.setProperty(i, s, r.getPropertyPriority(i));
    }
  } catch {
  }
  Object.assign(e.style, {
    position: "fixed",
    left: `${t.left}px`,
    top: `${t.top}px`,
    right: "auto",
    bottom: "auto",
    inset: "auto",
    width: `${t.width}px`,
    height: `${t.height}px`,
    margin: "0px",
    transform: "none",
    boxSizing: "border-box",
    pointerEvents: "none"
  });
}, Xp = async (e, t, r, n = {}) => {
  if (await Vp(), e.parentNode !== t) return "kept";
  const i = Bp(n);
  if (!i)
    return e.remove(), "removed";
  qp(e, e.getBoundingClientRect()), e.setAttribute(Wp, ""), i.appendChild(e);
  try {
    await $u(e, r ?? null), await Iu(e);
  } catch (s) {
    console?.warn?.(s);
  } finally {
    e.remove();
  }
  return "removed";
}, Hu = (e = null, t, r = !0, n) => {
  const i = [], s = () => {
    const a = i.splice(0, i.length);
    for (const [l, c] of a) l?.(...c, n);
  };
  return (a, l, c, u, d = null) => {
    const p = te(d) ?? te(e), f = me(a, t, l, p), h = me(c, t, l, p);
    let m = f?.parentElement ?? h?.parentElement, v = te(m) ?? p;
    if (!v) return;
    e != v && (e = v);
    const b = Ru(v, h);
    if (([
      "add",
      "set",
      "delete"
    ].indexOf(u || "") >= 0 || !u) && (f == null && h != null || u == "delete" ? i?.push?.([It, [
      v,
      h,
      null,
      b >= 0 ? b : l
    ]]) : f != null && h == null || u == "add" ? i?.push?.([jn, [
      v,
      f,
      null,
      l
    ]]) : (f != null && h != null || u == "set") && i?.push?.([fm, [
      v,
      f,
      null,
      b >= 0 ? b : l,
      h
    ]])), u && u != "get" && [
      "add",
      "set",
      "delete"
    ].indexOf(u) >= 0 || !u && !r) return s?.();
  };
}, Yp = (e) => ((e instanceof Map || e instanceof Set) && (e = Array.from(e?.values?.())), e), Jp = async (e, t = [], r) => {
  if (!t || !e) return e;
  r = (t?.[Hn] ? t?.mapper : r) ?? r, t = (t?.[Hn] ? t?.children : t) ?? t;
  const n = Array.from(t?.keys?.() || []), i = Yp(t)?.map?.((s, o) => me(s, r, n?.[o] ?? o, e));
  return await dm(e, i), await Promise.all((i ?? []).map((s) => jn(e, s))), e;
}, Gp = /* @__PURE__ */ Symbol.for("lure.existsQueries"), Jr = globalThis[Gp] = /* @__PURE__ */ new WeakMap(), Kp = /* @__PURE__ */ Symbol.for("lure.alreadyUsed"), Xl = globalThis[Kp] = /* @__PURE__ */ new WeakMap(), bt = (e) => typeof e == "string" && e.trim().length > 0, ci = (e, t) => {
  if (!bt(t) || typeof e?.matches != "function") return !bt(t) && !!e;
  try {
    return !!e?.matches?.(t.trim());
  } catch {
    return !1;
  }
}, ka = {
  logAll(e) {
    return () => console.log("attributes:", [...e?.attributes].map((t) => ({
      name: t.name,
      value: t.value
    })));
  },
  append(e) {
    return (...t) => t?.forEach?.((r) => jn(e, r, null, -1));
  },
  appendChildren(e) {
    return (...t) => t?.forEach?.((r) => jn(e, r, null, -1));
  },
  removeChildren(e) {
    return (...t) => t?.forEach?.((r) => It(e, r, null, -1));
  },
  removeChild(e) {
    return (t) => It(e, t, null, -1);
  },
  replaceChild(e) {
    return (t, r) => Ki(e, t, r);
  },
  remove(e) {
    return () => It(e?.parentNode, e, null, -1);
  },
  replace(e) {
    return (t) => Ki(e?.parentNode, e, t);
  },
  current(e) {
    return e;
  }
}, Qp = 0;
function ju(e) {
  if (typeof e != "string") throw new TypeError("Pseudo-element type must be a string");
  let t = e.trim();
  if ((t === ":before" || t === ":after") && (t = `:${t}`), !/^::[-_a-zA-Z][-\w]*(?:\((?:[^()"']|"(?:\\.|[^"])*"|'(?:\\.|[^'])*')*\))?$/u.test(t)) throw new TypeError(`Invalid pseudo-element selector: ${t}`);
  return t;
}
function Zp(e) {
  const t = e.getRootNode?.();
  return typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t : e.ownerDocument?.documentElement ?? document.documentElement;
}
function Wu(e, t, r = null) {
  const n = new tm(e, t, r), i = new Proxy(/* @__PURE__ */ Object.create(null), n);
  return n.self = i, i;
}
var em = (e) => (typeof e == "object" || typeof e == "function") && e != null, tm = class {
  resolveOrigin;
  types;
  pseudoParent;
  self;
  token = `ux-pseudo-${(++Qp).toString(36)}`;
  children = /* @__PURE__ */ new Map();
  attachedElement = null;
  styleActivated = !1;
  constructor(e, t, r) {
    this.resolveOrigin = e, this.types = t, this.pseudoParent = r;
  }
  get suffix() {
    return this.types.join("");
  }
  get localType() {
    return this.types[this.types.length - 1];
  }
  resolveElement() {
    const e = this.resolveOrigin();
    return this.styleActivated && e !== this.attachedElement ? (this.attachedElement?.classList?.remove?.(this.token), e?.classList?.add?.(this.token), this.attachedElement = e) : this.styleActivated && e && !e.classList.contains(this.token) && e.classList.add(this.token), e;
  }
  activateStyleTarget() {
    return this.styleActivated = !0, this.resolveElement();
  }
  getSelector() {
    return this.activateStyleTarget() ? `.${this.token}${this.suffix}` : null;
  }
  getRule() {
    const e = this.activateStyleTarget();
    if (!e) return;
    const t = `.${this.token}${this.suffix}`, r = Zp(e);
    return Nu(t, "ux-query-pseudo", r);
  }
  getStyle() {
    return this.getRule()?.style;
  }
  getComputedStyle() {
    const e = this.resolveElement();
    if (e)
      return (e.ownerDocument?.defaultView ?? window).getComputedStyle(e, this.suffix);
  }
  getNativePseudo() {
    let e = this.resolveElement();
    if (!e) return null;
    for (const t of this.types)
      if (typeof e?.pseudo != "function" || (e = e.pseudo(t), !e)) return null;
    return e;
  }
  getChild(e) {
    const t = ju(e), r = this.children.get(t);
    if (r) return r;
    const n = Wu(this.resolveOrigin, [...this.types, t], this.self);
    return em(t) && this.children.set(t, n), n;
  }
  get(e, t) {
    switch (t) {
      case "type":
        return this.localType;
      case "element":
        return this.resolveElement();
      case "parent":
        return this.pseudoParent ?? this.resolveElement();
      case "native":
        return this.getNativePseudo();
      case "selector":
        return this.getSelector();
      case "style":
        return this.getStyle();
      case "attributeStyleMap": {
        const n = this.getRule();
        return n?.styleMap ?? n?.attributeStyleMap;
      }
      case "computedStyle":
        return this.getComputedStyle();
      case "getComputedStyle":
        return () => this.getComputedStyle();
      case "pseudo":
        return (n) => this.getChild(n);
      case "addEventListener":
        return (...n) => {
          const i = this.getNativePseudo();
          if (typeof i?.addEventListener != "function") throw new DOMException("CSSPseudoElement events are not supported by this browser", "NotSupportedError");
          return i.addEventListener(...n);
        };
      case "removeEventListener":
        return (...n) => {
          const i = this.getNativePseudo();
          if (typeof i?.removeEventListener == "function")
            return i.removeEventListener(...n);
        };
      case "dispose":
        return () => {
          this.attachedElement?.classList?.remove?.(this.token), this.attachedElement = null, this.styleActivated = !1;
        };
      case Symbol.toStringTag:
        return "CSSPseudoElement";
      case Symbol.toPrimitive:
        return () => this.getSelector() ?? this.suffix;
    }
    const r = this.getNativePseudo();
    if (r && t in r) {
      const n = r[t];
      return typeof n == "function" ? n.bind(r) : n;
    }
    if (typeof t == "string") {
      const n = this.getStyle();
      if (n && (t.startsWith("--") || t in n)) return n[t];
    }
  }
  set(e, t, r) {
    if (typeof t != "string") return !1;
    const n = this.getStyle();
    return n ? t === "cssText" ? (n.cssText = String(r ?? ""), !0) : t.startsWith("--") ? (n.setProperty(t, String(r ?? "")), !0) : t in n ? (n[t] = r == null ? "" : String(r), !0) : !1 : !1;
  }
  has(e, t) {
    if (t === "type" || t === "element" || t === "parent" || t === "native" || t === "selector" || t === "style" || t === "computedStyle" || t === "attributeStyleMap" || t === "getComputedStyle" || t === "pseudo") return !0;
    const r = this.getNativePseudo();
    if (r && t in r) return !0;
    if (typeof t == "string") {
      const n = this.getStyle();
      return !!n && (t.startsWith("--") || t in n);
    }
    return !1;
  }
  deleteProperty(e, t) {
    if (typeof t != "string") return !1;
    const r = this.getStyle();
    return r ? t.startsWith("--") ? (r.removeProperty(t), !0) : t in r ? (r[t] = "", !0) : !1 : !1;
  }
}, rm = class {
  target;
  currentTarget;
  selector;
  eventName;
  callback;
  constructor(e, t, r, n, i) {
    this.target = e, this.currentTarget = t, this.selector = r, this.eventName = n, this.callback = i;
  }
  get(e, t, r) {
    return t === "currentTarget" ? bt(this.selector) ? ba(this.target, this.selector.trim()) ?? this.currentTarget ?? this.target : this.selector != null && typeof this.selector != "string" ? this.currentTarget ?? this.selector : this.currentTarget ?? this.target : typeof e?.[t] == "function" ? e?.[t]?.bind?.(e) : Reflect.get(e, t, r);
  }
  set(e, t, r) {
    return Reflect.set(e, t, r);
  }
  has(e, t) {
    return Reflect.has(e, t);
  }
  deleteProperty(e, t) {
    return Reflect.deleteProperty(e, t);
  }
  ownKeys(e) {
    return Reflect.ownKeys(e);
  }
  defineProperty(e, t, r) {
    return Reflect.defineProperty(e, t, r);
  }
  apply(e, t, r) {
    return Reflect.apply(e, t, r);
  }
  construct(e, t) {
    return Reflect.construct(e, t);
  }
  getPrototypeOf(e) {
    return Reflect.getPrototypeOf(e);
  }
  setPrototypeOf(e, t) {
    return Reflect.setPrototypeOf(e, t);
  }
  isExtensible(e) {
    return Reflect.isExtensible(e);
  }
  preventExtensions(e) {
    return Reflect.preventExtensions(e);
  }
  getOwnPropertyDescriptor(e, t) {
    return Reflect.getOwnPropertyDescriptor(e, t);
  }
}, mn = (e) => typeof e == "string" ? /(^|[\s>+~(,])(input|select|textarea)\b|:checked|\[type=/.test(e) : !!e?.matches?.("input, select, textarea"), nm = (e, t) => {
  const r = Promise.withResolvers(), n = Cn(e, t, (i) => {
    const s = Array.from(i.addedNodes || [])?.[0];
    s != null && (s?.parentNode ?? s?.host ?? s?.getRootNode?.()) && (r.resolve(s), n?.disconnect?.());
  });
  return r.promise;
}, Vs = class {
  direction = "children";
  selector;
  index = 0;
  _pseudoMap = /* @__PURE__ */ new Map();
  _observeMap = /* @__PURE__ */ new WeakMap();
  _callbackMap = /* @__PURE__ */ new WeakMap();
  _eventMap = /* @__PURE__ */ new WeakMap();
  _freshSelected(e) {
    const t = this._getSelected(e);
    if (t) return t?.element ?? t;
    const r = this._getArray(e)[this.index];
    return r?.element ?? r;
  }
  _readInputState(e) {
    const t = this._freshSelected(e);
    return {
      node: t,
      value: t?.value,
      checked: t?.checked,
      valueAsNumber: t?.valueAsNumber
    };
  }
  _subscribeInput(e, t) {
    const r = e?.self ?? e;
    let n = this._readInputState(e);
    const i = () => {
      const o = this._readInputState(e);
      Object.is(o.value, n.value) || t?.(o.value, "value", n.value), Object.is(o.checked, n.checked) || t?.(o.checked, "checked", n.checked), Object.is(o.valueAsNumber, n.valueAsNumber) || t?.(o.valueAsNumber, "valueAsNumber", n.valueAsNumber), n = o;
    }, s = {
      passive: !0,
      capture: !0
    };
    return r?.addEventListener?.("input", i, s), r?.addEventListener?.("change", i, s), () => {
      r?.removeEventListener?.("input", i, s), r?.removeEventListener?.("change", i, s);
    };
  }
  constructor(e = null, t = 0, r = "children") {
    if (this.index = t, typeof e == "string") {
      const n = e.trim();
      this.selector = n.length > 0 ? n : null;
    } else this.selector = e ?? null;
    this.direction = r;
  }
  get selectorElement() {
    return typeof this.selector == "string" ? null : this.selector;
  }
  _resolveSelectedElement(e) {
    const t = this._getArray(e), r = t.length > 0 ? t[this.index] : this._getSelected(e), n = r?.element ?? r;
    return n instanceof Element ? n : null;
  }
  _getPseudo(e, t) {
    const r = ju(t), n = this._pseudoMap.get(r);
    if (n) return n;
    const i = Wu(() => this._resolveSelectedElement(e), [r], null);
    return this._pseudoMap.set(r, i), i;
  }
  _observeDOMChange(e, t, r) {
    return typeof t == "string" ? Cn(e, t, r) : null;
  }
  _observeAttributes(e, t, r) {
    return typeof this.selector == "string" ? rp(e, this.selector, t, r) : zu(e ?? this.selector, t, r);
  }
  _getArrayPrimary(e) {
    if (typeof e == "function" && (e = this.selector || e?.(this.selector)), !this.selector) return [e];
    if (typeof this.selector == "string") {
      const t = typeof e?.matches == "function" && e?.element != null && ci(e, this.selector) ? [e] : [];
      if (this.direction == "children") {
        let r = typeof e?.querySelectorAll == "function" && e?.element != null && bt(this.selector) ? [...e?.querySelectorAll?.(this.selector.trim())] : [];
        return typeof r?.then == "function" ? r : r?.length >= 1 ? [...r] : t;
      } else if (this.direction == "parent") {
        const r = bt(this.selector) ? e?.closest?.(this.selector.trim()) : null;
        return r ? [r] : t;
      }
      return t;
    }
    return Array.isArray(this.selector) ? this.selector : [this.selector];
  }
  _getArray(e) {
    const t = e?.self ?? e;
    return this._observeMap.getOrInsertComputed(t, () => {
      const r = this._getArrayPrimary(t);
      let n = Fe(Array.isArray(r) ? r : [this._getSelected(t)]);
      return this.direction == "children" && Cn(t, typeof this.selector == "string" ? this.selector : void 0, (i, s) => {
        (i?.addedNodes?.length > 0 || i?.removedNodes?.length > 0) && (i?.removedNodes?.forEach((o) => {
          const a = n.indexOf(o?.element ?? o);
          a > -1 && n.splice(a, 1);
        }), i?.addedNodes?.forEach((o) => {
          (o?.element ?? o) && !n?.includes?.(o?.element ?? o) && n?.push?.(o?.element ?? o);
        }));
      }), n;
    });
  }
  _getSelected(e) {
    const t = e?.self ?? e, r = this._selector(e);
    if (bt(r)) {
      if (this.direction == "children") {
        let n = ci(t, r) ? t : t?.querySelector?.(r.trim());
        n == null && (n = _h(nm(e, r?.trim?.())));
      }
      if (this.direction == "parent") return ci(t, r) ? t : t?.closest?.(r.trim());
    }
    return t == (r?.element ?? r) ? r?.element ?? r : null;
  }
  _redirectToBubble(e) {
    return typeof this._selector() == "string" && {
      pointerenter: "pointerover",
      pointerleave: "pointerout",
      mouseenter: "mouseover",
      mouseleave: "mouseout",
      focus: "focusin",
      blur: "focusout"
    }[e] || e;
  }
  _addEventListener(e, t, r, n) {
    const i = this._selector(e);
    if (i == null || typeof i != "string")
      return (e?.self ?? e)?.addEventListener?.(t, r, n), this._callbackMap.set(r, {
        wrap: r,
        option: n
      }), r;
    const s = bt(i) ? i.trim() : null, o = (d) => {
      const p = new Proxy(d, new rm(d?.target ?? e, d?.currentTarget ?? e, s, t, r));
      return r?.call?.(d?.target ?? e, p), p;
    };
    this._callbackMap.set(r, {
      wrap: o,
      option: n
    });
    const a = this._redirectToBubble(t), l = e?.self ?? e, c = (d) => {
      const p = this._selector(e), f = bt(p) ? p.trim() : typeof p == "string" ? null : p, h = d?.currentTarget ?? l;
      let m = null;
      if (d?.composedPath && typeof d.composedPath == "function") {
        let v = d.composedPath() ?? [d?.target ?? d?.currentTarget];
        v?.length < 1 && (v = [d?.target ?? d?.currentTarget]);
        for (const b of v) if (b instanceof HTMLElement || b instanceof Element) {
          const k = b?.element ?? b, x = t || d?.type;
          if (x == "pointerenter" || x == "pointerleave" || x == "mouseenter" || x == "mouseleave" || x == "focus" || x == "blur") {
            if (bt(f) && ci(k, f)) {
              m = k;
              break;
            } else if (f != null && typeof f != "string" && pn(f, k, d)) {
              m = k;
              break;
            } else if (f == null || typeof f == "string" && !bt(f)) {
              m = k;
              break;
            }
          } else if (bt(f)) {
            if (ba(k, f, d)) {
              m = k;
              break;
            }
          } else if (f != null && typeof f != "string") {
            if (pn(f, k, d)) {
              m = k;
              break;
            }
          } else {
            m = k;
            break;
          }
        }
      }
      m || (m = d?.target ?? this._getSelected(e) ?? h, m = m?.element ?? m), bt(f) ? pn(h, ba(m, f, d), d) && this._callbackMap.get(r)?.wrap?.call?.(m, d) : f == null || typeof f == "string" ? this._callbackMap.get(r)?.wrap?.call?.(m, d) : pn(h, f, d) && pn(f, m, d) && this._callbackMap.get(r)?.wrap?.call?.(m, d);
    };
    l?.addEventListener?.(a, c, n);
    const u = this._eventMap.getOrInsert(l, /* @__PURE__ */ new Map()).getOrInsert(a, /* @__PURE__ */ new WeakMap());
    return u.set(r, {
      wrap: c,
      option: n
    }), u.set(o, {
      wrap: c,
      option: n
    }), c;
  }
  _removeEventListener(e, t, r, n) {
    r = this._callbackMap.get(r)?.wrap ?? r, n = this._callbackMap.get(r)?.option ?? n;
    const i = this._selector(e);
    if (typeof i != "string")
      return i?.removeEventListener?.(t, r, n), r;
    const s = e?.self ?? e, o = this._redirectToBubble(t), a = this._eventMap.get(s);
    if (!a) return;
    const l = a.get(o)?.get?.(r);
    s?.removeEventListener?.(o, l?.wrap ?? r, n ?? l?.option ?? {}), l?.size != null && l?.size == 0 && a?.delete?.(o), a?.size == 0 && this._eventMap.delete(s);
  }
  _selector(e) {
    return typeof this.selector == "string" && typeof e?.selector == "string" ? ((e?.selector || "") + " " + this.selector).trim?.() : this.selector;
  }
  get(e, t, r) {
    const n = this._getArray(e), i = n?.length > 0 ? n?.[this.index] : this._getSelected(e);
    if (t === "pseudo") return (o) => this._getPseudo(e, o);
    if (t == "then" || t == "catch" || t == "finally") return i?.[t]?.bind?.(i);
    if (t in ka) return ka?.[t]?.(i);
    if (t == "length" && n?.length != null) return n?.length;
    if (t == "_updateSelector") return (o) => this.selector = o || this.selector;
    if (["style", "attributeStyleMap"].indexOf(t) >= 0) {
      const o = e?.self ?? e, a = this._selector(e), l = typeof a == "string" ? Nu(a, "ux-query", o) : i;
      return t == "attributeStyleMap" ? l?.styleMap ?? l?.attributeStyleMap : l?.[t];
    }
    if (t == "querySelectorAll") return (o) => {
      const a = this._selector(e), l = [typeof a == "string" ? a : "", typeof o == "string" ? o : ""].map((u) => u.trim()).filter(Boolean).join(" ").trim();
      let c = Fe([]);
      if (typeof a == "string") c = Fe([...e?.querySelectorAll?.(l) ?? []].map((u) => u?.element ?? u));
      else {
        const u = (typeof o == "string" ? o : "").trim();
        c = Fe([...(a ?? e)?.querySelectorAll?.(u) ?? []].map((d) => d?.element ?? d));
      }
      return l && Cn(e, l, (u, d) => {
        (u?.addedNodes?.length > 0 || u?.removedNodes?.length > 0) && (u?.removedNodes?.forEach((p) => {
          const f = c?.findIndex?.((h) => (h?.element ?? h) == (p?.element ?? p));
          f > -1 && c?.splice?.(f, 1);
        }), u?.addedNodes?.forEach((p) => {
          (p?.element ?? p) && !c?.includes?.(p?.element ?? p) && c?.push?.(p?.element ?? p);
        }));
      }), c;
    };
    if (t == "querySelector") return (o) => {
      const a = this._selector(e);
      return typeof a == "string" ? $e(((a ?? "") + " " + (o ?? "")).trim?.(), e, 0, this.direction == "children" ? "children" : "parent") : $e((o ?? "")?.trim?.(), e, 0, this.direction == "children" ? "children" : "parent");
    };
    if (t == "self") return e?.self ?? e;
    if (t == "selector") return this._selector(e);
    if (t == "observeAttr") return (o, a) => this._observeAttributes(e, o, a);
    if (t == "DOMChange") return (o) => this._observeDOMChange(e, this.selector, o);
    if (t == "addEventListener") return (o, a, l) => this._addEventListener(e, o, a, l);
    if (t == "removeEventListener") return (o, a, l) => this._removeEventListener(e, o, a, l);
    if (t == "getAttribute") return (o) => {
      const a = this._getArray(e), l = a.length > 0 ? a[this.index] : this._getSelected(e), c = Jr?.get?.(e)?.get?.(this.selector) ?? l, u = Sr?.get?.([c, _e]);
      return u?.[o] ? u[o]?.[0] : l?.getAttribute?.(o);
    };
    if (t == "setAttribute") return (o, a) => {
      const l = this._getArray(e), c = l.length > 0 ? l[this.index] : this._getSelected(e);
      return typeof a == "object" && (a?.value != null || "value" in a) ? C(c, o, a, _e, null, !0) : c?.setAttribute?.(o, a);
    };
    if (t == "removeAttribute") return (o) => {
      const a = this._getArray(e), l = a.length > 0 ? a[this.index] : this._getSelected(e), c = Jr?.get?.(e)?.get?.(this.selector) ?? l, u = Sr?.get?.([c, _e]);
      return u?.[o] ? u[o]?.[1]?.() : l?.removeAttribute?.(o);
    };
    if (t == "hasAttribute") return (o) => {
      const a = this._getArray(e), l = a.length > 0 ? a[this.index] : this._getSelected(e), c = Jr?.get?.(e)?.get?.(this.selector) ?? l;
      return Sr?.get?.([c, _e])?.[o] ? !0 : l?.hasAttribute?.(o);
    };
    if (t == "element") {
      if (this.selector == null || n?.length <= 1) return i?.element ?? i;
      const o = document.createDocumentFragment();
      return o.append(...n), o;
    }
    if (t == Symbol.toPrimitive && (this.selector?.includes?.("input") || this.selector?.matches?.("input")))
      return (o) => o == "number" ? (i?.element ?? i)?.valueAsNumber ?? parseFloat((i?.element ?? i)?.value) : o == "string" ? String((i?.element ?? i)?.value ?? i?.element ?? i) : o == "boolean" ? (i?.element ?? i)?.checked : (i?.element ?? i)?.checked ?? (i?.element ?? i)?.value ?? i?.element ?? i;
    if (t == "value" && mn(this.selector)) {
      const o = this._freshSelected(e), a = o?.valueAsNumber;
      return a != null && !Number.isNaN(a) ? a : o?.value ?? o?.checked;
    }
    if (t == "checked" && mn(this.selector)) return this._freshSelected(e)?.checked;
    if (t == "valueAsNumber" && mn(this.selector)) return this._freshSelected(e)?.valueAsNumber;
    if (t == Qa && mn(this.selector)) return (o) => this._subscribeInput(e, o);
    if ((t == "valueRef" || t == "checkedRef") && mn(this.selector)) return () => {
      const o = t == "checkedRef" ? "checked" : "value", a = this._readInputState(e), l = Fe({ value: a[o] }), c = this._subscribeInput(e, (u, d) => {
        d == o && (l.value = u);
      });
      return l[Symbol.dispose] = c, l;
    };
    if (t == "deref" && (typeof i == "object" || typeof i == "function") && i != null) {
      const o = new WeakRef(i);
      return () => o?.deref?.()?.element ?? o?.deref?.();
    }
    if (typeof t == "string" && /^\d+$/.test(t)) return n[parseInt(t)];
    const s = i;
    return s?.[t] != null ? typeof s[t] == "function" ? s[t].bind(s) : s[t] : n?.[t] != null ? typeof n[t] == "function" ? n[t].bind(n) : n[t] : typeof e?.[t] == "function" ? e?.[t].bind(s) : e?.[t];
  }
  set(e, t, r) {
    const n = this._getArray(e), i = n.length > 0 ? n[this.index] : this._getSelected(e);
    return typeof t == "string" && /^\d+$/.test(t) || n[t] != null ? !1 : (i && (i[t] = r), !0);
  }
  has(e, t) {
    const r = this._getArray(e), n = r.length > 0 ? r[this.index] : this._getSelected(e);
    return typeof t == "string" && /^\d+$/.test(t) && r[parseInt(t)] != null || r[t] != null || n && t in n;
  }
  deleteProperty(e, t) {
    const r = this._getArray(e), n = r.length > 0 ? r[this.index] : this._getSelected(e);
    return n && t in n ? (delete n[t], !0) : !1;
  }
  ownKeys(e) {
    const t = this._getArray(e), r = t.length > 0 ? t[this.index] : this._getSelected(e), n = /* @__PURE__ */ new Set();
    return t.forEach((i, s) => n.add(s.toString())), Object.getOwnPropertyNames(t).forEach((i) => n.add(i)), r && Object.getOwnPropertyNames(r).forEach((i) => n.add(i)), Array.from(n);
  }
  defineProperty(e, t, r) {
    return Reflect.defineProperty(e, t, r);
  }
}, $e = (e, t = document.documentElement, r = 0, n = "children") => {
  if ((e?.element ?? e) instanceof HTMLElement) {
    const i = e?.element ?? e;
    return Xl.getOrInsert(i, new Proxy(i, new Vs(null, r, n)));
  }
  if (typeof e == "function") {
    const i = e;
    return Xl.getOrInsert(i, new Proxy(i, new Vs(null, r, n)));
  }
  return t == null || typeof t == "string" || typeof t == "number" || typeof t == "boolean" || typeof t == "symbol" || typeof t > "u" ? null : Jr?.get?.(t)?.has?.(e) ? Jr?.get?.(t)?.get?.(e) : Jr?.getOrInsert?.(t, /* @__PURE__ */ new Map())?.getOrInsertComputed?.(e, () => new Proxy(t, new Vs(e, r, n)));
}, nx = (e = {}) => Object.assign(ka, e), im = class {
  #e = document.createComment("");
  #t;
  #r;
  #s = null;
  #o = null;
  #c = !1;
  #l = {};
  #n;
  #i = null;
  #a = null;
  #f = null;
  makeUpdater(e = null) {
    e && (this.#o?.(), this.#o = null, this.#s = null, this.#s ??= Hu(e, null, !1, {
      appear: this.#l.appear,
      disappear: this.#l.disappear
    }), this.#o ??= Q?.([this.#t, "value"], this._onUpdate.bind(this)));
  }
  get boundParent() {
    return this.#f;
  }
  set boundParent(e) {
    e instanceof HTMLElement && te(e) && e != this.#f && (this.#f = e, this.makeUpdater(e), this.#n?.parentNode && (It(this.#n.parentNode, this.#n, null, -1, {
      appear: this.#l.appear,
      disappear: this.#l.disappear
    }), !this.#l.disappear && this.#n.parentNode && this.#n.remove?.(), this.#n = null), this.element);
  }
  constructor(e, t = (n) => n, r = null) {
    this.#e = document.createComment(""), qe(t) && (typeof e == "function" || typeof e == "object") && !qe(e) && ([e, t] = [t, e]), !r && t != null && typeof t == "object" && !qe(t) && (r = t), this.#i = (t != null ? typeof t == "function" ? t : typeof t == "object" ? t?.mapper : null : null) ?? ((s) => s), this.#n = null, this.#t = (qe(e) ? e : t?.(e, -1)) ?? e, this.#r = document.createDocumentFragment();
    const n = {
      removeNotExistsWhenHasPrimitives: !0,
      uniquePrimitives: !0,
      preMap: !0
    }, i = (te(r) ? null : r) || {};
    this.#l = Object.assign(n, i), this.boundParent = te(this.#l?.boundParent) ?? te(r) ?? null;
  }
  $getNodeBy(e, t) {
    const r = le(qe(t) ? t?.value : t) ? this.#a ??= tn(t) : me(t, t == e ? null : this.#i, -1, e);
    return this.#a != null && (le(t) || qe(t)) && (this.#a.textContent = "" + (t?.value ?? (le(t) ? t : ""))), r;
  }
  $getNode(e, t = !0) {
    const r = le(this.#t?.value) ? this.#a ??= tn(this.#t) : me(this.#t?.value, e == this.#t?.value ? null : this.#i, -1, e);
    return this.#a != null && (le(this.#t) || qe(this.#t)) && (this.#a.textContent = "" + (le(this.#t) ? this.#t : this.#t?.value ?? "")), r != null && t && (this.#n = r), r;
  }
  get [Hn]() {
    return !0;
  }
  elementForPotentialParent(e) {
    return Promise.try(() => {
      const t = this.$getNode(e);
      if (!(!t || !e || t?.contains?.(e) || e == t) && e instanceof HTMLElement && te(e))
        if (Array.from(e?.children).find((r) => r === t)) this.boundParent = e;
        else {
          const r = new MutationObserver((n) => {
            for (const i of n) i.type === "childList" && i.addedNodes.length > 0 && Array.from(i.addedNodes || []).find((s) => s === t) && (this.boundParent = e, r.disconnect());
          });
          r.observe(e, { childList: !0 });
        }
    })?.catch?.(console.warn.bind(console)), this.element;
  }
  get self() {
    const e = this.$getNode(this.boundParent) ?? this.#e, t = te(e?.parentElement) ? e?.parentElement : this.boundParent;
    return this.boundParent ??= te(t) ?? this.boundParent, et(() => {
      const r = te(e?.parentElement) ? e?.parentElement : this.boundParent;
      this.boundParent ??= te(r) ?? this.boundParent;
    }), t ?? this.boundParent ?? e;
  }
  get element() {
    const e = this.$getNode(this.boundParent) ?? this.#e, t = te(e?.parentElement) ? e?.parentElement : this.boundParent;
    return this.boundParent ??= te(t) ?? this.boundParent, et(() => {
      const r = te(e?.parentElement) ? e?.parentElement : this.boundParent;
      this.boundParent ??= te(r) ?? this.boundParent;
    }), e;
  }
  _onUpdate(e, t, r, n) {
    if (le(r) && le(e)) return;
    let i = le(r) ? this.#n : this.$getNodeBy(this.boundParent, r), s = this.$getNode(this.boundParent, !1) ?? this.#e;
    (i && !i?.parentNode || this.#n?.parentNode) && (i = this.#n ?? i);
    let o = this.#s?.(s, Ru(this.boundParent, i), i, n, this.boundParent);
    return s != null && s != this.#n ? this.#n = s : s == null && i != this.#n && (this.#n = i), o;
  }
}, sm = (e) => (typeof e == "object" || typeof e == "function" || typeof e == "symbol") && e != null, Bu = (e, t, r = null) => {
  let n = null;
  if (e instanceof HTMLElement) return $e(e);
  if (e == null) return document.createComment(":NULL:");
  const i = (typeof t == "function" ? t(e, -1) : e) ?? e;
  if (le(i)) return n ??= tn(qe(e) ? e : i);
  if (n != null && le(i) && (n.textContent = "" + i), i != null && qe(i) && !t) {
    if (le(i?.value)) return i?.value != null ? n ??= tn(i) : document.createComment(":NULL:");
    if (typeof i == "object" || typeof i == "function") return Ji.getOrInsertComputed(sm(e) ? e : i, () => new im(e, t, r));
  }
  return me(i, null, -1, r);
}, Uu = (e, t) => (t && t != e && !e?.contains?.(t) && te(t) ? e?.elementForPotentialParent?.(t) : null) ?? e?.element, Vu = (e, t) => Uu(e, t) ?? (qe(e) && ge(e?.value) ? e?.value : e), om = /* @__PURE__ */ Symbol.for("lur.e@__nodeGuard"), qs = globalThis[om] ??= /* @__PURE__ */ new WeakSet(), am = /* @__PURE__ */ Symbol.for("lur.e@nodeElMap"), Ji = globalThis[am] ??= /* @__PURE__ */ new WeakMap(), lm = /* @__PURE__ */ Symbol.for("lur.e@tmMap"), qu = globalThis[lm] ??= /* @__PURE__ */ new WeakMap(), ys = (e) => le(e) ? e : qe(e) && le(e?.value) && e != null ? qu?.get(e) : (typeof e == "object" || typeof e == "function") && e != null ? Ji?.get?.(e) : e, Xu = /* @__PURE__ */ Symbol.for("lur.e@$promiseResolvedMap");
globalThis[Xu] ??= /* @__PURE__ */ new WeakMap();
var Xs = globalThis[Xu], gs = (e, t) => {
  if (Xs?.has?.(e)) return Xs?.get?.(e);
  const r = document.createComment(":PROMISE:");
  return e?.then?.((n) => {
    const i = typeof t == "function" ? t(n) : n;
    Xs?.set?.(e, i), et(() => {
      try {
        if (typeof r?.replaceWith == "function") {
          if (!r?.isConnected) return;
          ge(i) && r?.replaceWith?.(i);
        } else r?.isConnected && ge(i) && r?.parentNode?.replaceChild?.(r, i);
      } catch {
        if (!r?.isConnected) return;
        r?.remove?.();
      }
    });
  }), r;
}, Rn = (e, t, r = -1, n) => t != null ? e = Rn(t?.(e, r), null, -1, n) : ((e instanceof WeakRef || typeof e?.deref == "function") && (e = e.deref()), e instanceof Promise || typeof e?.then == "function" ? gs(e, (i) => Rn(i, t, r, n)) : ge(e) && !e?.element || ge(e?.element) ? e : qe(e) ? (e instanceof HTMLElement ? $e : Bu)(e) : typeof e == "object" && e != null ? ys(e) : typeof e == "function" ? Rn(e?.(), t, r, n) : le(e) && e != null ? tn(e) : document.createComment(":NULL:")), Yl = (e, t) => Vu(e, t) ?? ge(e), cm = (e, t, r = -1, n) => t != null ? e = me(t?.(e, r), null, -1, n) : ((e instanceof WeakRef || typeof e?.deref == "function") && (e = e.deref()), e instanceof Promise || typeof e?.then == "function" ? gs(e, (i) => me(i, t, r, n)) : ge(e) && !e?.element ? e : ge(e?.element) ? Vu(e, n) : qe(e) ? (e instanceof HTMLElement ? $e : Bu)(e)?.element : typeof e == "object" && e != null ? ys(e) : typeof e == "function" ? me(e?.(), t, r, n) : le(e) && e != null ? tn(e) : document.createComment(":NULL:")), Gr = (e) => (typeof e == "object" || typeof e == "function" || typeof e == "symbol") && e != null, Yu = (e, t, r = -1, n) => {
  if ((e instanceof WeakRef || typeof e?.deref == "function") && (e = e.deref()), e instanceof Promise || typeof e?.then == "function") return gs(e, (i) => Yu(i, t, r, n));
  if (Gr(e) && !ge(e)) {
    if (Ji.has(e)) {
      const s = ys(e) ?? Rn(e, t, r, n);
      return Yl(s instanceof WeakRef ? s?.deref?.() : s, n);
    }
    const i = Rn(e, t, r, n);
    return !t && i != null && i != e && Gr(e) && !ge(e) && e != null && Ji.set(e, i), Yl(i, n);
  }
  return cm(e, t, r, n);
}, me = (e, t, r = -1, n) => {
  if (Gr(e) && qs.has(e)) return ys(e) ?? ge(e);
  Gr(e) && qs.add(e);
  const i = Yu(e, t, r, n);
  return Gr(e) && qs.delete(e), i;
}, Jl = (e, t, r = -1) => {
  if (ge(t) && t != null && t?.parentNode != e)
    if (Number.isInteger(r) && r >= 0 && r < e?.childNodes?.length) try {
      e?.moveBefore?.(t, e?.childNodes?.[r]);
    } catch {
      e?.insertBefore?.(t, e?.childNodes?.[r]);
    }
    else e?.append?.(t);
}, On = (e, t, r = -1) => {
  if (!(!ge(t) || e == t || t?.parentNode == e)) {
    if (t = t?._onUpdate ? Uu(t, e) : t, !t?.parentNode && ge(t)) {
      Jl(e, t, r);
      return;
    }
    e?.parentNode != t?.parentNode && ge(t) && Jl(e, t, r);
  }
}, um = (e) => ((e instanceof Map || e instanceof Set) && (e = Array.from(e?.values?.())), e), Gi = (e, t, r, n = -1) => {
  const i = t?.length ?? 0;
  if (Array.isArray(Za(t)) || t instanceof Map || t instanceof Set) {
    const s = um(t)?.map?.((a, l) => me(a, r, l, e))?.filter?.((a) => a != null), o = document.createDocumentFragment();
    s?.forEach?.((a) => On(o, a)), On(e, o, n);
  } else {
    const s = me(t, r, i, e);
    s != null && On(e, s, n);
  }
}, jn = (e, t, r, n = -1, i) => {
  r != null && (t = r?.(t, n)), t?.children && Array.isArray(Za(t?.children)) && (t?.[zp] || t?.[Hn]) ? Gi(e, t?.children, null, n) : Gi(e, t, null, n);
  const s = me(t, null, n, e);
  return s instanceof Element ? el(s, i?.appear ?? null) : e;
}, Ju = (e, t, r = -1) => !e || t?.parentNode == e && t?.parentNode != null ? t : t?.parentNode != e && !te(t?.parentNode) && Number.isInteger(r) && r >= 0 && Array.from(e?.childNodes || [])?.length > r ? e.childNodes?.[r] : t, Ki = (e, t, r) => {
  if (t?.parentNode)
    if (t?.parentNode == r?.parentNode)
      if (e = t?.parentNode ?? e, t.nextSibling === r) e.moveBefore(r, t);
      else if (r.nextSibling === t) e.moveBefore(t, r);
      else {
        const n = t.nextSibling;
        e.replaceChild(r, t), e.moveBefore(t, n);
      }
    else t?.replaceWith?.(r);
}, fm = (e, t, r, n = -1, i, s) => {
  r != null && (t = r?.(t, n)), e || (e = i?.parentNode);
  const o = Ju(e, me(i, r, n), n);
  if (o instanceof Text && typeof t == "string") o.data = t;
  else if (t != null) {
    const a = me(t);
    if (o?.parentNode == e && o != a && o instanceof Text && a instanceof Text)
      (o?.textContent || o?.data) != (a?.textContent || a?.data) && (o.data = (a?.textContent || a?.data)?.trim?.() ?? "");
    else if (o?.parentNode == e && o != a && o != null && o?.parentNode != null) {
      if (Ki(e, o, a), a instanceof Element) return el(a, s?.appear ?? null);
    } else if (o?.parentNode != e || o?.parentNode == null) return jn(e, a, null, n, s);
  }
}, It = (e, t, r, n = -1, i) => {
  const s = me(t, r);
  if (e || (e = s?.parentNode), Array.from(e?.childNodes ?? []).length < 1) return e;
  const o = Ju(e, s, n);
  if (o?.parentNode != e) return e;
  if (o instanceof Element) {
    if (!Ws(o, "u2-before-remove")) return e;
    const a = o.parentNode;
    return (i?.disappear != null || ql(i?.exitLayer)) && ql(i?.exitLayer) && !Up(o) ? (Xp(o, a, i?.disappear ?? null, i?.exitLayer === !0 ? {} : i?.exitLayer)?.then?.((l) => {
      l === "removed" && Ws(o, "u2-removed");
    }), e) : (o.setAttribute("data-removing", ""), $u(o, i?.disappear ?? null)?.finally?.(async () => (await Iu(o)?.catch?.(console.warn.bind(console)), o.remove(), o.removeAttribute("data-removing"), Ws(o, "u2-removed"), e)));
  }
  return o?.remove?.(), e;
}, dm = (e, t, r, n) => {
  const i = Array.from(Za(t) || [])?.map?.((o, a) => me(o, r, a)), s = Array.from(e.childNodes).filter((o) => !i?.find?.((a) => !dt?.(a, o)));
  return Promise.all(s.map((o) => It(e, o, null, -1, n))), e;
}, tn = (e) => {
  if (le(e) && e != null) return document.createTextNode(e);
  if (e == null) return document.createComment(":NULL:");
  if (Gr(e)) return qu.getOrInsertComputed(e, () => {
    const t = document.createTextNode(((qe(e) ? e?.value : e) ?? "")?.trim?.() ?? "");
    return Q([e, "value"], (r) => {
      const n = "" + (r?.innerText ?? r?.textContent ?? r?.value ?? r ?? "");
      t.data = n?.trim?.() ?? "";
    }), t;
  });
}, Gl = /* @__PURE__ */ new WeakSet(), Kl = (e) => {
  const t = e?.element ?? e;
  return $h(t) ? gs(e) : t;
}, hm = {
  append: null,
  prepend: null,
  before: null,
  after: null,
  replaceWith: null,
  replaceChildren: null,
  appendChild: [0],
  removeChild: [0],
  insertBefore: [0, 1],
  replaceChild: [0, 1],
  insertAdjacentElement: [1],
  moveBefore: [0, 1]
};
function ix(e = globalThis) {
  const t = e?.HTMLElement?.prototype;
  if (!(!t || Gl.has(t))) {
    for (const [r, n] of Object.entries(hm)) {
      const i = t[r];
      typeof i == "function" && Object.defineProperty(t, r, {
        configurable: !0,
        writable: !0,
        enumerable: !1,
        value: function(...s) {
          if (n === null) for (let o = 0; o < s.length; o++) s[o] = Kl(s[o]);
          else for (const o of n) o < s.length && (s[o] = Kl(s[o]));
          return Reflect.apply(i, this, s);
        }
      });
    }
    Gl.add(t);
  }
}
function sx(e = globalThis) {
}
function ox(e = globalThis) {
}
var pm = /* @__PURE__ */ Symbol.for("lure.existsQueries"), mm = /* @__PURE__ */ Symbol.for("lure.alreadyUsed"), vm = /* @__PURE__ */ Symbol.for("lur.e@propStore"), ym = /* @__PURE__ */ Symbol.for("lur.e@CSM"), ui = (e) => globalThis[e], gm = {
  package: "@fest-lib/lure",
  check() {
    const e = [];
    return typeof document > "u" ? (e.push({
      code: "lure.no-document",
      severity: "info",
      message: "No DOM available — LUR.E is loaded in a server / worker context."
    }), e) : (void 0 && e.push({
      code: "lure.dom-patch-installed",
      severity: "warning",
      message: "The HTMLElement.prototype DOM patch is installed. It changes append / appendChild / insertBefore / … for EVERY framework on the page — call uninstallLurDOMPatch() when LUR.E is mixed with another framework.",
      repairable: !0
    }), e);
  },
  repair() {
    const e = [], t = [];
    if (void 0) try {
      e.push("lure.dom-patch-installed");
    } catch (r) {
      t.push({
        code: "lure.dom-patch-installed",
        reason: String(r?.message ?? r)
      });
    }
    return {
      fixed: e,
      failed: t
    };
  },
  inspect() {
    return {
      hasDom: typeof document < "u",
      domPatchInstalled: void 0,
      queryCache: ui(pm) instanceof WeakMap ? "present" : "missing",
      hostCache: ui(mm) instanceof WeakMap ? "present" : "missing",
      propStore: ui(vm) instanceof WeakMap ? "present" : "missing",
      componentStyleMap: ui(ym) instanceof WeakMap ? "present" : "missing"
    };
  }
}, bm = () => Ih(gm), ut = (e, t) => {
  if (t == null) return () => {
  };
  const r = e.flatMap((n) => Array.isArray(t) ? t?.map?.((i) => {
    if (i != null)
      return be(n, Symbol.dispose, i), i;
  }) : t != null ? (be(n, Symbol.dispose, t), [t]) : [])?.filter?.((n) => n != null);
  return () => r?.map?.((n) => n?.())?.filter?.((n) => n != null && typeof n == "function")?.forEach?.((n) => n?.());
}, Gn = (e) => le(e) ? [] : Array.isArray(e) ? e.map((t, r) => [r, t]) : e instanceof Map ? Array.from(e.entries()) : e instanceof Set ? Array.from(e.values()) : Array.from(Object.entries(e)), Ql = (e, t, r) => {
  if (!e || t == null) return e;
  const n = t?.toString?.() || t;
  return (n === "style" || n === "cssText") && (sr(r) || typeof r == "function") ? (bs(e, r), e) : (_e(e, t, r), e);
}, wm = (e, t) => {
  if (!t) return e;
  const r = new WeakRef(t), n = new WeakRef(e);
  return typeof t == "object" || typeof t == "function" ? (Gn(t).forEach(([i, s]) => {
    Ql(n?.deref?.(), i, s);
  }), ut([t, e], Q(t, (i, s) => {
    if (Ql(n?.deref?.(), s, i), !((s === "style" || s === "cssText") && (sr(i) || typeof i == "function")))
      return Jn(n?.deref?.(), i, s, _e, r, !0);
  }))) : console.warn("Invalid attributes object:", t), e;
}, xm = (e, t) => {
  if (!t) return e;
  const r = new WeakRef(t), n = new WeakRef(e);
  return typeof t == "object" || typeof t == "function" ? (Gn(t).forEach(([i, s]) => {
    _e(n?.deref?.(), "aria-" + (i?.toString?.() || i || ""), s);
  }), ut([t, e], Q(t, (i, s) => (_e(n?.deref?.(), "aria-" + (s?.toString?.() || s || ""), i, !0), Jn(n, i, s, _e, r, !0))))) : console.warn("Invalid ARIA object:", t), e;
}, Sm = (e, t) => {
  if (!t) return e;
  const r = new WeakRef(t), n = new WeakRef(e);
  return typeof t == "object" || typeof t == "function" ? (Gn(t).forEach(([i, s]) => {
    $i(n?.deref?.(), i, s);
  }), ut([t, e], Q(t, (i, s) => ($i(n?.deref?.(), s, i), Jn(n?.deref?.(), i, s, $i, r))))) : console.warn("Invalid dataset object:", t), e;
}, bs = (e, t) => {
  if (!t) return e;
  if (t?.style != null && !sr(t) && (sr(t.style) || typeof t.style == "function")) return bs(e, t.style);
  const r = Array.isArray(t?.style) ? t?.style?.[0] : t?.style;
  if (typeof t == "string")
    return ut([t, e], xa(e, t)), e;
  if (sr(t) || typeof t == "function")
    return ut([t, e], oi(e, t)), e;
  if (typeof t?.value == "string")
    return ut([t, e], Q([t, "value"], (n) => ut([t, e], xa(e, n ?? "")))), e;
  if (t != null && typeof t == "object" && "value" in t && (sr(t.value) || typeof t.value == "function")) {
    const n = oi(e, t.value), i = Q([t, "value"], (s) => {
      (sr(s) || typeof s == "function") && ut([t, e], oi(e, s));
    });
    return ut([t, e], [i, n]), e;
  } else {
    if (r != null && typeof r == "function")
      return ut([t, e], oi(e, t.style)), e;
    if (typeof t == "object") {
      const n = new WeakRef(t), i = new WeakRef(e);
      return Gn(t).forEach(([s, o]) => {
        D(i?.deref?.(), s, o);
      }), ut([t, e], Q(t, (s, o) => (D(i?.deref?.(), o, s), Jn(i?.deref?.(), s, o, D, n?.deref?.())))), e;
    } else console.warn("Invalid styles object:", t);
  }
  return e;
}, km = async (e, t) => {
  const r = await t?.(e);
  return bs(e, r);
}, Em = (e, t) => {
  if (!t) return e;
  const r = new WeakRef(t), n = new WeakRef(e), i = (s) => {
    const o = $e("input", s?.target);
    o?.value != null && dt(o?.value, t?.value) && (t.value = o?.value), o?.valueAsNumber != null && dt(o?.valueAsNumber, t?.valueAsNumber) && (t.valueAsNumber = o?.valueAsNumber), o?.checked != null && dt(o?.checked, t?.checked) && (t.checked = o?.checked);
  };
  return Gn(t).forEach(([s, o]) => {
    qt(n?.deref?.(), s, o);
  }), ut([t, e], Q(t, (s, o) => {
    const a = n.deref();
    if (a)
      if (o == "checked") dr(a, s);
      else return C(a, o, s, qt, r?.deref?.(), !0);
    return null;
  })), e.addEventListener("change", i), e;
}, Pm = (e, t) => {
  if (!t) return e;
  const r = new WeakRef(e);
  return Array.from(t).forEach((n) => {
    const i = e;
    typeof n > "u" || n == null ? i?.classList?.contains?.(n) && i?.classList?.remove?.(n) : i?.classList?.contains?.(n) || i?.classList?.add?.(n);
  }), ut([t, e], Tu(t, (n) => {
    const i = r?.deref?.();
    i && (typeof n > "u" || n == null ? i?.classList?.contains?.(n) && i?.classList?.remove?.(n) : i?.classList?.contains?.(n) || i?.classList?.add?.(n));
  })), e;
}, Mm = (e) => ((e instanceof Map || e instanceof Set) && (e = Array.from(e?.values?.())), e), Ys = (e) => e != null && e.nodeType === 1 && e.nodeName !== "BODY" && typeof e.moveBefore == "function", Ea = /* @__PURE__ */ Symbol("mapped.fragKids"), Lr = (e) => {
  if (e instanceof DocumentFragment) {
    const t = e[Ea];
    if (!Array.isArray(t) || t.length === 0) {
      const r = Array.from(e.childNodes);
      r.length && (e[Ea] = r);
    }
  }
  return e;
}, _m = (e) => {
  if (e instanceof DocumentFragment) {
    Lr(e);
    const t = e[Ea];
    return Array.isArray(t) && t.length ? t : Array.from(e.childNodes);
  }
  return e instanceof Node ? [e] : [];
}, Am = class {
  #e;
  #t;
  #r;
  #s;
  #o;
  #c;
  #l = null;
  #n = null;
  #i = {};
  #a = document.createComment("");
  #f = /* @__PURE__ */ new Set();
  #p = !1;
  #y = null;
  #d = !1;
  #g = null;
  #h = null;
  #u() {
    const e = this.#e, t = e?.value ?? e;
    return t instanceof Map || t instanceof Set ? Array.from(t.values()) : Array.isArray(t) ? t : [];
  }
  #b(e) {
    const t = this.#e?.value ?? this.#e;
    return !(t instanceof Map) || typeof e != "number" ? e : Array.from(t.keys())[e];
  }
  #w() {
    const e = this.#e?.value ?? this.#e;
    if (!(e instanceof Map)) {
      this.#c.clear();
      return;
    }
    const t = new Set(e.keys());
    for (const r of this.#c.keys()) t.has(r) || this.#c.delete(r);
  }
  #m() {
    this.#g?.disconnect(), this.#g = null;
  }
  #x() {
    const e = this.#h;
    if (!e || this.#d) return;
    this.#w();
    const t = [];
    this.#u().forEach((s, o) => {
      const a = me(s, this.mapper.bind(this), o, e);
      t.push(..._m(a));
    });
    const r = new Set(t), n = {
      appear: this.#i.appear,
      disappear: this.#i.disappear,
      exitLayer: this.#i.exitLayer
    };
    if (this.#a.parentNode !== e) {
      const s = t.find((o) => o.parentNode === e);
      if (s) try {
        e.moveBefore(this.#a, s);
      } catch {
        e.insertBefore(this.#a, s);
      }
      else e.appendChild(this.#a);
    }
    for (const s of this.#f) if (!r.has(s) && s.parentNode === e)
      if (n.disappear) {
        if (It(e, s, null, -1, n), this.#d || this.#h !== e) return;
      } else s.parentNode.removeChild(s);
    let i = this.#a.nextSibling;
    for (const s of t) {
      const o = s.parentNode === e;
      if (s.parentNode !== e || s !== i) try {
        e.moveBefore(s, i);
      } catch {
        e.insertBefore(s, i);
      }
      if (!o && s instanceof Element && n.appear && (el(s, n.appear), this.#d || this.#h !== e))
        return;
      i = s.nextSibling;
    }
    this.#f = r;
  }
  #v() {
    this.#p = !0, !this.#y && (this.#y = this.#S());
  }
  #S() {
    try {
      for (; this.#p && !this.#d; )
        this.#p = !1, this.#x();
    } finally {
      this.#y = null, this.#p && !this.#d && this.#v();
    }
  }
  makeUpdater(e = null) {
    e && (this.#n?.(), this.#n = null, this.#l = null, this.#l ??= Hu(e, this.mapper.bind(this), !0, {
      appear: this.#i.appear,
      disappear: this.#i.disappear
    }), this.#n ??= Tu?.(this.#e, this._onUpdate.bind(this)));
  }
  get boundParent() {
    return this.#h;
  }
  set boundParent(e) {
    if (!this.#d && Ys(e) && e != this.#h) {
      this.#m();
      const t = this.#h, r = {
        disappear: this.#i.disappear,
        exitLayer: this.#i.exitLayer
      }, n = [...this.#f].filter((s) => s.parentNode === t && t !== e), i = () => {
        this.#d || (this.#h = e, this.makeUpdater(e), this.#v());
      };
      if (r.disappear && n.length) Promise.all(n.map((s) => It(t, s, null, -1, r))).then(i);
      else {
        for (const s of n) t?.removeChild(s);
        i();
      }
    }
  }
  constructor(e, t = (n) => n, r = null) {
    Pn(t) && (typeof e == "function" || typeof e == "object") && !Pn(e) && ([e, t] = [t, e]), !r && t != null && typeof t == "object" && !Pn(t) && (r = t), this.#a = document.createComment(""), this.#s = /* @__PURE__ */ new WeakMap(), this.#o = /* @__PURE__ */ new Map(), this.#c = /* @__PURE__ */ new Map(), this.#r = (t != null ? typeof t == "function" ? t : typeof t == "object" ? t?.mapper : null : null) ?? ((o) => o);
    let n = (Pn(e) ? e : e?.iterator ?? t?.iterator ?? e) ?? [];
    (le(n) || typeof n == "string") && (n = [n]), this.#e = n, this.#t = document.createDocumentFragment();
    const i = {
      removeNotExistsWhenHasPrimitives: !0,
      uniquePrimitives: !0,
      preMap: !0
    }, s = (te(r) ? null : r) || {};
    this.#i = Object.assign(i, s), this.boundParent = te(this.#i?.boundParent) ?? te(r) ?? null, this.boundParent || this.#i.preMap && (Gi(this.#t, this.#u(), this.mapper.bind(this)), this.#t.childNodes.length === 0 && this.#t.appendChild(this.#a));
  }
  get [Hn]() {
    return !0;
  }
  elementForPotentialParent(e) {
    try {
      if (this.#u().length === 0 && Ys(e))
        return this.#m(), this.#h = e, this.makeUpdater(e), this.#v(), this.element;
      const t = me(this.#u()?.[0], this.mapper.bind(this), 0);
      if (!e || t?.contains?.(e) || e == t) return;
      if (Ys(e))
        if (!t) this.boundParent = e;
        else if (Array.from(e?.children).find((r) => r === t)) this.boundParent = e;
        else {
          this.#m();
          const r = new MutationObserver((n) => {
            for (const i of n) i.type === "childList" && i.addedNodes.length > 0 && Array.from(i.addedNodes || []).find((s) => s === t) && (this.boundParent = e, r.disconnect());
          });
          this.#g = r, r.observe(e, { childList: !0 });
        }
    } catch (t) {
      console.warn(t);
    }
    return this.element;
  }
  get children() {
    return Mm(this.#u());
  }
  get self() {
    const e = me(this.#u()?.[0], this.mapper.bind(this), 0), t = te(e?.parentElement) ? e?.parentElement : this.boundParent;
    return this.boundParent ??= te(t) ?? this.boundParent, et(() => {
      const r = te(e?.parentElement) ? e?.parentElement : this.boundParent;
      this.boundParent ??= te(r) ?? this.boundParent;
    }), t ?? this.boundParent ?? Jp(this.#t, this.#u(), this.mapper.bind(this));
  }
  get element() {
    const e = this.#t?.childNodes?.length > 0 ? this.#t : me(this.#u()?.[0], this.mapper.bind(this), 0), t = te(e?.parentElement) ? e?.parentElement : this.boundParent;
    return this.boundParent ??= te(t) ?? this.boundParent, et(() => {
      const r = te(e?.parentElement) ? e?.parentElement : this.boundParent;
      this.boundParent ??= te(r) ?? this.boundParent;
    }), e;
  }
  get mapper() {
    return (...e) => {
      const t = this.#e?.value ?? this.#e;
      if (e?.[0] == null) return null;
      if (e?.[0] instanceof Node) return e?.[0];
      if (e?.[0] instanceof Promise || typeof e?.[0]?.then == "function") return null;
      if (t instanceof Map) {
        const r = this.#b(e?.[1]), n = [
          e?.[0],
          r,
          ...e.slice(2)
        ], i = this.#c.get(r);
        if (i && Object.is(i.value, e?.[0])) return i.node;
        const s = Lr(this.#r(...n));
        return this.#c.set(r, {
          value: e?.[0],
          node: s
        }), s;
      }
      if (!((e?.[1] == null || e?.[1] < 0 || typeof e?.[1] != "number" || !Th(e?.[1])) && (Array.isArray(t) || t instanceof Set))) {
        if (e?.[0] != null && (typeof e?.[0] == "object" || typeof e?.[0] == "function" || typeof e?.[0] == "symbol")) return this.#s.getOrInsertComputed(e?.[0], () => Lr(this.#r(...e)));
        if (e?.[0] != null && t instanceof Set) return this.#o.getOrInsertComputed(e?.[0], () => Lr(this.#r(...e)));
        if (e?.[0] != null)
          return this.#i?.uniquePrimitives && le(e?.[0]) ? this.#o.getOrInsertComputed(e?.[0], () => Lr(this.#r(...e))) : Lr(this.#r(...e));
      }
    };
  }
  _onUpdate(e, t, r, n = "") {
    this.#d || this.#v();
  }
  [Symbol.dispose]() {
    this.#d = !0, this.#n?.(), this.#n = null, this.#m(), this.#p = !1;
    const e = {
      disappear: this.#i.disappear,
      exitLayer: this.#i.exitLayer
    };
    for (const t of this.#f)
      t.parentNode && (e.disappear ? It(t.parentNode, t, null, -1, e) : t.parentNode.removeChild(t));
    this.#f.clear(), this.#a.parentNode?.removeChild(this.#a), this.#c.clear(), this.#o.clear(), this.#s = /* @__PURE__ */ new WeakMap(), this.#h = null;
  }
  *[Symbol.iterator]() {
    let e = 0;
    if (this.#u()) for (let t of this.#u()) yield this.mapper(t, e++);
  }
}, nl = (e, t, r = null) => new Am(e, t, r), Tm = (e) => {
  if (typeof e == "function") return e;
  if (typeof e?.disconnect == "function") return () => e.disconnect?.();
  if (typeof e?.unsubscribe == "function") return () => e.unsubscribe?.();
}, Gu = (e = {}) => ({
  capture: !!e.capture,
  passive: e.prevent ? !1 : !!e.passive
}), Ku = (e, t) => {
  e && (t.prevent && e.preventDefault?.(), t.stop && e.stopPropagation?.());
}, Qu = (e) => typeof e == "function" || typeof e?.handleEvent == "function", Cm = (e, t) => typeof e == "function" ? e(t) : e.handleEvent(t), Zl = (e) => Array.isArray(e) && e.length === 2 && Qu(e[0]) && !!e[1] && typeof e[1] == "object" && !Array.isArray(e[1]), Rm = (e, t = {}) => (r) => {
  let n = !1, i = null, s;
  const o = () => {
    n || (n = !0, i && clearTimeout(i), i = null, s?.(), s = void 0);
  };
  return s = Tm(e({
    ...r,
    commit: (l, c) => {
      if (n) return;
      Ku(l, t);
      const u = () => {
        n || (r.commit(l, c), t.once && o());
      }, d = Math.max(0, Number(t.debounce) || 0);
      d > 0 ? (i && clearTimeout(i), i = setTimeout(u, d)) : u();
    }
  })), o;
}, ax = (e, t = "value", { affectTypes: r = ["setter", "manual"], triggerImmediately: n = !1 } = {}) => ({ commit: i }) => Q([e, t], (s, o, a, l) => {
  i({
    type: "ref",
    target: e,
    prop: o ?? t,
    value: s,
    oldValue: a,
    trigger: l
  }, t);
}, {
  affectTypes: r,
  triggerImmediately: n
}), Om = (e, t) => {
  if (!e || !t) return () => {
  };
  const r = [];
  for (const [n, i] of Object.entries(t)) {
    const s = Zl(i) ? [i] : Array.isArray(i) ? i : [i];
    for (const o of s) {
      const [a, l] = Zl(o) ? o : [o, {}];
      if (!Qu(a)) continue;
      let c = !1, u = null, d = null;
      const p = () => {
        c || (c = !0, u && clearTimeout(u), u = null, d?.(), d = null);
      }, f = (m) => {
        if (c) return;
        Ku(m, l);
        const v = () => {
          c || (Cm(a, m), l.once && p());
        }, b = Math.max(0, Number(l.debounce) || 0);
        b > 0 ? (u && clearTimeout(u), u = setTimeout(v, b)) : v();
      }, h = Gu(l);
      e.addEventListener(n, f, h), d = () => e.removeEventListener(n, f, h), r.push(p);
    }
  }
  return () => r.forEach((n) => n());
}, zm = (e, t = document.documentElement) => {
  if (e?.value == null) return $e(e, t);
  const r = $e(e?.value, t);
  return Q(e, (n, i) => r?._updateSelector(n)), r;
}, $m = (e) => {
  if (typeof e == "string") {
    const t = zm(Gh(e));
    return t?.element ?? t;
  } else return e instanceof HTMLElement || e instanceof Element || e instanceof DocumentFragment || e instanceof Document || e instanceof Node ? e : null;
}, Nm = (e) => e == null || e === !1 ? null : Pn(e) ? e : e instanceof Node ? [e] : typeof e == "object" || typeof e == "function" ? e : [e], Wn = (e, t = {}, r) => {
  const n = me(typeof e == "string" ? $m(e) : e, null, -1), i = Nm(r);
  return n && i != null && nl(i, (s) => s, n), n && t && (t.ctrls != null && $p(n, t.ctrls), t.attributes != null && wm(n, t.attributes), t.properties != null && Em(n, t.properties), t.classList != null && Pm(n, t.classList), t.behaviors != null && sp(n, t.behaviors), t.dataset != null && Sm(n, t.dataset), t.stores != null && ap(n, t.stores), t.mixins != null && op(n, t.mixins), t.style != null && bs(n, t.style), t.aria != null && xm(n, t.aria), "checked" in t && C(n, "checked", t.checked, qt, t, !0), "value" in t && C(n, "value", t.value, qt, t, !0), "valueAsNumber" in t && C(n, "valueAsNumber", t.valueAsNumber, qt, t, !0), "placeholder" in t && C(n, "placeholder", t.placeholder, qt, t, !0), t.is != null && C(n, "is", t.is, _e, t, !0), t.role != null && C(n, "role", t.role, qt, t), t.slot != null && C(n, "slot", t.slot, qt, t), t.part != null && C(n, "part", t.part, _e, t, !0), t.name != null && C(n, "name", t.name, _e, t, !0), t.type != null && C(n, "type", t.type, _e, t, !0), t.icon != null && C(n, "icon", t.icon, _e, t, !0), t.inert != null && C(n, "inert", t.inert, _e, t, !0), t.hidden != null && C(n, "hidden", t.visible ?? t.hidden, Cu, t), t.on != null && be(n, Symbol.dispose, Om(n, t.on)), t.rules != null && t.rules.forEach?.((s) => km(n, s))), $e(n);
}, Im = (e, t) => typeof t == "number" && t < 0 || typeof t == "string" && !t || t == null ? { element: "" } : e instanceof Map || typeof e?.get == "function" ? e.get(t) : e instanceof Set || typeof e?.has == "function" ? e.has(t) ? t : null : e?.[t] ?? { element: "" }, Ve = (e, t, r = null) => me(Im(e, t), null, -1, r), ec = class {
  #e = document.createComment("");
  current;
  mapped;
  boundParent = null;
  constructor(e, t) {
    this.#e = document.createComment(""), this.current = e?.current ?? { value: -1 }, this.mapped = e?.mapped ?? t ?? [];
    const r = Q([e?.current, "value"], (n, i, s) => this._onUpdate(n, i, s));
    r && be(this, Symbol.dispose, r);
  }
  get element() {
    const e = Ve(this.mapped, this.current?.value ?? -1, this.boundParent) ?? this.#e, t = te(e?.parentElement) ? e?.parentElement : this.boundParent;
    return this.boundParent ??= te(t) ?? this.boundParent, e != null && (e?.parentNode != this.boundParent || !e?.parentNode) && this.boundParent && On(this.boundParent, e), et(() => {
      const r = te(e?.parentElement) ? e?.parentElement : this.boundParent;
      this.boundParent ??= te(r) ?? this.boundParent;
    }), e;
  }
  elementForPotentialParent(e) {
    return te(e) && (this.boundParent = e), this.current?.[Ln]?.(), this.element;
  }
  _onUpdate(e, t, r) {
    const n = e ?? this.current?.value;
    if (!r || dt(n, r)) {
      const i = r ?? this.current?.value;
      this.current && (this.current.value = n ?? -1);
      const s = Ve(this.mapped, i ?? n ?? -1)?.parentNode ?? this.boundParent;
      this.boundParent = s ?? this.boundParent;
      const o = Ve(this.mapped, n ?? -1, s) ?? this.#e, a = Ve(this.mapped, i ?? -1, s);
      if (ge(s))
        if (ge(o))
          if (ge(a)) try {
            Ki(s, a, o);
          } catch (l) {
            console.warn(l);
          }
          else On(s, o);
        else a && !o && It(s, a);
    }
  }
}, Lm = class {
  constructor() {
  }
  set(e, t, r) {
    return Reflect.set(Ve(e?.mapped, e?.current?.value ?? -1) ?? e, t, r);
  }
  has(e, t) {
    return Reflect.has(Ve(e?.mapped, e?.current?.value ?? -1) ?? e, t);
  }
  get(e, t, r) {
    return t == "elementForPotentialParent" && (t in e || e?.[t] != null) ? e?.elementForPotentialParent?.bind(e) : t == "element" && (t in e || e?.[t] != null) ? e?.element : t == "_onUpdate" && (t in e || e?.[t] != null) ? e?._onUpdate?.bind(e) : Ch(Ve(e?.mapped, e?.current?.value ?? -1) ?? e, t);
  }
  ownKeys(e) {
    return Reflect.ownKeys(Ve(e?.mapped, e?.current?.value ?? -1) ?? e);
  }
  apply(e, t, r) {
    return Reflect.apply(Ve(e?.mapped, e?.current?.value ?? -1) ?? e, t, r);
  }
  deleteProperty(e, t) {
    return Reflect.deleteProperty(Ve(e?.mapped, e?.current?.value ?? -1) ?? e, t);
  }
  setPrototypeOf(e, t) {
    return Reflect.setPrototypeOf(Ve(e?.mapped, e?.current?.value ?? -1) ?? e, t);
  }
  getPrototypeOf(e) {
    return Reflect.getPrototypeOf(Ve(e?.mapped, e?.current?.value ?? -1) ?? e);
  }
  defineProperty(e, t, r) {
    return Reflect.defineProperty(Ve(e?.mapped, e?.current?.value ?? -1) ?? e, t, r);
  }
  getOwnPropertyDescriptor(e, t) {
    return Reflect.getOwnPropertyDescriptor(Ve(e?.mapped, e?.current?.value ?? -1) ?? e, t);
  }
  preventExtensions(e) {
    return Reflect.preventExtensions(Ve(e?.mapped, e?.current?.value ?? -1) ?? e);
  }
  isExtensible(e) {
    return Reflect.isExtensible(Ve(e?.mapped, e?.current?.value ?? -1) ?? e);
  }
}, Dm = (e, t) => zh?.getOrInsertComputed?.(e, () => new Proxy(e instanceof ec ? e : new ec(e, t), new Lm())), Pa = /* @__PURE__ */ Symbol.for("fest.jsx.Fragment"), Wr = (e, t = {}, r, ...n) => {
  let i = {}, s, o = {}, a = {}, l = {}, c = {}, u = {}, d = {};
  for (const m in t) if (m == "ref")
    typeof e != "function" && (s = typeof t[m] != "function" ? t[m] : $e(t[m]));
  else if (m == "classList") l = t[m];
  else if (m == "style") c = t[m];
  else if (m?.startsWith?.("@")) {
    const v = m.replace("@", "").trim();
    v ? Dl(d, v, t[m]) : d = t[m];
  } else if (m?.startsWith?.("on:")) {
    const v = m.replace("on:", "").trim();
    v ? Dl(d, v, t[m]) : d = t[m];
  } else if (m?.startsWith?.("prop:")) {
    const v = m.replace("prop:", "").trim();
    v ? a[v] = t[m] : a = t[m];
  } else if (m?.startsWith?.("attr:")) {
    const v = m.replace("attr:", "").trim();
    v ? o[v] = t[m] : o = t[m];
  } else if (m?.startsWith?.("ctrl:")) {
    const v = m.replace("ctrl:", "").trim();
    v ? u.set(v, t[m]) : u = t[m];
  } else m !== "children" && m !== "key" && (o[m.trim()] = t[m]);
  Object.assign(i, {
    attributes: o,
    properties: a,
    classList: l,
    style: c,
    on: d
  });
  const p = t?.children, f = Array.isArray(r) ? r : n?.length > 0 ? [r, ...n] : r != null ? (typeof r == "object" || typeof r == "function") && !(r instanceof Node) || r instanceof DocumentFragment ? r : [r] : p ?? null;
  if (e == Pa) return Wn(document.createDocumentFragment(), i, f);
  if (typeof e == "function") return e(t, f);
  if (e == "For") return nl(t, f);
  if (e == "Switch") return Dm(t, f);
  const h = Wn(e, i, f);
  return h && (Promise.try(() => {
    s && (typeof s == "function" ? s?.(h) : s.value = h);
  })?.catch?.(console.warn.bind(console)), h);
}, Fm = (e, t, r) => Wr(e, t ?? {}), lx = Fm, cx = (e, t, r, n, i, s) => Wr(e, t ?? {}), Ma = /* @__PURE__ */ Symbol.for("fest.jsx.globals"), ux = (e = globalThis) => {
  const t = {
    createElement: e.createElement,
    Fragment: e.Fragment,
    render: e.render
  }, r = {
    createElement: "createElement" in e,
    Fragment: "Fragment" in e,
    render: "render" in e
  };
  return e.createElement = Wr, e.Fragment = Pa, e.render = Wr, globalThis[Ma] = {
    createElement: Wr,
    Fragment: Pa,
    render: Wr
  }, () => {
    r.createElement ? e.createElement = t.createElement : delete e.createElement, r.Fragment ? e.Fragment = t.Fragment : delete e.Fragment, r.render ? e.render = t.render : delete e.render, delete globalThis[Ma];
  };
}, fx = () => globalThis[Ma] ?? null, Br = "rs-nav-ctx", Zu = "rs-nav-stack", V = Fe({
  index: 0,
  length: 0,
  action: "MANUAL",
  view: "",
  canBack: !1,
  canForward: !1,
  entries: []
}), Dr = () => {
  try {
    return history.state?.[Br] || V?.entries?.[V?.index] || {};
  } catch {
    return {};
  }
}, vn = () => {
  try {
    sessionStorage.setItem(Zu, JSON.stringify(V?.entries));
  } catch {
  }
}, Hm = () => {
  try {
    const e = sessionStorage.getItem(Zu);
    return e ? JSON.parse(e) : [];
  } catch {
    return [];
  }
}, fi = (e, t) => {
  try {
    const r = t !== void 0 ? t : history?.state || {};
    return le(r) && r !== null ? {
      value: r,
      [Br]: e
    } : r === null ? { [Br]: e } : {
      ...r,
      [Br]: e
    };
  } catch {
    return { [Br]: e };
  }
}, tc = !1, jm = typeof history < "u" ? history.pushState.bind(history) : void 0, Wm = typeof history < "u" ? history.replaceState.bind(history) : void 0, Bm = typeof history < "u" ? history.go.bind(history) : void 0, Um = typeof history < "u" ? history.forward.bind(history) : void 0, dx = typeof history < "u" ? history.back.bind(history) : void 0, Vm = (e = "") => {
  if (tc) return;
  tc = !0;
  const t = Dr(), r = e || location.hash || "#";
  let n = Hm();
  const i = t.index || 0;
  if (n && (n?.length === 0 || i >= n?.length) && n.length <= i && (n[i] = {
    index: i,
    depth: history.length,
    action: t?.action || "REPLACE",
    view: r,
    timestamp: Date.now()
  }), V.entries = n, t.timestamp)
    V.index = t.index || 0, V.view = t.view || r, V?.entries?.[V?.index] || (V.entries[V.index] = t, vn());
  else {
    const s = {
      index: i,
      depth: history.length,
      action: "REPLACE",
      view: r,
      timestamp: Date.now()
    };
    history?.replaceState?.(fi(s), "", location.hash), V?.entries && (V.entries[i] = s), vn();
  }
  br(Dr()?.action || "REPLACE", r), history.go = (s = 0) => {
    const o = Dr();
    o.index = Math.max(0, Math.min(V.length, (o.index || 0) + s));
    const a = V.entries[o.index];
    Object.assign(o, a || {}), Ze(!0);
    const l = Bm?.(s);
    return setTimeout(() => {
      Ze(!1);
    }, 0), br(o?.action || "POP", o?.view), l;
  }, history.back = () => history.go(-1), history.forward = () => history.go(1), history.pushState = (s, o, a) => {
    const l = Dr(), c = (l.index || 0) + 1, u = {
      index: c,
      depth: history.length + 1,
      action: "PUSH",
      view: a ? String(a) : l.view || "",
      timestamp: Date.now()
    }, d = jm?.(fi(u, s), o, a);
    return V.entries = V?.entries?.slice?.(0, c), V.entries?.push?.(u), vn(), br("PUSH", u.view), d;
  }, history.replaceState = (s, o, a) => {
    const l = Dr(), c = l?.index || 0, u = {
      ...l,
      index: c,
      depth: history.length,
      action: "REPLACE",
      view: a ? String(a) : l?.view || "",
      timestamp: Date.now()
    }, d = Wm?.(fi(u, s), o, a);
    return V?.entries && (V.entries[c] = u, V.entries[V.index].view = a ? String(a) : l?.view || ""), vn(), br("REPLACE", u.view), d;
  }, $(window, "popstate", (s) => {
    const o = s.state?.[Br], a = V.index ?? 0;
    if (o) {
      const l = o?.index ?? 0;
      let c = "POP";
      l < a ? c = "BACK" : l > a && (c = "FORWARD"), br(c, o?.view || location.hash);
    } else {
      const l = {
        index: a + 1,
        depth: history.length,
        action: "PUSH",
        view: location.hash || "#",
        timestamp: Date.now()
      };
      history.replaceState(fi(l, s.state), "", location.hash), V.entries = V?.entries?.slice?.(0, l.index), V?.entries?.push?.(l), vn(), br("PUSH", l.view);
      return;
    }
  }), $(window, "hashchange", (s) => {
    if (il()) return;
    const o = location.hash || "#";
    V.view !== o && br("PUSH", o);
  });
}, br = (e, t) => {
  const r = Dr();
  V.index = r.index || 0, V.length = history.length, V.action = e || "POP", V.view = t || r.view || location.hash, V.canBack = V.index > 0;
}, qm = (e, t = !1) => {
  const r = e.startsWith("#") ? e : `#${e}`;
  if (t && V?.index > 0) {
    const n = V?.entries?.[V?.index - 1];
    if (n && n.view === r) {
      history.back();
      return;
    }
  }
  t ? (V?.entries?.[V.index]?.view !== r || V?.entries?.[V.index]?.view) && history?.replaceState?.(null, "", r) : history?.pushState?.(null, "", r);
}, hx = (e = `#${location.hash?.replace?.(/^#/, "") || "home"}`, t = {}) => {
  const r = Fe({ value: e });
  let n = !1, i = !1;
  return Q([V, "view"], (s) => {
    if (i || t.ignoreBack && V.action === "BACK") return;
    let o = s;
    t.withoutHashPrefix && (o = s.replace(/^#/, "")), r.value !== o && (n = !0, r.value = o, n = !1);
  }), Q([r, "value"], (s) => {
    if (n) return;
    let o = s;
    t.withoutHashPrefix && !s.startsWith("#") && (o = `#${s}`), V.view !== o && (i = !0, qm(o), i = !1);
  }), r;
}, zt = /* @__PURE__ */ (function(e) {
  return e[e.CONTEXT_MENU = 100] = "CONTEXT_MENU", e[e.DROPDOWN = 90] = "DROPDOWN", e[e.MODAL = 80] = "MODAL", e[e.DIALOG = 70] = "DIALOG", e[e.SIDEBAR = 60] = "SIDEBAR", e[e.OVERLAY = 50] = "OVERLAY", e[e.PANEL = 40] = "PANEL", e[e.TOAST = 30] = "TOAST", e[e.TASK = 20] = "TASK", e[e.VIEW = 10] = "VIEW", e[e.DEFAULT = 0] = "DEFAULT", e;
})({}), Pr = /* @__PURE__ */ new Map(), Js = !1, Gs = !1, rc = 0, Kr = {}, ir = !1, Ze = (e) => {
  ir = e;
}, il = () => ir, Kn = () => `closeable-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, Ar = (e) => {
  const t = e.id || Kn(), r = Object.assign(e, { id: t });
  return r?.hashId == null && (r.hashId = t), Pr.set(t, r), Kr.debug && console.log("[BackNav] Registered:", t, "priority:", e.priority), () => Xm(t);
}, Xm = (e) => {
  const t = Pr.delete(e);
  return Kr.debug && t && console.log("[BackNav] Unregistered:", e), t;
}, Ym = (e) => Array.from(Pr.values()).filter((t) => t.element && !t.element.deref() ? (Pr.delete(t.id), !1) : t.isActive(e)).sort((t, r) => r.priority - t.priority), ef = (e) => Ym(e)[0] || null, Jm = (e) => {
  const t = ef(e);
  return t ? (Kr.debug && console.log("[BackNav] Closing:", t.id, "priority:", t.priority), t?.close?.(e) != !1 ? t : null) : null;
}, px = (e) => {
  let t = 0;
  for (const r of Pr.values()) r.group === e && r.isActive() && (Pr?.delete?.(r.id), r.close() !== !1 && t++);
  return t;
}, mx = (e) => ef(e) != null, Gm = (e) => {
  if (Gs) return !1;
  if (ir)
    return ir = !1, !1;
  if (e?.state?.action) return !1;
  Gs = !0;
  try {
    ir = !0;
    let t;
    if (V.entries && (V.action === "BACK" || V.action === "POP")) {
      const r = V.entries[V.index + 1];
      r && (t = r.view);
    }
    return Jm(t) ? (e.preventDefault?.(), ir = !0, Um?.(), setTimeout(() => {
      ir = !1;
    }, 0), !0) : (ir = !1, !1);
  } finally {
    Gs = !1;
  }
}, Km = (e = {}) => {
  if (Js)
    return console.warn("[BackNav] Already initialized"), () => {
    };
  if (Kr = { ...e }, Js = !0, Vm(location.hash), e.pushInitialState !== !1 && !e.skipPopstateHandler) {
    rc = 0, Ze(!0);
    const r = {
      ...history.state || {},
      backNav: !0,
      depth: rc
    };
    history.pushState(r, "", location.hash || "#"), Ze(!1);
  }
  let t;
  return e.skipPopstateHandler || (t = $(window, "popstate", (n) => {
    n?.state?.action || !Gm(n) && e.preventDefaultNavigation;
  })), Kr.debug && console.log("[BackNav] Initialized", e.skipPopstateHandler ? "(external handler)" : ""), () => {
    t?.(), Js = !1, Pr.clear(), Kr.debug && console.log("[BackNav] Destroyed");
  };
}, Qm = (e, t, r) => Ar({
  id: `ctx-menu-${e.id || Kn()}`,
  priority: 100,
  element: new WeakRef(e),
  group: "context-menu",
  isActive: () => t.value === !0,
  close: () => (t.value = !1, r?.(), !0)
}), Zm = (e, t, r) => Ar({
  id: `modal-${e.id || Kn()}`,
  priority: 80,
  element: new WeakRef(e),
  group: "modal",
  isActive: t ?? (() => {
    const n = e;
    return n?.isConnected && !n?.hasAttribute?.("data-hidden") && n?.checkVisibility?.({
      opacityProperty: !0,
      visibilityProperty: !0
    }) !== !1;
  }),
  close: () => (r?.(), e?.remove?.(), !0)
}), vx = (e, t, r) => Ar({
  id: `sidebar-${e.id || Kn()}`,
  priority: 60,
  element: new WeakRef(e),
  group: "sidebar",
  isActive: () => {
    const n = t.value;
    return !!n && String(n) !== "false";
  },
  close: () => (t.value = !1, r?.(), !1)
}), yx = (e, t, r, n = 50) => Ar({
  id: `overlay-${e.id || Kn()}`,
  priority: n,
  element: new WeakRef(e),
  group: "overlay",
  isActive: t,
  close: () => (r(), !1)
}), gx = (e, t = {}) => {
  const { backdropClass: r = "rs-modal-backdrop", closeOnBackdropClick: n = !0, closeOnEscape: i = !0, onClose: s } = t, o = document.createElement("div");
  o.className = r, o.appendChild(e);
  const a = () => {
    s?.(), o.remove(), document.removeEventListener("keydown", l);
  }, l = (c) => {
    c.key === "Escape" && i && a();
  };
  return i && document.addEventListener("keydown", l), n && o.addEventListener("click", (c) => {
    c.target === o && a();
  }), {
    element: o,
    close: a,
    unregister: Zm(o, void 0, a)
  };
}, tf = /* @__PURE__ */ Symbol.for("lure@localStorageLinkMap");
globalThis[tf] ??= /* @__PURE__ */ new Map();
var Ur = globalThis[tf], ev = (e) => {
  if (!e) return;
  if (typeof e == "function") return e;
  const t = e;
  if (typeof t?.disconnect == "function") return () => t.disconnect?.();
  if (typeof t?.unsubscribe == "function") return () => t.unsubscribe?.();
}, tv = (e, t) => {
  const r = e?.[Hh];
  return typeof r?.without == "function" ? r.without(["setter", "set"], t) : Yr(e, t);
}, rv = (e, t, r = "value") => !e || !(typeof e == "object" || typeof e == "function") ? t : dt(e[r], t) ? tv(e, () => {
  e[r] = t;
}) : t, sl = (e, t, r = "input") => {
  const n = t?.target ?? e;
  return n?.matches?.(r) ? n : n?.querySelector?.(r) ?? e;
}, rf = (e) => e?.matches?.('input[type="radio"]') ? e?.form ?? e?.parentNode ?? e : e, nv = (e, t) => t || (e?.type == "radio" && e?.name ? e.name : e?.querySelector?.('input[type="radio"]:checked')?.name ?? e?.querySelector?.('input[type="radio"]')?.name ?? ""), ol = (e) => `input[type="radio"]${e ? `[name="${globalThis.CSS?.escape?.(e) ?? e}"]` : ""}`, nc = (e, t) => {
  const r = rf(e);
  return e?.type == "radio" && (!t || e.name == t) && e.checked ? e : r?.querySelector?.(`${ol(t)}:checked`) ?? null;
}, iv = (e, t, r) => [...rf(e)?.querySelectorAll?.(ol(r)) ?? (e?.type == "radio" ? [e] : [])].find((n) => n?.value == t) ?? null, Tr = (e, t = {}) => {
  const r = Array.isArray(e) ? e : [e], n = Gu(t);
  return Rm(({ source: s, commit: o }) => {
    const a = s?.element ?? s?.self ?? s;
    if (!a?.addEventListener) return;
    const l = (c) => o(c);
    return r.forEach((c) => a.addEventListener(c, l, n)), () => r.forEach((c) => a.removeEventListener?.(c, l, n));
  }, t);
}, nf = (e) => ({ source: t, commit: r }) => {
  const n = t?.element ?? t?.self ?? t;
  if (!n || typeof MutationObserver > "u") return;
  const i = new MutationObserver((s) => {
    (!e || s.some((o) => o.type == "attributes" && o.attributeName == e)) && r(s);
  });
  return i.observe(n, {
    attributes: !0,
    attributeFilter: e ? [e] : void 0
  }), () => i.disconnect();
}, bx = (e) => ({ source: t, commit: r }) => {
  const n = t?.element ?? t?.self ?? t;
  if (!n || typeof ResizeObserver > "u") return;
  const i = new ResizeObserver((s) => r(s));
  return i.observe(n, { box: e }), () => i.disconnect();
}, Ht = (e) => {
  const t = typeof e.source == "function" ? e.source() : e.source, r = e.forProp ?? "value", n = {
    source: t,
    ref: e.ref,
    forProp: r,
    get(i, s = r) {
      return e.getter?.({
        source: t,
        ref: n.ref,
        linker: n,
        forProp: s,
        event: i,
        reason: i ? "source" : "manual"
      });
    },
    set(i, s, o = r) {
      return e.setter?.(i, {
        source: t,
        ref: n.ref,
        linker: n,
        forProp: o,
        event: s,
        reason: "ref"
      });
    },
    store(i, s, o = r) {
      const a = {
        source: t,
        ref: n.ref,
        linker: n,
        forProp: o,
        event: s,
        reason: "source"
      };
      return e.store ? e.store(i, a) : rv(n.ref, i, o);
    },
    trigger(i, s = r) {
      const o = n.get(i, s);
      return n.store(o, i, s);
    },
    bind() {
      n.unbind(), e.bindImmediately && n.trigger();
      const i = ev(e.trigger?.({
        source: t,
        ref: n.ref,
        linker: n,
        forProp: r,
        reason: "initial",
        commit: (o, a = r) => n.trigger(o, a)
      })), s = n.ref && e.setter ? Q([n.ref, r], (o) => {
        n.set(o, void 0, r);
      }, {
        affectTypes: e.affectTypes ?? ["setter", "manual"],
        triggerImmediately: e.triggerImmediately ?? !0
      }) : null;
      return n.__cleanup = () => {
        i?.(), s?.();
      }, n;
    },
    unbind() {
      n.__cleanup?.(), n.__cleanup = null;
    },
    [Symbol.dispose]() {
      n.unbind();
    },
    __cleanup: null
  };
  return n;
}, sv = (e, t, r, n) => {
  if (r != null)
    return Ur.has(r) && (Ur.get(r)?.[0]?.(), Ur.delete(r)), Ur.getOrInsertComputed?.(r, () => {
      const i = (e ?? localStorage).getItem(r) ?? n?.value ?? n, s = Ye(t) ? t : we(i);
      s.value ??= i;
      const o = new WeakRef(s), a = Q([s, "value"], (c) => {
        Yr(o?.deref?.(), () => {
          (e ?? localStorage).setItem(r, c);
        });
      }), l = (c) => {
        c.storageArea == (e ?? localStorage) && c.key == r && dt(s.value, c.newValue) && (s.value = c.newValue);
      };
      return addEventListener("storage", l), [() => {
        a?.(), removeEventListener("storage", l);
      }, s];
    });
}, kt = (e, t = !0) => e == null ? t ? "#" : "" : !t && e?.startsWith?.("#") ? e?.replace?.("#", "") || "" : t && !e?.startsWith?.("#") ? `#${e || ""}` : (t ? e?.startsWith?.("#") ? e : `#${e || ""}` : e?.replace?.("#", "")) || "", ov = (e, t, r, n = !1) => {
  const i = kt(kt(location?.hash || "", !1) || kt(r || "", !1) || "", n) || "", s = Ye(t) ? t : we(i);
  ht(s) && (s.value ||= i);
  let o = !1, a = 0;
  const l = (d) => {
    il() || a <= 0 && (a = 1, setTimeout(() => {
      const p = kt(location?.hash, !1), f = kt(p || kt(s.value || "", !1), n) || "";
      kt(s.value, !1) !== kt(f, !1) && (o || (o = !0, s.value = f, setTimeout(() => o = !1, 0))), a = 0;
    }, 0));
  }, c = new WeakRef(s), u = Q([s, "value"], (d) => {
    const p = kt(kt(Xe(c?.deref?.()) || d, !1) || kt(location?.hash, !1), !0);
    p != location.hash && Yr(c?.deref?.(), () => {
      o || (Ze(!0), history.pushState("", "", p || location.hash), setTimeout(() => Ze(!1), 0));
    });
  });
  return addEventListener("popstate", l), addEventListener("hashchange", l), () => {
    u?.(), removeEventListener("popstate", l), removeEventListener("hashchange", l);
  };
}, av = (e, t, r) => {
  if (r == null) return;
  const n = e ?? matchMedia(r), i = n?.matches || !1, s = Ye(t) ? t : Kt(i);
  s.value ??= i;
  const o = (a) => s.value = a.matches;
  return n?.addEventListener?.("change", o), () => {
    n?.removeEventListener?.("change", o);
  };
}, lv = (e, t, r) => {
  if (e == null) return;
  const n = r?.value ?? (typeof r != "object" ? r : null) ?? e?.getAttribute?.("data-hidden") == null, i = Ye(t) ? t : Kt(!!n), s = Ht({
    source: e,
    ref: i,
    getter: ({ event: o }) => o?.type != "u2-hidden",
    setter: (o, { source: a }) => Cu(a, "data-hidden", o),
    trigger: Tr(["u2-hidden", "u2-appear"], { passive: !0 })
  }).bind();
  return () => s.unbind();
}, sf = (e, t, r, n) => {
  const i = e?.getAttribute?.(r) ?? (typeof n == "boolean" ? n ? "" : null : Xn(n));
  if (!e) return;
  const s = Ye(t) ? t : we(i);
  ht(s) && !cr(s.value) && (s.value = cr(i) ?? s.value ?? "");
  const o = Ht({
    source: e,
    ref: s,
    getter: ({ source: a }) => a?.getAttribute?.(r),
    setter: (a, { source: l }) => _e(l, r, cr(a)),
    trigger: nf(r)
  }).bind();
  return () => o.unbind();
}, of = (e = "") => e.replace(/^data-/, "").replace(/-([a-z])/g, (t, r) => r.toUpperCase()), cv = (e) => `data-${of(e).replace(/[A-Z]/g, (t) => `-${t.toLowerCase()}`)}`, uv = (e, t, r = "", n) => {
  if (!e || !r) return;
  const i = of(r), s = cv(i), o = e?.dataset?.[i] ?? Xn(n) ?? "", a = Ye(t) ? t : we(o);
  ht(a) && a.value == null && (a.value = o);
  const l = Ht({
    source: e,
    ref: a,
    getter: ({ source: c }) => c?.dataset?.[i] ?? "",
    setter: (c, { source: u }) => $i(u, i, cr(c)),
    trigger: nf(s)
  }).bind();
  return () => l.unbind();
}, af = (e, t, r = "", n) => {
  if (!e || !r) return;
  const i = e?.style?.getPropertyValue?.(r) ?? Xn(n) ?? "", s = Ye(t) ? t : we(i);
  ht(s) && s.value == null && (s.value = i);
  const o = Ht({
    source: e,
    ref: s,
    setter: (a, { source: l }) => D(l, r, a)
  }).bind();
  return () => o.unbind();
}, fv = af, dv = (e, t, r, n) => {
  const i = n == "border-box" ? e?.[r == "inline" ? "offsetWidth" : "offsetHeight"] : e?.[r == "inline" ? "clientWidth" : "clientHeight"] - tl(e, r), s = Ye(t) ? t : w(i);
  ht(s) && (s.value ||= (i ?? s.value) || 1);
  const o = new ResizeObserver((a) => {
    ht(s) && (n == "border-box" && (s.value = r == "inline" ? a[0].borderBoxSize[0].inlineSize : a[0].borderBoxSize[0].blockSize), n == "content-box" && (s.value = r == "inline" ? a[0].contentBoxSize[0].inlineSize : a[0].contentBoxSize[0].blockSize), n == "device-pixel-content-box" && (s.value = r == "inline" ? a[0].devicePixelContentBoxSize[0].inlineSize : a[0].devicePixelContentBoxSize[0].blockSize));
  });
  return (e?.element ?? e?.self ?? e) instanceof HTMLElement && o?.observe?.(e?.element ?? e?.self ?? e, { box: n }), () => o?.disconnect?.();
}, hv = (e, t, r, n) => {
  n != null && typeof (n?.value ?? n) == "number" && e?.scrollTo?.({ [r == "block" ? "top" : "left"]: n?.value ?? n });
  const i = e?.[r == "block" ? "scrollTop" : "scrollLeft"], s = Ye(t) ? t : w(i || 0);
  ht(s) && (s.value ||= (i ?? s.value) || 1), s.value ||= (i ?? s.value) || 0;
  const o = r == "block" ? "scrollTop" : "scrollLeft", a = r == "block" ? "top" : "left", l = Ht({
    source: e,
    ref: s,
    getter: ({ source: c }) => c?.[o] || 0,
    setter: (c, { source: u }) => {
      Math.abs((u?.[o] || 0) - Number(c || 0)) > 1e-3 && u?.scrollTo?.({ [a]: Number(c || 0) });
    },
    trigger: Tr("scroll", { passive: !0 })
  }).bind();
  return () => l.unbind();
}, lf = (e, t) => {
  const r = !!e?.checked || !1, n = Ye(t) ? t : Kt(r);
  ht(n) && n.value !== r && (n.value = r);
  const i = (e?.type == "radio" ? e?.closest?.("input[type='radio']") : e) ?? e, s = Ht({
    source: i,
    ref: n,
    getter: ({ source: o, event: a }) => sl(o, a, 'input[type="checkbox"], input:checked')?.checked ?? e?.checked ?? n?.value,
    setter: (o) => {
      e && e?.checked != o && dr(e, o);
    },
    trigger: Tr([
      "click",
      "input",
      "change"
    ])
  }).bind();
  return () => s.unbind();
}, cf = (e, t, r, n) => {
  if (le(e) || !e || !(e instanceof Node || e?.element instanceof Node)) return;
  const i = nv(e, r), s = nc(e, i)?.value ?? Xn(n) ?? "", o = Ye(t) ? t : we(s);
  ht(o) && !cr(o.value) && (o.value = cr(s) ?? o.value ?? ""), ht(o) && dt(o.value, s) && (o.value = s);
  const a = Ht({
    source: e,
    ref: o,
    getter: ({ source: l, event: c }) => {
      const u = c?.target;
      return u?.matches?.(ol(i)) && u?.checked ? u.value : nc(l, i)?.value ?? o?.value ?? "";
    },
    setter: (l, { source: c }) => {
      const u = iv(c, Xe(l), i);
      u && !u.checked && (dr(u, !0), u.dispatchEvent?.(new Event("change", { bubbles: !0 })));
    },
    trigger: Tr([
      "click",
      "input",
      "change"
    ])
  }).bind();
  return () => a.unbind();
}, uf = (e, t) => {
  if (le(e) || !e || !(e instanceof Node || e?.element instanceof Node)) return;
  const r = e?.value ?? "", n = Ye(t) ? t : we(r);
  ht(n) && !cr(n.value) && (n.value = cr(r) ?? n.value ?? "");
  const i = Ht({
    source: e,
    ref: n,
    getter: ({ source: s, event: o }) => sl(s, o)?.value ?? s?.value ?? n?.value ?? "",
    setter: (s, { source: o }) => {
      const a = Xe(s);
      o && dt(o?.value, a) && (o.value = a ?? "", o?.dispatchEvent?.(new Event("change", { bubbles: !0 })));
    },
    trigger: Tr([
      "click",
      "input",
      "change"
    ])
  }).bind();
  return () => i.unbind();
}, pv = (e, t, r) => {
  if (le(e) || !e || !(e instanceof Node || e?.element instanceof Node)) return;
  const n = e?.value ?? Xn(r) ?? "", i = Ye(t) ? t : we(n);
  ht(i) && i.value == null && (i.value = n);
  const s = Ht({
    source: e,
    ref: i,
    getter: ({ source: o }) => o?.value ?? "",
    setter: (o, { source: a }) => {
      const l = Xe(o) ?? "";
      a && dt(a.value, l) && (a.value = l);
    },
    trigger: Tr("change")
  }).bind();
  return () => s.unbind();
}, mv = (e, t, r = "text", n = {}) => {
  switch (r) {
    case "number":
      return ff(e, t);
    case "checked":
      return lf(e, t);
    case "radio":
      return cf(e, t, n.name, n.initial);
    case "select":
      return pv(e, t, n.initial);
    default:
      return uf(e, t);
  }
}, ff = (e, t) => {
  if (le(e) || !e || !(e instanceof Node || e?.element instanceof Node)) return;
  const r = Number(e?.valueAsNumber) || 0, n = Ye(t) ? t : w(r);
  ht(n) && !n.value && r && (n.value = r);
  const i = Ht({
    source: e,
    ref: n,
    getter: ({ source: s, event: o }) => Number(sl(s, o)?.valueAsNumber || s?.valueAsNumber || 0) || 0,
    setter: (s, { source: o }) => {
      o && (o.type == "range" || o.type == "number") && typeof o?.valueAsNumber == "number" && dt(o?.valueAsNumber, s) && (o.valueAsNumber = Number(s), o?.dispatchEvent?.(new Event("change", { bubbles: !0 })));
    },
    trigger: Tr([
      "click",
      "input",
      "change"
    ])
  }).bind();
  return () => i.unbind();
}, wx = (e, t, r, n) => {
  if (le(e) || !e || !(e instanceof Node || e?.element instanceof Node)) return;
  n || (n = Ye(t) ? t : Fe({}));
  let i = null;
  return (i = new ResizeObserver((s) => {
    r == "border-box" && (n.inlineSize = `${s[0].borderBoxSize[0].inlineSize}px`, n.blockSize = `${s[0].borderBoxSize[0].blockSize}px`), r == "content-box" && (n.inlineSize = `${s[0].contentBoxSize[0].inlineSize}px`, n.blockSize = `${s[0].contentBoxSize[0].blockSize}px`), r == "device-pixel-content-box" && (n.inlineSize = `${s[0].devicePixelContentBoxSize[0].inlineSize}px`, n.blockSize = `${s[0].devicePixelContentBoxSize[0].blockSize}px`);
  })).observe(e?.element ?? e?.self ?? e, { box: r }), () => {
    i?.disconnect?.();
  };
}, xx = (e) => le(e) ? e : mr(e), vv = (e, t) => {
  const r = Bl?.[jl()] || 0, n = Number(r) || 0, i = Ye(t) ? t : w(n);
  return qe(i) && (i.value = n), cp(() => {
    i.value = Bl?.[jl()] || 0;
  });
}, yv = (e, t = "click", r = 0, n = "client", i) => {
  if (le(e) || !e || !(e instanceof Node || e?.element instanceof Node)) return;
  const s = w(0), o = w(0), a = w(r || 0);
  i ? (Object.defineProperty(i, "x", {
    get: () => s.value,
    set: (c) => s.value = c,
    enumerable: !0
  }), Object.defineProperty(i, "y", {
    get: () => o.value,
    set: (c) => o.value = c,
    enumerable: !0
  }), Object.defineProperty(i, "pointerId", {
    get: () => a.value,
    set: (c) => a.value = c,
    enumerable: !0
  })) : i ??= Fe({
    get x() {
      return s.value;
    },
    get y() {
      return o.value;
    },
    set x(c) {
      s.value = c;
    },
    set y(c) {
      o.value = c;
    },
    set pointerId(c) {
      a.value = c;
    },
    get pointerId() {
      return a.value;
    }
  });
  const l = $(e, t || "click", (c) => (c?.pointerId == (r || 0) && (s.value = c[(n || "client") + "X"], o.value = c[(n || "client") + "Y"], a.value = c.pointerId), !0));
  return () => {
    l?.(), s?.(), o?.(), a?.();
  };
}, G = class De {
  _x;
  _y;
  constructor(t = 0, r = 0) {
    this._x = typeof t == "number" ? w(t) : t, this._y = typeof r == "number" ? w(r) : r;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    typeof t == "number" ? this._x.value = t : this._x = t;
  }
  get y() {
    return this._y;
  }
  set y(t) {
    typeof t == "number" ? this._y.value = t : this._y = t;
  }
  get 0() {
    return this._x;
  }
  get 1() {
    return this._y;
  }
  toArray() {
    return [this._x, this._y];
  }
  clone() {
    return new De(this._x.value, this._y.value);
  }
  set(t, r) {
    return this._x.value = t, this._y.value = r, this;
  }
  copy(t) {
    return this._x.value = t.x.value, this._y.value = t.y.value, this;
  }
  add(t) {
    return new De(this._x.value + t.x.value, this._y.value + t.y.value);
  }
  subtract(t) {
    return new De(this._x.value - t.x.value, this._y.value - t.y.value);
  }
  multiply(t) {
    return new De(this._x.value * t, this._y.value * t);
  }
  divide(t) {
    if (t === 0) throw new Error("Division by zero");
    return new De(this._x.value / t, this._y.value / t);
  }
  dot(t) {
    return this._x.value * t.x.value + this._y.value * t.y.value;
  }
  cross(t) {
    return this._x.value * t.y.value - this._y.value * t.x.value;
  }
  magnitude() {
    return Math.sqrt(this._x.value * this._x.value + this._y.value * this._y.value);
  }
  magnitudeSquared() {
    return this._x.value * this._x.value + this._y.value * this._y.value;
  }
  distanceTo(t) {
    const r = this._x.value - t.x.value, n = this._y.value - t.y.value;
    return Math.sqrt(r * r + n * n);
  }
  distanceToSquared(t) {
    const r = this._x.value - t.x.value, n = this._y.value - t.y.value;
    return r * r + n * n;
  }
  normalize() {
    const t = this.magnitude();
    return t === 0 ? new De(0, 0) : new De(this._x.value / t, this._y.value / t);
  }
  equals(t, r = 1e-6) {
    return Math.abs(this._x.value - t.x.value) < r && Math.abs(this._y.value - t.y.value) < r;
  }
  lerp(t, r) {
    const n = Math.max(0, Math.min(1, r));
    return new De(this._x.value + (t.x.value - this._x.value) * n, this._y.value + (t.y.value - this._y.value) * n);
  }
  angleTo(t) {
    const r = this.dot(t), n = this.cross(t);
    return Math.atan2(n, r);
  }
  rotate(t) {
    const r = Math.cos(t), n = Math.sin(t);
    return new De(this._x.value * r - this._y.value * n, this._x.value * n + this._y.value * r);
  }
  projectOnto(t) {
    const r = this.dot(t) / t.magnitudeSquared();
    return t.multiply(r);
  }
  reflect(t) {
    const r = t.normalize(), n = this.dot(r);
    return this.subtract(r.multiply(2 * n));
  }
  clamp(t, r) {
    return new De(Math.max(t.x.value, Math.min(r.x.value, this._x.value)), Math.max(t.y.value, Math.min(r.y.value, this._y.value)));
  }
  min() {
    return Math.min(this._x.value, this._y.value);
  }
  max() {
    return Math.max(this._x.value, this._y.value);
  }
  static zero() {
    return new De(0, 0);
  }
  static one() {
    return new De(1, 1);
  }
  static unitX() {
    return new De(1, 0);
  }
  static unitY() {
    return new De(0, 1);
  }
  static fromAngle(t, r = 1) {
    return new De(Math.cos(t) * r, Math.sin(t) * r);
  }
  static fromPolar(t, r) {
    return De.fromAngle(t, r);
  }
}, J = (e = 0, t = 0) => new G(e, t), gv = class Bt {
  _elements;
  constructor(t = 1, r = 0, n = 0, i = 1) {
    this._elements = [
      typeof t == "number" ? w(t) : t,
      typeof r == "number" ? w(r) : r,
      typeof n == "number" ? w(n) : n,
      typeof i == "number" ? w(i) : i
    ];
  }
  get elements() {
    return this._elements;
  }
  get m00() {
    return this._elements[0];
  }
  get m01() {
    return this._elements[1];
  }
  get m10() {
    return this._elements[2];
  }
  get m11() {
    return this._elements[3];
  }
  set m00(t) {
    typeof t == "number" ? this._elements[0].value = t : this._elements[0] = t;
  }
  set m01(t) {
    typeof t == "number" ? this._elements[1].value = t : this._elements[1] = t;
  }
  set m10(t) {
    typeof t == "number" ? this._elements[2].value = t : this._elements[2] = t;
  }
  set m11(t) {
    typeof t == "number" ? this._elements[3].value = t : this._elements[3] = t;
  }
  get 0() {
    return this._elements[0];
  }
  get 1() {
    return this._elements[1];
  }
  get 2() {
    return this._elements[2];
  }
  get 3() {
    return this._elements[3];
  }
  toArray() {
    return [...this._elements];
  }
  clone() {
    return new Bt(this._elements[0].value, this._elements[1].value, this._elements[2].value, this._elements[3].value);
  }
  set(t, r, n, i) {
    return this._elements[0].value = t, this._elements[1].value = r, this._elements[2].value = n, this._elements[3].value = i, this;
  }
  identity() {
    return this.set(1, 0, 0, 1);
  }
  copy(t) {
    return this._elements[0].value = t.elements[0].value, this._elements[1].value = t.elements[1].value, this._elements[2].value = t.elements[2].value, this._elements[3].value = t.elements[3].value, this;
  }
  multiply(t) {
    const r = this._elements[0].value, n = this._elements[1].value, i = this._elements[2].value, s = this._elements[3].value, o = t.elements[0].value, a = t.elements[1].value, l = t.elements[2].value, c = t.elements[3].value;
    return new Bt(r * o + n * l, r * a + n * c, i * o + s * l, i * a + s * c);
  }
  multiplyScalar(t) {
    return new Bt(this._elements[0].value * t, this._elements[1].value * t, this._elements[2].value * t, this._elements[3].value * t);
  }
  transformVector(t) {
    const r = this._elements[0].value * t.x.value + this._elements[1].value * t.y.value, n = this._elements[2].value * t.x.value + this._elements[3].value * t.y.value;
    return new G(r, n);
  }
  determinant() {
    return this._elements[0].value * this._elements[3].value - this._elements[1].value * this._elements[2].value;
  }
  inverse() {
    const t = this.determinant();
    if (t === 0) return null;
    const r = 1 / t;
    return new Bt(this._elements[3].value * r, -this._elements[1].value * r, -this._elements[2].value * r, this._elements[0].value * r);
  }
  transpose() {
    return new Bt(this._elements[0].value, this._elements[2].value, this._elements[1].value, this._elements[3].value);
  }
  equals(t, r = 1e-6) {
    for (let n = 0; n < 4; n++) if (Math.abs(this._elements[n].value - t.elements[n].value) > r) return !1;
    return !0;
  }
  static rotation(t) {
    const r = Math.cos(t), n = Math.sin(t);
    return new Bt(r, -n, n, r);
  }
  static scale(t, r = t) {
    return new Bt(t, 0, 0, r);
  }
  static shear(t, r) {
    return new Bt(1, t, r, 1);
  }
}, Sx = (e = 1, t = 0, r = 0, n = 1) => new gv(e, t, r, n), Qt = class df {
  _x;
  _y;
  _z;
  constructor(t = 0, r = 0, n = 0) {
    this._x = typeof t == "number" ? w(t) : t, this._y = typeof r == "number" ? w(r) : r, this._z = typeof n == "number" ? w(n) : n;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    typeof t == "number" ? this._x.value = t : this._x = t;
  }
  get y() {
    return this._y;
  }
  set y(t) {
    typeof t == "number" ? this._y.value = t : this._y = t;
  }
  get z() {
    return this._z;
  }
  set z(t) {
    typeof t == "number" ? this._z.value = t : this._z = t;
  }
  get 0() {
    return this._x;
  }
  get 1() {
    return this._y;
  }
  get 2() {
    return this._z;
  }
  toArray() {
    return [
      this._x,
      this._y,
      this._z
    ];
  }
  clone() {
    return new df(this._x.value, this._y.value, this._z.value);
  }
  set(t, r, n) {
    return this._x.value = t, this._y.value = r, this._z.value = n, this;
  }
  copy(t) {
    return this._x.value = t.x.value, this._y.value = t.y.value, this._z.value = t.z.value, this;
  }
}, kx = (e = 0, t = 0, r = 0) => new Qt(e, t, r), bv = class hf {
  _elements;
  constructor(t = 1, r = 0, n = 0, i = 0, s = 1, o = 0, a = 0, l = 0, c = 1) {
    this._elements = [
      typeof t == "number" ? w(t) : t,
      typeof r == "number" ? w(r) : r,
      typeof n == "number" ? w(n) : n,
      typeof i == "number" ? w(i) : i,
      typeof s == "number" ? w(s) : s,
      typeof o == "number" ? w(o) : o,
      typeof a == "number" ? w(a) : a,
      typeof l == "number" ? w(l) : l,
      typeof c == "number" ? w(c) : c
    ];
  }
  get elements() {
    return this._elements;
  }
  get m00() {
    return this._elements[0];
  }
  get m01() {
    return this._elements[1];
  }
  get m02() {
    return this._elements[2];
  }
  get m10() {
    return this._elements[3];
  }
  get m11() {
    return this._elements[4];
  }
  get m12() {
    return this._elements[5];
  }
  get m20() {
    return this._elements[6];
  }
  get m21() {
    return this._elements[7];
  }
  get m22() {
    return this._elements[8];
  }
  set m00(t) {
    typeof t == "number" ? this._elements[0].value = t : this._elements[0] = t;
  }
  set m01(t) {
    typeof t == "number" ? this._elements[1].value = t : this._elements[1] = t;
  }
  set m02(t) {
    typeof t == "number" ? this._elements[2].value = t : this._elements[2] = t;
  }
  set m10(t) {
    typeof t == "number" ? this._elements[3].value = t : this._elements[3] = t;
  }
  set m11(t) {
    typeof t == "number" ? this._elements[4].value = t : this._elements[4] = t;
  }
  set m12(t) {
    typeof t == "number" ? this._elements[5].value = t : this._elements[5] = t;
  }
  set m20(t) {
    typeof t == "number" ? this._elements[6].value = t : this._elements[6] = t;
  }
  set m21(t) {
    typeof t == "number" ? this._elements[7].value = t : this._elements[7] = t;
  }
  set m22(t) {
    typeof t == "number" ? this._elements[8].value = t : this._elements[8] = t;
  }
  get 0() {
    return this._elements[0];
  }
  get 1() {
    return this._elements[1];
  }
  get 2() {
    return this._elements[2];
  }
  get 3() {
    return this._elements[3];
  }
  get 4() {
    return this._elements[4];
  }
  get 5() {
    return this._elements[5];
  }
  get 6() {
    return this._elements[6];
  }
  get 7() {
    return this._elements[7];
  }
  get 8() {
    return this._elements[8];
  }
  toArray() {
    return [...this._elements];
  }
  clone() {
    return new hf(this._elements[0].value, this._elements[1].value, this._elements[2].value, this._elements[3].value, this._elements[4].value, this._elements[5].value, this._elements[6].value, this._elements[7].value, this._elements[8].value);
  }
  set(t, r, n, i, s, o, a, l, c) {
    return this._elements[0].value = t, this._elements[1].value = r, this._elements[2].value = n, this._elements[3].value = i, this._elements[4].value = s, this._elements[5].value = o, this._elements[6].value = a, this._elements[7].value = l, this._elements[8].value = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1);
  }
  copy(t) {
    for (let r = 0; r < 9; r++) this._elements[r].value = t.elements[r].value;
    return this;
  }
}, Ex = (e = 1, t = 0, r = 0, n = 0, i = 1, s = 0, o = 0, a = 0, l = 1) => new bv(e, t, r, n, i, s, o, a, l), vr = class pf {
  _x;
  _y;
  _z;
  _w;
  constructor(t = 0, r = 0, n = 0, i = 1) {
    this._x = typeof t == "number" ? w(t) : t, this._y = typeof r == "number" ? w(r) : r, this._z = typeof n == "number" ? w(n) : n, this._w = typeof i == "number" ? w(i) : i;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    typeof t == "number" ? this._x.value = t : this._x = t;
  }
  get y() {
    return this._y;
  }
  set y(t) {
    typeof t == "number" ? this._y.value = t : this._y = t;
  }
  get z() {
    return this._z;
  }
  set z(t) {
    typeof t == "number" ? this._z.value = t : this._z = t;
  }
  get w() {
    return this._w;
  }
  set w(t) {
    typeof t == "number" ? this._w.value = t : this._w = t;
  }
  get 0() {
    return this._x;
  }
  get 1() {
    return this._y;
  }
  get 2() {
    return this._z;
  }
  get 3() {
    return this._w;
  }
  toArray() {
    return [
      this._x,
      this._y,
      this._z,
      this._w
    ];
  }
  clone() {
    return new pf(this._x.value, this._y.value, this._z.value, this._w.value);
  }
  set(t, r, n, i = 1) {
    return this._x.value = t, this._y.value = r, this._z.value = n, this._w.value = i, this;
  }
  copy(t) {
    return this._x.value = t.x.value, this._y.value = t.y.value, this._z.value = t.z.value, this._w.value = t.w.value, this;
  }
}, Px = (e = 0, t = 0, r = 0, n = 1) => new vr(e, t, r, n), mf = class vf {
  _elements;
  constructor(t = 1, r = 0, n = 0, i = 0, s = 0, o = 1, a = 0, l = 0, c = 0, u = 0, d = 1, p = 0, f = 0, h = 0, m = 0, v = 1) {
    this._elements = [
      typeof t == "number" ? w(t) : t,
      typeof r == "number" ? w(r) : r,
      typeof n == "number" ? w(n) : n,
      typeof i == "number" ? w(i) : i,
      typeof s == "number" ? w(s) : s,
      typeof o == "number" ? w(o) : o,
      typeof a == "number" ? w(a) : a,
      typeof l == "number" ? w(l) : l,
      typeof c == "number" ? w(c) : c,
      typeof u == "number" ? w(u) : u,
      typeof d == "number" ? w(d) : d,
      typeof p == "number" ? w(p) : p,
      typeof f == "number" ? w(f) : f,
      typeof h == "number" ? w(h) : h,
      typeof m == "number" ? w(m) : m,
      typeof v == "number" ? w(v) : v
    ];
  }
  get elements() {
    return this._elements;
  }
  get m00() {
    return this._elements[0];
  }
  get m01() {
    return this._elements[1];
  }
  get m02() {
    return this._elements[2];
  }
  get m03() {
    return this._elements[3];
  }
  get m10() {
    return this._elements[4];
  }
  get m11() {
    return this._elements[5];
  }
  get m12() {
    return this._elements[6];
  }
  get m13() {
    return this._elements[7];
  }
  get m20() {
    return this._elements[8];
  }
  get m21() {
    return this._elements[9];
  }
  get m22() {
    return this._elements[10];
  }
  get m23() {
    return this._elements[11];
  }
  get m30() {
    return this._elements[12];
  }
  get m31() {
    return this._elements[13];
  }
  get m32() {
    return this._elements[14];
  }
  get m33() {
    return this._elements[15];
  }
  set m00(t) {
    typeof t == "number" ? this._elements[0].value = t : this._elements[0] = t;
  }
  set m01(t) {
    typeof t == "number" ? this._elements[1].value = t : this._elements[1] = t;
  }
  set m02(t) {
    typeof t == "number" ? this._elements[2].value = t : this._elements[2] = t;
  }
  set m03(t) {
    typeof t == "number" ? this._elements[3].value = t : this._elements[3] = t;
  }
  set m10(t) {
    typeof t == "number" ? this._elements[4].value = t : this._elements[4] = t;
  }
  set m11(t) {
    typeof t == "number" ? this._elements[5].value = t : this._elements[5] = t;
  }
  set m12(t) {
    typeof t == "number" ? this._elements[6].value = t : this._elements[6] = t;
  }
  set m13(t) {
    typeof t == "number" ? this._elements[7].value = t : this._elements[7] = t;
  }
  set m20(t) {
    typeof t == "number" ? this._elements[8].value = t : this._elements[8] = t;
  }
  set m21(t) {
    typeof t == "number" ? this._elements[9].value = t : this._elements[9] = t;
  }
  set m22(t) {
    typeof t == "number" ? this._elements[10].value = t : this._elements[10] = t;
  }
  set m23(t) {
    typeof t == "number" ? this._elements[11].value = t : this._elements[11] = t;
  }
  set m30(t) {
    typeof t == "number" ? this._elements[12].value = t : this._elements[12] = t;
  }
  set m31(t) {
    typeof t == "number" ? this._elements[13].value = t : this._elements[13] = t;
  }
  set m32(t) {
    typeof t == "number" ? this._elements[14].value = t : this._elements[14] = t;
  }
  set m33(t) {
    typeof t == "number" ? this._elements[15].value = t : this._elements[15] = t;
  }
  get 0() {
    return this._elements[0];
  }
  get 1() {
    return this._elements[1];
  }
  get 2() {
    return this._elements[2];
  }
  get 3() {
    return this._elements[3];
  }
  get 4() {
    return this._elements[4];
  }
  get 5() {
    return this._elements[5];
  }
  get 6() {
    return this._elements[6];
  }
  get 7() {
    return this._elements[7];
  }
  get 8() {
    return this._elements[8];
  }
  get 9() {
    return this._elements[9];
  }
  get 10() {
    return this._elements[10];
  }
  get 11() {
    return this._elements[11];
  }
  get 12() {
    return this._elements[12];
  }
  get 13() {
    return this._elements[13];
  }
  get 14() {
    return this._elements[14];
  }
  get 15() {
    return this._elements[15];
  }
  toArray() {
    return [...this._elements];
  }
  clone() {
    return new vf(this._elements[0].value, this._elements[1].value, this._elements[2].value, this._elements[3].value, this._elements[4].value, this._elements[5].value, this._elements[6].value, this._elements[7].value, this._elements[8].value, this._elements[9].value, this._elements[10].value, this._elements[11].value, this._elements[12].value, this._elements[13].value, this._elements[14].value, this._elements[15].value);
  }
  set(t, r, n, i, s, o, a, l, c, u, d, p, f, h, m, v) {
    return this._elements[0].value = t, this._elements[1].value = r, this._elements[2].value = n, this._elements[3].value = i, this._elements[4].value = s, this._elements[5].value = o, this._elements[6].value = a, this._elements[7].value = l, this._elements[8].value = c, this._elements[9].value = u, this._elements[10].value = d, this._elements[11].value = p, this._elements[12].value = f, this._elements[13].value = h, this._elements[14].value = m, this._elements[15].value = v, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
  }
  copy(t) {
    for (let r = 0; r < 16; r++) this._elements[r].value = t.elements[r].value;
    return this;
  }
}, Mx = (e = 1, t = 0, r = 0, n = 0, i = 0, s = 1, o = 0, a = 0, l = 0, c = 0, u = 1, d = 0, p = 0, f = 0, h = 0, m = 1) => new mf(e, t, r, n, i, s, o, a, l, c, u, d, p, f, h, m), _x = (e) => {
  switch (e.length) {
    case 2:
      return new G(e[0], e[1]);
    case 3:
      return new Qt(e[0], e[1], e[2]);
    case 4:
      return new vr(e[0], e[1], e[2], e[3]);
    default:
      throw new Error(`Unsupported vector dimension: ${e.length}`);
  }
}, Ax = (e) => {
  if (e instanceof G) return [e.x, e.y];
  if (e instanceof Qt) return [
    e.x,
    e.y,
    e.z
  ];
  if (e instanceof vr) return [
    e.x,
    e.y,
    e.z,
    e.w
  ];
  throw new Error("Unsupported vector type");
}, Tx = (e, t, r) => ur(e, new G(t, r)), Cx = (e, t, r = t) => new G(y([e.x, t], () => e.x.value * t.value), y([e.y, r], () => e.y.value * r.value)), Rx = (e, t) => {
  const r = y([t], () => Math.cos(t.value)), n = y([t], () => Math.sin(t.value));
  return new G(y([
    e.x,
    e.y,
    r,
    n
  ], () => e.x.value * r.value - e.y.value * n.value), y([
    e.x,
    e.y,
    r,
    n
  ], () => e.x.value * n.value + e.y.value * r.value));
}, al = (e = 0, t = 0, r = 0, n = 0) => ({
  position: J(e, t),
  size: J(r, n)
}), yf = (e) => ur(e.position, _a(e.size, w(0.5))), gf = (e, t) => y([
  e.position.x,
  e.position.y,
  e.size.x,
  e.size.y,
  t.x,
  t.y
], () => {
  const r = t.x.value >= e.position.x.value && t.x.value <= e.position.x.value + e.size.x.value, n = t.y.value >= e.position.y.value && t.y.value <= e.position.y.value + e.size.y.value;
  return r && n;
}), wv = (e, t) => y([
  e.position.x,
  e.position.y,
  e.size.x,
  e.size.y,
  t.position.x,
  t.position.y,
  t.size.x,
  t.size.y
], () => {
  const r = e.position.x.value + e.size.x.value, n = e.position.y.value + e.size.y.value, i = t.position.x.value + t.size.x.value, s = t.position.y.value + t.size.y.value;
  return !(e.position.x.value > i || r < t.position.x.value || e.position.y.value > s || n < t.position.y.value);
}), xv = (e, t) => {
  const r = y([e.position.x, t.position.x], () => Math.min(e.position.x.value, t.position.x.value)), n = y([e.position.y, t.position.y], () => Math.min(e.position.y.value, t.position.y.value)), i = y([
    e.position.x,
    e.size.x,
    t.position.x,
    t.size.x
  ], () => Math.max(e.position.x.value + e.size.x.value, t.position.x.value + t.size.x.value)), s = y([
    e.position.y,
    e.size.y,
    t.position.y,
    t.size.y
  ], () => Math.max(e.position.y.value + e.size.y.value, t.position.y.value + t.size.y.value));
  return {
    position: new G(r, n),
    size: new G(y([i, r], () => i.value - r.value), y([s, n], () => s.value - n.value))
  };
}, ws = (e, t) => new G(y([
  e.x,
  t.position.x,
  t.size.x
], () => Math.max(t.position.x.value, Math.min(e.x.value, t.position.x.value + t.size.x.value))), y([
  e.y,
  t.position.y,
  t.size.y
], () => Math.max(t.position.y.value, Math.min(e.y.value, t.position.y.value + t.size.y.value)))), Sv = (e, t) => {
  const r = ws(e, t);
  return bf(Qi(e, r));
}, kv = (e) => y([e.size.x, e.size.y], () => e.size.x.value * e.size.y.value), Ox = (e, t) => {
  const r = yf(e), n = _a(e.size, t);
  return {
    position: Qi(r, _a(n, w(0.5))),
    size: n
  };
}, zx = (e, t) => {
  const r = [
    e.position,
    ur(e.position, new G(e.size.x, w(0))),
    ur(e.position, e.size),
    ur(e.position, new G(w(0), e.size.y))
  ].map(t);
  return xv({
    position: r[0],
    size: J(0, 0)
  }, {
    position: r[1],
    size: J(0, 0)
  });
}, $x = (e, t) => new G(y([e.x, t.position.x], () => e.x.value - t.position.x.value), y([e.y, t.position.y], () => e.y.value - t.position.y.value)), Nx = (e, t) => ur(e, t.position), Ix = (e, t, r = "fit") => y([
  e.size.x,
  e.size.y,
  t
], () => {
  const n = e.size.x.value / e.size.y.value, i = t.value;
  let s = e.size.x.value, o = e.size.y.value;
  return r === "fit" ? n > i ? o = s / i : s = o * i : n > i ? s = o * i : o = s / i, {
    position: e.position,
    size: J(s, o)
  };
}), Lx = (e, t, r = w(0.1)) => y([
  e,
  t,
  r
], () => {
  const n = t.value - e.value;
  return e.value + n * r.value;
}), Dx = (e, t, r, n) => y([
  e,
  t,
  r,
  n
], () => (e.value - t.value) / (r.value - t.value) * n.value), Fx = (e, t, r) => {
  const n = y([e, t], () => {
    const i = t.value / e.value;
    return Math.max(20, i * t.value);
  });
  return {
    thumbSize: n,
    thumbPosition: y([
      r,
      e,
      t,
      n
    ], () => {
      const i = e.value - t.value;
      return (i > 0 ? r.value / i : 0) * (t.value - n.value);
    })
  };
}, Hx = (e, t, r = "x") => {
  const n = r === "x" ? t.position.x : t.position.y, i = r === "x" ? t.size.x : t.size.y;
  return y([
    e,
    n,
    i
  ], () => {
    const s = e.value - n.value;
    return Math.max(0, Math.min(1, s / i.value));
  });
}, jx = (e) => y([e], () => {
  const t = e.value;
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}), Wx = (e) => y([e], () => {
  let t = e.value;
  const r = 7.5625, n = 2.75;
  return t < 1 / n ? r * t * t : t < 2 / n ? (t -= 1.5 / n, r * t * t + 0.75) : t < 2.5 / n ? (t -= 2.25 / n, r * t * t + 0.9375) : (t -= 2.625 / n, r * t * t + 0.984375);
}), Bx = (e, t = w(0.95), r = w(0.01)) => y([
  e,
  t,
  r
], () => {
  const n = e.value * t.value;
  return Math.abs(n) < r.value ? 0 : n;
}), Ux = (e, t, r, n = w(50)) => y([
  e,
  t,
  r,
  n
], () => {
  const i = t.value - r.value;
  if (e.value < 0) return -Math.min(n.value, Math.abs(e.value)) * 0.3;
  if (e.value > i) {
    const s = e.value - i;
    return i + Math.min(n.value, s) * 0.3;
  }
  return e.value;
}), ic = (e) => {
  const t = [], r = (n) => {
    n && typeof n == "object" && "value" in n ? t.push(n) : Array.isArray(n) ? n.forEach(r) : n && typeof n == "object" && Object.values(n).forEach(r);
  };
  return r(e), t;
}, y = (e, t) => {
  const r = () => e.map((o) => o && typeof o == "object" && "value" in o ? o.value : o), n = t(...r());
  if (typeof n == "number") {
    const o = w(n), a = () => {
      o.value = t(...r());
    };
    return ic(e).forEach((l) => Q(l, a)), o;
  }
  let i = n;
  const s = () => {
    i = t(...r());
  };
  return ic(e).forEach((o) => Q(o, s)), i;
}, Vx = (e, t) => y([e, t], () => e.value + t.value), qx = (e, t) => y([e, t], () => e.value - t.value), Xx = (e, t) => y([e, t], () => e.value * t.value), Yx = (e, t) => y([e, t], () => e.value / t.value), Jx = (e, t) => y([e, t], () => e.value % t.value), Gx = (e, t) => y([e, t], () => Math.pow(e.value, t.value)), Kx = (e) => y(e, () => Math.sin(e.value)), Qx = (e) => y(e, () => Math.cos(e.value)), Zx = (e) => y(e, () => Math.tan(e.value)), eS = (e) => y(e, () => Math.asin(e.value)), tS = (e) => y(e, () => Math.acos(e.value)), rS = (e) => y(e, () => Math.atan(e.value)), nS = (e, t) => y([e, t], () => Math.atan2(e.value, t.value)), iS = (e, t) => y([e, t], () => Math.hypot(e.value, t.value)), sS = (e) => y(e, () => Math.sqrt(e.value)), oS = (e) => y(e, () => Math.cbrt(e.value)), aS = (e) => y(e, () => Math.abs(e.value)), lS = (e) => y(e, () => Math.sign(e.value)), cS = (e, t, r) => y([
  e,
  t,
  r
], () => Math.min(Math.max(e.value, t.value), r.value)), ur = (e, t) => new G(y([e.x, t.x], () => e.x.value + t.x.value), y([e.y, t.y], () => e.y.value + t.y.value)), Qi = (e, t) => new G(y([e.x, t.x], () => e.x.value - t.x.value), y([e.y, t.y], () => e.y.value - t.y.value)), _a = (e, t) => new G(y([e.x, t], () => e.x.value * t.value), y([e.y, t], () => e.y.value * t.value)), uS = (e, t) => new G(y([e.x, t], () => e.x.value / t.value), y([e.y, t], () => e.y.value / t.value)), fS = (e, t) => y([
  e.x,
  e.y,
  t.x,
  t.y
], () => e.x.value * t.x.value + e.y.value * t.y.value), bf = (e) => y([e.x, e.y], () => Math.sqrt(e.x.value * e.x.value + e.y.value * e.y.value)), dS = (e) => {
  const t = bf(e);
  return new G(y([e.x, t], () => e.x.value / t.value), y([e.y, t], () => e.y.value / t.value));
}, hS = (e, t) => new Qt(y([e.x, t.x], () => e.x.value + t.x.value), y([e.y, t.y], () => e.y.value + t.y.value), y([e.z, t.z], () => e.z.value + t.z.value)), pS = (e, t) => new Qt(y([e.x, t.x], () => e.x.value - t.x.value), y([e.y, t.y], () => e.y.value - t.y.value), y([e.z, t.z], () => e.z.value - t.z.value)), mS = (e, t) => new Qt(y([e.x, t], () => e.x.value * t.value), y([e.y, t], () => e.y.value * t.value), y([e.z, t], () => e.z.value * t.value)), vS = (e, t) => new Qt(y([e.x, t], () => e.x.value / t.value), y([e.y, t], () => e.y.value / t.value), y([e.z, t], () => e.z.value / t.value)), yS = (e, t) => y([
  e.x,
  e.y,
  e.z,
  t.x,
  t.y,
  t.z
], () => e.x.value * t.x.value + e.y.value * t.y.value + e.z.value * t.z.value), gS = (e, t) => new Qt(y([
  e.y,
  e.z,
  t.y,
  t.z
], () => e.y.value * t.z.value - e.z.value * t.y.value), y([
  e.z,
  e.x,
  t.z,
  t.x
], () => e.z.value * t.x.value - e.x.value * t.z.value), y([
  e.x,
  e.y,
  t.x,
  t.y
], () => e.x.value * t.y.value - e.y.value * t.x.value)), Ev = (e) => y([
  e.x,
  e.y,
  e.z
], () => Math.sqrt(e.x.value * e.x.value + e.y.value * e.y.value + e.z.value * e.z.value)), bS = (e) => {
  const t = Ev(e);
  return new Qt(y([e.x, t], () => e.x.value / t.value), y([e.y, t], () => e.y.value / t.value), y([e.z, t], () => e.z.value / t.value));
}, wS = (e, t) => new vr(y([e.x, t.x], () => e.x.value + t.x.value), y([e.y, t.y], () => e.y.value + t.y.value), y([e.z, t.z], () => e.z.value + t.z.value), y([e.w, t.w], () => e.w.value + t.w.value)), xS = (e, t) => new vr(y([e.x, t.x], () => e.x.value - t.x.value), y([e.y, t.y], () => e.y.value - t.y.value), y([e.z, t.z], () => e.z.value - t.z.value), y([e.w, t.w], () => e.w.value - t.w.value)), SS = (e, t) => new vr(y([e.x, t], () => e.x.value * t.value), y([e.y, t], () => e.y.value * t.value), y([e.z, t], () => e.z.value * t.value), y([e.w, t], () => e.w.value * t.value)), kS = (e, t) => new vr(y([e.x, t], () => e.x.value / t.value), y([e.y, t], () => e.y.value / t.value), y([e.z, t], () => e.z.value / t.value), y([e.w, t], () => e.w.value / t.value)), ES = (e, t) => y([
  e.x,
  e.y,
  e.z,
  e.w,
  t.x,
  t.y,
  t.z,
  t.w
], () => e.x.value * t.x.value + e.y.value * t.y.value + e.z.value * t.z.value + e.w.value * t.w.value), Pv = (e) => y([
  e.x,
  e.y,
  e.z,
  e.w
], () => Math.sqrt(e.x.value * e.x.value + e.y.value * e.y.value + e.z.value * e.z.value + e.w.value * e.w.value)), PS = (e) => {
  const t = Pv(e);
  return new vr(y([e.x, t], () => e.x.value / t.value), y([e.y, t], () => e.y.value / t.value), y([e.z, t], () => e.z.value / t.value), y([e.w, t], () => e.w.value / t.value));
}, rt = (e, t, r, ...n) => {
  if (r == sf || r == _e) {
    const c = Sr?.get?.(e)?.get?.(_e)?.get?.(n[0])?.[0];
    if (c) return c;
  }
  const i = (t ?? mr)?.(null), s = r?.(e, i, ...n), o = s && typeof s == "object" && typeof s?.unbind == "function" ? s : null, a = o?.ref ?? i, l = o ? () => o.unbind() : s;
  return l && a && be(a, Symbol.dispose, l), a;
}, MS = (e, ...t) => rt(e, w, vv, ...t), Mv = (e, ...t) => rt(e, we, sf, ...t), _S = (e, ...t) => rt(e, we, uv, ...t), AS = (e, ...t) => rt(e, we, af, ...t), TS = (e, ...t) => rt(e, we, fv, ...t), _v = (e, ...t) => rt(e, we, uf, ...t), CS = (e, ...t) => rt(e, we, cf, ...t), Av = (e, ...t) => rt(e, w, ff, ...t), wf = (...e) => {
  if (Ur.has(e[0])) return Ur.get(e[0])?.[1];
  const t = sv, r = (we ?? mr)?.(null), [n, i] = t?.(null, r, ...e);
  return n && r && be(r, Symbol.dispose, n), r;
}, or = (e, ...t) => rt(e, w, dv, ...t), Tv = (e, ...t) => rt(e, Kt, lf, ...t), xs = (e, ...t) => rt(e, w, hv, ...t), Cv = (e, ...t) => rt(e, Kt, lv, ...t), Rv = (...e) => rt(null, Kt, av, ...e), RS = (...e) => rt(null, we, ov, ...e), OS = (e, t) => {
  const r = qi(e);
  return Nh(r) ? Fe(_u(r)) : mr(r, t);
}, Ov = (e, t = 0, r) => {
  const n = toRef(e), i = (c) => qi(n)?.[["scrollWidth", "scrollHeight"][t] || "scrollWidth"] - 1 || 1, s = xs(e, ["inline", "block"][t]), o = or(e, ["inline", "block"][t], "content-box"), a = Dn(s, i), l = () => {
    s?.[Ln]?.(), a?.[Ln]?.();
  };
  return Q(o, (c) => {
    l?.();
  }), $(r || e, "input", () => {
    l?.();
  }), $(r || e, "change", () => {
    l?.();
  }), et(() => {
    l?.();
  }), a;
}, zS = (e, t, r) => {
  const n = t === 0 ? y([], () => e.clientWidth) : y([], () => e.clientHeight);
  return y([n, r], () => {
    const i = n.value / r.value;
    return Math.max(20, i * n.value);
  });
}, zv = (e, t, r) => {
  asWeak(e);
  const n = xs(e, ["inline", "block"][t]), i = or(e, ["inline", "block"][t], "content-box"), s = Dn(i, (a) => a + (tl(e, ["inline", "block"][t]) || 0)), o = () => {
    i?.[Ln]?.(), s?.[Ln]?.();
  };
  return Q(n, (a) => {
    o?.();
  }), $(r || e, "input", () => {
    o?.();
  }), $(r || e, "change", () => {
    o?.();
  }), et(() => {
    o?.();
  }), s;
}, $S = (e, ...t) => rt(e, Fe({
  x: 0,
  y: 0,
  pointerId: 0
}), yv, ...t);
function xf(e, t = 4) {
  let r = 0;
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    if (i === " ") r += 1;
    else if (i === "	") r += t - r % t;
    else break;
  }
  return r;
}
function Sf(e, t, r = 4) {
  let n = 0, i = 0;
  for (; i < e.length && n < t; ) {
    const s = e[i];
    if (s === " ")
      n += 1, i++;
    else if (s === "	")
      n += r - n % r, i++;
    else break;
  }
  return e.slice(i);
}
function $v(e) {
  return e.includes(`\r
`) ? `\r
` : e.includes("\r") ? "\r" : `
`;
}
function Nv(e, t) {
  for (e = Math.abs(e), t = Math.abs(t); t; ) [e, t] = [t, e % t];
  return e;
}
function Iv(e, { ignoreFirstLine: t = !0, tabWidth: r = 4 } = {}) {
  const n = e.split(/\r\n|\n|\r/), i = t ? 1 : 0, s = [];
  for (let d = i; d < n.length; d++) {
    const p = n[d];
    p.trim() !== "" && s.push(xf(p, r));
  }
  if (s.length === 0) return {
    min: 0,
    step: 0,
    allEven: !0,
    allDiv4: !0
  };
  const o = Math.min(...s), a = s.map((d) => d - o).filter((d) => d > 0);
  let l = 0;
  for (const d of a) l = l ? Nv(l, d) : d;
  const c = s.every((d) => d % 2 === 0), u = s.every((d) => d % 4 === 0);
  return l === 0 ? l = u ? 4 : c ? 2 : 1 : l % 4 === 0 ? l = 4 : l % 2 === 0 ? l = 2 : l = 1, {
    min: o,
    step: l,
    allEven: c,
    allDiv4: u
  };
}
function Lv(e, t, r = "floor", n = 4) {
  if (!t || t <= 1) return e;
  const i = xf(e, n);
  if (i === 0) return e;
  let s;
  r === "nearest" ? s = Math.round(i / t) * t : r === "ceil" ? s = Math.ceil(i / t) * t : s = Math.floor(i / t) * t;
  const o = i - s;
  return o > 0 ? Sf(e, o, n) : o < 0 ? " ".repeat(-o) + e : e;
}
function Dv(e, { scope: t = "void-only" } = {}) {
  if (!e || typeof e != "string") return e;
  const r = /* @__PURE__ */ new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr"
  ]);
  let n = "", i = 0;
  const s = e.length;
  for (; i < s; ) {
    const o = e[i];
    if (o !== "<") {
      n += o, i++;
      continue;
    }
    if (e.startsWith("<!--", i)) {
      const v = e.indexOf("-->", i + 4);
      if (v === -1) {
        n += e.slice(i);
        break;
      }
      n += e.slice(i, v + 3), i = v + 3;
      continue;
    }
    if (e[i + 1] === "!" || e[i + 1] === "?") {
      const v = e.indexOf(">", i + 2);
      if (v === -1) {
        n += e.slice(i);
        break;
      }
      n += e.slice(i, v + 1), i = v + 1;
      continue;
    }
    if (e[i + 1] === "/") {
      const v = e.indexOf(">", i + 2);
      if (v === -1) {
        n += e.slice(i);
        break;
      }
      n += e.slice(i, v + 1), i = v + 1;
      continue;
    }
    let a = i + 1;
    for (; a < s && /\s/.test(e[a]); ) a++;
    const l = a;
    for (; a < s && /[A-Za-z0-9:-]/.test(e[a]); ) a++;
    const c = e.slice(l, a).toLowerCase();
    let u = a, d = null;
    for (; u < s; ) {
      const v = e[u];
      if (d)
        v === d && (d = null), u++;
      else if (v === '"' || v === "'")
        d = v, u++;
      else {
        if (v === ">") break;
        u++;
      }
    }
    if (u >= s) {
      n += e.slice(i);
      break;
    }
    const p = e.slice(i, u + 1);
    if (!(t === "all" || t === "input-only" && c === "input" || t === "void-only" && r.has(c))) {
      n += p, i = u + 1;
      continue;
    }
    let f = "", h = null, m = !1;
    for (let v = 0; v < p.length; v++) {
      const b = p[v];
      if (h) {
        f += b, b === h && (h = null);
        continue;
      }
      if (b === '"' || b === "'") {
        h = b, f += b, m = !1;
        continue;
      }
      if (b === `
` || b === "\r" || b === "	" || b === " ") {
        m || (f += " ", m = !0);
        continue;
      }
      f += b, m = !1;
    }
    f = f.replace(/\s*(\/?)\s*>$/, "$1>"), n += f, i = u + 1;
  }
  return n;
}
function Fv(e, { preserveCommentGaps: t = !0 } = {}) {
  if (!e || typeof e != "string") return e;
  if (!t) return e.replace(/>\s+</g, "><");
  const r = "";
  let n = e;
  return n = n.replace(/-->([^\S\r\n]+)<!--/g, `-->${r}<!--`).replace(/-->([^\S\r\n]+)</g, `-->${r}<`).replace(/>([^\S\r\n]+)<!--/g, `>${r}<!--`), n = n.replace(/>\s+</g, "><"), n = n.replace(new RegExp(r, "g"), " "), n;
}
function kf(e, { normalizeIndent: t = !0, ignoreFirstLine: r = !0, tabWidth: n = 4, alignStep: i = "auto", quantize: s = "none" } = {}) {
  if (!e || typeof e != "string" || e.indexOf("<") === -1) return e;
  e = e?.trim?.();
  const o = [], a = e.replace(/<(pre|textarea|script|style)\b[\s\S]*?<\/\1>/gi, (m) => `\0${o.push(m) - 1}\0`), l = $v(a), c = a.split(/\r\n|\n|\r/), u = r ? 1 : 0, { min: d, step: p } = Iv(a, {
    ignoreFirstLine: r,
    tabWidth: n
  });
  if (t && d > 0) for (let m = u; m < c.length; m++) {
    const v = c[m];
    v.trim() !== "" && (c[m] = Sf(v, d, n));
  }
  let f = i === "auto" ? p : i;
  if (s !== "none" && f > 1) for (let m = u; m < c.length; m++) {
    const v = c[m];
    v.trim() !== "" && (c[m] = Lv(v, f, s, n));
  }
  let h = c.join(l);
  return h = Dv(h, { scope: "void-only" }), h = Fv(h), h.replace(/\u0000(\d+)\u0000/g, (m, v) => o[+v])?.trim?.();
}
function Hv(e, ...t) {
  const r = t?.[0] ?? "", n = e.indexOf(r);
  if (n < 0) {
    const l = t?.join?.("") ?? "";
    return /<([A-Za-z\/!?])[\w\W]*$/.test(l) && !/>[\w\W]*$/.test(l);
  }
  const i = e.slice(0, n + 1).join("");
  let s = !1, o = !1, a = !1;
  for (let l = 0; l < i.length; l++) {
    const c = i[l], u = i[l + 1] ?? "";
    if (!s) {
      c === "<" && /[A-Za-z\/!?]/.test(u) && (s = !0, o = !1, a = !1);
      continue;
    }
    if (!o && !a) {
      if (c === '"') {
        a = !0;
        continue;
      }
      if (c === "'") {
        o = !0;
        continue;
      }
      if (c === ">") {
        s = !1;
        continue;
      }
    } else if (a) {
      if (c === '"') {
        a = !1;
        continue;
      }
    } else if (o && c === "'") {
      o = !1;
      continue;
    }
  }
  return s;
}
var Ef = /* @__PURE__ */ Symbol.for("lure@EMap");
globalThis[Ef] ??= /* @__PURE__ */ new WeakMap();
var Ks = globalThis[Ef], jv = (e) => {
  const t = e.match(/^([a-zA-Z0-9\-]+)?(?:#([a-zA-Z0-9\-_]+))?((?:\.[a-zA-Z0-9\-_]+)*)$/);
  if (!t) return {
    tag: e,
    id: null,
    className: null
  };
  const [, r = "div", n, i] = t;
  return {
    tag: r,
    id: n,
    className: i ? i.replace(/\./g, " ").trim() : null
  };
}, Qs = (e) => {
  if (typeof e != "string" || !e?.trim?.()) return -1;
  const t = e.match(/^#\{(\d+)\}$/);
  if (t) return parseInt(t[1] ?? "-1", 10);
  const r = e.match(/#\{(\d+)\}/);
  return r ? parseInt(r[1] ?? "-1", 10) : -1;
}, Wv = (e, t, r, n) => {
  if (!e) return e;
  const i = e.getAttribute("style"), s = i != null ? dp(i, t) : null;
  if (e != null) {
    const o = [], a = (k) => {
      const x = Array.from(e?.attributes || []).find((_) => _.name == k && _.value?.includes?.("#{"));
      if (x) {
        const _ = [k, Qs(x?.value) ?? -1];
        return o.push(_), _;
      }
      return [k, -1];
    };
    [
      "dataset",
      "style",
      "classList",
      "visible",
      "aria",
      "value",
      "checked",
      "valueAsNumber",
      "placeholder",
      "ref"
    ].forEach((k) => {
      k === "style" && s != null || a(k);
    });
    const l = (k, x) => {
      const _ = [];
      for (const P of Array.from(e?.attributes || [])) {
        const N = Array.isArray(k) ? k?.some?.((de) => de == "") : k == "", L = (Array.isArray(k) ? k.find((de) => P.name?.startsWith?.(de)) : k = P.name?.startsWith?.(k) ? k : "") ?? "", M = P.name.trim()?.replace?.(L, ""), S = P.value?.includes?.("#{") && P.value?.includes?.("}"), W = Qs(P?.value), Z = Array.isArray(x) ? x?.some?.((de) => M?.startsWith?.(de)) : x == M;
        S && (L == "" && N || L != "") && W >= 0 && !Z && _.push([M, W]);
      }
      return _;
    }, c = (k, x, _ = "") => {
      const P = /* @__PURE__ */ new Map();
      for (const N of Array.from(e?.attributes || [])) {
        const L = Array.isArray(k) ? k?.some?.((ne) => ne == "") : k == "", M = (Array.isArray(k) ? k.find((ne) => N.name?.startsWith?.(ne)) : k = N.name?.startsWith?.(k) ? k : "") ?? "", S = N.name.trim()?.replace?.(M, ""), W = N.value?.includes?.("#{") && N.value?.includes?.("}"), Z = Qs(N?.value) ?? -1, de = Array.isArray(x) ? x?.some?.((ne) => S?.startsWith?.(ne)) : x == S, xe = (Array.isArray(_) ? _?.some?.((ne) => N.name === ne) : N.name === _) && _ !== "";
        if (W && (M == "" && L || M != "" || xe) && Z >= 0 && !de) {
          const ne = xe ? N.name : S;
          P.has(ne) || P.set(ne, []), P.get(ne)?.push(Z);
        }
      }
      return Array.from(P.entries());
    };
    let u = l(["prop:"], []), d = c(["on:", "@"], [], ""), p = c(["ref:"], [], ["ref"]), f = l(["attr:", ""], [
      "ref",
      "value",
      "placeholder",
      "checked",
      "valueAsNumber"
    ]);
    s != null && (f = f.filter(([k]) => k !== "style"));
    const h = Object.fromEntries(o?.filter?.((k) => k[1] >= 0)?.map?.((k) => [k[0], t?.[k[1]] ?? null]) ?? []);
    h.attributes = Object.fromEntries(f?.filter?.((k) => k[1] >= 0)?.map?.((k) => [k[0], t?.[k[1]] ?? null]) ?? []), h.properties = Object.fromEntries(u?.filter?.((k) => k[1] >= 0)?.map?.((k) => [k[0], t?.[k[1]] ?? null]) ?? []), h.on = Object.fromEntries(d?.filter?.((k) => k[1]?.some?.((x) => x >= 0))?.map?.((k) => [k[0], k[1]?.map?.((x) => t?.[x]).filter((x) => x != null)]) ?? []), s?.kind === "direct" ? h.style = s.value : s?.kind === "template" && (h.style = s.binding), h.style == null && sr(h.attributes?.style) && (h.style = h.attributes.style, delete h.attributes.style);
    const m = (k) => k != null && typeof k == "object" && "value" in k;
    if (e?.matches?.("input, select, textarea")) {
      const k = () => {
        const x = e;
        if (m(h.value) && (x.type !== "radio" || x.checked)) {
          const _ = x.valueAsNumber, P = _ != null && !Number.isNaN(_) ? _ : x.value;
          Object.is(h.value.value, P) || (h.value.value = P);
        }
        m(h.checked) && !Object.is(h.checked.value, x.checked) && (h.checked.value = x.checked), m(h.valueAsNumber) && !Object.is(h.valueAsNumber.value, x.valueAsNumber) && (h.valueAsNumber.value = x.valueAsNumber);
      };
      e.addEventListener("input", k, { passive: !0 }), e.addEventListener("change", k, { passive: !0 });
    }
    const v = o?.find?.((k) => k[0] == "ref" && k[1] >= 0)?.[1];
    if (v != null && v >= 0) {
      const k = t?.[v];
      typeof k == "function" ? k?.(e) : k != null && typeof k == "object" && (k.value = e);
    }
    p?.forEach?.((k) => {
      k?.[1]?.filter?.((x) => x != null && x >= 0)?.map?.((x) => t?.[x])?.filter?.((x) => x != null)?.forEach?.((x) => {
        typeof x == "function" ? x?.(e) : x != null && typeof x == "object" && (x.value = e);
      });
    });
    const b = (k) => {
      if (k == null) return;
      const x = (_) => f?.some?.((P) => P[0] == _) || o?.some?.((P) => P[0] == _) || _?.startsWith?.("ref:") || _ == "ref";
      for (const _ of Array.from(k?.attributes || [])) (_.value?.includes?.("#{") && _.value?.includes?.("}") && x(_.name) || _.value?.startsWith?.("#{") && _.value?.endsWith?.("}") || _.name?.includes?.(":") || _.name?.includes?.("ref:") || _.name == "ref") && k?.removeAttribute?.(_.name);
      for (const _ of Array.from(k?.attributes || [])) typeof _.value == "string" && /#\{\d+\}/.test(_.value) && k?.removeAttribute?.(_.name);
    };
    s?.kind === "static" && xa(e, s.cssText), b(e), vp(e), Ks?.has?.(e) || Ks?.set?.(e, Wn(e, h));
  }
  return Ks?.get?.(e) ?? e;
}, Bv = (e, ...t) => {
  const r = [];
  for (let i = 0; i < e?.length; i++) {
    const s = e?.[i], o = t?.[i];
    r.push(Ee(s)), r.push(o);
  }
  if (r?.length <= 1) return me(r?.[0], null, 0);
  const n = document.createDocumentFragment();
  return n.append(...r?.filter?.((i) => i != null)?.map?.((i, s) => me(i, null, s))?.filter?.((i) => i != null)), n;
};
function Uv(e, ...t) {
  return e?.at?.(0)?.trim?.()?.startsWith?.("<") && e?.at?.(-1)?.trim?.()?.endsWith?.(">") ? qv({ createElement: null })(e, ...t) : Bv(e, ...t);
}
var Vv = (e) => e != null && e instanceof HTMLElement && !(e instanceof DocumentFragment || e instanceof HTMLBodyElement && e != document.body), sc = (e, t, r) => {
  r != null && (r.boundParent = e);
  let n = me(r, null, -1, e);
  ge(n) ? n?.parentNode != e && !n?.contains?.(e) && n != null && t?.replaceWith?.(qe(n) && (typeof n?.value == "object" || typeof n?.value == "function") && ge(n?.value) ? n?.value : n) : t?.remove?.();
};
function qv({ createElement: e = null } = {}) {
  return function(t, ...r) {
    let n = [];
    const i = [], s = [];
    for (let f = 0; f < t.length; f++)
      if (n.push(t?.[f] || ""), f < r.length)
        if (t[f]?.trim()?.endsWith?.("<")) {
          const h = jv(r?.[f]);
          n.push(h.tag || "div"), h.id && n.push(` id="${h.id}"`), h.className && n.push(` class="${h.className}"`);
        } else {
          const h = Hv(t, t?.[f] || "", t?.[f + 1] || ""), m = /[\w:\-\.\]]\s*=\s*$/.test(t[f]?.trim?.() ?? "") || t[f]?.trim?.()?.endsWith?.("="), v = t[f]?.trim?.()?.match?.(/['"]$/), b = t[f + 1]?.trim?.()?.match?.(/^['"]/) ?? v, k = v && b, x = m;
          if ((x || k) && h) {
            const _ = x && !k, P = s.length;
            n.push((typeof r?.[f] == "string" ? r?.[f]?.trim?.() != "" : r?.[f] != null) ? _ ? `"#{${P}}"` : `#{${P}}` : ""), s.push(r?.[f]);
          } else if (!h) {
            const _ = i.length;
            n.push((typeof r?.[f] == "string" ? r?.[f]?.trim?.() != "" : r?.[f] != null) ? le(r?.[f]) ? String(r?.[f])?.trim?.() : `<!--o:${_}-->` : ""), i.push(r?.[f]);
          }
        }
    const o = kf(n.join("").trim()), a = /* @__PURE__ */ new WeakMap(), l = new DOMParser().parseFromString(o, "text/html"), c = (l instanceof HTMLTemplateElement || l?.matches?.("template") ? l : l.querySelector("template"))?.content ?? l.body ?? l, u = document.createDocumentFragment(), d = Array.from(c.childNodes)?.filter((f) => f instanceof Node).map((f) => (!Vv(f?.parentNode) && f?.parentNode != u && (f?.remove?.(), f != null && u?.append?.(f)), f));
    let p = [];
    return d.forEach((f) => {
      const h = f ? document.createTreeWalker(f, NodeFilter.SHOW_ALL, null) : null;
      do {
        const m = h?.currentNode;
        p.push(m);
      } while (h?.nextNode?.());
    }), p?.filter?.((f) => f?.nodeType == Node.COMMENT_NODE)?.forEach?.((f) => {
      if (f?.nodeValue?.trim?.()?.includes?.("o:") && Number.isInteger(parseInt(f?.nodeValue?.trim?.()?.slice?.(2) ?? "-1"))) {
        let h = i?.[parseInt(f?.nodeValue?.trim?.()?.slice?.(2) ?? "-1") ?? -1];
        if (h == null || h === void 0 || (typeof h == "string" ? h : null)?.trim?.() == "") f?.remove?.();
        else {
          const m = f?.parentNode;
          Array.isArray(h) || h instanceof Map || h instanceof Set ? sc?.(m, f, h = nl(h, null, m)) : h != null && sc?.(m, f, h);
        }
      }
      f?.isConnected && f?.remove?.();
    }), p?.filter((f) => f.nodeType == Node.ELEMENT_NODE)?.map?.((f) => {
      Wv(f, s, i, a);
    }), Array.from(u?.childNodes)?.length > 1 ? u : u?.childNodes?.[0];
  };
}
var Ee = (e, ...t) => {
  if (typeof e == "string") {
    if (e?.trim?.()?.startsWith?.("<") && e?.trim?.()?.endsWith?.(">")) {
      const r = new DOMParser().parseFromString(kf(e?.trim?.()), "text/html"), n = r.querySelector("template")?.content ?? r.body;
      if (n instanceof HTMLBodyElement) {
        const i = document.createDocumentFragment();
        return i.append(...Array.from(n.childNodes ?? [])), Array.from(i.childNodes)?.length > 1 ? i : i?.childNodes?.[0];
      }
      if (n instanceof DocumentFragment) return n;
      if (n?.childNodes?.length > 1) {
        const i = document.createDocumentFragment();
        return i.append(...Array.from(n?.childNodes ?? [])), i;
      }
      return n?.childNodes?.[0] ?? new Text(e);
    }
    return new Text(e);
  } else {
    if (typeof e == "function") return Ee(e?.());
    if (Array.isArray(e) && t) return Uv(e, ...t);
    if (e instanceof Node) return e;
  }
  return me(e);
}, Pf = /* @__PURE__ */ Symbol.for("lur.e@propStore");
globalThis[Pf] ??= /* @__PURE__ */ new WeakMap();
var di = globalThis[Pf], Mf = /* @__PURE__ */ Symbol.for("lur.e@CSM");
globalThis[Mf] ??= /* @__PURE__ */ new WeakMap();
var oc = globalThis[Mf], _f = (e) => e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(), ac = (e) => {
  const t = _f(e);
  return [
    "border-box",
    "content-box",
    "device-pixel-content-box"
  ].indexOf(t) >= 0 ? t : null;
}, hi = (e) => {
  const t = _f(e);
  return t?.startsWith?.("inline") ? "inline" : t?.startsWith?.("block") ? "block" : null;
}, Xv = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", zn = /* @__PURE__ */ Symbol.for("@defKeys@"), ll = /* @__PURE__ */ Symbol.for("lur.e@rawPropertyGetter"), Bn = typeof document < "u" ? document?.createElement?.("style") : null;
function Af(e, t) {
  for (let r = e; r; r = Object.getPrototypeOf(r)) {
    const n = Object.getOwnPropertyDescriptor(r, t);
    if (n) return n;
  }
}
function Yv(e, t) {
  const r = Af(e, t), n = r?.get && r.get[ll];
  return typeof n == "function" ? n(e) : Reflect.get(e, t, e);
}
function Jv(e) {
  const t = /* @__PURE__ */ new WeakMap();
  return new Proxy(e, {
    get(r, n) {
      const i = Af(r, n), s = i?.get && i.get[ll];
      if (typeof s == "function") return s(r);
      const o = Reflect.get(r, n, r), a = Object.getOwnPropertyDescriptor(r, n);
      if (a && !a.configurable && "value" in a && !a.writable) return o;
      if (n !== "constructor" && !a && i?.value === o && typeof o == "function") {
        const l = t.get(o);
        if (l) return l;
        const c = o.bind(r);
        return t.set(o, c), c;
      }
      return o;
    },
    set(r, n, i) {
      return Reflect.set(r, n, i, r);
    }
  });
}
var lc = (e, t, r) => e == "attr" ? Mv.bind(null, t, r || "") : e == "media" ? Rv : e == "query" ? (n) => $e?.(r || n || "", t) : e == "query-shadow" ? (n) => $e?.(r || n || "", t?.shadowRoot ?? t) : e == "localStorage" ? wf : e == "inline-size" ? or.bind(null, t, "inline", ac(r) || "border-box") : e == "content-box" ? or.bind(null, t, hi(r) || "inline", "content-box") : e == "block-size" ? or.bind(null, t, "block", ac(r) || "border-box") : e == "border-box" ? or.bind(null, t, hi(r) || "inline", "border-box") : e == "scroll" ? xs.bind(null, t, hi(r) || "inline") : e == "device-pixel-content-box" ? or.bind(null, t, hi(r) || "inline", "device-pixel-content-box") : e == "checked" ? Tv.bind(null, t) : e == "value" ? _v.bind(null, t) : e == "value-as-number" ? Av.bind(null, t) : mr;
Bn && typeof document < "u" && document.querySelector?.("head")?.appendChild?.(Bn);
var cc = (e) => e == "query" || e == "query-shadow" ? "input" : e == "media" ? !1 : e == "localStorage" || e == "attr" ? null : e == "inline-size" || e == "block-size" || e == "border-box" || e == "content-box" || e == "scroll" || e == "device-pixel-content-box" ? 0 : e == "checked" ? !1 : e == "value" ? "" : e == "value-as-number" ? 0 : null;
Bn && (Bn.innerHTML = up);
function Gv(e) {
  const t = e.prototype ?? Object.getPrototypeOf(e) ?? e, r = t?.$init ?? e?.$init;
  return t.$init = function(...n) {
    r?.call?.(this, ...n);
    const i = {};
    let s = Object.getPrototypeOf(this) ?? this;
    for (; s; ) {
      if (Object.hasOwn(s, zn)) {
        const o = Object.assign({}, Object.getOwnPropertyDescriptors(s), s[zn] ?? {});
        for (const a of Object.keys(o)) a in i || (i[a] = o[a]);
      }
      s = Object.getPrototypeOf(s);
    }
    for (const [o, a] of Object.entries(i)) {
      const l = typeof o == "string" && typeof this.getAttribute == "function" ? this.getAttribute(o) : null, c = this[o];
      a != null && Object.defineProperty(this, o, a);
      try {
        const u = l != null && String(l).length > 0 ? l : c;
        u != null && u !== "" && (this[o] = u);
      } catch {
      }
    }
    return this;
  }, e;
}
function NS(e = 8) {
  let t = "";
  for (let n = 0; n < e; n++) t += Xv.charAt(Math.floor(Math.random() * 52));
  return t;
}
function Kv(e, t) {
  return function(r, n) {
    const i = globalThis?.customElements;
    try {
      if (!i || !e || typeof i.get != "function" || typeof i.define != "function") return r;
      const s = i.get(e);
      if (s) return s;
      i?.define?.(e, r, t);
    } catch (s) {
      if (s?.name === "NotSupportedError" || /has already been used|already been defined/i.test(s?.message || "")) return i?.get?.(e) ?? r;
      throw s;
    }
    return r;
  };
}
function IS(e = {}) {
  const { attribute: t, source: r, name: n, from: i } = e;
  return function(s, o) {
    const a = typeof t == "string" ? t : n ?? o;
    if (t !== !1 && a != null) {
      const u = s.constructor;
      u.observedAttributes || (u.observedAttributes = []), u.observedAttributes.indexOf(a) < 0 && u.observedAttributes.push(a);
    }
    Object.hasOwn(s, zn) || (s[zn] = {});
    const l = (u) => {
      const d = i ? i instanceof HTMLElement ? i : typeof i == "string" ? $e?.(i, u) : u : u;
      let p = di.get(u), f = p?.get?.(o);
      return f == null && r != null && (p || di.set(u, p = /* @__PURE__ */ new Map()), p?.has?.(o) || p?.set?.(o, f = lc(r, d, n || o)?.(cc(r)))), f;
    }, c = {
      get() {
        const u = l(this);
        return u?.element instanceof HTMLElement ? u?.element : r == "query" || r == "query-shadow" ? null : u != null && (typeof u == "object" || typeof u == "function") && (u?.value != null || "value" in u) ? u?.value : u;
      },
      set(u) {
        const d = this, p = i ? i instanceof HTMLElement ? i : typeof i == "string" ? $e?.(i, d) : d : d;
        let f = di.get(d), h = f?.get?.(o);
        if (h == null && r != null) {
          if (f || di.set(d, f = /* @__PURE__ */ new Map()), !f?.has?.(o)) {
            const m = (typeof u == "object" || typeof u == "function" ? u?.value : null) ?? u ?? cc(r);
            f?.set?.(o, h = lc(r, p, n || o)?.(m));
          }
        } else if (typeof h == "object" || typeof h == "function") try {
          typeof u == "object" && u != null && (u?.value == null && !("value" in u) || typeof u?.value == "object" || typeof u?.value == "function") ? Object.assign(h, u?.value ?? u) : h.value = (typeof u == "object" || typeof u == "function" ? u?.value : null) ?? u;
        } catch (m) {
          console.warn("Error setting property value:", m);
        }
      },
      enumerable: !0,
      configurable: !0
    };
    Object.defineProperty(c.get, ll, { value: l }), s[zn][o] = c;
  };
}
var Zs = (e) => !(e instanceof HTMLDivElement || e instanceof HTMLImageElement || e instanceof HTMLVideoElement || e instanceof HTMLCanvasElement) && !(e?.hasAttribute?.("is") || e?.getAttribute?.("is") != null), LS = Kv;
function DS(e) {
  const t = globalThis.HTMLElement ?? class {
  }, r = e ?? t, n = oc.get(r);
  if (n) return n;
  class i extends r {
    #e;
    #t;
    #r;
    #s = !1;
    styleLibs = [];
    adoptedStyleSheets = [];
    get styles() {
    }
    get initialAttributes() {
    }
    styleLayers() {
      return [];
    }
    render(a) {
      return document.createElement("slot");
    }
    constructor(...a) {
      if (super(...a), Zs(this)) {
        const l = si(this.shadowRoot ?? this.createShadowRoot?.() ?? this.attachShadow({ mode: "open" })), c = this.#r ??= Bn?.cloneNode?.(!0), u = l.querySelector('style[data-type="ux-layer"]');
        u ? u.after(c) : l.prepend(c);
      }
      this.styleLibs ??= [];
    }
    $makeLayers() {
      return mp(this.styleLayers?.() ?? []);
    }
    onInitialize(a) {
      return this;
    }
    onRender(a) {
      return this;
    }
    getProperty(a) {
      return Yv(this, a);
    }
    loadStyleLibrary(a) {
      const l = this.shadowRoot, c = typeof a == "function" ? a?.(l) : a;
      if (c instanceof HTMLStyleElement)
        this.styleLibs?.push?.(c), this.#t?.isConnected ? this.#t?.before?.(c) : this.shadowRoot?.prepend?.(c);
      else if (c instanceof CSSStyleSheet) js(this, c);
      else {
        const u = hp(c, "ux-layer");
        u instanceof Promise ? u.then((d) => js(this, d)).catch(() => {
        }) : u && js(this, u);
      }
      return this;
    }
    createShadowRoot() {
      return this.shadowRoot ?? this.attachShadow({ mode: "open" });
    }
    #o() {
      const a = new WeakRef(this), l = Zs(this) ? this.createShadowRoot?.() ?? this.shadowRoot ?? this.attachShadow({ mode: "open" }) : this.shadowRoot, c = this.constructor, u = this.$init ?? c.prototype?.$init;
      typeof u == "function" && u.call(this);
      const d = typeof this.initialAttributes == "function" ? this.initialAttributes() : this.initialAttributes;
      if (lp(this, d), this.onInitialize?.call(this, a), Zs(this) && l) {
        let p;
        try {
          p = this.render?.call?.(Jv(this), a);
        } catch (b) {
          console.warn("Error rendering element:", b), p = null;
        }
        let f = null;
        try {
          f = pp(this, this.styles);
        } catch (b) {
          console.warn("Error applying host styles:", b);
        }
        f instanceof HTMLStyleElement && (this.#t = f);
        const h = [
          Ee`<style data-type="ux-layer" prop:innerHTML=${this.$makeLayers()}></style>`,
          this.#r,
          ...this.styleLibs.map((b) => b.cloneNode?.(!0)) || [],
          f
        ].filter((b) => b != null && ge(b));
        Gi(l, h);
        const m = fp.get(this) || [];
        m.length > 0 && (l.adoptedStyleSheets = [...m.filter((b) => !l.adoptedStyleSheets?.includes(b)), .../* @__PURE__ */ new Set([...l.adoptedStyleSheets || []])]);
        const v = (b) => {
          l.append(b ?? l.ownerDocument.createElement("slot")), this.onRender?.call?.(this, a), si(l);
        };
        p != null && typeof p.then == "function" ? (si(l), Promise.resolve(p).then((b) => v(b), (b) => {
          console.warn("Error rendering element:", b), v(null);
        }).catch((b) => console.error("Error completing render:", b))) : v(p);
      } else
        this.onRender?.call?.(this, a), l && si(l);
    }
    connectedCallback() {
      super.connectedCallback && super.connectedCallback(), this.#s || (this.#s = !0, this.#o()), Bs(this);
    }
    disconnectedCallback() {
      super.disconnectedCallback && super.disconnectedCallback();
    }
    adoptedCallback() {
      super.adoptedCallback && super.adoptedCallback(), this.#s || (this.#s = !0, this.#o()), Bs(this);
    }
    attributeChangedCallback(a, l, c) {
      super.attributeChangedCallback && super.attributeChangedCallback(a, l, c), (a === "theme" || a === "data-theme" || a === "color-scheme" || a.endsWith("color-scheme")) && Bs(this);
    }
  }
  const s = Gv(i);
  return oc.set(r, s), s;
}
var uc = "code-selection", Qv = [
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "font-stretch",
  "font-variant",
  "font-variant-ligatures",
  "font-variant-numeric",
  "font-variant-caps",
  "font-variant-east-asian",
  "font-feature-settings",
  "font-kerning",
  "font-optical-sizing",
  "font-variation-settings",
  "font-size-adjust",
  "font-language-override",
  "line-height",
  "letter-spacing",
  "word-spacing",
  "tab-size",
  "white-space",
  "white-space-collapse",
  "word-break",
  "overflow-wrap",
  "line-break",
  "hyphens",
  "text-align",
  "text-indent",
  "text-transform",
  "text-rendering",
  "text-wrap",
  "text-wrap-mode",
  "direction",
  "unicode-bidi",
  "-webkit-font-smoothing",
  "-moz-osx-font-smoothing"
], Aa = /* @__PURE__ */ new Map(), fc = !1, Tf = () => {
  try {
    const e = globalThis.Capacitor;
    return typeof e?.isNativePlatform == "function" && e.isNativePlatform() ? !1 : typeof CSS < "u" && CSS.supports?.("anchor-name: --x") === !0 && CSS.supports?.("block-size: anchor-size(block)") === !0;
  } catch {
    return !1;
  }
}, Zv = (e, t = "") => {
  const r = parseFloat(e.fontSize), n = (Number.isFinite(r) && r > 0 ? r : 16) * 1.35, i = parseFloat(t);
  if (Number.isFinite(i) && i >= n * 0.85) return t;
  const s = parseFloat(e.lineHeight), o = Number.isFinite(s) && s >= n * 0.85 ? s : n;
  return `${Math.round(o)}px`;
}, ey = () => `--hl${Math.random().toString(36).slice(2, 10).replace(/[0-9]/g, "x")}`, Cf = (e, t) => {
  if (t.style.position = "absolute", t.style.boxSizing = "border-box", t.style.inset = "auto", t.style.right = "auto", t.style.bottom = "auto", t.style.margin = "0", e.offsetParent && e.offsetParent === t.offsetParent) {
    const s = `${e.offsetTop}px`, o = `${e.offsetLeft}px`, a = `${e.offsetWidth}px`, l = `${e.offsetHeight}px`;
    if (t.style.top === s && t.style.left === o && t.style.width === a && t.style.height === l) return;
    t.style.top = s, t.style.left = o, t.style.width = a, t.style.height = l;
    return;
  }
  const r = t.parentElement;
  if (!r) return;
  const n = r.getBoundingClientRect(), i = e.getBoundingClientRect();
  t.style.top = `${i.top - n.top + r.scrollTop}px`, t.style.left = `${i.left - n.left + r.scrollLeft}px`, t.style.width = `${i.width}px`, t.style.height = `${i.height}px`;
}, ty = (e, t) => {
  t.style.pointerEvents = "none", t.style.userSelect = "none", t.style.position = "absolute", t.style.zIndex = "1", t.style.margin = "0";
  const r = e.parentElement;
  if (r && getComputedStyle(r).position === "static" && (r.style.position = "relative"), Tf()) {
    const n = ey();
    e.style.setProperty("anchor-name", n), t.style.setProperty("position-anchor", n), t.style.setProperty("position-area", "span-all"), t.style.setProperty("inset-block-start", "anchor(start)"), t.style.setProperty("inset-inline-start", "anchor(start)"), t.style.setProperty("inset-block-end", "anchor(end)"), t.style.setProperty("inset-inline-end", "anchor(end)"), t.style.setProperty("inline-size", "anchor-size(inline)"), t.style.setProperty("block-size", "anchor-size(block)"), e.after(t);
    return;
  }
  e.after(t), Cf(e, t);
}, ry = (e, t) => {
  let r = null;
  const n = () => {
    r || !e.isConnected || (r = new MutationObserver(() => {
      e.isConnected || (r?.disconnect(), r = null, t());
    }), r.observe(e.parentElement ?? document.documentElement, {
      childList: !0,
      subtree: !0
    }));
  };
  return e.isConnected ? n() : (et(n), requestAnimationFrame(n)), () => r?.disconnect();
}, Rf = () => {
  const e = globalThis.Capacitor;
  return typeof e?.isNativePlatform == "function" && e.isNativePlatform() ? null : globalThis.CSS?.highlights ?? null;
}, ny = (e) => {
  const t = [], r = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  let n = r.nextNode();
  for (; n; )
    t.push(n), n = r.nextNode();
  return t;
}, iy = (e, t) => {
  if (!e.contains(t.commonAncestorContainer) && t.commonAncestorContainer !== e) return null;
  const r = document.createRange();
  r.selectNodeContents(e), r.setEnd(t.startContainer, t.startOffset);
  const n = r.toString().length;
  return {
    start: n,
    end: n + t.toString().length
  };
}, dc = (e, t) => {
  let r = Math.max(0, t);
  for (const i of e) {
    const s = i.data.length;
    if (r <= s) return {
      node: i,
      offset: r
    };
    r -= s;
  }
  const n = e.at(-1);
  return n ? {
    node: n,
    offset: n.data.length
  } : null;
}, sy = (e) => {
  if (e instanceof HTMLTextAreaElement) {
    if (document.activeElement !== e) return null;
    const r = e.selectionStart ?? 0, n = e.selectionEnd ?? r;
    return r === n ? null : {
      start: r,
      end: n
    };
  }
  const t = document.getSelection();
  return !t || t.rangeCount === 0 || t.isCollapsed ? null : iy(e, t.getRangeAt(0));
}, Fr = () => {
  const e = Rf(), t = globalThis.Highlight;
  if (!e || typeof t != "function") return;
  const r = [];
  for (const [n, i] of Aa) {
    if (!n.isConnected || !i.isConnected) continue;
    const s = sy(n);
    if (!s || (n.textContent?.length ?? 0) !== (i.textContent?.length ?? 0)) continue;
    const o = ny(i), a = dc(o, s.start), l = dc(o, s.end);
    if (!a || !l) continue;
    const c = document.createRange();
    c.setStart(a.node, a.offset), c.setEnd(l.node, l.offset), r.push(c);
  }
  if (!r.length) {
    e.delete(uc);
    return;
  }
  e.set(uc, new t(...r));
}, oy = () => {
  fc || typeof document > "u" || !Rf() || (fc = !0, document.addEventListener("selectionchange", Fr, { passive: !0 }));
}, hc = (e, t, r = !1) => {
  const n = getComputedStyle(e), i = n.font;
  i && (t.style.font = i);
  for (const o of Qv) {
    const a = n.getPropertyValue(o);
    a && t.style.setProperty(o, a);
  }
  const s = Zv(n, e.style.lineHeight);
  e.offsetHeight > 0 && e.style.lineHeight !== s && (e.style.lineHeight = s), t.style.setProperty("line-height", s), (e.parentElement ?? e).style.setProperty("--code-line-height", s), t.style.setProperty("font-synthesis", "none"), t.style.setProperty("font-weight", "400"), t.style.setProperty("font-style", "normal"), t.style.setProperty("font-kerning", "none"), t.style.setProperty("font-variant-ligatures", "none"), t.style.setProperty("font-feature-settings", '"liga" 0, "clig" 0, "calt" 0, "dlig" 0'), t.style.setProperty("-webkit-text-fill-color", "currentColor"), r && (t.style.boxSizing = "border-box", t.style.paddingTop = n.paddingTop, t.style.paddingRight = n.paddingRight, t.style.paddingBottom = n.paddingBottom, t.style.paddingLeft = n.paddingLeft);
}, FS = (e, t, r = {}) => {
  const n = r.paint ?? t, i = r.scroller ?? e.closest("pre") ?? e;
  t.classList.add("code-highlight-overlay"), t.setAttribute("aria-hidden", "true"), t.style.pointerEvents = "none", t.style.userSelect = "none";
  let s = !1, o = !1;
  const a = (p = !1) => {
    if (!o) {
      o = !0;
      try {
        if (!(e.offsetHeight > 0 || e.offsetWidth > 0)) {
          s = !1;
          return;
        }
        (p || !s) && (hc(e, t, !0), n !== t && hc(e, n, !1), s = parseFloat(e.style.lineHeight) > 0), Tf() || Cf(e, t);
      } finally {
        et(() => {
          o = !1;
        });
      }
    }
  };
  a(!0), document.fonts?.ready?.then(() => {
    e.isConnected && a(!0);
  });
  const l = typeof ResizeObserver == "function" ? new ResizeObserver(() => a()) : null;
  l?.observe(e), ty(e, t);
  const c = () => {
    if (i === e && e instanceof HTMLTextAreaElement) {
      n.style.transform = `translate(${-e.scrollLeft}px, ${-e.scrollTop}px)`;
      return;
    }
    n instanceof HTMLElement && "scrollTop" in i && (n.scrollTop = i.scrollTop, n.scrollLeft = i.scrollLeft);
  };
  i.addEventListener("scroll", c, { passive: !0 }), e.addEventListener("scroll", c, { passive: !0 }), e.addEventListener("select", Fr, { passive: !0 }), e.addEventListener("keyup", Fr, { passive: !0 }), Aa.set(e, n), oy();
  let u = () => {
  };
  const d = () => {
    u(), l?.disconnect(), Aa.delete(e), i.removeEventListener("scroll", c), e.removeEventListener("scroll", c), e.removeEventListener("select", Fr), e.removeEventListener("keyup", Fr), t.remove(), Fr();
  };
  return u = ry(e, d), {
    overlay: t,
    paint: n,
    updateMetrics: a,
    syncScroll: c,
    disconnect: d
  };
}, Ta = (e = [], t) => e.find((r) => t == r || typeof r.taskId == "string" && r.taskId?.replace?.(/^#/, "") == (typeof t == "string" ? t?.replace?.(/^#/, "") : null)), Ca = (e) => {
  const t = String(e || "").trim(), r = t ? t.startsWith("#") ? t : `#${t.replace(/^#/, "")}` : "";
  try {
    return `${location.pathname}${location.search}${r}`;
  } catch {
    return r || "#";
  }
}, HS = (e = []) => {
  Ze(!0), history?.back?.();
  const t = ar(e, !1)?.taskId || "";
  return location?.hash?.trim?.()?.replace?.(/^#/, "")?.trim?.() != t?.trim?.()?.replace?.(/^#/, "")?.trim?.() && (Ze(!0), history?.replaceState?.("", "", Ca(t))), e;
}, ar = (e = [], t = !0) => e.findLast((r) => r.active) ?? (t ? e?.find?.((r) => r.taskId?.replace?.(/^#/, "") == location.hash?.replace?.(/^#/, "")) : null), ay = (e, t) => Ar({
  id: `task-${e.taskId?.replace?.(/^#/, "") ?? e.taskId}`,
  priority: zt.TASK,
  group: "task",
  isActive: () => e.active === !0,
  close: (r) => (e.active = !1, t?.() ?? !1)
}), jS = (e, t) => {
  let r = !1;
  if (Km({
    preventDefaultNavigation: !1,
    pushInitialState: !1
  }), t && Ar({
    id: "task-env-manager",
    priority: zt.VIEW,
    isActive: () => !!ar(e, !0),
    close: () => {
      const n = ar(e, !0);
      return !!(n && t(n));
    }
  }), $(window, "hashchange", (n) => {
    if (!(r || il())) {
      r = !0;
      try {
        const i = Ta(e, location.hash);
        if (i) i.focus = !0;
        else {
          const s = ar(e, !1)?.taskId || location.hash || "";
          if (location.hash?.trim?.()?.replace?.(/^#/, "")?.trim?.() != s?.trim?.()?.replace?.(/^#/, "")?.trim?.()) {
            Ze(!0);
            const o = history.state || {};
            history?.replaceState?.(o, "", Ca(s));
          }
        }
      } finally {
        r = !1;
      }
    }
  }), !history.state?.backNav) {
    Ze(!0);
    const n = history.state || {};
    history?.replaceState?.({
      ...n,
      backNav: !0,
      depth: history.length
    }, "", Ca(location.hash || "")), Ze(!1);
  }
  return e;
}, pc = (e) => {
  const t = String(e || "").trim(), r = t ? t.startsWith("#") ? t : `#${t.replace(/^#/, "")}` : "";
  try {
    return `${location.pathname}${location.search}${r}`;
  } catch {
    return r || "#";
  }
}, mc = class {
  $active = !1;
  $action;
  payload;
  taskId;
  list;
  _unregisterBack;
  constructor(e, t, r = null, n = {}, i) {
    this.taskId = e, this.list = t, this.payload = n, Object.assign(this, r), this.$action = i ?? (() => {
      if (location.hash != this.taskId && this.taskId) {
        Ze(!0), history.replaceState("", "", pc(this.taskId || location.hash)), Ze(!1);
        return;
      }
    }), this.addSelfToList(t, !1);
  }
  addSelfToList(e, t = !1) {
    if (e == null) return this;
    const r = Ta(e, this);
    if (r != this && (r ? Object.assign(r, this) : e?.push(eo(this))), this.list = e, t) {
      this.focus = !0, Ze(!0);
      const n = ar(e, !1)?.taskId || this.taskId || location.hash || "";
      history.pushState({ backNav: !0 }, "", pc(n)), Ze(!1), document.dispatchEvent(new CustomEvent("task-focus", {
        detail: this,
        bubbles: !0,
        composed: !0,
        cancelable: !0
      }));
    }
    return this;
  }
  get active() {
    return !!this.$active;
  }
  get order() {
    return this.list?.findIndex?.((e) => e == this || typeof e.taskId == "string" && e.taskId == this.taskId) ?? -1;
  }
  get focus() {
    if (!this.taskId) return !1;
    const e = this.list?.findLast?.((t) => t.active) ?? null;
    return e ? !!(e?.taskId && e?.taskId == this.taskId) : !1;
  }
  set active(e) {
    this != null && this?.$active != e && (this.$active = e, e ? this._unregisterBack = ay(this) : (this._unregisterBack?.(), this._unregisterBack = void 0), document.dispatchEvent(new CustomEvent("task-focus", {
      detail: ar(this.list ?? [], !1),
      bubbles: !0,
      composed: !0,
      cancelable: !0
    })));
  }
  set focus(e) {
    if (e && e != this.focus) {
      const t = this.order;
      if (!this.focus && t >= 0) {
        const r = this.list?.findLastIndex?.((n) => n.focus) ?? -1;
        if (t < r || r < 0) {
          if (this.list)
            for (const n of this.list) n != this && n?.taskId != this.taskId && (n.focus = !1);
          this.list?.[jh]?.(() => {
            this.list?.splice?.(t, 1), this.list?.push?.(eo(this));
          }), document.dispatchEvent(new CustomEvent("task-focus", {
            detail: ar(this.list ?? [], !1),
            bubbles: !0,
            composed: !0,
            cancelable: !0
          }));
        }
        this.takeAction();
      }
    }
  }
  takeAction() {
    return this.$action?.call?.(this);
  }
  removeFromList() {
    if (!this.list) return this;
    const e = this.list.indexOf(Ta(this.list, this) ?? eo(this)) ?? -1;
    e >= 0 && this.list.splice(e, 1);
    const t = this.list;
    return this.list = null, document.dispatchEvent(new CustomEvent("task-focus", {
      detail: ar(t ?? [], !1),
      bubbles: !0,
      composed: !0,
      cancelable: !0
    })), this;
  }
}, eo = (e, t, r = null, n = {}, i) => {
  if (e instanceof mc) return Fe(e);
  const s = new mc(e, t, r, n, i);
  return Fe(s);
}, WS = (e) => {
  const t = Fe([]);
  return e(t), t;
}, pi = /* @__PURE__ */ new WeakMap(), ly = (e, t) => `${e}|c:${t?.capture ? "1" : "0"}|p:${t?.passive ? "1" : "0"}`, kr = (e, t, r, n = {}) => {
  if (!e || typeof e.addEventListener != "function") return () => {
  };
  const i = {
    capture: !!n.capture,
    passive: !!n.passive
  }, s = ly(t, i);
  let o = pi.get(e);
  o || (o = /* @__PURE__ */ new Map(), pi.set(e, o));
  let a = o.get(s);
  if (!a) {
    const u = /* @__PURE__ */ new Map(), d = (p) => {
      for (const f of Array.from(u.keys())) try {
        f(p);
      } catch (h) {
        console.warn(h);
      }
    };
    o.set(s, a = {
      handlers: u,
      listener: d,
      options: i
    }), e.addEventListener(t, d, i);
  }
  const l = r;
  a.handlers.set(l, (a.handlers.get(l) ?? 0) + 1);
  let c = !1;
  return () => {
    if (c) return;
    c = !0;
    const u = pi.get(e), d = u?.get(s);
    if (!d) return;
    const p = d.handlers.get(l) ?? 0;
    if (p > 1) {
      d.handlers.set(l, p - 1);
      return;
    }
    d.handlers.delete(l), !(d.handlers.size > 0) && (e.removeEventListener(t, d.listener, d.options), u?.delete(s), u && u.size === 0 && pi.delete(e));
  };
}, mi = /* @__PURE__ */ new WeakMap(), yn = (e) => {
  const t = e?.element ?? e;
  return t instanceof HTMLElement ? t : null;
}, to = (e, t, r) => e ? e === "handled" ? r : t : !1, cy = (e, t, r = {
  capture: !0,
  passive: !1
}, n = {}) => {
  const i = e;
  if (!i || typeof i.addEventListener != "function") return (u, d) => () => {
  };
  const s = {
    capture: !!r.capture,
    passive: !!r.passive
  }, o = n.strategy ?? "closest", a = `${t}|c:${s.capture ? "1" : "0"}|p:${s.passive ? "1" : "0"}|s:${o}|pd:${String(n.preventDefault ?? "")}|sp:${String(n.stopPropagation ?? "")}|sip:${String(n.stopImmediatePropagation ?? "")}`;
  let l = mi.get(i);
  l || (l = /* @__PURE__ */ new Map(), mi.set(i, l));
  let c = l.get(a);
  if (!c) {
    const u = /* @__PURE__ */ new Map();
    c = {
      targets: u,
      unbindGlobal: null,
      options: s,
      strategy: o,
      config: n,
      dispatch: (p) => {
        let f = !1, h = !1;
        const m = (b) => {
          if (!(!b || b.size === 0)) {
            f = !0;
            for (const k of Array.from(b)) k(p) && (h = !0);
          }
        }, v = p?.composedPath?.();
        if (Array.isArray(v))
          if (o === "closest") for (const b of v) {
            const k = yn(b);
            if (!k) continue;
            const x = u.get(k);
            if (x) {
              m(x);
              break;
            }
          }
          else for (const b of v) {
            const k = yn(b);
            k && m(u.get(k));
          }
        else {
          let b = yn(p?.target);
          for (; b; ) {
            const k = u.get(b);
            if (k && (m(k), o === "closest"))
              break;
            const x = b.getRootNode?.();
            b = b.parentElement || (x instanceof ShadowRoot ? x.host : null);
          }
        }
        to(n.preventDefault, f, h) && p?.preventDefault?.(), to(n.stopImmediatePropagation, f, h) && p?.stopImmediatePropagation?.(), to(n.stopPropagation, f, h) && p?.stopPropagation?.();
      }
    }, l.set(a, c);
  }
  return (u, d) => {
    const p = yn(u);
    if (!p) return () => {
    };
    c.targets.size === 0 && !c.unbindGlobal && (c.unbindGlobal = kr(i, t, c.dispatch, c.options));
    let f = c.targets.get(p);
    return f || (f = /* @__PURE__ */ new Set(), c.targets.set(p, f)), f.add(d), () => {
      const h = mi.get(i), m = h?.get(a);
      if (!m) return;
      const v = yn(u);
      if (!v) return;
      const b = m.targets.get(v);
      b && (b.delete(d), b.size === 0 && m.targets.delete(v), m.targets.size === 0 && (m.unbindGlobal?.(), m.unbindGlobal = null, h?.delete(a), h && h.size === 0 && mi.delete(i)));
    };
  };
}, uy = typeof document < "u" ? document?.documentElement : null, Ra = (e, t, r) => {
  if (e?.deref?.() != null) return e.deref()[t] = r;
};
function Of(e = null, t = Kt(!1), r = [
  "pointerdown",
  "click",
  "contextmenu",
  "scroll"
], n = document?.documentElement) {
  if (!n) return () => {
  };
  const i = new WeakRef(t), s = typeof t == "function" ? t : (l) => {
    (!(e?.contains?.(l?.target) || l?.target == (e?.element ?? e)) || !e) && Ra(i, "value", !1);
  }, o = r.map((l) => kr(n, l, s, {
    capture: !1,
    passive: !1
  })), a = () => o.forEach((l) => l?.());
  return be(t, Symbol.dispose, a), a;
}
var zf = (e, t) => {
  if (!e) throw Error("Element is null...");
  t && Qh(t), Kh(e);
}, cl = (e, t) => ((r) => {
  const n = r;
  if (t ??= n?.target ?? t, !t.dataset.dragging) {
    const i = [n.clientX, n.clientY];
    n?.pointerId >= 0 && t?.setPointerCapture?.(n?.pointerId);
    const s = ((u) => {
      const d = u;
      if (d?.preventDefault?.(), d?.pointerId == n?.pointerId) {
        const p = [u.clientX, u.clientY], f = [p[0] - i[0], p[1] - i[1]];
        Math.hypot(...f) > 2 && (t?.style?.setProperty?.("will-change", "inset, transform, translate, z-index"), l?.(d), e?.(n));
      }
    }), o = ((u) => {
      const d = u;
      d?.pointerId == n?.pointerId && (t?.releasePointerCapture?.(n?.pointerId), l?.(d));
    }), a = {
      pointermove: s,
      pointercancel: o,
      pointerup: o
    }, l = ((u) => {
      u?.pointerId == n?.pointerId && c?.forEach((d) => d?.());
    }), c = Mt(uy, a);
  }
});
function fy(e, t) {
  let r = t;
  for (; r; ) {
    if (r === e) return !0;
    const n = r;
    if (n.assignedSlot) {
      r = n.assignedSlot;
      continue;
    }
    if (r.parentNode) {
      r = r.parentNode;
      continue;
    }
    const i = r.getRootNode?.();
    i && i.host ? r = i.host : r = null;
  }
  return !1;
}
function Vr(e, t) {
  if ("composedPath" in e && typeof e.composedPath == "function") return e.composedPath().includes(t);
  const r = e.target ? e.target : e;
  return r ? fy(t, r) : !1;
}
var vc = (e) => (Array.isArray(e) ? e : e ? [e] : []).map((t) => t?.element ?? t).filter(Boolean), dy = (e, t) => t.length ? (typeof e.composedPath == "function" ? e.composedPath() : [e.target]).some((r) => t.some((n) => r?.matches?.(n) || r?.closest?.(n))) : !1, BS = ({ root: e = typeof document < "u" ? document.documentElement : null, inside: t, except: r, exceptSelectors: n = [], isInside: i, closeEvents: s = ["pointerdown"], closeOnEscape: o = !0, capture: a = !0, onDismiss: l }) => {
  if (!e || !l) return () => {
  };
  const c = vc(t), u = vc(r);
  let d = !1;
  const p = (v) => {
    d || i?.(v) || c.some((b) => Vr(v, b)) || u.some((b) => Vr(v, b)) || dy(v, n) || l("outside", v);
  }, f = (v) => {
    d || !o || v.key !== "Escape" || l("escape", v);
  }, h = {
    capture: a,
    passive: !1
  }, m = [...s.map((v) => kr(e, v, p, h)), ...o ? [kr(e, "keydown", f, h)] : []];
  return () => {
    d || (d = !0, m.forEach((v) => v()));
  };
};
function US(e, t = null, r, n = {}) {
  const { root: i = typeof document < "u" ? document?.documentElement : null, closeEvents: s = [
    "scroll",
    "click",
    "pointerdown"
  ], mouseLeaveDelay: o = 100 } = n, a = new WeakRef(e);
  function l(p) {
    !Vr(p, r?.element ?? r) && !Vr(p, t?.element ?? t) && Ra(a, "value", !1);
  }
  function c(p) {
    const f = p;
    !Vr(f, r?.element ?? r) && !Vr(f, t?.element ?? t) && Ra(a, "value", !1);
  }
  const u = [...Mt(i, Object.fromEntries(s.map((p) => [p, l]))), $(i, "pointerdown", c)];
  function d() {
    u.forEach((p) => p?.());
  }
  return be(e, Symbol.dispose, d), e;
}
var VS = (e, t, r, n = typeof document < "u" ? document?.documentElement : null) => {
  t = tt(t);
  const i = (o) => {
    let a = Fh(t);
    const l = r ? o?.target?.matches?.(r) ? o?.target : (o?.target ?? n)?.querySelector?.(r) : o?.target;
    (!l || e != l) && (a.value = !1);
  }, s = () => {
    n?.removeEventListener?.("click", i);
  };
  return n && n.addEventListener?.("click", i), s;
}, hy = class {
  #e;
  constructor(e) {
    this.#e = e;
  }
  get(e, t) {
    return Hl(this.#e, this.#e?.[t]) ?? Hl(e, e?.[t]);
  }
  set(e, t, r) {
    return Reflect.set(e, t, r) || (this.#e[t] = r), !0;
  }
  ownKeys(e) {
    return [...Reflect.ownKeys(e) ?? [], ...Reflect.ownKeys(this.#e) ?? []];
  }
  getOwnPropertyDescriptor(e, t) {
    return Reflect.getOwnPropertyDescriptor(e, t) ?? Reflect.getOwnPropertyDescriptor(this.#e, t);
  }
  getPrototypeOf(e) {
    return Reflect.getPrototypeOf(e) ?? Reflect.getPrototypeOf(this.#e);
  }
  setPrototypeOf(e, t) {
    return Reflect.setPrototypeOf(e, t) ?? Reflect.setPrototypeOf(this.#e, t);
  }
  isExtensible(e) {
    return Reflect.isExtensible(e) ?? Reflect.isExtensible(this.#e);
  }
  preventExtensions(e) {
    return Reflect.preventExtensions(e) ?? Reflect.preventExtensions(this.#e);
  }
  defineProperty(e, t, r) {
    return Reflect.defineProperty(this.#e, t, r) ?? Reflect.defineProperty(e, t, r);
  }
  deleteProperty(e, t) {
    return Reflect.deleteProperty(this.#e, t) ?? Reflect.deleteProperty(e, t);
  }
}, py = /* @__PURE__ */ new WeakMap(), qS = (e) => (r) => {
  const n = (r?.target?.matches?.(".ui-orientbox") ? r?.target : null) || r?.target?.closest?.(".ui-orientbox");
  if (!n) return e(r);
  let { pointerCache: i, pointerMap: s } = py?.getOrInsert?.(n, {
    pointerCache: /* @__PURE__ */ new Map(),
    pointerMap: /* @__PURE__ */ new Map()
  });
  const o = [r?.clientX || 0, r?.clientY || 0], a = i?.getOrInsert?.(r?.pointerId || 0, {
    client: o,
    orient: null,
    boundingBox: null,
    movement: J(0, 0)
  });
  a.delta = [o[0] - a.client[0], o[1] - a.client[1]], a.movement.x.value = a.delta[0], a.movement.y.value = a.delta[1], a.orient = null, a.client = o;
  const l = s?.getOrInsert?.(r?.pointerId || 0, {
    type: r?.type || "pointer",
    event: r,
    target: r?.target || n,
    cs_box: [n?.offsetWidth || 1, n?.offsetHeight || 1],
    cap_element: null,
    get client() {
      return a.client;
    },
    get orient() {
      return a.orient ??= Rh([...l.client || a.client], [n?.offsetWidth || 1, n?.offsetHeight || 1], Wl(r.target || n) || 0);
    },
    get movement() {
      return [a.movement.x.value, a.movement.y.value];
    },
    get boundingBox() {
      return a.boundingBox ??= Fn(r?.target || n, Wl(r.target || n) || 0);
    },
    capture(c = r?.target || n) {
      return l.cap_element = c?.setPointerCapture?.(r?.pointerId || 0);
    },
    release(c = null) {
      (c || l.cap_element || r?.target || n)?.releasePointerCapture?.(r?.pointerId || 0), l.cap_element = null;
    }
  });
  if (Object.assign(l, {
    type: r?.type || "pointer",
    event: r,
    target: r?.target || n,
    cs_box: [n?.offsetWidth || 1, n?.offsetHeight || 1],
    pointerId: r?.pointerId || 0
  }), (r?.type == "contextmenu" || r?.type == "click" || r?.type == "pointerup" || r?.type == "pointercancel") && (s?.delete?.(r?.pointerId || 0), i?.delete?.(r?.pointerId || 0), r?.type == "pointercancel" && l?.release?.()), l && r) return e(new Proxy(r, new hy(l)));
}, yc = (e) => Oh() ? et(e) : queueMicrotask(e), vi = /* @__PURE__ */ new Map(), gc = (e, t = 0) => {
  if (vi.has(t)) return;
  const r = () => {
    vi.delete(t), o?.forEach?.((l) => l?.()), a?.forEach?.((l) => l?.());
  }, n = (l) => {
    l?.pointerId == t || l?.pointerId == null || t == null || t < 0 ? (l.preventDefault(), vi.set(t, !0), r()) : vi.delete(t);
  }, i = [n, { once: !0 }], s = [n, {
    once: !0,
    capture: !0
  }], o = Mt(document.documentElement, {
    click: s,
    pointerdown: s,
    contextmenu: s
  }), a = Mt(e, {
    click: i,
    pointerdown: i,
    contextmenu: i
  });
  setTimeout(r, 10);
}, $n = null;
typeof PointerEvent < "u" ? $n = class extends PointerEvent {
  #e;
  constructor(t, r) {
    super(t, r), this.#e = r?.holding;
  }
  get holding() {
    return this.#e;
  }
  get event() {
    return this.#e?.event;
  }
  get result() {
    return this.#e?.result;
  }
  get shifting() {
    return this.#e?.shifting;
  }
  get modified() {
    return this.#e?.modified;
  }
  get canceled() {
    return this.#e?.canceled;
  }
  get duration() {
    return this.#e?.duration;
  }
  get element() {
    return this.#e?.element?.deref?.() ?? null;
  }
  get propertyName() {
    return this.#e?.propertyName ?? "drag";
  }
} : $n = class {
  #e;
  constructor(t, r) {
    this.#e = r?.holding;
  }
  get holding() {
    return this.#e;
  }
};
var JS = /* @__PURE__ */ new WeakMap(), my = (e, t = {
  pointerId: 0,
  pointerType: "mouse"
}, { shifting: r = [0, 0], result: n = [{ value: 0 }, { value: 0 }] } = {}) => {
  let i = 0.01, s = performance.now(), o;
  const a = 100, l = () => {
    var h = (o = performance.now()) - s;
    return i += (h - i) / a, s = o, i;
  }, c = {
    result: n,
    movement: [...t?.movement || [0, 0]],
    shifting: [...r],
    modified: [...r],
    canceled: !1,
    duration: i,
    element: new WeakRef(e),
    client: null
  }, u = [((h) => {
    if (t?.pointerId == h?.pointerId) {
      h?.preventDefault?.();
      const m = [...h?.client || [h?.clientX || 0, h?.clientY || 0]];
      c.duration = l(), c.movement = [...c.client ? [m?.[0] - (c.client?.[0] || 0), m?.[1] - (c.client?.[1] || 0)] : [0, 0]], c.client = m, c.shifting[0] += c.movement[0] || 0, c.shifting[1] += c.movement[1] || 0, c.modified[0] = (c.shifting[0] ?? c.modified[0]) || 0, c.modified[1] = (c.shifting[1] ?? c.modified[1]) || 0, e?.dispatchEvent?.(new $n("m-dragging", {
        ...h,
        bubbles: !0,
        holding: c,
        event: h
      })), c?.result?.[0] != null && (c.result[0].value = c.modified[0] || 0), c?.result?.[1] != null && (c.result[1].value = c.modified[1] || 0), c?.result?.[2] != null && (c.result[2].value = 0);
    }
  }), { capture: !0 }], d = Promise.withResolvers(), p = [((h) => {
    if (t?.pointerId == h?.pointerId) {
      const m = e?.element || e;
      h?.type == "pointerup" && gc(m, h?.pointerId), yc?.(() => d?.resolve?.(n)), f?.forEach?.((v) => v?.());
      try {
        m?.releasePointerCapture?.(h?.pointerId);
      } catch {
      }
      try {
        m?.releaseCapturePointer?.(h?.pointerId);
      } catch {
      }
      c.canceled = h?.type == "pointercancel", m?.dispatchEvent?.(new $n("m-dragend", {
        ...h,
        bubbles: !0,
        holding: c,
        event: h
      }));
      try {
        t.pointerId = -1;
      } catch {
      }
    }
  }), { capture: !0 }];
  let f = null;
  return gc(e, t?.pointerId), yc?.(() => {
    e?.dispatchEvent?.(new $n("m-dragstart", {
      ...t,
      bubbles: !0,
      holding: c,
      event: t
    })) ? (e?.setPointerCapture?.(t?.pointerId), f = Mt(e, {
      pointermove: u,
      pointercancel: p,
      pointerup: p
    }), f?.push?.(...Mt(document.documentElement, {
      pointercancel: p,
      pointerup: p
    }))) : c.canceled = !0;
  }), d?.promise ?? n;
}, ul = (e, t = () => {
}, r = [{ value: 0 }, { value: 0 }], n = [0, 0]) => {
  if (!r) return;
  const i = (o, a) => my(a ?? e, o, {
    result: r,
    shifting: typeof n == "function" ? n?.(r) : n
  })?.then?.(t);
  if (typeof e?.addEventListener == "function") $(e, "pointerdown", i);
  else if (typeof e == "function") e(i);
  else throw new Error("bindDraggable: elementOrEventListener is not a function or an object with addEventListener");
  return {
    draggable: r,
    dispose: () => {
      typeof e?.removeEventListener == "function" && Mn(e, "pointerdown", i);
    },
    process: i
  };
}, X = class $f {
  static create(t = 0, r = 0) {
    return {
      row: w(t),
      col: w(r)
    };
  }
  static toPixel(t, r) {
    return y([
      t.row,
      t.col,
      r.cellWidth,
      r.cellHeight,
      r.gap,
      r.padding.x,
      r.padding.y
    ], () => {
      const n = r.padding.x.value + t.col.value * (r.cellWidth.value + r.gap.value), i = r.padding.y.value + t.row.value * (r.cellHeight.value + r.gap.value);
      return J(n, i);
    });
  }
  static fromPixel(t, r) {
    const n = y([
      t.x,
      t.y,
      r.cellWidth,
      r.cellHeight,
      r.gap,
      r.padding.x,
      r.padding.y
    ], () => {
      const i = Math.floor((t.x.value - r.padding.x.value) / (r.cellWidth.value + r.gap.value)), s = Math.floor((t.y.value - r.padding.y.value) / (r.cellHeight.value + r.gap.value));
      return $f.create(s, i);
    });
    return {
      row: y([n], () => n.value.row.value),
      col: y([n], () => n.value.col.value)
    };
  }
  static snapToGrid(t, r) {
    const n = this.fromPixel(t, r);
    return this.toPixel(n, r);
  }
  static snapToCellCenter(t, r) {
    const n = this.fromPixel(t, r), i = this.toPixel(n, r);
    return y([
      i.x,
      i.y,
      r.cellWidth,
      r.cellHeight
    ], () => {
      const s = i.x.value + r.cellWidth.value / 2, o = i.y.value + r.cellHeight.value / 2;
      return J(s, o);
    });
  }
  static adjacent(t, r) {
    const n = {
      up: {
        row: -1,
        col: 0
      },
      down: {
        row: 1,
        col: 0
      },
      left: {
        row: 0,
        col: -1
      },
      right: {
        row: 0,
        col: 1
      }
    }[r];
    return {
      row: y([t.row], () => t.row.value + n.row),
      col: y([t.col], () => t.col.value + n.col)
    };
  }
  static isValid(t, r) {
    return y([
      t.row,
      t.col,
      r.rows,
      r.cols
    ], () => t.row.value >= 0 && t.row.value < r.rows.value && t.col.value >= 0 && t.col.value < r.cols.value);
  }
  static manhattanDistance(t, r) {
    return y([
      t.row,
      t.col,
      r.row,
      r.col
    ], () => Math.abs(t.row.value - r.row.value) + Math.abs(t.col.value - r.col.value));
  }
  static euclideanDistance(t, r) {
    return y([
      t.row,
      t.col,
      r.row,
      r.col
    ], () => Math.sqrt(Math.pow(t.row.value - r.row.value, 2) + Math.pow(t.col.value - r.col.value, 2)));
  }
}, fr = class {
  static create(e = 0, t = 0, r = 1, n = 1) {
    return {
      row: w(e),
      col: w(t),
      rowSpan: w(r),
      colSpan: w(n)
    };
  }
  static toRect(e, t) {
    const r = X.toPixel(e, t), n = y([
      e.colSpan,
      t.cellWidth,
      t.gap
    ], () => e.colSpan.value * t.cellWidth.value + (e.colSpan.value - 1) * t.gap.value), i = y([
      e.rowSpan,
      t.cellHeight,
      t.gap
    ], () => e.rowSpan.value * t.cellHeight.value + (e.rowSpan.value - 1) * t.gap.value);
    return al(r.x, r.y, n, i);
  }
  static getCenter(e, t) {
    const r = this.toRect(e, t);
    return y([
      r.position.x,
      r.position.y,
      r.size.x,
      r.size.y
    ], () => J(r.position.x.value + r.size.x.value / 2, r.position.y.value + r.size.y.value / 2));
  }
  static overlaps(e, t) {
    return y([
      e.row,
      e.col,
      e.rowSpan,
      e.colSpan,
      t.row,
      t.col,
      t.rowSpan,
      t.colSpan
    ], () => {
      const r = e.col.value + e.colSpan.value, n = e.row.value + e.rowSpan.value, i = t.col.value + t.colSpan.value, s = t.row.value + t.rowSpan.value;
      return !(e.col.value >= i || r <= t.col.value || e.row.value >= s || n <= t.row.value);
    });
  }
  static getOccupiedCells(e) {
    const t = [];
    for (let r = 0; r < e.rowSpan.value; r++) for (let n = 0; n < e.colSpan.value; n++) t.push(X.create(e.row.value + r, e.col.value + n));
    return t;
  }
}, vy = class {
  static fitCells(e, t) {
    const r = [], n = /* @__PURE__ */ new Set();
    return e.forEach((i) => {
      let s = { ...i };
      for (let o = 0; o < t.rows.value; o++) for (let a = 0; a < t.cols.value; a++)
        if (s.row = w(o), s.col = w(a), this.canPlaceCell(s, n, t)) {
          this.markOccupied(s, n), r.push(s);
          return;
        }
      r.push(s);
    }), r;
  }
  static canPlaceCell(e, t, r) {
    return X.isValid(e, r).value ? !fr.getOccupiedCells(e).some((n) => t.has(`${n.row.value},${n.col.value}`)) : !1;
  }
  static markOccupied(e, t) {
    fr.getOccupiedCells(e).forEach((r) => {
      t.add(`${r.row.value},${r.col.value}`);
    });
  }
  static calculateOptimalSize(e) {
    let t = 0, r = 0;
    return e.forEach((n) => {
      t = Math.max(t, n.row.value + n.rowSpan.value), r = Math.max(r, n.col.value + n.colSpan.value);
    }), {
      rows: t,
      cols: r
    };
  }
  static redistributeCells(e, t, r = "row-major") {
    const n = [];
    let i = 0, s = 0;
    return e.forEach((o, a) => {
      switch (r) {
        case "row-major":
          s + o.colSpan.value > t.cols.value && (i++, s = 0), o.row = w(i), o.col = w(s), s += o.colSpan.value;
          break;
        case "column-major":
          i + o.rowSpan.value > t.rows.value && (s++, i = 0), o.row = w(i), o.col = w(s), i += o.rowSpan.value;
          break;
        case "diagonal":
          const l = Math.floor(a / Math.sqrt(e.length));
          o.row = w(l), o.col = w(a % Math.ceil(Math.sqrt(e.length)));
      }
      n.push(o);
    }), n;
  }
}, GS = class Oa {
  static animateCellMovement(t, r, n, i = 300) {
    return new Promise((s) => {
      const o = t.row.value, a = t.col.value, l = r.row.value, c = r.col.value, u = performance.now(), d = (p) => {
        const f = p - u, h = Math.min(f / i, 1), m = 1 - Math.pow(1 - h, 3);
        t.row.value = o + (l - o) * m, t.col.value = a + (c - a) * m, h < 1 ? requestAnimationFrame(d) : s();
      };
      requestAnimationFrame(d);
    });
  }
  static animateCellResize(t, r, n, i = 300) {
    return new Promise((s) => {
      const o = t.rowSpan.value, a = t.colSpan.value, l = performance.now(), c = (u) => {
        const d = u - l, p = Math.min(d / i, 1), f = 1 - Math.pow(1 - p, 3);
        t.rowSpan.value = o + (r - o) * f, t.colSpan.value = a + (n - a) * f, p < 1 ? requestAnimationFrame(c) : s();
      };
      requestAnimationFrame(c);
    });
  }
  static createAnimationChain(t, r) {
    return {
      moveTo: (n, i) => Oa.animateCellMovement(t, n, r, i),
      resizeTo: (n, i, s) => Oa.animateCellResize(t, n, i, s),
      then: function(n) {
        return this;
      }
    };
  }
}, KS = class {
  static getCellAtPixel(e, t) {
    return X.fromPixel(e, t);
  }
  static getCellsInRect(e, t) {
    const r = [], n = X.fromPixel(e.position, t), i = X.fromPixel(ur(e.position, e.size), t);
    for (let s = n.row.value; s <= i.row.value; s++) for (let o = n.col.value; o <= i.col.value; o++) s >= 0 && s < t.rows.value && o >= 0 && o < t.cols.value && r.push(X.create(s, o));
    return r;
  }
  static wouldOverlap(e, t, r) {
    const n = fr.create(t.row.value, t.col.value, e.rowSpan.value, e.colSpan.value);
    return r.some((i) => i !== e && fr.overlaps(n, i).value);
  }
  static findValidPositions(e, t, r) {
    const n = [];
    for (let i = 0; i < t.rows.value - e.rowSpan.value + 1; i++) for (let s = 0; s < t.cols.value - e.colSpan.value + 1; s++) {
      const o = X.create(i, s);
      this.wouldOverlap(e, o, r) || n.push(o);
    }
    return n;
  }
  static calculateDragPreview(e, t, r, n) {
    const i = X.fromPixel(t, r), s = Math.max(0, Math.min(i.row.value, r.rows.value - e.rowSpan.value)), o = Math.max(0, Math.min(i.col.value, r.cols.value - e.colSpan.value)), a = X.create(s, o);
    if (this.wouldOverlap(e, a, n)) {
      const l = this.findValidPositions(e, r, n);
      if (l.length > 0) {
        let c = l[0], u = X.euclideanDistance(a, c).value;
        return l.forEach((d) => {
          const p = X.euclideanDistance(a, d).value;
          p < u && (u = p, c = d);
        }), c;
      }
    }
    return a;
  }
}, QS = (e, t) => {
  let r, n;
  if (e instanceof G)
    r = e.x?.value ?? 0, n = e.y?.value ?? 0;
  else if (Array.isArray(e) && e.length >= 2)
    r = e[0] ?? 0, n = e[1] ?? 0;
  else return J(0, 0);
  if (!isFinite(r) || !isFinite(n)) return J(0, 0);
  const i = Math.max(1, t[0] || 1), s = Math.max(1, t[1] || 1), o = Math.max(0, Math.min(Math.floor(r), i - 1)), a = Math.max(0, Math.min(Math.floor(n), s - 1));
  return J(o, a);
}, ZS = (e, t = 1) => {
  const r = e instanceof G ? e.x.value : e[0], n = e instanceof G ? e.y.value : e[1], i = Math.floor(r / t) * t, s = Math.floor(n / t) * t;
  return J(i, s);
}, ek = (e, t = 1) => {
  const r = e instanceof G ? e.x.value : e[0], n = e instanceof G ? e.y.value : e[1], i = Math.ceil(r / t) * t, s = Math.ceil(n / t) * t;
  return J(i, s);
}, tk = (e, t = 1) => {
  const r = e instanceof G ? e.x.value : e[0], n = e instanceof G ? e.y.value : e[1], i = Math.round(r / t) * t, s = Math.round(n / t) * t;
  return J(i, s);
}, rk = (e, t) => {
  const r = e instanceof G ? X.create(e.y.value, e.x.value) : X.create(e[1], e[0]), n = {
    rows: w(t[1]),
    cols: w(t[0]),
    cellWidth: w(1),
    cellHeight: w(1),
    gap: w(0),
    padding: J(0, 0)
  }, i = X.create(Math.max(0, Math.min(r.row.value, n.rows.value - 1)), Math.max(0, Math.min(r.col.value, n.cols.value - 1)));
  return J(i.col.value, i.row.value);
}, nk = (e, t) => {
  const r = e instanceof G ? X.create(e.y.value, e.x.value) : X.create(e[1], e[0]), n = t instanceof G ? X.create(t.y.value, t.x.value) : X.create(t[1], t[0]);
  return X.manhattanDistance(r, n).value;
}, ik = (e, t) => {
  const r = e instanceof G ? X.create(e.y.value, e.x.value) : X.create(e[1], e[0]), n = {
    rows: w(t[1]),
    cols: w(t[0]),
    cellWidth: w(1),
    cellHeight: w(1),
    gap: w(0),
    padding: J(0, 0)
  }, i = [];
  for (const s of [
    "up",
    "down",
    "left",
    "right"
  ]) {
    const o = X.adjacent(r, s);
    X.isValid(o, n).value && i.push(J(o.col.value, o.row.value));
  }
  return i;
}, sk = (e, t, r) => {
  const n = e instanceof G ? X.create(e.y.value, e.x.value) : X.create(e[1], e[0]);
  w(r[1]), w(r[0]), w(1), w(1), w(0), J(0, 0);
  const i = [];
  for (let s = Math.max(0, n.row.value - t); s <= Math.min(r[1] - 1, n.row.value + t); s++) for (let o = Math.max(0, n.col.value - t); o <= Math.min(r[0] - 1, n.col.value + t); o++) {
    const a = X.create(s, o);
    X.manhattanDistance(n, a).value <= t && i.push(J(o, s));
  }
  return i;
}, ok = (e, t, r, n = []) => {
  const i = e instanceof G ? X.create(e.y.value, e.x.value) : X.create(e[1], e[0]), s = t instanceof G ? X.create(t.y.value, t.x.value) : X.create(t[1], t[0]), o = new Set(n.map((d) => {
    const p = d instanceof G ? X.create(d.y.value, d.x.value) : X.create(d[1], d[0]);
    return `${p.row.value},${p.col.value}`;
  })), a = {
    rows: w(r[1]),
    cols: w(r[0]),
    cellWidth: w(1),
    cellHeight: w(1),
    gap: w(0),
    padding: J(0, 0)
  }, l = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Set(), u = `${i.row.value},${i.col.value}`;
  for (l.set(u, {
    coord: i,
    f: X.manhattanDistance(i, s).value,
    g: 0,
    parent: null
  }); l.size > 0; ) {
    let d = "", p = 1 / 0;
    for (const [h, m] of l) m.f < p && (p = m.f, d = h);
    const f = l.get(d);
    if (l.delete(d), c.add(d), f.coord.row.value === s.row.value && f.coord.col.value === s.col.value) {
      const h = [];
      let m = f;
      for (; m && (h.unshift(J(m.coord.col.value, m.coord.row.value)), !!m.parent); ) {
        const v = `${m.parent.row.value},${m.parent.col.value}`;
        m = l.get(v) || null;
      }
      return h;
    }
    for (const h of [
      "up",
      "down",
      "left",
      "right"
    ]) {
      const m = X.adjacent(f.coord, h), v = `${m.row.value},${m.col.value}`;
      if (!X.isValid(m, a).value || c.has(v) || o.has(v)) continue;
      const b = f.g + 1, k = b + X.manhattanDistance(m, s).value, x = l.get(v);
      (!x || b < x.g) && l.set(v, {
        coord: m,
        f: k,
        g: b,
        parent: f.coord
      });
    }
  }
  return [];
}, ak = (e, t, r = [1, 1], n = [1, 1]) => {
  const i = e instanceof G ? X.create(e.y.value, e.x.value) : X.create(e[1], e[0]), s = t instanceof G ? X.create(t.y.value, t.x.value) : X.create(t[1], t[0]), o = fr.create(i.row.value, i.col.value, r[1], r[0]), a = fr.create(s.row.value, s.col.value, n[1], n[0]);
  return fr.overlaps(o, a).value;
}, lk = (e, t) => {
  const r = {
    rows: w(t[1]),
    cols: w(t[0]),
    cellWidth: w(1),
    cellHeight: w(1),
    gap: w(0),
    padding: J(0, 0)
  }, n = e.map((i, s) => {
    const o = i.pos instanceof G ? X.create(i.pos.y.value, i.pos.x.value) : X.create(i.pos[1], i.pos[0]);
    return fr.create(o.row.value, o.col.value, i.size[1], i.size[0]);
  });
  return vy.fitCells(n, r).map((i, s) => ({
    pos: J(i.col.value, i.row.value),
    size: [i.colSpan.value, i.rowSpan.value]
  }));
}, yy = class {
  static unitPatterns = {
    px: /(-?\d*\.?\d+)px/g,
    em: /(-?\d*\.?\d+)em/g,
    rem: /(-?\d*\.?\d+)rem/g,
    vh: /(-?\d*\.?\d+)vh/g,
    vw: /(-?\d*\.?\d+)vw/g,
    vmin: /(-?\d*\.?\d+)vmin/g,
    vmax: /(-?\d*\.?\d+)vmax/g,
    percent: /(-?\d*\.?\d+)%/g
  };
  static toPixels(e, t) {
    if (!e) return 0;
    const r = t || document.body, n = document.createElement("div");
    n.style.position = "absolute", n.style.visibility = "hidden", n.style.width = e, r.appendChild(n);
    const i = n.offsetWidth;
    return r.removeChild(n), i;
  }
  static fromPixels(e, t = "px") {
    switch (t) {
      case "em":
        return `${e / parseFloat(getComputedStyle(document.body).fontSize)}em`;
      case "rem":
        return `${e / parseFloat(getComputedStyle(document.documentElement).fontSize)}rem`;
      case "%":
        return `${e / globalThis.innerWidth * 100}%`;
      default:
        return `${e}px`;
    }
  }
  static parseValue(e) {
    const t = e.match(/^(-?\d*\.?\d+)([a-z%]+)?$/);
    return t ? {
      value: parseFloat(t[1]),
      unit: t[2] || "px"
    } : {
      value: 0,
      unit: "px"
    };
  }
  static convertUnits(e, t, r, n) {
    if (t === r) return e;
    let i;
    switch (t) {
      case "px":
        i = e;
        break;
      case "em":
        i = e * parseFloat(getComputedStyle(n || document.body).fontSize);
        break;
      case "rem":
        i = e * parseFloat(getComputedStyle(document.documentElement).fontSize);
        break;
      case "%":
        i = e / 100 * globalThis.innerWidth;
        break;
      case "vw":
        i = e / 100 * globalThis.innerWidth;
        break;
      case "vh":
        i = e / 100 * globalThis.innerHeight;
        break;
      default:
        i = e;
    }
    switch (r) {
      case "px":
        return i;
      case "em":
        const s = parseFloat(getComputedStyle(n || document.body).fontSize);
        return i / s;
      case "rem":
        const o = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return i / o;
      case "%":
        return i / globalThis.innerWidth * 100;
      case "vw":
        return i / globalThis.innerWidth * 100;
      case "vh":
        return i / globalThis.innerHeight * 100;
      default:
        return i;
    }
  }
}, An = class {
  static translate2D(e) {
    return y([e.x, e.y], () => `translate(${e.x.value}px, ${e.y.value}px)`);
  }
  static translate3D(e, t = w(0)) {
    return y([
      e.x,
      e.y,
      t
    ], () => `translate3d(${e.x.value}px, ${e.y.value}px, ${t.value}px)`);
  }
  static scale2D(e) {
    return y([e.x, e.y], () => `scale(${e.x.value}, ${e.y.value})`);
  }
  static rotate(e) {
    return y([e], () => `rotate(${e.value}deg)`);
  }
  static combine(e) {
    return y(e, () => e.map((t) => t.value).join(" "));
  }
  static matrix2D(e) {
    return y(e.elements, () => `matrix(${e.elements.map((t) => t.value).join(", ")})`);
  }
  static matrix3D(e) {
    return y(e.elements, () => `matrix3d(${e.elements.map((t) => t.value).join(", ")})`);
  }
}, bc = class {
  static leftTop(e) {
    return {
      left: y([e.x], () => `${e.x.value}px`),
      top: y([e.y], () => `${e.y.value}px`)
    };
  }
  static inset(e) {
    return { inset: y([e.x, e.y], () => `${e.y.value}px ${e.x.value}px`) };
  }
  static size(e) {
    return {
      width: y([e.x], () => `${e.x.value}px`),
      height: y([e.y], () => `${e.y.value}px`)
    };
  }
}, at = class {
  static bindTransform(e, t, r = "instant", n) {
    const i = An.translate2D(t);
    return (r === "instant" ? C : r === "animate" ? Qe : r === "transition" ? Et : Ut)(e, "transform", i, n) ?? (() => {
    });
  }
  static bindPosition(e, t, r = "instant", n) {
    const i = bc.leftTop(t), s = r === "instant" ? C : r === "animate" ? Qe : r === "transition" ? Et : Ut, o = s(e, "left", i.left, n) ?? (() => {
    }), a = s(e, "top", i.top, n) ?? (() => {
    });
    return () => {
      o?.(), a?.();
    };
  }
  static bindSize(e, t, r = "instant", n) {
    const i = bc.size(t), s = r === "instant" ? C : r === "animate" ? Qe : r === "transition" ? Et : Ut, o = s(e, "width", i.width, n) ?? (() => {
    }), a = s(e, "height", i.height, n) ?? (() => {
    });
    return () => {
      o?.(), a?.();
    };
  }
  static bindWithUnit(e, t, r, n = "px", i = "instant", s) {
    const o = y([r], () => `${r.value}${n}`);
    return (i === "instant" ? C : i === "animate" ? Qe : i === "transition" ? Et : Ut)(e, t, o, s) ?? (() => {
    });
  }
  static bindVectorWithUnit(e, t, r = "px", n = "instant", i) {
    const s = y([t.x, t.y], () => `${t.x.value}${r} ${t.y.value}${r}`);
    return (n === "instant" ? C : n === "animate" ? Qe : n === "transition" ? Et : Ut)(e, "transform", s, {
      ...i,
      handler: n === "instant" ? void 0 : (o, a) => {
        o.style.setProperty("transform", `translate(${a})`);
      }
    }) ?? (() => {
    });
  }
  static bindTransformMorph(e, t, r = {}) {
    const n = {};
    if (t.translate && (n.transform = y([t.translate.x, t.translate.y], () => `translate(${t.translate.x.value}px, ${t.translate.y.value}px)`)), t.scale) {
      const i = t.scale instanceof G ? y([t.scale.x, t.scale.y], () => `scale(${t.scale.x.value}, ${t.scale.y.value})`) : y([t.scale], () => `scale(${t.scale.value})`);
      n.transform = n.transform ? y([n.transform, i], (s, o) => `${s} ${o}`) : i;
    }
    if (t.rotate) {
      const i = y([t.rotate], () => `rotate(${t.rotate.value}deg)`);
      n.transform = n.transform ? y([n.transform, i], (s, o) => `${s} ${o}`) : i;
    }
    if (t.skew) {
      const i = y([t.skew.x, t.skew.y], () => `skew(${t.skew.x.value}deg, ${t.skew.y.value}deg)`);
      n.transform = n.transform ? y([n.transform, i], (s, o) => `${s} ${o}`) : i;
    }
    return Fp(e, n, r);
  }
  static bindColor(e, t, r, n = "transition", i = {
    duration: 300,
    easing: "ease-in-out"
  }) {
    return (n === "instant" ? C : n === "animate" ? Qe : Et)(e, t, typeof r == "string" ? r : y([r], () => `hsl(${r.value}, 70%, 50%)`), i) ?? (() => {
    });
  }
  static bindOpacity(e, t, r = "transition", n = {
    duration: 200,
    easing: "ease-in-out"
  }) {
    return (r === "instant" ? C : r === "animate" ? Qe : r === "transition" ? Et : Ut)(e, "opacity", t, n) ?? (() => {
    });
  }
  static bindBorderRadius(e, t, r = "animate", n = {
    duration: 300,
    easing: "ease-out"
  }) {
    return (r === "instant" ? C : r === "animate" ? Qe : r === "transition" ? Et : Ut)(e, "border-radius", t instanceof G ? y([t.x, t.y], () => `${t.x.value}px ${t.y.value}px`) : y([t], () => `${t.value}px`), n) ?? (() => {
    });
  }
}, rn = class {
  static add(e, t, r = "px") {
    return y([e, t], () => `calc(${e.value}${r} + ${t.value}${r})`);
  }
  static subtract(e, t, r = "px") {
    return y([e, t], () => `calc(${e.value}${r} - ${t.value}${r})`);
  }
  static multiply(e, t) {
    return y([e, t], () => `calc(${e.value} * ${t.value})`);
  }
  static divide(e, t) {
    return y([e, t], () => `calc(${e.value} / ${t.value})`);
  }
  static clamp(e, t, r, n = "px") {
    return y([
      e,
      t,
      r
    ], () => `clamp(${t.value}${n}, ${e.value}${n}, ${r.value}${n})`);
  }
  static min(e, t, r = "px") {
    return y([e, t], () => `min(${e.value}${r}, ${t.value}${r})`);
  }
  static max(e, t, r = "px") {
    return y([e, t], () => `max(${e.value}${r}, ${t.value}${r})`);
  }
}, ck = class {
  static toDOMMatrix(e) {
    return new DOMMatrix(e.elements.map((t) => t.value));
  }
  static fromDOMMatrix(e) {
    const t = Array.from(e.toFloat32Array()).map((r) => w(r));
    return new mf(t[0], t[1], t[2], t[3], t[4], t[5], t[6], t[7], t[8], t[9], t[10], t[11], t[12], t[13], t[14], t[15]);
  }
  static applyTransform(e, t) {
    return this.fromDOMMatrix(e), e.multiplySelf(this.toDOMMatrix(t));
  }
}, uk = class {
  static bindProperty(e, t, r, n = "") {
    return y([r], () => (e.style.setProperty(t, `${r.value}${n}`), () => {
    }));
  }
  static bindVectorProperties(e, t, r, n = "px") {
    const i = this.bindProperty(e, `${t}-x`, r.x, n), s = this.bindProperty(e, `${t}-y`, r.y, n);
    return () => {
      i(), s();
    };
  }
  static getReactiveProperty(e, t) {
    const r = parseFloat(getComputedStyle(e).getPropertyValue(t)) || 0, n = w(r);
    return new MutationObserver(() => {
      const i = parseFloat(getComputedStyle(e).getPropertyValue(t)) || 0;
      n.value = i;
    }).observe(e, {
      attributes: !0,
      attributeFilter: ["style"]
    }), n;
  }
}, j = class {
  static asPx(e) {
    return typeof e == "number" ? `${e || 0}px` : typeof e == "string" ? e || "0px" : y([e], (t) => `${t || 0}px`);
  }
  static asPercent(e) {
    return typeof e == "number" ? `${e || 0}%` : typeof e == "string" ? e || "0%" : y([e], (t) => `${t || 0}%`);
  }
  static asEm(e) {
    return typeof e == "number" ? `${e || 0}em` : typeof e == "string" ? e || "0em" : y([e], (t) => `${t || 0}em`);
  }
  static asRem(e) {
    return typeof e == "number" ? `${e || 0}rem` : typeof e == "string" ? e || "0rem" : y([e], (t) => `${t || 0}rem`);
  }
  static asVw(e) {
    return typeof e == "number" ? `${e || 0}vw` : typeof e == "string" ? e || "0vw" : y([e], (t) => `${t || 0}vw`);
  }
  static asVh(e) {
    return typeof e == "number" ? `${e || 0}vh` : typeof e == "string" ? e || "0vh" : y([e], (t) => `${t || 0}vh`);
  }
  static asUnit(e, t, r = 0) {
    return typeof e == "number" ? `${e || r}${t}` : typeof e == "string" ? e || `${r}${t}` : y([e], (n) => `${n || r}${t}`);
  }
  static calc(e) {
    return `calc(${e})`;
  }
  static reactiveCalc(e, t) {
    return y(e, (...r) => `calc(${r.join(` ${t} `)})`);
  }
  static clamp(e, t, r) {
    const n = typeof e == "number" || typeof e == "string" ? e : y([e], (o) => o), i = typeof t == "number" || typeof t == "string" ? t : y([t], (o) => o), s = typeof r == "number" || typeof r == "string" ? r : y([r], (o) => o);
    return y([
      n,
      i,
      s
    ].filter((o) => typeof o != "string"), () => `clamp(${typeof e == "number" || typeof e == "string" ? e : e.value}, ${typeof t == "number" || typeof t == "string" ? t : t.value}, ${typeof r == "number" || typeof r == "string" ? r : r.value})`);
  }
  static max(e) {
    return y(e.filter((t) => typeof t != "string"), (...t) => `max(${e.map((r) => typeof r == "number" || typeof r == "string" ? r : r.value).join(", ")})`);
  }
  static min(e) {
    return y(e.filter((t) => typeof t != "string"), (...t) => `min(${e.map((r) => typeof r == "number" || typeof r == "string" ? r : r.value).join(", ")})`);
  }
}, fk = class {
  static bindSliderThumb(e, t, r, n, i) {
    const s = y([
      t,
      r,
      n,
      i
    ], () => `translateX(${(t.value - r.value) / (n.value - r.value) * 100}%)`);
    return at.bindTransform(e, s);
  }
  static bindProgressFill(e, t) {
    const r = y([t], () => `${t.value * 100}%`);
    return C(e, "width", r, D) ?? (() => {
    });
  }
  static bindToggleState(e, t) {
    const r = y([t], () => t.value ? "scale(1)" : "scale(0)"), n = y([t], () => t.value ? "1" : "0"), i = at.bindTransform(e, r), s = C(e, "opacity", n, D) ?? (() => {
    });
    return () => {
      i?.(), s?.();
    };
  }
}, dk = class {
  static bindScrollbarThumb(e, t, r, n, i = "vertical") {
    const s = y([r, n], () => {
      const u = n.value / r.value;
      return Math.max(20, u * n.value);
    }), o = y([
      t,
      r,
      n,
      s
    ], () => {
      const u = Math.max(0, r.value - n.value);
      return (u > 0 ? t.value / u : 0) * (n.value - s.value);
    }), a = i === "vertical" ? y([o], () => `translateY(${o.value}px)`) : y([o], () => `translateX(${o.value}px)`), l = i === "vertical" ? C(e, "height", y([s], (u) => `${u}px`), D) : C(e, "width", y([s], (u) => `${u}px`), D), c = at.bindTransform(e, a);
    return () => {
      l?.(), c?.();
    };
  }
  static bindScrollbarVisibility(e, t, r = 300) {
    const n = y([t], () => t.value), i = y([t], () => t.value > 0 ? "visible" : "hidden"), s = y([t], () => t.value > 0 ? "auto" : "none"), o = C(e, "opacity", n, D), a = C(e, "visibility", i, D), l = C(e, "pointer-events", s, D);
    return e.style.transition = `opacity ${r}ms ease-in-out`, () => {
      o?.(), a?.(), l?.();
    };
  }
  static bindScrollbarTheme(e, t) {
    const r = [];
    return t.trackColor && r.push(C(e, "--scrollbar-track-color", y([t.trackColor], (n) => `rgba(${n.value}, ${n.value}, ${n.value}, 0.1)`), D) ?? (() => {
    })), t.thumbColor && r.push(C(e, "--scrollbar-thumb-color", y([t.thumbColor], (n) => `rgba(${n.value}, ${n.value}, ${n.value}, 0.5)`), D) ?? (() => {
    })), t.borderRadius && r.push(C(e, "--scrollbar-border-radius", y([t.borderRadius], (n) => `${n.value}px`), D) ?? (() => {
    })), t.thickness && r.push(C(e, "--scrollbar-thickness", y([t.thickness], (n) => `${n.value}px`), D) ?? (() => {
    })), () => r.forEach((n) => n?.());
  }
}, hk = class {
  static createMomentumScroll(e, t, r = 0.92) {
    return new Promise((n) => {
      let i;
      const s = () => {
        if (t.value *= r, Math.abs(t.value) < 0.1) {
          t.value = 0, cancelAnimationFrame(i), n();
          return;
        }
        e.scrollBy({
          top: t.value,
          behavior: "instant"
        }), i = requestAnimationFrame(s);
      };
      s();
    });
  }
  static createBounceBack(e, t, r = 300) {
    return new Promise((n) => {
      const i = performance.now(), s = t.value, o = (a) => {
        const l = a - i, c = Math.min(l / r, 1), u = 1 - Math.pow(1 - c, 3);
        t.value = s * (1 - u), c < 1 ? requestAnimationFrame(o) : (t.value = 0, n());
      };
      requestAnimationFrame(o);
    });
  }
}, pk = class {
  static bindFocusRing(e, t, r = "rgba(59, 130, 246, 0.5)") {
    const n = y([t], () => t.value ? `0 0 0 2px ${r}` : "none");
    return C(e, "box-shadow", n, D) ?? (() => {
    });
  }
  static bindHoverState(e, t, r = "scale(1.05)") {
    const n = y([t], () => t.value ? r : "none");
    return at.bindTransform(e, n) ?? (() => {
    });
  }
  static bindActiveState(e, t, r = "scale(0.95)") {
    const n = y([t], () => t.value ? r : "none");
    return at.bindTransform(e, n) ?? (() => {
    });
  }
}, gy = (e) => hasSchedulerYield() ? afterYield(e) : queueMicrotask(e), mk = class {
  #e;
  #t;
  #r = 0;
  #s;
  #o;
  #c;
  get #l() {
    return this.#e.offsetParent ?? this.#e?.host ?? ps;
  }
  constructor(e, t) {
    if (!e) throw Error("Element is null...");
    zf(this.#e = e, this.#l), this.#t = J(0, 0), this.#s = J(0, 0), this.#o = t, Yt(this.#e, "--drag-x", 0), Yt(this.#e, "--drag-y", 0), this.#i(), t && this.draggable(t);
  }
  #n(e = 0, t = 0) {
    let r = e || 0, n = t || 0;
    if (this.#o?.constraints?.bounds) {
      const i = this.#o.constraints.bounds, s = this.#o.constraints.centerOffset || J(0, 0), o = J(this.#e.offsetWidth, this.#e.offsetHeight);
      al(r, n, o.x, o.y);
      const a = ws(new G(r + s.x.value, n + s.y.value), i);
      r = a.x.value - s.x.value, n = a.y.value - s.y.value;
    }
    if (this.#o?.constraints?.snapToGrid) {
      const { size: i, offset: s } = this.#o.constraints.snapToGrid;
      r = Math.round((r - s.x.value) / i.x.value) * i.x.value + s.x.value, n = Math.round((n - s.y.value) / i.y.value) * i.y.value + s.y.value;
    }
    this.#s.x.value = r, this.#s.y.value = n, !this.#r && (this.#r = requestAnimationFrame(() => {
      this.#r = 0;
      const i = this.#s.x.value, s = this.#s.y.value;
      Yt(this.#e, "transform", `translate3d(
                clamp(calc(-1px * var(--shift-x, 0)), ${i || 0}px, calc(100cqi - 100% - var(--shift-x, 0) * 1px)),
                clamp(calc(-1px * var(--shift-y, 0)), ${s || 0}px, calc(100cqb - 100% - var(--shift-y, 0) * 1px)),
                0px)`.trim?.()?.replaceAll?.(/\s+/g, " ")?.replaceAll?.(/\n+/g, " ")?.trim?.() ?? "");
    }));
  }
  #i() {
    if (this.#c) return;
    const e = () => {
      this.#n(this.#t.x.value, this.#t.y.value);
    };
    this.#c = [Q(this.#t.x, e), Q(this.#t.y, e)], e();
  }
  draggable(e) {
    const t = e.handler ?? this.#e;
    this.#t, this.#i();
    const r = new WeakRef(this.#e), n = (o) => t.addEventListener("pointerdown", cl((a) => o(a, this.#e), this.#e)), i = (o) => {
      const a = r?.deref?.();
      a?.style?.removeProperty?.("will-change"), gy?.(() => {
        a?.removeAttribute?.("data-dragging"), a?.style?.removeProperty?.("transform");
      });
      const l = a?.getBoundingClientRect?.();
      this.#t.x.value = 0, this.#t.y.value = 0, this.#n(0, 0), Yt(a, "--shift-x", `${l?.left || 0}px`), Yt(a, "--shift-y", `${l?.top || 0}px`);
    }, s = [this.#t.x, this.#t.y];
    return ul(n, i, s, () => {
      const o = r?.deref?.();
      return o?.setAttribute?.("data-dragging", ""), o?.style?.setProperty("will-change", "inset, translate, transform, opacity, z-index"), this.#n(this.#t.x.value, this.#t.y.value), [0, 0];
    });
  }
}, vk = class {
  #e;
  #t;
  get #r() {
    return this.#e.offsetParent ?? this.#e?.host ?? ps;
  }
  constructor(e, t) {
    if (!e) throw Error("Element is null...");
    zf(this.#e = e, this.#r), this.#t = J(0, 0), t && this.resizable(t);
  }
  limitResize(e, t, r, n) {
    const i = Jh(r) - (Xh(r) - (this.#t.x.value || 0)), s = Yh(r) - (qh(r) - (this.#t.y.value || 0));
    return e[0] = Fl(0, t?.[0] || 0, i) || 0, e[1] = Fl(0, t?.[1] || 0, s) || 0, e;
  }
  resizable(e) {
    const t = e.handler ?? this.#e;
    this.#t;
    const r = new WeakRef(this.#e), n = new WeakRef(this), i = (l) => {
      const c = r?.deref?.();
      c?.style?.removeProperty?.("will-change"), et(() => {
        c?.removeAttribute?.("data-resizing");
      });
    }, s = (l) => t.addEventListener("pointerdown", cl((c) => l(c, this.#e), this.#e)), o = () => {
      const l = [this.#t.x.value || 0, this.#t.y.value || 0], c = r?.deref?.(), u = this.#r;
      return n?.deref?.()?.limitResize?.(l, l, c, u), c?.setAttribute?.("data-resizing", ""), l;
    }, a = [this.#t.x, this.#t.y];
    return Wn(this.#e, { style: {
      "--resize-x": this.#t.x,
      "--resize-y": this.#t.y
    } }), ul(s, i, a, o);
  }
}, yk = class {
  target;
  options;
  selectionRect;
  overlayElement;
  isActive = !1;
  startPoint;
  currentPoint;
  dragStart;
  resizeHandle;
  constructor(e = {}) {
    this.options = {
      target: document.body,
      minSize: J(10, 10),
      maxSize: J(globalThis.innerWidth, globalThis.innerHeight),
      showHandles: !0,
      style: {
        border: "2px solid #007acc",
        background: "rgba(0, 122, 204, 0.1)",
        borderRadius: "0",
        zIndex: 9999
      },
      ...e
    }, this.target = this.options.target;
  }
  start() {
    this.isActive || (this.isActive = !0, this.createOverlay(), this.attachEvents());
  }
  stop() {
    this.isActive && (this.isActive = !1, this.removeOverlay(), this.detachEvents(), this.options.onCancel?.());
  }
  getSelection() {
    return this.selectionRect || null;
  }
  setSelection(e) {
    this.selectionRect = e, this.updateOverlay(), this.options.onChange?.(e);
  }
  clearSelection() {
    this.selectionRect = void 0, this.updateOverlay(), this.options.onCancel?.();
  }
  createOverlay() {
    this.overlayElement || (this.overlayElement = document.createElement("div"), Object.assign(this.overlayElement.style, {
      position: "fixed",
      pointerEvents: "none",
      boxSizing: "border-box",
      ...this.options.style
    }), this.options.showHandles && this.createResizeHandles(), this.target.appendChild(this.overlayElement));
  }
  createResizeHandles() {
    if (!this.overlayElement) return;
    const e = [
      "nw",
      "ne",
      "sw",
      "se",
      "n",
      "s",
      "e",
      "w"
    ], t = [];
    e.forEach((r) => {
      const n = document.createElement("div");
      n.setAttribute("data-handle", r), Object.assign(n.style, {
        position: "absolute",
        width: r.length === 1 ? "100%" : "8px",
        height: r.length === 1 ? "8px" : "100%",
        background: this.options.style?.border || "#007acc",
        cursor: this.getCursorForHandle(r),
        pointerEvents: "auto"
      }), this.positionHandle(n, r), n.addEventListener("pointerdown", (i) => {
        i.stopPropagation(), this.startResize(r, J(i.clientX, i.clientY));
      }), this.overlayElement.appendChild(n), t.push(n);
    });
  }
  positionHandle(e, t) {
    const r = e.style;
    switch (t) {
      case "nw":
        r.top = r.left = "0";
        break;
      case "ne":
        r.top = "0", r.right = "0";
        break;
      case "sw":
        r.bottom = r.left = "0";
        break;
      case "se":
        r.bottom = r.right = "0";
        break;
      case "n":
        r.top = "0", r.left = "50%", r.transform = "translateX(-50%)";
        break;
      case "s":
        r.bottom = "0", r.left = "50%", r.transform = "translateX(-50%)";
        break;
      case "e":
        r.top = "50%", r.right = "0", r.transform = "translateY(-50%)";
        break;
      case "w":
        r.top = "50%", r.left = "0", r.transform = "translateY(-50%)";
    }
  }
  getCursorForHandle(e) {
    return {
      nw: "nw-resize",
      ne: "ne-resize",
      sw: "sw-resize",
      se: "se-resize",
      n: "n-resize",
      s: "s-resize",
      e: "e-resize",
      w: "w-resize"
    }[e] || "pointer";
  }
  attachEvents() {
    this.target.addEventListener("pointerdown", this.handlePointerDown), this.target.addEventListener("pointermove", this.handlePointerMove), this.target.addEventListener("pointerup", this.handlePointerUp), document.addEventListener("keydown", this.handleKeyDown);
  }
  detachEvents() {
    this.target.removeEventListener("pointerdown", this.handlePointerDown), this.target.removeEventListener("pointermove", this.handlePointerMove), this.target.removeEventListener("pointerup", this.handlePointerUp), document.removeEventListener("keydown", this.handleKeyDown);
  }
  handlePointerDown = (e) => {
    if (e.button !== 0) return;
    const t = J(e.clientX, e.clientY), r = this.getHandleAtPoint(t);
    if (r) {
      this.startResize(r, t);
      return;
    }
    if (this.selectionRect && gf(this.selectionRect, t).value) {
      this.startDrag(t);
      return;
    }
    this.startSelection(t);
  };
  handlePointerMove = (e) => {
    const t = J(e.clientX, e.clientY);
    this.resizeHandle ? this.updateResize(t) : this.dragStart ? this.updateDrag(t) : this.startPoint && this.updateSelection(t);
  };
  handlePointerUp = (e) => {
    this.resizeHandle ? this.endResize() : this.dragStart ? this.endDrag() : this.startPoint && this.endSelection();
  };
  handleKeyDown = (e) => {
    e.key === "Escape" ? this.clearSelection() : e.key === "Enter" && this.selectionRect && this.options.onSelect?.(this.selectionRect);
  };
  startSelection(e) {
    this.startPoint = e, this.currentPoint = e, this.selectionRect = al(e.x, e.y, 0, 0), this.updateOverlay();
  }
  updateSelection(e) {
    if (!this.startPoint || !this.selectionRect) return;
    this.currentPoint = e;
    const t = Math.min(this.startPoint.x.value, e.x.value), r = Math.min(this.startPoint.y.value, e.y.value), n = Math.max(this.startPoint.x.value, e.x.value), i = Math.max(this.startPoint.y.value, e.y.value);
    this.selectionRect.position.x.value = t, this.selectionRect.position.y.value = r, this.selectionRect.size.x.value = n - t, this.selectionRect.size.y.value = i - r, this.applyConstraints(), this.updateOverlay(), this.options.onChange?.(this.selectionRect);
  }
  endSelection() {
    if (this.selectionRect) {
      if (this.selectionRect.size.x.value < this.options.minSize.x.value || this.selectionRect.size.y.value < this.options.minSize.y.value) {
        this.clearSelection();
        return;
      }
      this.options.onSelect?.(this.selectionRect), this.startPoint = void 0, this.currentPoint = void 0;
    }
  }
  startDrag(e) {
    this.selectionRect && (this.dragStart = e);
  }
  updateDrag(e) {
    if (!this.dragStart || !this.selectionRect) return;
    const t = Qi(e, this.dragStart);
    this.selectionRect.position = ur(this.selectionRect.position, t), this.dragStart = e, this.options.bounds && (this.selectionRect.position = ws(this.selectionRect.position, this.options.bounds)), this.updateOverlay(), this.options.onChange?.(this.selectionRect);
  }
  endDrag() {
    this.dragStart = void 0;
  }
  startResize(e, t) {
    this.resizeHandle = e, this.dragStart = t;
  }
  updateResize(e) {
    if (!this.resizeHandle || !this.dragStart || !this.selectionRect) return;
    const t = Qi(e, this.dragStart);
    this.resizeFromHandle(this.resizeHandle, t), this.dragStart = e, this.applyConstraints(), this.updateOverlay(), this.options.onChange?.(this.selectionRect);
  }
  resizeFromHandle(e, t) {
    if (!this.selectionRect) return;
    const r = this.selectionRect;
    let n = r.position.x.value, i = r.position.y.value, s = r.size.x.value, o = r.size.y.value;
    switch (e) {
      case "nw":
        n += t.x.value, i += t.y.value, s -= t.x.value, o -= t.y.value;
        break;
      case "ne":
        i += t.y.value, s += t.x.value, o -= t.y.value;
        break;
      case "sw":
        n += t.x.value, s -= t.x.value, o += t.y.value;
        break;
      case "se":
        s += t.x.value, o += t.y.value;
        break;
      case "n":
        i += t.y.value, o -= t.y.value;
        break;
      case "s":
        o += t.y.value;
        break;
      case "e":
        s += t.x.value;
        break;
      case "w":
        n += t.x.value, s -= t.x.value;
    }
    s < 0 && (n += s, s = -s), o < 0 && (i += o, o = -o), r.position.x.value = n, r.position.y.value = i, r.size.x.value = s, r.size.y.value = i;
  }
  endResize() {
    this.resizeHandle = void 0, this.dragStart = void 0;
  }
  applyConstraints() {
    if (!this.selectionRect) return;
    const e = this.selectionRect;
    if (this.options.aspectRatio) {
      const t = e.size.x.value / e.size.y.value, r = this.options.aspectRatio;
      Math.abs(t - r) > 0.01 && (t > r ? e.size.y.value = e.size.x.value / r : e.size.x.value = e.size.y.value * r);
    }
    if (e.size.x.value = Math.max(this.options.minSize.x.value, Math.min(this.options.maxSize.x.value, e.size.x.value)), e.size.y.value = Math.max(this.options.minSize.y.value, Math.min(this.options.maxSize.y.value, e.size.y.value)), this.options.bounds && (e.position.x.value = Math.max(this.options.bounds.position.x.value, Math.min(e.position.x.value, this.options.bounds.position.x.value + this.options.bounds.size.x.value - e.size.x.value)), e.position.y.value = Math.max(this.options.bounds.position.y.value, Math.min(e.position.y.value, this.options.bounds.position.y.value + this.options.bounds.size.y.value - e.size.y.value))), this.options.snapToGrid) {
      const { size: t, offset: r } = this.options.snapToGrid;
      e.position.x.value = Math.round((e.position.x.value - r.x.value) / t.x.value) * t.x.value + r.x.value, e.position.y.value = Math.round((e.position.y.value - r.y.value) / t.y.value) * t.y.value + r.y.value;
    }
  }
  updateOverlay() {
    if (!this.overlayElement) return;
    if (!this.selectionRect) {
      this.overlayElement.style.display = "none";
      return;
    }
    const e = this.selectionRect;
    Object.assign(this.overlayElement.style, {
      display: "block",
      left: `${e.position.x.value}px`,
      top: `${e.position.y.value}px`,
      width: `${e.size.x.value}px`,
      height: `${e.size.y.value}px`
    });
  }
  removeOverlay() {
    this.overlayElement && (this.overlayElement.remove(), this.overlayElement = void 0);
  }
  getHandleAtPoint(e) {
    if (!this.overlayElement || !this.selectionRect) return null;
    this.selectionRect;
    const t = this.overlayElement.querySelectorAll("[data-handle]");
    for (let r = 0; r < t.length; r++) {
      const n = t[r], i = n.getBoundingClientRect();
      if (e.x.value >= i.left && e.x.value <= i.right && e.y.value >= i.top && e.y.value <= i.bottom) return n.getAttribute("data-handle");
    }
    return null;
  }
  async getSelectionImage() {
    return this.selectionRect, null;
  }
  destroy() {
    this.stop(), this.clearSelection();
  }
}, gk = class {
  #e;
  #t = null;
  constructor(e, t, r = (n) => {
    n.target.dispatchEvent(new PointerEvent("long-hover", {
      ...n,
      bubbles: !0
    }));
  }) {
    if (this.#e = e, e["@control"] = this, !e) throw Error("Element is null...");
    t && this.longHover(t, r);
  }
  defaultHandler(e, t) {
    return t?.deref()?.dispatchEvent?.(new PointerEvent("long-hover", {
      ...e,
      bubbles: !0
    }));
  }
  longHover(e, t = (r) => {
    r.target.dispatchEvent(new PointerEvent("long-hover", {
      ...r,
      bubbles: !0
    }));
  }) {
    this.dispose();
    const r = {
      pointerId: -1,
      timer: null
    }, n = ((o) => {
      const a = o;
      (a.target.matches(e.selector) || a.target.closest(e.selector)) && r.pointerId < 0 && (r.pointerId = a.pointerId, r.timer = setTimeout(() => {
        t?.(a);
      }, e.holdTime ?? 300));
    }), i = ((o) => {
      const a = o;
      (a.target.matches(e.selector) || a.target.closest(e.selector)) && r.pointerId == a.pointerId && (r.timer && clearTimeout(r.timer), r.timer = null, r.pointerId = -1);
    }), s = Mt(ps, {
      pointerover: n,
      pointerdown: n,
      pointerout: i,
      pointerup: i,
      pointercancel: i
    });
    return this.#t = () => {
      s?.forEach?.((o) => o?.()), clearTimeout(r.timer), r.timer = null, r.pointerId = -1;
    }, this.#t;
  }
  dispose() {
    const e = this.#t;
    this.#t = null, e?.();
  }
}, yi = {
  anyPointer: !0,
  mouseImmediate: !0,
  minHoldTime: 100,
  maxHoldTime: 2e3,
  maxOffsetRadius: 10
}, gi = [(e) => {
  e.preventDefault(), e.stopPropagation();
}, { once: !0 }], bk = class {
  #e;
  #t;
  #r = null;
  constructor(e, t = { ...yi }, r) {
    if ((this.#e = e)["@control"] = this, this.#t = /* @__PURE__ */ new Set(), !e) throw Error("Element is null...");
    t || (t = { ...yi });
    const n = { ...t };
    Object.assign(t, yi, n), t && this.longPress(t, r);
  }
  defaultHandler(e, t) {
    return t?.deref()?.dispatchEvent?.(new PointerEvent("long-press", {
      ...e,
      bubbles: !0
    }));
  }
  longPress(e = { ...yi }, t) {
    this.dispose();
    const r = document.documentElement, n = new WeakRef(this.#e), i = this.initializeActionState();
    this.holding = {
      actionState: i,
      options: e,
      fx: t || ((c) => this.defaultHandler(c, n))
    };
    const s = (c) => this.onPointerDown(this.holding, c, n), o = (c) => this.onPointerMove(this.holding, c), a = (c) => this.onPointerUp(this.holding, c), l = Mt(r, {
      pointerdown: s,
      pointermove: o,
      pointerup: a,
      pointercancel: a
    });
    return this.#r = () => {
      l?.forEach?.((c) => c?.()), clearTimeout(i.timerId), clearTimeout(i.immediateTimerId), this.releasePreventing(this.#e, i.pointerId), i.pointerId = -1;
    }, this.#r;
  }
  dispose() {
    const e = this.#r;
    this.#r = null, e?.();
  }
  initializeActionState() {
    return {
      timerId: null,
      immediateTimerId: null,
      pointerId: -1,
      startCoord: [0, 0],
      lastCoord: [0, 0],
      isReadyForLongPress: !1,
      cancelCallback: () => {
      },
      cancelPromiseResolver: null,
      cancelPromiseRejector: null
    };
  }
  preventFromClicking(e, t) {
    this.#t.has(t.pointerId) || (this.#t.add(t.pointerId), e?.addEventListener?.("click", ...gi), e?.addEventListener?.("contextmenu", ...gi));
  }
  releasePreventing(e, t) {
    this.#t.has(t) && (this.#t.delete(t), e?.removeEventListener?.("click", ...gi), e?.removeEventListener?.("contextmenu", ...gi));
  }
  onPointerDown(e, t, r) {
    if (!this.isValidTarget(e, t.target, r) || !(e.options?.anyPointer || t?.pointerType == "touch")) return;
    t.preventDefault(), this.resetAction(e, e.actionState);
    const { actionState: n } = e;
    n.pointerId = t.pointerId, n.startCoord = [t.clientX, t.clientY], n.lastCoord = [...n.startCoord];
    const i = Promise.withResolvers();
    if (n.cancelPromiseResolver = i.resolve, n.cancelPromiseRejector = i.reject, n.cancelCallback = () => {
      clearTimeout(n.timerId), clearTimeout(n.immediateTimerId), n.isReadyForLongPress = !1, i.resolve(), this.resetAction(e, n);
    }, e.options?.mouseImmediate && t.pointerType === "mouse")
      return e.fx?.(t), n.cancelCallback();
    n.timerId = setTimeout(() => {
      n.isReadyForLongPress = !0;
    }, e.options?.minHoldTime), n.immediateTimerId = setTimeout(() => {
      this.isInPlace(e) && (this.preventFromClicking(e, t), e.fx?.(t), n.cancelCallback());
    }, e.options?.maxHoldTime), Promise.race([i.promise, new Promise((s, o) => setTimeout(() => o(/* @__PURE__ */ new Error("Timeout")), 3e3))]).catch(console.warn);
  }
  onPointerMove(e, t) {
    const { actionState: r } = e;
    if (t.pointerId === r.pointerId) {
      if (r.lastCoord = [t.clientX, t.clientY], !this.isInPlace(e)) return r.cancelCallback();
      this.preventFromClicking(e, t), r.startCoord = [t.clientX, t.clientY];
    }
  }
  resetAction(e, t) {
    this.releasePreventing(e, t.pointerId), t.pointerId = -1, t.cancelPromiseResolver = null, t.cancelPromiseRejector = null, t.isReadyForLongPress = !1, t.cancelCallback = null;
  }
  onPointerUp(e, t) {
    const { actionState: r } = e;
    t.pointerId === r.pointerId && (r.lastCoord = [t.clientX, t.clientY], r.isReadyForLongPress && this.isInPlace(e) && (e.fx?.(t), this.preventFromClicking(e, t)), r.cancelCallback(), this.resetAction(e, r));
  }
  holding = {
    fx: null,
    options: {},
    actionState: {}
  };
  hasParent(e, t) {
    for (; e; ) {
      if (e === t) return !0;
      e = e.parentElement;
    }
  }
  isInPlace(e) {
    const { actionState: t } = e, [r, n] = t.startCoord, [i, s] = t.lastCoord;
    return Math.hypot(i - r, s - n) <= e.options?.maxOffsetRadius;
  }
  isValidTarget(e, t, r) {
    const n = r?.deref?.();
    return n && (this.hasParent(t, n) || t === n) && (!e.options?.handler || t.matches(e.options?.handler));
  }
}, wk = class {
  #e;
  #t = null;
  constructor(e, t) {
    if ((this.#e = e)["@control"] = this, !e) throw Error("Element is null...");
    t && this.swipe(t);
  }
  swipe(e) {
    if (this.dispose(), e?.handler) {
      const t = /* @__PURE__ */ new Map([]), r = new WeakRef(t), n = (l) => {
        const c = l;
        if (t?.has?.(c.pointerId)) {
          const u = t?.get?.(c.pointerId);
          Object.assign(u || {}, {
            current: [...c.client || [c?.clientX, c?.clientY]],
            pointerId: c.pointerId,
            time: performance.now()
          });
        }
      }, i = (l, c) => (l - c + 540) % 360 - 180, s = (l) => {
        const c = l.pointerId;
        if (t?.has?.(c)) {
          const u = r?.deref()?.get?.(c), d = [u.start[0] - u.current[0], u.start[1] - u.current[1]], p = performance.now() - u.startTime;
          (u.speed = Math.hypot(...d) / p) > (e.threshold || 0.5) && (u.direction = "name", u.swipeAngle = Math.atan2(u.current[1] - u.start[1], u.current[0] - u.start[0]), Math.abs(i(u.swipeAngle * (180 / Math.PI), 0)) <= 20 && (u.direction = "left"), Math.abs(i(u.swipeAngle * (180 / Math.PI), 180)) <= 20 && (u.direction = "right"), Math.abs(i(u.swipeAngle * (180 / Math.PI), 270)) <= 20 && (u.direction = "up"), Math.abs(i(u.swipeAngle * (180 / Math.PI), 90)) <= 20 && (u.direction = "down"), e?.trigger?.(u)), r?.deref()?.delete?.(c);
        }
      }, a = Mt(ps, {
        pointerdown: ((l) => {
          const c = l;
          c.target == e?.handler && (t?.set(c.pointerId, {
            target: c.target,
            start: [...c.client || [c?.clientX, c?.clientY]],
            current: [...c.client || [c?.clientX, c?.clientY]],
            pointerId: c.pointerId,
            startTime: performance.now(),
            time: performance.now(),
            speed: 0
          }), c?.capture?.());
        }),
        pointermove: n,
        pointerup: s,
        pointercancel: s
      });
      return this.#t = () => {
        a?.forEach?.((l) => l?.()), t.clear();
      }, this.#t;
    }
  }
  dispose() {
    const e = this.#t;
    this.#t = null, e?.();
  }
}, fl = (e, t = typeof document < "u" ? document?.documentElement : null) => {
  if (!t) return () => {
  };
  let r = -1;
  const n = (o) => {
    r = -1;
  }, i = (o) => {
    r < 0 && (r = o.pointerId), r == o.pointerId && e?.(o);
  }, s = [
    $(t, "pointerup", n),
    $(t, "pointercancel", n),
    $(t, "pointermove", i)
  ];
  return () => {
    s.forEach((o) => o?.());
  };
}, xk = (e, t, r = typeof document < "u" ? document?.documentElement : null) => {
  if (!r) return () => {
  };
  const n = (o) => t?.(o), i = [$(e, "scroll", n), $(r, "resize", n)], s = np(e, n);
  return () => {
    i.forEach((o) => o?.()), s?.disconnect?.();
  };
};
function ro(e, t) {
  const r = Math.min(e.x, t.x), n = Math.min(e.y, t.y), i = Math.max(e.x, t.x), s = Math.max(e.y, t.y);
  return {
    left: r,
    top: n,
    right: i,
    bottom: s,
    width: i - r,
    height: s - n
  };
}
var bi = {
  start: "junction-select:start",
  move: "junction-select:move",
  end: "junction-select:end",
  cancel: "junction-select:cancel"
}, no = {
  start: "junction-drag:start",
  move: "junction-drag:move",
  end: "junction-drag:end"
}, io = {
  start: "junction-resize:start",
  move: "junction-resize:move",
  end: "junction-resize:end"
}, by = /* @__PURE__ */ Symbol.for("dom.ts@mixinDisposers"), Zi = globalThis[by] ??= /* @__PURE__ */ new WeakMap(), ot = (e, t, r) => {
  const n = Zi.get(e) ?? /* @__PURE__ */ new Map(), i = n.get(t) ?? [];
  i.push(r), n.set(t, i), Zi.set(e, n);
}, dl = (e, t) => {
  const r = Zi.get(e), n = r?.get(t);
  if (n) {
    for (const i of n) try {
      i();
    } catch {
    }
    r.delete(t), r.size === 0 && Zi.delete(e);
  }
}, zr = (e, t) => {
  const r = globalThis.getComputedStyle?.(e)?.getPropertyValue?.(t)?.trim?.() ?? "", n = parseFloat(r);
  return Number.isFinite(n) ? n : 0;
}, Nf = (e, t, r) => {
  const n = e.getAttribute(t)?.trim();
  if (!n) return r;
  const i = e.querySelector(n);
  return i instanceof HTMLElement ? i : r;
}, wy = class extends hs {
  constructor() {
    super("ui-junction-select");
  }
  connect(e) {
    const t = e?.deref?.();
    if (!t) return this;
    const r = document.createElement("div");
    r.className = "ui-junction-select-overlay", r.setAttribute("data-junction-overlay", ""), r.style.cssText = "position:absolute;pointer-events:none;z-index:var(--z-max, 9999);box-sizing:border-box;border:1px dashed color-mix(in oklab, var(--color-primary, #5a7fff) 70%, transparent);background:color-mix(in oklab, var(--color-primary, #5a7fff) 14%, transparent);display:none;inset:auto;min-width:0;min-height:0;", globalThis.getComputedStyle?.(t)?.position === "static" && (t.style.position = "relative"), t.appendChild(r);
    let i = !1, s = {
      x: 0,
      y: 0
    }, o = {
      x: 0,
      y: 0
    };
    const a = (h) => {
      const m = t.getBoundingClientRect();
      return {
        x: h.clientX - m.left,
        y: h.clientY - m.top
      };
    }, l = () => {
      const h = ro(s, o);
      if (h.width < 1 && h.height < 1) {
        r.style.display = "none";
        return;
      }
      r.style.display = "block", r.style.left = `${h.left}px`, r.style.top = `${h.top}px`, r.style.width = `${h.width}px`, r.style.height = `${h.height}px`;
    }, c = (h) => {
      h.button === 0 && (h.target?.closest?.("[data-junction-ignore-select], [data-junction-drag-handle], [data-junction-resize-handle], button, a, input, textarea, select") || (h.target === t || t.contains(h.target)) && (i = !0, s = a(h), o = { ...s }, t.setPointerCapture(h.pointerId), t.dispatchEvent(new CustomEvent(bi.start, {
        bubbles: !0,
        detail: {
          a: { ...s },
          b: { ...o },
          host: t
        }
      })), l()));
    }, u = (h) => {
      if (!i) return;
      o = a(h), l();
      const m = ro(s, o);
      t.dispatchEvent(new CustomEvent(bi.move, {
        bubbles: !0,
        detail: {
          a: { ...s },
          b: { ...o },
          box: m,
          host: t
        }
      }));
    }, d = (h) => {
      if (!i) return;
      i = !1;
      try {
        t.releasePointerCapture(h.pointerId);
      } catch {
      }
      const m = ro(s, o);
      t.dispatchEvent(new CustomEvent(bi.end, {
        bubbles: !0,
        detail: {
          a: { ...s },
          b: { ...o },
          box: m,
          host: t
        }
      }));
    }, p = (h) => {
      i && d(h);
    }, f = (h) => {
      if (i) {
        i = !1, r.style.display = "none";
        try {
          t.releasePointerCapture(h.pointerId);
        } catch {
        }
        t.dispatchEvent(new CustomEvent(bi.cancel, {
          bubbles: !0,
          detail: { host: t }
        }));
      }
    };
    return ot(t, "ui-junction-select", () => {
      r.remove();
    }), ot(t, "ui-junction-select", $(t, "pointerdown", c)), ot(t, "ui-junction-select", $(t, "pointermove", u)), ot(t, "ui-junction-select", $(t, "pointerup", p)), ot(t, "ui-junction-select", $(t, "pointercancel", f)), this;
  }
  disconnect(e) {
    const t = e?.deref?.();
    return t && dl(t, "ui-junction-select"), this;
  }
}, xy = class extends hs {
  constructor() {
    super("ui-junction-drag");
  }
  connect(e) {
    const t = e?.deref?.();
    if (!t) return this;
    Yt(t, "--jx-drag-x", zr(t, "--jx-drag-x")), Yt(t, "--jx-drag-y", zr(t, "--jx-drag-y"));
    const r = t.style.transform;
    (!t.style.transform || t.style.transform === "none") && (t.style.transform = "translate3d(calc(var(--jx-drag-x, 0) * 1px), calc(var(--jx-drag-y, 0) * 1px), 0)");
    const n = Nf(t, "data-junction-drag-handle", t);
    let i = !1, s = 0, o = 0, a = 0, l = 0;
    const c = (p) => {
      p.button === 0 && (p.target !== n && !n.contains(p.target) || (i = !0, s = p.clientX, o = p.clientY, a = zr(t, "--jx-drag-x"), l = zr(t, "--jx-drag-y"), n.setPointerCapture(p.pointerId), t.dispatchEvent(new CustomEvent(no.start, {
        bubbles: !0,
        detail: {
          host: t,
          clientX: p.clientX,
          clientY: p.clientY,
          baseX: a,
          baseY: l
        }
      }))));
    }, u = (p) => {
      if (!i) return;
      const f = p.clientX - s, h = p.clientY - o, m = a + f, v = l + h;
      Yt(t, "--jx-drag-x", m), Yt(t, "--jx-drag-y", v), t.dispatchEvent(new CustomEvent(no.move, {
        bubbles: !0,
        detail: {
          host: t,
          dx: f,
          dy: h,
          x: m,
          y: v
        }
      }));
    }, d = (p) => {
      if (i) {
        i = !1;
        try {
          n.releasePointerCapture(p.pointerId);
        } catch {
        }
        t.dispatchEvent(new CustomEvent(no.end, {
          bubbles: !0,
          detail: {
            host: t,
            x: zr(t, "--jx-drag-x"),
            y: zr(t, "--jx-drag-y")
          }
        }));
      }
    };
    return ot(t, "ui-junction-drag", () => {
      t.style.transform = r;
    }), ot(t, "ui-junction-drag", $(n, "pointerdown", c)), ot(t, "ui-junction-drag", $(n, "pointermove", u)), ot(t, "ui-junction-drag", $(n, "pointerup", d)), ot(t, "ui-junction-drag", $(n, "pointercancel", d)), this;
  }
  disconnect(e) {
    const t = e?.deref?.();
    return t && dl(t, "ui-junction-drag"), this;
  }
}, Sy = class extends hs {
  constructor() {
    super("ui-junction-resize");
  }
  connect(e) {
    const t = e?.deref?.();
    if (!t) return this;
    const r = Nf(t, "data-junction-resize-handle", t);
    let n = !1, i = 0, s = 0, o = 0, a = 0;
    const l = Math.max(120, parseFloat(t.getAttribute("data-junction-resize-min-w") || "") || 120), c = Math.max(80, parseFloat(t.getAttribute("data-junction-resize-min-h") || "") || 80), u = (f) => {
      f.button === 0 && (f.target !== r && !r.contains(f.target) || (n = !0, i = f.clientX, s = f.clientY, o = t.offsetWidth, a = t.offsetHeight, r.setPointerCapture(f.pointerId), t.dispatchEvent(new CustomEvent(io.start, {
        bubbles: !0,
        detail: {
          host: t,
          width: o,
          height: a
        }
      }))));
    }, d = (f) => {
      if (!n) return;
      const h = Math.max(l, o + (f.clientX - i)), m = Math.max(c, a + (f.clientY - s));
      t.style.width = `${h}px`, t.style.height = `${m}px`, t.dispatchEvent(new CustomEvent(io.move, {
        bubbles: !0,
        detail: {
          host: t,
          width: h,
          height: m
        }
      }));
    }, p = (f) => {
      if (n) {
        n = !1;
        try {
          r.releasePointerCapture(f.pointerId);
        } catch {
        }
        t.dispatchEvent(new CustomEvent(io.end, {
          bubbles: !0,
          detail: {
            host: t,
            width: t.offsetWidth,
            height: t.offsetHeight
          }
        }));
      }
    };
    return ot(t, "ui-junction-resize", $(r, "pointerdown", u)), ot(t, "ui-junction-resize", $(r, "pointermove", d)), ot(t, "ui-junction-resize", $(r, "pointerup", p)), ot(t, "ui-junction-resize", $(r, "pointercancel", p)), this;
  }
  disconnect(e) {
    const t = e?.deref?.();
    return t && dl(t, "ui-junction-resize"), this;
  }
};
new wy();
new xy();
new Sy();
var ky = /^--[-\w]+$/;
function Ey(e, t, r) {
  return e.setAttribute(t, r), `[${t}="${r}"]`;
}
function wc(e, t, r) {
  if (!(!t || t === e))
    return Ey(t, "data-jx-anchor-ctl", `${r}-${Math.random().toString(36).slice(2, 10)}`);
}
function so(e, t) {
  !e || !t || ky.test(t) && e.style.setProperty("anchor-name", t);
}
function Sk(e) {
  const { frame: t } = e, r = t.getAttribute("data-mixin") ?? "", n = t.getAttribute("data-junction-drag-handle"), i = t.getAttribute("data-junction-resize-handle"), s = t.getAttribute("data-junction-resize-min-w"), o = t.getAttribute("data-junction-resize-min-h"), a = e.resizeHandle !== null, l = new Set(r.split(/\s+/).filter(Boolean));
  if (l.add("ui-junction-drag"), a ? l.add("ui-junction-resize") : l.delete("ui-junction-resize"), t.setAttribute("data-mixin", [...l].join(" ")), typeof e.dragHandle == "string") t.setAttribute("data-junction-drag-handle", e.dragHandle);
  else if (e.dragHandle instanceof HTMLElement) {
    const m = wc(t, e.dragHandle, "drag");
    m && t.setAttribute("data-junction-drag-handle", m);
  }
  if (a) {
    if (typeof e.resizeHandle == "string") t.setAttribute("data-junction-resize-handle", e.resizeHandle);
    else if (e.resizeHandle instanceof HTMLElement) {
      const m = wc(t, e.resizeHandle, "rz");
      m && t.setAttribute("data-junction-resize-handle", m);
    }
  } else t.removeAttribute("data-junction-resize-handle");
  e.minWidth != null && t.setAttribute("data-junction-resize-min-w", String(e.minWidth)), e.minHeight != null && t.setAttribute("data-junction-resize-min-h", String(e.minHeight));
  const c = e.anchors ?? {}, u = c.frame ?? "--jx-frame", d = c.dragHandle ?? "--jx-drag-handle", p = c.resizeHandle ?? "--jx-resize-handle";
  so(t, u);
  let f;
  typeof e.dragHandle == "string" ? f = t.querySelector(e.dragHandle) : f = e.dragHandle, so(f, f && f !== t ? d : void 0);
  let h;
  return a && (typeof e.resizeHandle == "string" ? h = t.querySelector(e.resizeHandle) : h = e.resizeHandle ?? void 0, so(h, p)), Ul(t), () => {
    r ? t.setAttribute("data-mixin", r) : t.removeAttribute("data-mixin"), n != null ? t.setAttribute("data-junction-drag-handle", n) : t.removeAttribute("data-junction-drag-handle"), i != null ? t.setAttribute("data-junction-resize-handle", i) : t.removeAttribute("data-junction-resize-handle"), s != null ? t.setAttribute("data-junction-resize-min-w", s) : t.removeAttribute("data-junction-resize-min-w"), o != null ? t.setAttribute("data-junction-resize-min-h", o) : t.removeAttribute("data-junction-resize-min-h"), t.style.removeProperty("anchor-name"), f?.style?.removeProperty("anchor-name"), h?.removeAttribute("data-jx-anchor-ctl"), f?.removeAttribute("data-jx-anchor-ctl"), h?.style?.removeProperty("anchor-name"), Ul(t);
  };
}
var Py = () => "--" + Math.random().toString(36).substring(2, 15).replace(/[0-9]/g, ""), My = (e) => e?.computedStyleMap ? Number(e.computedStyleMap().get("z-index")?.toString() || 0) || 0 : Number(getComputedStyle(e?.element ?? e).getPropertyValue("z-index") || 0) || 0, za = (e) => e ? e?.attributeStyleMap && e.attributeStyleMap.get("z-index") != null ? Number(e.attributeStyleMap.get("z-index")?.value ?? 0) || 0 : e?.style && "zIndex" in e.style && e.style.zIndex != null ? Number(e.style.zIndex || 0) || 0 : My(e) : 0, kk = class {
  value;
  unit;
  constructor(e, t = "px") {
    const r = typeof e == "string" ? yy.parseValue(e) : {
      value: e,
      unit: t
    };
    this.value = w(r.value), this.unit = r.unit;
  }
  get cssValue() {
    return at.bindWithUnit({}, "", this.value, this.unit);
  }
  toUnit(e) {
    return rn.multiply(this.value, w(1));
  }
  bindTo(e, t) {
    return at.bindWithUnit(e, t, this.value, this.unit);
  }
}, If = class {
  transforms = [];
  translate(e, t) {
    const r = typeof e == "number" && typeof t == "number" ? {
      x: w(e),
      y: w(t)
    } : {
      x: typeof e == "number" ? w(e) : e,
      y: typeof t == "number" ? w(t) : t
    };
    return this.transforms.push(An.translate2D(r)), this;
  }
  scale(e, t) {
    const r = typeof e == "number" ? w(e) : e, n = t !== void 0 ? typeof t == "number" ? w(t) : t : r;
    return this.transforms.push(An.scale2D({
      x: r,
      y: n
    })), this;
  }
  rotate(e) {
    const t = typeof e == "number" ? w(e) : e;
    return this.transforms.push(An.rotate(t)), this;
  }
  get value() {
    return An.combine(this.transforms);
  }
  bindTo(e) {
    return at.bindTransform(e, {
      x: w(0),
      y: w(0)
    });
  }
}, Ek = class {
  element;
  properties;
  duration;
  easing;
  constructor(e, t = 1e3, r = "ease-out") {
    this.element = e, this.properties = /* @__PURE__ */ new Map(), this.duration = t, this.easing = r;
  }
  animateProperty(e, t, r) {
    const n = w(t);
    return this.properties.set(e, n), at.bindWithUnit(this.element, e, n), this.animateValue(n, t, r), this;
  }
  animateValue(e, t, r) {
    const n = performance.now(), i = (s) => {
      const o = s - n, a = Math.min(o / this.duration, 1), l = this.applyEasing(a);
      e.value = t + (r - t) * l, a < 1 && requestAnimationFrame(i);
    };
    requestAnimationFrame(i);
  }
  applyEasing(e) {
    switch (this.easing) {
      case "ease-out":
        return 1 - Math.pow(1 - e, 3);
      case "ease-in":
        return e * e * e;
      case "ease-in-out":
        return e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
      default:
        return e;
    }
  }
}, Pk = class {
  query;
  matches;
  constructor(e) {
    this.query = e, this.matches = w(0);
    const t = window?.matchMedia(e);
    this.matches.value = t.matches ? 1 : 0, t?.addEventListener("change", (r) => {
      this.matches.value = r.matches ? 1 : 0;
    });
  }
  get reactiveMatches() {
    return this.matches;
  }
  valueIfMatches(e, t) {
    return this.matches.value ? e : t;
  }
}, _y = class {
  static width = w(typeof window < "u" ? window?.innerWidth : 0);
  static height = w(typeof window < "u" ? window?.innerHeight : 0);
  static init() {
    const e = () => {
      this.width.value = window?.innerWidth, this.height.value = window?.innerHeight;
    };
    typeof window < "u" && window?.addEventListener?.("resize", e);
  }
  static center() {
    return {
      x: rn.divide(this.width, w(2)),
      y: rn.divide(this.height, w(2))
    };
  }
};
_y.init();
var Lf = class {
  element;
  size;
  observer;
  constructor(e) {
    this.element = e, this.size = {
      width: w(e.offsetWidth),
      height: w(e.offsetHeight)
    }, this.observer = new ResizeObserver((t) => {
      for (const r of t) r.target === e && (this.size.width.value = r.contentRect.width, this.size.height.value = r.contentRect.height);
    }), this.observer.observe(e);
  }
  get width() {
    return this.size.width;
  }
  get height() {
    return this.size.height;
  }
  center() {
    return {
      x: rn.divide(this.size.width, w(2)),
      y: rn.divide(this.size.height, w(2))
    };
  }
  destroy() {
    this.observer.disconnect();
  }
}, Mk = class {
  element;
  scrollLeft;
  scrollTop;
  constructor(e = document.documentElement) {
    this.element = e, this.scrollLeft = w(e.scrollLeft), this.scrollTop = w(e.scrollTop), e.addEventListener("scroll", () => {
      this.scrollLeft.value = e.scrollLeft, this.scrollTop.value = e.scrollTop;
    });
  }
  get left() {
    return this.scrollLeft;
  }
  get top() {
    return this.scrollTop;
  }
  progress(e = "y") {
    const t = e === "x" ? this.element.scrollWidth - this.element.clientWidth : this.element.scrollHeight - this.element.clientHeight, r = e === "x" ? this.scrollLeft : this.scrollTop;
    return rn.divide(r, w(Math.max(t, 1)));
  }
}, Df = (e) => e === "underlying" ? -1 : 1;
function Ay(e, t) {
  const r = t.role, n = t.stackMode ?? "shift", i = za(e), s = (e.style?.zIndex ?? "").trim(), o = !s || s === "auto";
  if (n === "order-equal")
    return o ? null : i;
  const a = t.zIndexShift ?? Df(r);
  return Math.max(o ? 0 : i + a, 0);
}
var Ty = /* @__PURE__ */ new WeakMap(), Ff = /* @__PURE__ */ new WeakMap(), Cy = class {
  source;
  anchorId;
  constructor(e) {
    this.source = e, Ff.set(e, this), this.anchorId = Ty.getOrInsert(e, Py()), this.source.style.setProperty("anchor-name", this.anchorId), this.source.style.setProperty("position-visibility", "always");
  }
  connectElement(e, { placement: t = "fill", zIndexShift: r = 1, inset: n = 0, size: i = "100%", transformOrigin: s = "50% 50%" }) {
    return t == "fill" ? (e.style.setProperty("inset-block-start", `anchor(start, ${n}px)`), e.style.setProperty("inset-inline-start", `anchor(start, ${n}px)`), e.style.setProperty("inset-block-end", `anchor(end, ${n}px)`), e.style.setProperty("inset-inline-end", `anchor(end, ${n}px)`), e.style.setProperty("inline-size", `anchor-size(inline, ${i})`), e.style.setProperty("block-size", `anchor-size(block, ${i})`), e.style.setProperty("transform-origin", s)) : t == "bottom" ? (e.style.setProperty("inset-block-start", `anchor(end, ${n}px)`), e.style.setProperty("inset-inline-start", `anchor(start, ${n}px)`), e.style.setProperty("inline-size", `anchor-size(self-inline, ${i})`), e.style.setProperty("transform-origin", s)) : t == "top" ? (e.style.setProperty("inset-block-end", `anchor(start, ${n}px)`), e.style.setProperty("inset-inline-start", `anchor(start, ${n}px)`), e.style.setProperty("inline-size", `anchor-size(self-inline, ${i})`), e.style.setProperty("transform-origin", s)) : t == "left" ? (e.style.setProperty("inset-inline-start", `anchor(end, ${n}px)`), e.style.setProperty("inset-block-start", `anchor(start, ${n}px)`), e.style.setProperty("block-size", `anchor-size(self-block, ${i})`), e.style.setProperty("transform-origin", s)) : t == "right" ? (e.style.setProperty("inset-inline-end", `anchor(start, ${n}px)`), e.style.setProperty("inset-block-start", `anchor(start, ${n}px)`), e.style.setProperty("block-size", `anchor-size(self-block, ${i})`), e.style.setProperty("transform-origin", s)) : t == "center" && (e.style.setProperty("inset-inline-start", `anchor(center, ${n}px)`), e.style.setProperty("inset-block-start", `anchor(center, ${n}px)`), e.style.setProperty("inline-size", `anchor-size(self-inline, ${i})`), e.style.setProperty("block-size", `anchor-size(self-block, ${i})`), e.style.setProperty("transform-origin", s)), e.style.setProperty("position-visibility", "always"), e.style.setProperty("position-anchor", this.anchorId), e.style.setProperty("position", "absolute"), e.style.setProperty("position-area", "span-all"), e.style.setProperty("z-index", String(za(this.source ?? e) + r)), this;
  }
  connectWithContainerQuery(e, { placement: t = "fill", containerQuery: r = "(min-width: 768px)", fallbackPlacement: n = "bottom", zIndexShift: i = 1, inset: s = 0, size: o = "100%" }) {
    const a = globalThis.matchMedia ? globalThis.matchMedia(r) : null, l = () => {
      if (CSS.supports && CSS.supports("anchor-name", this.anchorId) && a?.matches) this.connectElement(e, {
        placement: t,
        zIndexShift: i,
        inset: s,
        size: o
      });
      else {
        e.style.removeProperty("position-anchor"), e.style.removeProperty("anchor-name"), e.style.setProperty("position", "absolute"), e.style.setProperty("z-index", String(za(this.source ?? e) + i));
        const c = this.source.getBoundingClientRect();
        n === "bottom" ? (e.style.setProperty("top", `${c.bottom + s}px`), e.style.setProperty("left", `${c.left + s}px`), e.style.setProperty("width", o)) : n === "top" ? (e.style.setProperty("bottom", `${globalThis.innerHeight - c.top + s}px`), e.style.setProperty("left", `${c.left + s}px`), e.style.setProperty("width", o)) : n === "right" ? (e.style.setProperty("top", `${c.top + s}px`), e.style.setProperty("left", `${c.right + s}px`), e.style.setProperty("height", o)) : n === "left" && (e.style.setProperty("top", `${c.top + s}px`), e.style.setProperty("right", `${globalThis.innerWidth - c.left + s}px`), e.style.setProperty("height", o));
      }
    };
    return a && (a.addEventListener("change", l), l()), () => a?.removeEventListener("change", l);
  }
}, Hf = (e) => Ff.getOrInsert(e, new Cy(e));
function Ss(e, t) {
  if (!e) return () => {
  };
  const r = J(0, 0), n = J(0, 0), i = [
    r.x,
    r.y,
    n.x,
    n.y,
    w(0),
    w(0)
  ], s = {
    position: r,
    size: n
  }, o = yf(s), a = kv(s), { root: l = e?.offsetParent ?? document.documentElement, observeResize: c = !0, observeMutations: u = !1 } = t || {}, d = new Lf(e);
  function p() {
    const b = e?.getBoundingClientRect?.() ?? {};
    r.x.value = b?.left, r.y.value = b?.top, n.x.value = b?.right - b?.left, n.y.value = b?.bottom - b?.top, i[4].value = b?.right, i[5].value = b?.bottom;
  }
  const f = [
    $(l, "scroll", p, { capture: !0 }),
    $(window, "resize", p),
    $(window, "scroll", p, { capture: !0 })
  ];
  let h;
  c && "ResizeObserver" in window && typeof ResizeObserver < "u" && (h = typeof ResizeObserver < "u" ? new ResizeObserver(p) : void 0, h?.observe(e));
  let m;
  u && (m = typeof MutationObserver < "u" ? new MutationObserver(p) : void 0, m?.observe(e, {
    attributes: !0,
    childList: !0,
    subtree: !0
  })), p();
  function v() {
    f.forEach((b) => b?.()), h?.disconnect?.(), m?.disconnect?.();
  }
  return v && i.forEach((b) => be(b, Symbol.dispose, v)), Object.assign(i, {
    position: r,
    size: n,
    rect: s,
    center: o,
    area: a,
    elementSize: d,
    containsPoint: (b) => gf(s, b),
    intersects: (b) => wv(s, b),
    clampPoint: (b) => ws(b, s),
    distanceToPoint: (b) => Sv(b, s),
    bindPosition: (b) => at.bindPosition(b, r),
    bindSize: (b) => at.bindSize(b, n),
    bindCenter: (b) => at.bindPosition(b, o),
    destroy: () => {
      d.destroy(), v();
    }
  });
}
var _k = (e, t, r) => {
  if (!e) return () => {
  };
  if (t?.connectElement) return t?.connectElement?.(e, r || {});
  const [n, i, s, o, a, l] = t, c = [];
  return r?.placement == "fill" ? (c.push(C(e, "inset-block-start", j.asPx(n), D)), c.push(C(e, "inset-inline-start", j.asPx(i), D)), c.push(C(e, "inset-block-end", j.asPx(a), D)), c.push(C(e, "inset-inline-end", j.asPx(l), D)), c.push(C(e, "inline-size", j.asPx(s), D)), c.push(C(e, "block-size", j.asPx(o), D))) : r?.placement == "bottom" ? (c.push(C(e, "inset-block-start", j.asPx(l), D)), c.push(C(e, "inset-inline-start", j.asPx(n), D)), c.push(C(e, "inline-size", j.asPx(s), D))) : r?.placement == "top" ? (c.push(C(e, "inset-block-end", j.asPx(i), D)), c.push(C(e, "inset-inline-start", j.asPx(n), D)), c.push(C(e, "inline-size", j.asPx(s), D))) : r?.placement == "left" ? (c.push(C(e, "inset-inline-end", j.asPx(a), D)), c.push(C(e, "inset-block-start", j.asPx(i), D)), c.push(C(e, "block-size", j.asPx(o), D))) : r?.placement == "right" ? (c.push(C(e, "inset-inline-start", j.asPx(n), D)), c.push(C(e, "inset-block-start", j.asPx(i), D)), c.push(C(e, "block-size", j.asPx(o), D))) : r?.placement == "center" && (c.push(C(e, "inset-inline-start", j.asPx(n), D)), c.push(C(e, "inset-block-start", j.asPx(i), D)), c.push(C(e, "inline-size", j.asPx(s), D)), c.push(C(e, "block-size", j.asPx(o), D))), () => {
    c?.forEach?.((u) => u?.());
  };
}, xc = (e, t, r, n) => {
  const { useIntersection: i = !1, zIndexShift: s = 1 } = n || {}, o = [];
  return t?.connectElement ? t?.connectElement?.(e, Object.assign(n || {}, { placement: r == "horizontal" ? "bottom" : "right" })) : (e.style.position = i ? "fixed" : "absolute", e.style.zIndex = `${s}`, i ? r === "horizontal" ? (o.push(C(e, "left", j.asPx(t[0]), D)), o.push(C(e, "top", j.asPx(t[5]), D)), o.push(C(e, "width", j.asPx(t[2]), D))) : (o.push(C(e, "left", j.asPx(t[4]), D)), o.push(C(e, "top", j.asPx(t[1]), D)), o.push(C(e, "height", j.asPx(t[3]), D))) : r === "horizontal" ? (o.push(C(e, "left", j.asPx(t[0]), D)), o.push(C(e, "top", j.asPx(t[5]), D)), o.push(C(e, "width", j.asPx(t[2]), D))) : (o.push(C(e, "left", j.asPx(t[4]), D)), o.push(C(e, "top", j.asPx(t[1]), D)), o.push(C(e, "height", j.asPx(t[3]), D))), () => {
    o?.forEach?.((a) => a?.());
  });
}, wt = (e, t = document.documentElement, r = !1) => {
  const n = Fn(t) ?? t?.getBoundingClientRect?.(), i = Fn(e) ?? e?.getBoundingClientRect?.();
  if (!i) return r ? {
    intersection: {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
      width: 0,
      height: 0
    },
    anchor: {
      left: 0,
      top: 0,
      width: 0,
      height: 0
    },
    root: n
  } : {
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    width: 0,
    height: 0
  };
  const s = Math.max(n.left, i.left), o = Math.max(n.top, i.top), a = Math.min(n.right, i.right), l = Math.min(n.bottom, i.bottom), c = a > s && l > o ? {
    left: s,
    top: o,
    right: a,
    bottom: l,
    width: a - s,
    height: l - o
  } : {
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    width: 0,
    height: 0
  };
  return r ? {
    intersection: c,
    anchor: i,
    root: n,
    anchorLeft: i.left,
    anchorTop: i.top,
    anchorRight: i.right,
    anchorBottom: i.bottom,
    anchorWidth: i.width,
    anchorHeight: i.height,
    rootLeft: n.left,
    rootTop: n.top,
    rootWidth: n.width,
    rootHeight: n.height
  } : c;
};
function Ak(e, t) {
  if (!e) return () => {
  };
  const r = [
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0)
  ], { root: n = e?.offsetParent ?? document.documentElement, iterateResize: i = !0, iterateMutations: s = !0, iterateIntersection: o = !0 } = t || {};
  function a(f) {
    const h = f ? {
      left: f.left,
      top: f.top,
      width: f.width,
      height: f.height,
      right: f.right,
      bottom: f.bottom
    } : wt(e, n, !1);
    r[0].value = h?.left ?? 0, r[1].value = h?.top ?? 0, r[2].value = h?.width ?? 0, r[3].value = h?.height ?? 0, r[4].value = h?.right ?? 0, r[5].value = h?.bottom ?? 0;
  }
  let l;
  observeResize && "ResizeObserver" in window && typeof ResizeObserver < "u" && (l = typeof ResizeObserver < "u" ? new ResizeObserver((f) => {
    for (const h of f) a(h.contentRect);
  }) : void 0, l?.observe(e));
  let c;
  observeMutations && (c = typeof MutationObserver < "u" ? new MutationObserver((f) => {
    for (const h of f) a(wt(e, n, !1));
  }) : void 0, c?.observe(e, {
    attributes: !0,
    childList: !0,
    subtree: !0
  }));
  let u;
  observeIntersection && (u = typeof IntersectionObserver < "u" ? new IntersectionObserver((f) => {
    for (const h of f) a(h.intersectionRect);
  }, {
    root: n instanceof HTMLElement ? n : null,
    threshold: [0],
    rootMargin: "0px"
  }) : void 0, u?.observe(e));
  const d = [
    $(n, "scroll", () => a(wt(e, n, !1)), { capture: !0 }),
    $(window, "resize", () => a(wt(e, n, !1))),
    $(window, "scroll", () => a(wt(e, n, !1)), { capture: !0 })
  ];
  a(wt(e, n, !1));
  function p() {
    d.forEach((f) => f?.()), l?.disconnect?.(), c?.disconnect?.(), u?.disconnect?.();
  }
  return p && r.forEach((f) => be(f, Symbol.dispose, p)), r;
}
function jf(e, t) {
  if (!e) return () => {
  };
  const r = [
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0),
    w(0)
  ], { root: n = e?.offsetParent ?? document.documentElement, iterateResize: i = !0, iterateMutations: s = !0, iterateIntersection: o = !0 } = t || {};
  function a(f) {
    const h = f ? {
      intersection: {
        left: f.left,
        top: f.top,
        right: f.right,
        bottom: f.bottom,
        width: f.width,
        height: f.height
      },
      anchor: Fn(e) ?? e?.getBoundingClientRect?.(),
      root: (n instanceof HTMLElement ? Fn(n) ?? n?.getBoundingClientRect?.() : null) ?? {
        left: 0,
        top: 0,
        right: globalThis.innerWidth,
        bottom: globalThis.innerHeight,
        width: globalThis.innerWidth,
        height: globalThis.innerHeight
      }
    } : wt(e, n, !0);
    h.anchor && (r[0].value = h.intersection.left ?? 0, r[1].value = h.intersection.top ?? 0, r[2].value = h.intersection.width ?? 0, r[3].value = h.intersection.height ?? 0, r[4].value = h.intersection.right ?? 0, r[5].value = h.intersection.bottom ?? 0, r[6].value = h.anchor.left ?? 0, r[7].value = h.anchor.top ?? 0, r[8].value = h.anchor.width ?? 0, r[9].value = h.anchor.height ?? 0, r[10].value = h.root.left ?? 0, r[11].value = h.root.top ?? 0, r[12].value = h.root.width ?? 0, r[13].value = h.root.height ?? 0);
  }
  let l;
  observeResize && "ResizeObserver" in window && typeof ResizeObserver < "u" && (l = typeof ResizeObserver < "u" ? new ResizeObserver((f) => {
    for (const h of f) a(h.contentRect);
  }) : void 0, l?.observe(e));
  let c;
  observeMutations && (c = typeof MutationObserver < "u" ? new MutationObserver((f) => {
    for (const h of f) a(wt(e, n, !0).intersection);
  }) : void 0, c?.observe(e, {
    attributes: !0,
    childList: !0,
    subtree: !0
  }));
  let u;
  observeIntersection && (u = typeof IntersectionObserver < "u" ? new IntersectionObserver((f) => {
    for (const h of f) a(h.intersectionRect);
  }, {
    root: n instanceof HTMLElement ? n : null,
    threshold: [
      0,
      0.1,
      0.2,
      0.3,
      0.4,
      0.5,
      0.6,
      0.7,
      0.8,
      0.9,
      1
    ],
    rootMargin: "0px"
  }) : void 0, u?.observe(e));
  const d = [
    $(n, "scroll", () => a(wt(e, n, !0).intersection), { capture: !0 }),
    $(window, "resize", () => a(wt(e, n, !0).intersection)),
    $(window, "scroll", () => a(wt(e, n, !0).intersection), { capture: !0 })
  ];
  a(wt(e, n, !0).intersection);
  function p() {
    d.forEach((f) => f?.()), l?.disconnect?.(), c?.disconnect?.(), u?.disconnect?.();
  }
  return p && r.forEach((f) => be(f, Symbol.dispose, p)), r;
}
var Nn = (e) => e?.parentElement ? e?.parentElement instanceof DocumentFragment ? void 0 : e?.parentElement : e?.host?.shadowRoot, $a = (e, t) => {
  if (!e?.isConnected) return t();
  const r = new MutationObserver((s, o) => {
    for (const a of s) a.type == "childList" && Array.from(a?.removedNodes || []).some((l) => l === e || l?.contains?.(e)) && (afterYield(() => t(a)), o?.disconnect?.());
  }), n = Nn(e) ?? document.documentElement, i = (n instanceof HTMLElement ? n : n?.host) ?? n;
  afterYield(() => r.observe(i, {
    subtree: !0,
    childList: !0
  }));
}, Na = (e, t) => {
  if (e?.isConnected) return t();
  const r = new MutationObserver((s, o) => {
    e?.isConnected && (afterYield(() => t()), o?.disconnect?.());
  }), n = Nn(e), i = (n instanceof HTMLElement && n.isConnected ? n : null) ?? document.documentElement;
  afterYield(() => {
    if (e?.isConnected) {
      t(), r.disconnect();
      return;
    }
    r.observe(i, {
      subtree: !0,
      childList: !0
    });
  });
}, Ry = (e, t, r, n, i, s, o) => {
  r === "scrollbar-x" ? e.connectElement(t, {
    placement: "bottom",
    zIndexShift: n,
    inset: i,
    size: s,
    transformOrigin: o
  }) : r === "scrollbar-y" ? e.connectElement(t, {
    placement: "right",
    zIndexShift: n,
    inset: i,
    size: s,
    transformOrigin: o
  }) : e.connectElement(t, {
    placement: r,
    zIndexShift: n,
    inset: i,
    size: s,
    transformOrigin: o
  });
}, Wf = (e, t, r, n) => {
  const i = n?.role ?? "overlaying", s = n?.stackMode ?? "shift", o = n?.zIndexShift ?? Df(i), a = n?.placement ?? "fill", l = n?.positioning ?? "anchor", c = n?.inset ?? 0, u = n?.size ?? "100%", d = n?.transformOrigin ?? "50% 50%";
  if (e ??= r?.children?.[0] ?? e, !e && (r?.children?.length ?? 0) < 1) {
    const h = document.createElement("div");
    h.classList.add("ui-window-frame-anchor-box"), h.style.position = "relative", h.style.inlineSize = "stretch", h.style.blockSize = "stretch", h.style.zIndex = String(Math.max(o - 0, 0)), h.style.pointerEvents = "none", h.style.opacity = "1", h.style.visibility = "visible", h.style.backgroundColor = "transparent", r?.append?.(e = h);
  }
  if (e == null || t == null) return;
  const p = Ay(e, {
    role: i,
    stackMode: s,
    zIndexShift: o
  });
  if (p == null ? t.style.removeProperty("z-index") : t.style.setProperty("z-index", String(p)), i === "underlying" && (t.style.pointerEvents || (t.style.pointerEvents = "none")), l === "contain") {
    const h = (r instanceof HTMLElement ? r : null) ?? Nn(e) ?? e.parentElement;
    return h instanceof HTMLElement && getComputedStyle(h).position === "static" && (h.style.position = "relative"), t.style.position = "absolute", t.style.inset = c ? `${c}px` : "0", t.style.inlineSize = "auto", t.style.blockSize = "auto", t.style.removeProperty("position-anchor"), t.style.removeProperty("position-area"), t.style.removeProperty("anchor-name"), Na(e, () => {
      const m = (r instanceof HTMLElement ? r : null) ?? Nn(e) ?? e.parentElement;
      i === "underlying" ? e?.before?.(t) : e?.after?.(t), $a(m ?? e, () => t?.remove?.());
    }), e;
  }
  const f = Hf(e);
  return Ry(f, t, a, o, c, u, d), p == null ? t.style.removeProperty("z-index") : t.style.setProperty("z-index", String(p)), Na(e, () => {
    const h = Nn(e) ?? r;
    (h instanceof HTMLElement ? h : h?.host)?.style?.setProperty?.("anchor-scope", f.anchorId), i === "underlying" ? e?.before?.(t) : e?.after?.(t), $a(h, () => t?.remove?.());
  }), e;
}, Bf = (e, t, r, n) => {
  let i = null, s;
  return r && typeof r.nodeType == "number" ? (i = r, s = n) : s = r, Wf(e, t, i, {
    placement: "fill",
    ...s,
    role: "underlying"
  });
}, Oy = (e, t, r, n) => Wf(e, t, r, {
  ...n,
  placement: n?.placement ?? "fill",
  zIndexShift: n?.zIndexShift ?? 1,
  stackMode: n?.stackMode ?? "shift",
  role: "overlaying"
}), zy = (e, t, r, n) => {
  const { zIndexShift: i = 1, autoPosition: s = !0, useIntersection: o = !1, theme: a = "default" } = n || {};
  t.classList.add(`scrollbar-theme-${a}`), t.setAttribute("data-axis", r);
  const l = [];
  if (s)
    if (o) {
      const c = jf(e, {
        root: window,
        observeResize: !0,
        observeMutations: !0,
        observeIntersection: !0
      });
      l.push(xc(t, c, r, {
        useIntersection: !0,
        zIndexShift: i
      }));
    } else {
      const c = Ss(e, {
        observeResize: !0,
        observeMutations: !0
      });
      l.push(xc(t, c, r, {
        useIntersection: !1,
        zIndexShift: i
      }));
    }
  return t.parentNode || document.body.appendChild(t), $a(e, () => {
    l.forEach((c) => c()), t.remove();
  }), t;
}, Tk = (e, t = "vertical") => {
  const r = document.createElement("div");
  return r.className = `reactive-scrollbar reactive-scrollbar-${t}`, r.style.background = "rgba(0,0,0,0.3)", r.style.borderRadius = "4px", r.style.position = "absolute", r.style.zIndex = "1000", t === "horizontal" ? (r.style.height = "8px", r.style.width = "100px") : (r.style.width = "8px", r.style.height = "100px"), zy(e, r, t, {
    autoPosition: !0,
    useIntersection: !0,
    theme: "default"
  });
}, $y = /* @__PURE__ */ new Map(), Uf = (e, t, r = { role: "overlaying" }) => {
  const n = /* @__PURE__ */ new WeakMap(), i = (a, l, c) => {
    if (a?.style?.anchorName || n?.has?.(a)) return !1;
    if (a) {
      const u = t?.(a, l, c);
      n?.set?.(a, u), r.role === "underlying" ? Bf(a, u, l) : Oy(a, u, l);
    }
    return !0;
  };
  class s extends hs {
    constructor(l) {
      super(l);
    }
    connect(l) {
      const c = l?.deref?.() ?? l;
      n?.has?.(c) || i(c);
    }
  }
  const o = [
    n,
    i,
    s
  ];
  return $y.set(e, o), new s(e), o;
}, Ck = (e, t) => Uf(e, t, { role: "overlaying" }), Rk = (e, t) => Uf(e, t, { role: "underlying" }), Ny = class {
  shadowContainer;
  shadowElement;
  geometryClone;
  target;
  options;
  anchorBox;
  cleanupFunctions = [];
  constructor(e) {
    this.target = e.target, this.options = {
      shadowType: "drop-shadow",
      shadowColor: "rgba(0, 0, 0, 0.25)",
      shadowBlur: 8,
      shadowOffsetX: 0,
      shadowOffsetY: 4,
      spreadRadius: 0,
      opacity: 1,
      inset: 0,
      zIndexShift: -1,
      useIntersection: !1,
      cloneGeometry: !0,
      updateOnScroll: !0,
      updateOnResize: !0,
      positioning: "contain",
      ...e
    }, this.createShadowElements(), this.setupPositioning(), this.setupGeometryCloning(), this.applyShadowStyle(), this.attachToDOM();
  }
  get positioningMode() {
    return this.options.positioning ?? "contain";
  }
  get geometryHost() {
    return this.options.geometrySource ?? this.target;
  }
  createShadowElements() {
    this.shadowContainer = document.createElement("div"), this.shadowContainer.className = ["underlying-shadow-container", this.options.className || ""].filter(Boolean).join(" "), this.shadowContainer.setAttribute("aria-hidden", "true"), this.shadowContainer.style.pointerEvents = "none", this.shadowContainer.style.overflow = "visible", this.shadowContainer.style.isolation = "isolate", this.shadowContainer.style.contentVisibility = "visible", this.options.cloneGeometry ? (this.geometryClone = document.createElement("div"), this.geometryClone.className = "underlying-shadow-geometry underlying-shadow-element", this.geometryClone.style.width = "100%", this.geometryClone.style.height = "100%", this.geometryClone.style.position = "relative", this.geometryClone.style.overflow = "hidden", this.geometryClone.style.contentVisibility = "visible", this.geometryClone.style.visibility = "visible", this.shadowContainer.appendChild(this.geometryClone), this.shadowElement = this.geometryClone) : (this.shadowElement = document.createElement("div"), this.shadowElement.className = "underlying-shadow-element", this.shadowElement.style.width = "100%", this.shadowElement.style.height = "100%", this.shadowElement.style.position = "relative", this.shadowElement.style.overflow = "hidden", this.shadowElement.style.contentVisibility = "visible", this.shadowElement.style.visibility = "visible", this.shadowContainer.appendChild(this.shadowElement));
  }
  setupPositioning() {
    const e = this.positioningMode;
    if (e === "contain") {
      this.shadowContainer.style.position = "absolute";
      return;
    }
    if (e !== "anchor" && (e === "fixed" ? this.shadowContainer.style.position = "fixed" : this.shadowContainer.style.position = "absolute", this.options.useIntersection ? (this.anchorBox = jf(this.target, {
      root: window,
      observeResize: this.options.updateOnResize,
      observeMutations: !0,
      observeIntersection: !0
    }), C(this.shadowContainer, "left", j.asPx(this.anchorBox?.[6]), D), C(this.shadowContainer, "top", j.asPx(this.anchorBox?.[7]), D), C(this.shadowContainer, "width", j.asPx(this.anchorBox?.[8]), D), C(this.shadowContainer, "height", j.asPx(this.anchorBox?.[9]), D)) : (this.anchorBox = Ss(this.target, {
      observeResize: this.options.updateOnResize,
      observeMutations: !0
    }), C(this.shadowContainer, "left", j.asPx(this.anchorBox?.[0]), D), C(this.shadowContainer, "top", j.asPx(this.anchorBox?.[1]), D), C(this.shadowContainer, "width", j.asPx(this.anchorBox?.[2]), D), C(this.shadowContainer, "height", j.asPx(this.anchorBox?.[3]), D)), this.options.inset !== 0)) {
      const t = j.asPx(this.options.inset);
      _n(this.shadowContainer, "left", `calc(var(--left) + ${t})`), _n(this.shadowContainer, "top", `calc(var(--top) + ${t})`), _n(this.shadowContainer, "width", `calc(var(--width) - ${2 * t})`), _n(this.shadowContainer, "height", `calc(var(--height) - ${2 * t})`);
    }
  }
  setupGeometryCloning() {
    if (!this.geometryClone) return;
    const e = () => {
      const r = this.geometryHost, n = getComputedStyle(r), i = n.borderRadius;
      i && i !== "0px" && (this.geometryClone.style.borderRadius = i);
      const s = n.clipPath;
      s && s !== "none" && (this.geometryClone.style.clipPath = s), n.borderShape && n.borderShape !== "none" && (this.geometryClone.style.borderShape = n.borderShape), n.cornerShape && n.cornerShape !== "none" && (this.geometryClone.style.cornerShape = n.cornerShape);
      const o = n.maskImage || n.webkitMaskImage;
      o && o !== "none" && (this.geometryClone.style.maskImage = o, this.geometryClone.style.webkitMaskImage = o);
      const a = r.getAttribute("data-shape");
      a && this.geometryClone.setAttribute("data-shape", a);
      const l = n.borderWidth, c = n.borderStyle;
      l && l !== "0px" && c !== "none" && (this.geometryClone.style.border = `${l} ${c} transparent`), this.options.shadowType !== "box-shadow" && (this.geometryClone.style.background = "#000000"), this.geometryClone.style.opacity = "1";
    };
    e();
    const t = new MutationObserver(e);
    t.observe(this.geometryHost, {
      attributes: !0,
      attributeFilter: [
        "style",
        "class",
        "data-shape"
      ]
    }), this.cleanupFunctions.push(() => t.disconnect());
  }
  applyShadowStyle() {
    const { shadowType: e, shadowColor: t, shadowBlur: r, shadowOffsetX: n, shadowOffsetY: i, spreadRadius: s, opacity: o } = this.options;
    if (e === "drop-shadow") {
      const a = `drop-shadow(${j.asPx(n || 0)} ${j.asPx(i || 0)} ${j.asPx(r || 0)} ${t})`;
      this.shadowContainer.style.filter = a, this.shadowContainer.style.opacity = o.toString() || "1", this.shadowContainer.style.boxShadow = "none";
    } else if (e === "blur") {
      const a = `blur(${j.asPx(r || 0)})`;
      this.shadowContainer.style.filter = a, this.shadowContainer.style.opacity = o.toString() || "1", this.geometryClone && (this.geometryClone.style.backgroundColor = t);
    } else if (e === "box-shadow") {
      const a = `${j.asPx(n || 0)} ${j.asPx(i || 0)} ${j.asPx(r || 0)} ${j.asPx(s || 0)} ${t}`;
      this.shadowContainer.style.background = "transparent", this.shadowContainer.style.boxShadow = "none", this.geometryClone ? this.geometryClone.style.boxShadow = a : this.shadowElement && (this.shadowElement.style.boxShadow = a), this.shadowContainer.style.filter = "none", this.shadowContainer.style.opacity = o.toString() || "1";
    }
  }
  attachToDOM() {
    if (!this.shadowContainer) return;
    const e = this.positioningMode;
    if (e === "fixed") {
      const n = this.shadowContainer;
      n.style.position = "fixed", n.style.pointerEvents = "none";
      const i = this.options.zIndexShift ?? -1, s = Number.parseInt(getComputedStyle(this.target).zIndex || "0", 10);
      n.style.zIndex = String(Number.isFinite(s) ? s + i : i);
      const o = () => {
        this.target.isConnected && this.target.before(n);
      };
      Na(this.target, o), this.target.isConnected && o();
    } else Bf(this.target, this.shadowContainer, {
      stackMode: "shift",
      zIndexShift: this.options.zIndexShift ?? -1,
      placement: "fill",
      positioning: e === "contain" ? "contain" : "anchor",
      useIntersection: this.options.useIntersection
    });
    const t = this.target.parentElement ?? document.body, r = new MutationObserver((n) => {
      n.forEach((i) => {
        i.removedNodes.forEach((s) => {
          (s === this.target || s.contains?.(this.target)) && this.destroy();
        });
      });
    });
    t && (r.observe(t, {
      childList: !0,
      subtree: !0
    }), this.cleanupFunctions.push(() => r.disconnect()));
  }
  updateOptions(e) {
    Object.assign(this.options, e), this.applyShadowStyle(), e.cloneGeometry !== void 0 && this.setupGeometryCloning();
  }
  setVisible(e) {
    this.shadowContainer.style.display = e ? "block" : "none";
  }
  getShadowElement() {
    return this.shadowContainer;
  }
  destroy() {
    this.cleanupFunctions.forEach((e) => e()), this.shadowContainer?.parentNode && this.shadowContainer.parentNode.removeChild(this.shadowContainer), this.anchorBox && this.anchorBox.forEach((e) => {
      e && typeof e[Symbol.dispose] == "function" && e[Symbol.dispose]();
    });
  }
};
function hl(e) {
  return new Ny(e);
}
function Ok(e, t) {
  return hl({
    target: e,
    shadowType: "drop-shadow",
    shadowColor: "rgba(0, 0, 0, 0.6)",
    shadowBlur: 6,
    shadowOffsetX: 0,
    shadowOffsetY: 3,
    positioning: "contain",
    ...t
  });
}
function zk(e, t) {
  return hl({
    target: e,
    shadowType: "blur",
    shadowColor: "rgba(0, 0, 0, 0.2)",
    shadowBlur: 4,
    shadowOffsetX: 0,
    shadowOffsetY: 2,
    positioning: "contain",
    ...t
  });
}
function Vf(e, t) {
  return hl({
    target: e,
    shadowType: "box-shadow",
    shadowColor: "rgba(0, 0, 0, 0.2)",
    shadowBlur: 8,
    shadowOffsetX: 0,
    shadowOffsetY: 4,
    spreadRadius: 0,
    positioning: "contain",
    ...t
  });
}
function $k(e, t) {
  return Vf(e, {
    shadowType: "blur",
    className: "ui-ws-item-icon-under",
    shadowColor: "rgba(0, 0, 0, 0.6)",
    shadowBlur: 24,
    shadowOffsetY: 6,
    shadowOffsetX: 0,
    spreadRadius: -8,
    opacity: 1,
    cloneGeometry: !0,
    positioning: "anchor",
    geometrySource: t?.geometrySource ?? e.querySelector(".ui-ws-item-icon") ?? e,
    ...t
  });
}
function Nk(e, t) {
  return Vf(e, {
    className: "cw-context-menu-under",
    shadowColor: "rgba(0, 0, 0, 0.45)",
    shadowBlur: 36,
    shadowOffsetY: 14,
    shadowOffsetX: 0,
    spreadRadius: 0,
    cloneGeometry: !0,
    positioning: "fixed",
    updateOnScroll: !0,
    updateOnResize: !0,
    ...t
  });
}
var Ik = ({ host: e = null, document: t = typeof document < "u" ? document : null } = {}) => e || (t ? t.querySelector("[data-env-shell-overlays]") ?? t.querySelector('[data-app-layer="overlay"]') ?? t.body ?? null : null), Iy = {
  "context-menu": zt.CONTEXT_MENU,
  dropdown: zt.DROPDOWN,
  modal: zt.MODAL,
  dialog: zt.DIALOG,
  sidebar: zt.SIDEBAR,
  overlay: zt.OVERLAY,
  panel: zt.PANEL,
  toast: zt.TOAST
}, Ly = 0, Lk = ({ id: e, kind: t, element: r = null, isActive: n, close: i, priority: s = Iy[t], group: o = `overlay:${t}` }) => {
  const a = Number(s) + ++Ly / 1e6;
  let l = !1, c = null;
  const u = () => {
    l || (l = !0, c?.(), c = null);
  }, d = {
    id: e,
    priority: a,
    element: r ? new WeakRef(r) : null,
    group: o,
    isActive: () => !l && (n?.() ?? !!r?.isConnected),
    close: () => {
      if (l) return !1;
      const p = i();
      return p !== !1 && u(), p;
    }
  };
  return c = Ar(d), u;
}, Dy = (e, t) => {
  const r = $e("[data-id]", e?.target, 0, "parent")?.getAttribute?.("data-id"), n = t?.items?.find?.((s) => s?.some?.((o) => o?.id == r))?.find?.((s) => s?.id == r);
  (n?.action ?? t?.defaultAction)?.(t?.openedWith?.initiator, n, t?.openedWith?.event ?? e), t?.openedWith?.close?.();
  const i = es(t?.openedWith?.element);
  i != null && (i.value = !1);
}, Fy = /* @__PURE__ */ new WeakMap(), qf = typeof document < "u" && document?.documentElement ? cy(document.documentElement, "contextmenu", {
  capture: !0,
  passive: !1
}, {
  strategy: "closest",
  preventDefault: "handled",
  stopImmediatePropagation: "handled"
}) : (e, t) => () => {
}, es = (e) => e == null ? null : Fy?.getOrInsertComputed?.(e, () => Cv(e, !1)), Hy = (e, t) => {
  const n = $(e, "click", (i) => {
    Dy(i, t);
  }, { composed: !0 });
  return () => n?.();
}, Xf = (e = document) => {
  let t = $e('ui-modal[type="contextmenu"]', e);
  return t || (t = Ee`<ui-modal type="contextmenu"></ui-modal>`, (e instanceof Document ? e.body : e).append(t)), t;
}, Yf = (e, t, r, n) => (i) => {
  let s = !1;
  const o = n || Xf(), a = es(o), l = i?.target ?? e ?? document.elementFromPoint(i?.clientX || 0, i?.clientY || 0), c = {
    event: i,
    initiator: l,
    trigger: e,
    menu: o,
    ctxMenuDesc: r
  };
  if (r.context = c, r?.onBeforeOpen?.(c) === !1) return s;
  const u = r?.buildItems?.(c);
  if (Array.isArray(u) && u.length && (r.items = u), a?.value && i?.type !== "contextmenu")
    return a.value = !1, r?.openedWith?.close?.(), s;
  if (l && a) {
    s = !0, o.innerHTML = "", a.value = !0, o?.append?.(...r?.items?.map?.((m, v) => {
      const b = m?.map?.((x) => Ee`<li data-id=${x?.id || ""}><ui-icon icon=${x?.icon || ""} icon-style="duotone"></ui-icon><span>${x?.label || ""}</span></li>`), k = m?.length > 1 && v !== (r?.items?.length || 0) - 1 ? Ee`<li class="ctx-menu-separator"></li>` : null;
      return [...b, k];
    })?.flat?.()?.filter?.((m) => !!m) || []);
    const d = Hp?.(o, t?.(i, l)), p = Hy(o, r), f = Of?.(o, (m) => {
      const v = o;
      if (!(o?.contains?.(m?.target ?? null) || m?.target == (v?.element ?? v)) || !m?.target) {
        r?.openedWith?.close?.();
        const b = es(o);
        b != null && (b.value = !1);
      }
    }, [
      "click",
      "pointerdown",
      "scroll"
    ]), h = qf(o, () => !0);
    r.openedWith = {
      initiator: l,
      element: o,
      event: i,
      context: r?.context,
      close() {
        a.value = !1, r.openedWith = null, p?.(), d?.(), f?.(), h?.(), r._backUnreg && (r._backUnreg(), r._backUnreg = null);
      }
    }, !r._backUnreg && a && (r._backUnreg = Qm(o, a, () => {
      r?.openedWith?.close?.();
    }));
  }
  return s;
}, Dk = (e, t, r) => {
  const n = Yf(e, (s) => [
    s?.clientX,
    s?.clientY,
    200
  ], t, r), i = Fu(e, () => qf(e, n));
  return () => {
    i?.();
  };
}, Fk = (e, t, r) => {
  const n = r || $e('ui-modal[type="menulist"]', document.body) || Xf(), i = e, s = Yf(e, (l) => Ss(i)?.slice?.(0, 3), t, n), o = Of?.(n, (l) => {
    if (!(n?.contains?.(l?.target) || l?.target == (e?.element ?? e)) || !l?.target) {
      t?.openedWith?.close?.();
      const c = es(n);
      c != null && (c.value = !1);
    }
  }, [
    "click",
    "pointerdown",
    "scroll"
  ]), a = $(e, "click", s, { composed: !0 });
  return () => {
    o?.(), a?.();
  };
}, Sc = /%[0-9A-Fa-f]{2}/, jy = /(?:%[0-9A-Fa-f]{2})+/g, Wy = 3, By = (e) => {
  try {
    return decodeURIComponent(e);
  } catch {
    try {
      return decodeURI(e);
    } catch {
      return e;
    }
  }
}, Uy = (e) => {
  try {
    return decodeURIComponent(e);
  } catch {
    try {
      return decodeURI(e);
    } catch {
      return e.replace(jy, By);
    }
  }
}, Vy = (e) => {
  let t = String(e ?? "");
  if (!t || !Sc.test(t)) return t;
  for (let r = 0; r < Wy; r++) {
    const n = Uy(t);
    if (n === t || (t = n, !Sc.test(t))) break;
  }
  return t;
}, Jf = "rs-clipboard", qy = 256e3, Xy = 2e6, Yy = 12e3, Qn = (e) => {
  if (typeof globalThis.requestAnimationFrame == "function") {
    globalThis.requestAnimationFrame(e);
    return;
  }
  if (typeof MessageChannel < "u") {
    const t = new MessageChannel();
    t.port1.onmessage = () => e(), t.port2.postMessage(void 0);
    return;
  }
  if (typeof queueMicrotask == "function") {
    queueMicrotask(() => e());
    return;
  }
  if (typeof setTimeout == "function") {
    setTimeout(() => e(), 16);
    return;
  }
  e();
}, Zn = (e) => {
  if (e == null) return "";
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e, null, 2);
  } catch {
    return String(e);
  }
}, Jy = (e, t) => Promise.race([e.then(() => "ok").catch(() => "error"), new Promise((r) => {
  globalThis.setTimeout(() => r("timeout"), t);
})]), Un = async (e) => {
  const t = Zn(e);
  if (!t.trim()) return {
    ok: !1,
    error: "Empty content"
  };
  if (t.length > Xy) return {
    ok: !1,
    error: "Content too large to copy safely"
  };
  const r = t.trim();
  return new Promise((n) => {
    Qn(() => {
      typeof document < "u" && document.hasFocus && !document.hasFocus() && globalThis?.focus?.(), (async () => {
        const s = async () => {
          if (typeof navigator > "u" || !navigator.clipboard?.writeText) return !1;
          const o = await Jy(navigator.clipboard.writeText(r), Yy);
          return o === "ok" ? !0 : (o === "timeout" && console.warn("[Clipboard] writeText timed out"), !1);
        };
        try {
          if (await s()) {
            n({
              ok: !0,
              data: r,
              method: "clipboard-api"
            });
            return;
          }
        } catch (o) {
          console.warn("[Clipboard] Direct write failed:", o);
        }
        if (r.length > qy) {
          n({
            ok: !1,
            error: "Content too large for fallback copy"
          });
          return;
        }
        try {
          if (typeof document < "u") {
            const o = document.createElement("textarea");
            o.value = r, o.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0;pointer-events:none;", document.body.appendChild(o), o.select(), o.remove();
          }
        } catch (o) {
          console.warn("[Clipboard] Legacy execCommand failed:", o);
        }
        n({
          ok: !1,
          error: "All clipboard methods failed"
        });
      })();
    });
  });
}, Gy = async (e, t) => {
  const r = e.trim(), n = (t ?? r).trim();
  return r ? new Promise((i) => {
    Qn(() => {
      typeof document < "u" && document.hasFocus && !document.hasFocus() && globalThis?.focus?.(), (async () => {
        try {
          if (typeof navigator < "u" && navigator.clipboard?.write) {
            const o = new Blob([r], { type: "text/html" }), a = new Blob([n], { type: "text/plain" });
            return await navigator.clipboard.write([new ClipboardItem({
              "text/html": o,
              "text/plain": a
            })]), i({
              ok: !0,
              data: r,
              method: "clipboard-api"
            });
          }
        } catch (o) {
          console.warn("[Clipboard] HTML write failed:", o);
        }
        i(await Un(n));
      })();
    });
  }) : {
    ok: !1,
    error: "Empty content"
  };
}, kc = async (e) => new Promise((t) => {
  Qn(async () => {
    typeof document < "u" && document.hasFocus && !document.hasFocus() && globalThis?.focus?.();
    try {
      let r;
      if (typeof e == "string" ? e.startsWith("data:") ? r = await (await fetch(e)).blob() : r = await (await fetch(e)).blob() : r = e, typeof navigator < "u" && navigator.clipboard?.write) {
        const n = r.type === "image/png" ? r : await Ky(r);
        await navigator.clipboard.write([new ClipboardItem({ [n.type]: n })]), t({
          ok: !0,
          method: "clipboard-api"
        });
        return;
      }
    } catch (r) {
      console.warn("[Clipboard] Image write failed:", r);
    }
    t({
      ok: !1,
      error: "Image clipboard not supported"
    });
  });
}), Ky = async (e) => new Promise((t, r) => {
  if (typeof document > "u") {
    r(/* @__PURE__ */ new Error("No document context"));
    return;
  }
  const n = new Image(), i = URL.createObjectURL(e);
  n.onload = () => {
    const s = document.createElement("canvas");
    s.width = n.naturalWidth, s.height = n.naturalHeight;
    const o = s.getContext("2d");
    if (!o) {
      URL.revokeObjectURL(i), r(/* @__PURE__ */ new Error("Canvas context failed"));
      return;
    }
    o.drawImage(n, 0, 0), s.toBlob((a) => {
      URL.revokeObjectURL(i), a ? t(a) : r(/* @__PURE__ */ new Error("PNG conversion failed"));
    }, "image/png");
  }, n.onerror = () => {
    URL.revokeObjectURL(i), r(/* @__PURE__ */ new Error("Image load failed"));
  }, n.src = i;
}), Hk = async () => new Promise((e) => {
  Qn(() => {
    (async () => {
      try {
        if (typeof navigator < "u" && navigator.clipboard?.readText) {
          e({
            ok: !0,
            data: await navigator.clipboard.readText(),
            method: "clipboard-api"
          });
          return;
        }
      } catch (r) {
        console.warn("[Clipboard] Read failed:", r);
      }
      e({
        ok: !1,
        error: "Clipboard read not available"
      });
    })();
  });
}), Qy = async (e, t = {}) => {
  const { type: r, showFeedback: n = !1, silentOnError: i = !1 } = t;
  return new Promise((s) => {
    Qn(async () => {
      let o;
      if (e instanceof Blob)
        if (e.type.startsWith("image/")) o = await kc(e);
        else {
          const a = await e.text();
          o = await Un(a);
        }
      else r === "html" || typeof e == "string" && e.trim().startsWith("<") ? o = await Gy(String(e)) : r === "image" ? o = await kc(e) : o = await Un(Zn(e));
      n && (o.ok || !i) && Zy(o), s(o);
    });
  });
}, Zy = (e) => {
  try {
    const t = new BroadcastChannel("rs-toast");
    t.postMessage({
      type: "show-toast",
      options: {
        message: e.ok ? "Copied to clipboard" : Vy(e.error || "Copy failed"),
        kind: e.ok ? "success" : "error",
        duration: 2e3
      }
    }), t.close();
  } catch (t) {
    console.warn("[Clipboard] Feedback broadcast failed:", t);
  }
}, eg = (e, t) => {
  try {
    const r = new BroadcastChannel(Jf);
    r.postMessage({
      type: "copy",
      data: e,
      options: t
    }), r.close();
  } catch (r) {
    console.warn("[Clipboard] Request broadcast failed:", r);
  }
}, oo = null, gn = 0, ao = null, Ec = Promise.resolve(), tg = () => {
  if (typeof BroadcastChannel > "u") return () => {
  };
  if (gn === 0) {
    const e = new BroadcastChannel(Jf), t = (r) => {
      if (r.data?.type !== "copy") return;
      const n = r.data.options || {}, i = r.data.data;
      Ec = Ec.then(async () => {
        try {
          await Qy(i, {
            ...n,
            showFeedback: n.showFeedback !== !1,
            silentOnError: n.silentOnError === !0
          });
        } catch (s) {
          console.warn("[Clipboard] Broadcast copy failed:", s);
        }
      });
    };
    e.addEventListener("message", t), oo = e, ao = t;
  }
  return gn++, () => {
    if (gn--, gn <= 0) {
      const e = oo, t = ao;
      e && t && (e.removeEventListener("message", t), e.close()), oo = null, ao = null, gn = 0;
    }
  };
}, jk = () => tg(), Wk = () => typeof navigator < "u" && !!navigator.clipboard, Bk = () => typeof navigator < "u" && typeof navigator.clipboard?.writeText == "function", rg = () => {
  try {
    return typeof chrome < "u" && !!chrome?.runtime?.id;
  } catch {
    return !1;
  }
}, Uk = async (e, t) => {
  const { tabId: r, offscreenFallback: n } = typeof t == "number" ? { tabId: t } : t || {}, i = Zn(e).trim();
  if (!i) return {
    ok: !1,
    error: "Empty content"
  };
  if (rg() && typeof chrome?.tabs?.sendMessage == "function") {
    try {
      if (typeof r == "number" && r >= 0) {
        const s = await chrome.tabs.sendMessage(r, {
          type: "COPY_HACK",
          data: i
        });
        if (s?.ok) return {
          ok: !0,
          data: s?.data,
          method: s?.method ?? "broadcast"
        };
      } else {
        const s = await chrome.tabs.query({
          currentWindow: !0,
          active: !0
        });
        for (const o of s || []) if (o?.id != null && o.id >= 0) try {
          const a = await chrome.tabs.sendMessage(o.id, {
            type: "COPY_HACK",
            data: i
          });
          if (a?.ok) return {
            ok: !0,
            data: a?.data,
            method: a?.method ?? "broadcast"
          };
        } catch {
        }
      }
    } catch (s) {
      console.warn("[Clipboard] CRX content script message failed:", s);
    }
    if (n) try {
      if (await n(i)) return {
        ok: !0,
        data: i,
        method: "offscreen"
      };
    } catch (s) {
      console.warn("[Clipboard] Offscreen fallback failed:", s);
    }
  }
  return eg(e, { showFeedback: !0 }), {
    ok: !1,
    error: "Broadcast sent, result pending",
    method: "broadcast"
  };
}, Vk = async (e) => (await Un(Zn(e))).ok, qk = async (e) => Un(Zn(e)), ng = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  let n = e?.target || document.activeElement || document.body;
  if (n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement || n.isContentEditable) return [];
  let i = n;
  const s = /* @__PURE__ */ new Set();
  for (; i && !s.has(i); ) {
    s.add(i), typeof i[t] == "function" && r.add(i), i.operativeInstance && typeof i.operativeInstance[t] == "function" && r.add(i.operativeInstance);
    const o = i.shadowRoot?.host;
    if (o && o !== i) i = o;
    else {
      const a = i.getRootNode?.()?.host, l = i.parentElement || a;
      i = l && l !== i ? l : null;
    }
  }
  if (e.currentTarget instanceof Node || typeof document < "u") {
    const o = e.currentTarget instanceof Node ? e.currentTarget instanceof Document ? e.currentTarget.body : e.currentTarget : document.body;
    if (o) {
      const a = document.createTreeWalker(o, NodeFilter.SHOW_ELEMENT, { acceptNode(l) {
        return typeof l[t] == "function" || l.operativeInstance && typeof l.operativeInstance[t] == "function" ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      } });
      for (; a.nextNode(); ) {
        const l = a.currentNode;
        typeof l[t] == "function" && r.add(l), l.operativeInstance && typeof l.operativeInstance[t] == "function" && r.add(l.operativeInstance);
      }
    }
  }
  return Array.from(r);
}, lo = (e, t) => {
  const r = ng(e, t), n = /* @__PURE__ */ new Set();
  for (const i of r) {
    if (n.has(i)) continue;
    const s = i?.operativeInstance;
    s && n.has(s) || (n.add(i), s && n.add(s), i[t]?.(e));
  }
}, Pc = !1, Xk = () => {
  typeof window > "u" || Pc || (Pc = !0, kr(window, "copy", (e) => lo(e, "onCopy"), {
    capture: !1,
    passive: !0
  }), kr(window, "cut", (e) => lo(e, "onCut"), {
    capture: !1,
    passive: !0
  }), kr(window, "paste", (e) => lo(e, "onPaste"), {
    capture: !1,
    passive: !1
  }));
}, pl = "cw-oriented-desktop-layout-v1", ks = `${pl}.draft`, Mc = (e) => {
  try {
    return localStorage.getItem(e);
  } catch {
    return null;
  }
}, Gf = (e, t) => {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}, Kf = (e) => {
  try {
    localStorage.removeItem(e);
  } catch {
  }
};
function Qf(e, t, r) {
  const n = {
    v: 2,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    columns: e,
    rows: t,
    items: r
  };
  return JSON.stringify(n);
}
function _c(e) {
  try {
    const t = JSON.parse(e);
    if (!t || typeof t != "object") return null;
    const r = t.items;
    if (!Array.isArray(r)) return null;
    const n = Math.max(0, Number(t.columns)), i = Math.max(0, Number(t.rows));
    return t.v === 2 && Number.isFinite(n) && Number.isFinite(i) ? {
      v: 2,
      updatedAt: String(t.updatedAt || (/* @__PURE__ */ new Date()).toISOString()),
      columns: n || 6,
      rows: i || 8,
      items: r
    } : {
      v: 2,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      columns: Number.isFinite(n) && n > 0 ? n : 6,
      rows: Number.isFinite(i) && i > 0 ? i : 8,
      items: r
    };
  } catch {
    return null;
  }
}
function Yk() {
  const e = Mc(pl), t = Mc(ks);
  if (!e) return t;
  if (!t) return e;
  const r = _c(e), n = _c(t);
  if (!r) return t;
  if (!n) return e;
  const i = Date.parse(r.updatedAt || ""), s = Date.parse(n.updatedAt || "");
  return Number.isFinite(s) && Number.isFinite(i) && s > i ? t : e;
}
function Jk(e, t, r) {
  Gf(pl, Qf(e, t, r)), Kf(ks);
}
function Gk(e, t, r) {
  Gf(ks, Qf(e, t, r));
}
function Kk() {
  Kf(ks);
}
var Zf = /^https:\/\/www\.google\.com\/s2\/favicons\?[^#]*domain=([^&]+)/i, ei = (e) => {
  const t = String(e || "").trim().toLowerCase().replace(/\.$/, "");
  return !!(!t || t === "localhost" || t.endsWith(".local") || t === "::1" || /^127\.\d+\.\d+\.\d+$/.test(t) || /^10\.\d+\.\d+\.\d+$/.test(t) || /^192\.168\.\d+\.\d+$/.test(t) || /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(t) || /^0\.0\.0\.0$/.test(t));
}, ig = (e, t) => {
  const r = String(e || "").trim();
  if (!r) return !1;
  try {
    const n = t || (typeof location < "u" ? location.href : "https://local.invalid/"), i = new URL(r, n);
    if (!/^https?:$/i.test(i.protocol)) return !1;
    const s = String(i.hostname || "").toLowerCase();
    return !(!s || ei(s) || typeof location < "u" && location.hostname && s === location.hostname.toLowerCase() || typeof location < "u" && i.origin === location.origin);
  } catch {
    return !1;
  }
}, sg = (e) => {
  const t = String(e || "").trim();
  return t ? t.startsWith("https://") ? `S${t.slice(8)}` : t.startsWith("http://") ? `H${t.slice(7)}` : `R${t}` : "";
}, og = (e) => {
  const t = String(e || "").trim();
  return t ? t.startsWith("S") ? `https://${t.slice(1)}` : t.startsWith("H") ? `http://${t.slice(1)}` : t.startsWith("R") ? t.slice(1) : t : "";
}, nn = (e) => {
  const t = String(e || "").trim().toLowerCase().replace(/\.$/, "");
  return !t || ei(t) || typeof location < "u" && location.hostname && t === location.hostname.toLowerCase() ? "" : `g:${t}`;
}, ag = (e) => {
  const t = String(e || "").trim();
  if (!t || ei(t)) return "";
  try {
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(t.replace(/^\./, ""))}&sz=128`;
  } catch {
    return "";
  }
}, ed = (e, t) => {
  if (!ig(e, t)) return "";
  try {
    const r = t || (typeof location < "u" ? location.href : "https://local.invalid/"), n = new URL(String(e || "").trim(), r);
    return nn(n.hostname);
  } catch {
    return "";
  }
}, Qk = (e, t, r) => {
  const n = String(e || "").trim();
  if (/^(data:|blob:)/i.test(n)) return "";
  if (n.startsWith("g:")) {
    const s = n.slice(2).trim().toLowerCase();
    return nn(s);
  }
  const i = n.match(Zf);
  if (i) try {
    const s = decodeURIComponent(i[1]).toLowerCase();
    return nn(s);
  } catch {
    return "";
  }
  if (/^https?:\/\//i.test(n) && n.length < 2048) try {
    const s = new URL(n);
    return ei(s.hostname) || typeof location < "u" && s.origin === location.origin ? "" : n;
  } catch {
    return n;
  }
  return !n && String(r || "") === "open-link" && t ? ed(String(t)) : "";
}, Zk = (e) => {
  const t = String(e || "").trim();
  if (!t || /^(data:|blob:)/i.test(t)) return "";
  if (t.startsWith("g:")) {
    const r = t.slice(2);
    return nn(r) ? ag(r) : "";
  }
  return t;
}, lg = (e, t, r) => {
  const n = String(e || "").trim();
  if (/^(data:|blob:)/i.test(n)) return "";
  if (n.startsWith("g:")) return nn(n.slice(2));
  const i = n.match(Zf);
  if (i) try {
    const s = decodeURIComponent(i[1]).toLowerCase();
    return nn(s);
  } catch {
    return "";
  }
  if (String(t || "") === "open-link" && r) {
    const s = ed(String(r));
    if (s) return s;
  }
  if (/^https?:\/\//i.test(n) && n.length < 2048) try {
    const s = new URL(n);
    return ei(s.hostname) || typeof location < "u" && s.origin === location.origin ? "" : n;
  } catch {
    return n;
  }
  return "";
}, cg = "cw-sdi", e2 = (e) => {
  const t = e.href ? sg(e.href) : "", r = lg(String(e.iconSrc || ""), e.action, e.href);
  return JSON.stringify({
    k: cg,
    v: 1,
    i: {
      id: e.id,
      l: e.label,
      n: e.icon,
      c: e.cell,
      a: e.action || "open-view",
      w: e.viewId,
      ...t ? { u: t } : {},
      ...r ? { g: r } : {},
      ...e.shape ? { s: e.shape } : {}
    }
  });
}, t2 = (e) => {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.k !== "cw-sdi" || !t.i || typeof t.i != "object") return null;
  const r = t.i, n = r.c, i = Array.isArray(n) ? Number(n[0]) : NaN, s = Array.isArray(n) ? Number(n[1]) : NaN, o = typeof r.u == "string" ? r.u : "", a = o ? og(o) : "", l = String(r.a || (a ? "open-link" : "open-view"));
  return {
    id: String(r.id || ""),
    label: String(r.l ?? "Item"),
    icon: String(r.n ?? "sparkle"),
    iconSrc: typeof r.g == "string" ? String(r.g) : "",
    viewId: String(r.w ?? (l === "open-link" ? "home" : "viewer")),
    cell: [Number.isFinite(i) ? i : 0, Number.isFinite(s) ? s : 0],
    action: l,
    href: a,
    shape: r.s
  };
}, ug = class {
  storageKey;
  maxEntries;
  autoSave;
  entries = [];
  constructor(e = {}) {
    this.storageKey = e.storageKey || "rs-basic-history", this.maxEntries = e.maxEntries || 100, this.autoSave = e.autoSave !== !1, this.loadHistory();
  }
  addEntry(e) {
    const t = {
      ...e,
      id: this.generateId(),
      ts: Date.now()
    };
    return this.entries.unshift(t), this.entries.length > this.maxEntries && (this.entries = this.entries.slice(0, this.maxEntries)), this.autoSave && this.saveHistory(), t;
  }
  getAllEntries() {
    return [...this.entries];
  }
  getRecentEntries(e = 10) {
    return this.entries.slice(0, e);
  }
  getEntryById(e) {
    return this.entries.find((t) => t.id === e);
  }
  removeEntry(e) {
    const t = this.entries.findIndex((r) => r.id === e);
    return t === -1 ? !1 : (this.entries.splice(t, 1), this.autoSave && this.saveHistory(), !0);
  }
  clearHistory() {
    this.entries = [], this.autoSave && this.saveHistory();
  }
  searchEntries(e) {
    const t = e.toLowerCase();
    return this.entries.filter((r) => r.prompt.toLowerCase().includes(t) || r.before.toLowerCase().includes(t) || r.after.toLowerCase().includes(t));
  }
  getSuccessfulEntries() {
    return this.entries.filter((e) => e.ok);
  }
  getFailedEntries() {
    return this.entries.filter((e) => !e.ok);
  }
  getStatistics() {
    const e = this.entries.length, t = this.entries.filter((i) => i.ok).length, r = e - t, n = this.entries.filter((i) => i.duration).reduce((i, s) => i + (s.duration || 0), 0) / Math.max(1, this.entries.filter((i) => i.duration).length);
    return {
      total: e,
      successful: t,
      failed: r,
      successRate: e > 0 ? t / e * 100 : 0,
      averageDuration: n || 0
    };
  }
  exportHistory() {
    return JSON.stringify(this.entries, null, 2);
  }
  importHistory(e) {
    try {
      const t = JSON.parse(e);
      if (!Array.isArray(t)) throw new Error("Invalid history data: not an array");
      for (const s of t) if (typeof s.ts != "number" || typeof s.prompt != "string") throw new Error("Invalid history entry: missing required fields");
      const r = t.map((s) => ({
        ...s,
        id: s.id || this.generateId()
      })), n = new Set(this.entries.map((s) => s.id)), i = r.filter((s) => !n.has(s.id));
      return this.entries.unshift(...i), this.entries.length > this.maxEntries && (this.entries = this.entries.slice(0, this.maxEntries)), this.autoSave && this.saveHistory(), !0;
    } catch (t) {
      return console.error("Failed to import history:", t), !1;
    }
  }
  createHistoryView(e) {
    const t = Ee`<div class="history-view">
      <div class="history-header">
        <h3>Processing History</h3>
        <div class="history-actions">
          <button class="btn small" data-action="clear-history">Clear All</button>
          <button class="btn small" data-action="export-history">Export</button>
        </div>
      </div>

      <div class="history-stats">
        ${this.createStatsDisplay()}
      </div>

      <div class="history-list">
        ${this.entries.length === 0 ? Ee`<div class="empty-history">No history yet. Start processing some content!</div>` : this.entries.map((r) => this.createHistoryItem(r, e))}
      </div>
    </div>`;
    return t.addEventListener("click", (r) => {
      const n = r.target, i = n.getAttribute("data-action"), s = n.getAttribute("data-entry-id");
      if (i === "clear-history") {
        if (confirm("Are you sure you want to clear all history?")) {
          this.clearHistory();
          const o = this.createHistoryView(e);
          t.replaceWith(o);
        }
      } else if (i === "export-history") this.exportHistoryToFile();
      else if (i === "use-entry" && s) {
        const o = this.getEntryById(s);
        o && e?.(o);
      }
    }), t;
  }
  createRecentHistoryView(e = 3, t) {
    const r = this.getRecentEntries(e), n = Ee`<div class="recent-history">
      <div class="recent-header">
        <h4>Recent Activity</h4>
        <button class="btn small" data-action="view-full-history">View All</button>
      </div>

      ${r.length === 0 ? Ee`<div class="no-recent">No recent activity</div>` : r.map((i) => this.createCompactHistoryItem(i, t))}
    </div>`;
    return n.addEventListener("click", (i) => {
      const s = i.target, o = s.getAttribute("data-action"), a = s.getAttribute("data-entry-id");
      if (o === "view-full-history") console.log("View full history requested");
      else if (o === "use-entry" && a) {
        const l = this.getEntryById(a);
        l && t?.(l);
      }
    }), n;
  }
  createStatsDisplay() {
    const e = this.getStatistics();
    return Ee`<div class="stats-grid">
      <div class="stat-item">
        <span class="stat-value">${e.total}</span>
        <span class="stat-label">Total</span>
      </div>
      <div class="stat-item">
        <span class="stat-value success">${e.successful}</span>
        <span class="stat-label">Success</span>
      </div>
      <div class="stat-item">
        <span class="stat-value error">${e.failed}</span>
        <span class="stat-label">Failed</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">${e.successRate.toFixed(1)}%</span>
        <span class="stat-label">Success Rate</span>
      </div>
    </div>`;
  }
  createHistoryItem(e, t) {
    const r = new Date(e.ts).toLocaleString(), n = e.duration ? ` (${(e.duration / 1e3).toFixed(1)}s)` : "";
    return Ee`<div class="history-item ${e.ok ? "success" : "error"}">
      <div class="history-meta">
        <span class="history-status ${e.ok ? "success" : "error"}">
          ${e.ok ? "✓" : "✗"}
        </span>
        <span class="history-time">${r}${n}</span>
        ${e.model ? Ee`<span class="history-model">${e.model}</span>` : ""}
      </div>

      <div class="history-content">
        <div class="history-prompt">${e.prompt}</div>
        <div class="history-input">Input: ${e.before}</div>
        ${e.error ? Ee`<div class="history-error">Error: ${e.error}</div>` : ""}
      </div>

      <div class="history-actions">
        <button class="btn small" data-action="use-entry" data-entry-id="${e.id}">Use Prompt</button>
        ${e.ok ? Ee`<button class="btn small" data-action="view-result" data-entry-id="${e.id}">View Result</button>` : ""}
      </div>
    </div>`;
  }
  createCompactHistoryItem(e, t) {
    const r = new Date(e.ts).toLocaleString(), n = e.prompt.length > 40 ? e.prompt.substring(0, 40) + "..." : e.prompt;
    return Ee`<div class="history-item-compact ${e.ok ? "success" : "error"}">
      <div class="history-meta">
        <span class="history-status ${e.ok ? "success" : "error"}">${e.ok ? "✓" : "✗"}</span>
        <span class="history-prompt">${n}</span>
      </div>
      <div class="history-time">${r}</div>
      <button class="btn small" data-action="use-entry" data-entry-id="${e.id}">Use</button>
    </div>`;
  }
  exportHistoryToFile() {
    const e = this.exportHistory(), t = new Blob([e], { type: "application/json" }), r = URL.createObjectURL(t), n = document.createElement("a");
    n.href = r, n.download = `ai-history-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`, document.body.append(n), n.click(), n.remove(), URL.revokeObjectURL(r);
  }
  generateId() {
    return `history_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  loadHistory() {
    try {
      if (typeof localStorage > "u") return;
      const e = localStorage.getItem(this.storageKey);
      if (e) {
        const t = JSON.parse(e);
        this.entries = t.map((r) => ({
          ...r,
          id: r.id || this.generateId()
        }));
      }
    } catch (e) {
      console.warn("Failed to load history from storage:", e), this.entries = [];
    }
  }
  saveHistory() {
    try {
      if (typeof localStorage > "u") return;
      localStorage.setItem(this.storageKey, JSON.stringify(this.entries));
    } catch (e) {
      console.warn("Failed to save history to storage:", e);
    }
  }
};
function r2(e) {
  return new ug(e);
}
var fg = JSON, Y = {};
Y.JSOX = Y;
Y.version = "1.2.130";
var dg = typeof BigInt == "function", Ni = -1, fe = 0, Ii = 1, Li = 2, Di = 3, gt = 4, co = 5, $r = 6, Fi = 7, Hi = 8, ji = 9, Wi = 10, wi = 12, Nr = 13, uo = [
  "ab",
  "u8",
  "cu8",
  "s8",
  "u16",
  "s16",
  "u32",
  "s32",
  "u64",
  "s64",
  "f32",
  "f64"
], xi = null, bn = null, Ac = [
  ArrayBuffer,
  Uint8Array,
  Uint8ClampedArray,
  Int8Array,
  Uint16Array,
  Int16Array,
  Uint32Array,
  Int32Array,
  null,
  null,
  Float32Array,
  Float64Array
], B = 0, fo = 1, ho = 2, po = 3, mo = 5, vo = 6, yo = 7, go = 8, bo = 9, wo = 10, xo = 11, So = 12, ko = 13, Eo = 14, Po = 15, Mo = 16, _o = 17, Ao = 18, To = 19, Si = 20, Co = 21, ki = 22, Ro = 23, Oo = 24, zo = 25, $o = 26, No = 27, Io = 28, ke = 29, Le = 30, ae = 31, Ir = 32, ce = 0, Tt = 1, st = 2, yt = 3, tr = 4, rr = 5, hg = 6, pg = {
  true: !0,
  false: !1,
  null: null,
  NaN: NaN,
  Infinity: 1 / 0,
  undefined: void 0
}, Lo = (e) => e === fe || e === gt, Do = (e) => e === Li || e === Di || e === Ii || e === Ni || e === Hi || e === Fi || e === Wi || e === ji, mg = (e) => e === 32 || e === 9 || e === 10 || e === 13 || e === 11 || e === 12 || e === 65279 || e === 8232 || e === 8233, vg = (e) => e === 10 || e === 13 || e === 8232 || e === 8233, ml = class extends Date {
  constructor(e, t) {
    e === void 0 ? super() : super(e), this.ns = t || 0;
  }
  toString() {
    return Tc(this);
  }
  toISOString() {
    const e = Date.prototype.toISOString.call(this), t = (e.slice(-4, -1) + td(this.ns)).replace(/0+$/, "");
    return e.slice(0, -5) + (t ? "." + t : "") + "Z";
  }
  toLocalISOString() {
    return Tc(this);
  }
};
function td(e) {
  const t = Math.floor(Math.abs(e));
  return (t < 1e5 ? "0" : "") + (t < 1e4 ? "0" : "") + (t < 1e3 ? "0" : "") + (t < 100 ? "0" : "") + (t < 10 ? "0" : "") + t;
}
function Tc(e) {
  const t = -e.getTimezoneOffset(), r = t >= 0 ? "+" : "-", n = function(s) {
    const o = Math.floor(Math.abs(s));
    return (o < 10 ? "0" : "") + o;
  }, i = function(s) {
    const o = Math.floor(Math.abs(s));
    return (o < 100 ? "0" : "") + (o < 10 ? "0" : "") + o;
  };
  return e.getFullYear() + "-" + n(e.getMonth() + 1) + "-" + n(e.getDate()) + "T" + n(e.getHours()) + ":" + n(e.getMinutes()) + ":" + n(e.getSeconds()) + "." + i(e.getMilliseconds()) + td(e.ns) + r + n(Math.abs(t) / 60) + ":" + n(Math.abs(t) % 60);
}
Y.DateNS = ml;
var rd = [];
function Cc() {
  let e = rd.pop();
  return e || (e = {
    context: ce,
    current_proto: null,
    current_class: null,
    current_class_field: 0,
    arrayType: -1,
    valueType: fe,
    elements: null
  }), e;
}
function Ei(e) {
  rd.push(e);
}
Y.updateContext = function() {
};
var nd = [];
function yg() {
  let e = nd.pop();
  return e ? e.n = 0 : e = {
    buf: null,
    n: 0
  }, e;
}
function gg(e) {
  nd.push(e);
}
Y.escape = function(e) {
  let t, r = "";
  if (!e) return e;
  for (t = 0; t < e.length; t++)
    (e[t] == '"' || e[t] == "\\" || e[t] == "`" || e[t] == "'") && (r += "\\"), r += e[t];
  return r;
};
var pe = /* @__PURE__ */ new WeakMap(), ts = /* @__PURE__ */ new Map(), Pt = /* @__PURE__ */ new Map(), qr = [], Vn = /* @__PURE__ */ new Map();
Y.reset = function() {
  pe = /* @__PURE__ */ new WeakMap(), ts = /* @__PURE__ */ new Map(), Pt = /* @__PURE__ */ new Map(), qr = [], Vn = /* @__PURE__ */ new Map(), Ia = 0;
};
var wr = class {
  constructor(e, t) {
    this.path = e, this.cause = t;
  }
};
function bg(e, t, r) {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), s = (c) => c instanceof wr ? o(c) : c;
  function o(c) {
    if (n.has(c)) return n.get(c);
    if (i.has(c)) throw new Error("Reference path is circular through other references: " + c.path);
    i.add(c);
    let u = s(e);
    for (let d = 0; d < c.path.length; d++) {
      const p = c.path[d];
      if (u == null) throw new Error("Reference did not resolve: ref[" + c.path + "] -- nothing to index at position " + d + " ('" + p + "')");
      u = s(u[p]);
    }
    if (u === void 0) throw new Error("Reference did not resolve: ref[" + c.path + "] -- target is undefined");
    return i.delete(c), n.set(c, u), u;
  }
  for (const c of t) o(c);
  if (r)
    for (const c of r) c.container[c.key] === c.ref && (c.container[c.key] = n.get(c.ref));
  const a = /* @__PURE__ */ new Set();
  function l(c) {
    if (!c || typeof c != "object" || a.has(c)) return;
    a.add(c);
    const u = Array.isArray(c) ? c.keys() : Object.keys(c);
    for (const d of u) {
      const p = c[d];
      p instanceof wr ? c[d] = n.get(p) : l(p);
    }
  }
  l(e);
  for (const c of t) l(c.owner);
  return e instanceof wr ? n.get(e) : e;
}
Y.begin = function(e, t) {
  const r = {
    name: null,
    value_type: fe,
    string: "",
    contains: null,
    className: null
  }, n = {
    line: 1,
    col: 0
  };
  let i = 0, s, o = /* @__PURE__ */ new Map(), a = B, l = !0, c = !1, u = !1, d = !1, p = null, f = null, h = null, m = null, v, b = {
    first: null,
    last: null,
    saved: null,
    push(F) {
      let H = this.saved;
      H ? (this.saved = H.next, H.node = F, H.next = null, H.prior = this.last) : H = {
        node: F,
        next: null,
        prior: this.last
      }, this.last ? this.last.next = H : this.first = H, this.last = H, this.length++;
    },
    pop() {
      let F = this.last;
      return (this.last = F.prior) || (this.first = null), F.next = this.saved, this.last && (this.last.next = null), F.next || (F.first = null), this.saved = F, this.length--, F.node;
    },
    length: 0,
    dump() {
      console.log("STACK LENGTH:", this.length);
      let F = this.first, H = 0;
      for (; F; )
        console.log("Context:", H, F.node), H++, F = F.next;
    }
  }, k = [], x = /* @__PURE__ */ new Map(), _ = {}, P = null, N = null, L = 0, M = -1, S = ce, W = 0, Z = !1, de = !1, xe = !1, ne = !1, Te = !1, We = {
    first: null,
    last: null,
    saved: null,
    push(F) {
      let H = this.saved;
      H ? (this.saved = H.next, H.node = F, H.next = null, H.prior = this.last) : H = {
        node: F,
        next: null,
        prior: this.last
      }, this.last ? this.last.next = H : this.first = H, this.last = H;
    },
    shift() {
      let F = this.first;
      return F ? ((this.first = F.next) || (this.last = null), F.next = this.saved, this.saved = F, F.node) : null;
    },
    unshift(F) {
      let H = this.saved;
      this.saved = H.next, H.node = F, H.next = this.first, H.prior = null, this.first || (this.last = H), this.first = H;
    }
  }, pt = null, mt = !1, Ge = !1, Ce = !1, Wt = !1, vt = !1, nt = !1, ve = !1, oe = 0, he = 0, q = !1, ee = !1, St = !1;
  function Be(F) {
    throw new Error(`${F} at ${i} [${n.line}:${n.col}]`);
  }
  return {
    fromJSOX(F, H, A) {
      if (o.get(F)) throw new Error("Existing fromJSOX has been registered for prototype");
      function R() {
      }
      if (H || (H = R), H && !("constructor" in H)) throw new Error("Please pass a prototype like thing...");
      o.set(F, {
        protoCon: H.prototype.constructor,
        cb: A
      });
    },
    registerFromJSOX(F, H) {
      throw new Error("registerFromJSOX is deprecated, please update to use fromJSOX instead:" + F + H.toString());
    },
    finalError() {
      if (W !== 0 && (W === 1 && Be("Comment began at end of document"), W === 3 && Be("Open comment '/*' is missing close at end of document"), W === 4 && Be("Incomplete '/* *' close at end of document")), mt && Be("Incomplete string"), b.length) {
        const F = S === Tt ? "array" : "object";
        Be(`Unexpected end of document; ${b.length} open ${b.length > 1 ? "containers" : "container"} (innermost ${F})`);
      }
    },
    value() {
      this.finalError();
      let F = p;
      return p = void 0, F;
    },
    reset() {
      a = B, l = !0, p = null, We.last && (We.last.next = We.save), We.save = We.first, We.first = We.last = null, b.last && (b.last.next = b.save), b.length = 0, b.save = We.first, b.first = b.last = null, v = void 0, S = ce, k = [], x = /* @__PURE__ */ new Map(), _ = {}, P = null, N = null, L = 0, r.value_type = fe, r.name = null, r.string = "", r.className = null, r.contains = null, n.line = 1, n.col = 0, u = !1, W = 0, q = !1, mt = !1, Ce = !1, Wt = !1, ee = !1, M = -1, Ge = !1, d = !1, c = !1, f = null, h = null, m = null, nt = !1, vt = !1, ve = !1, oe = 0, he = 0;
    },
    usePrototype(F, H) {
      _[F] = H;
    },
    write(F) {
      if (!e) throw new Error("Callback function must be passed to begin, or you can't get values from the stream.");
      let H;
      if (typeof F != "string" && typeof F < "u" && (F = String(F)), !l) throw new Error("Parser is still in an error state, please reset before resuming");
      for (H = this._write(F, !1); H > 0; H = this._write()) {
        const A = typeof t == "function" ? (function R(ue, Ne) {
          let Se, z, ie = ue[Ne];
          if (ie && typeof ie == "object")
            for (Se in ie) Object.prototype.hasOwnProperty.call(ie, Se) && (z = R(ie, Se), z !== void 0 ? ie[Se] = z : delete ie[Se]);
          return t.call(ue, Ne, ie);
        })({ "": p }, "") : p;
        if (p = null, e(A), H < 2) break;
      }
    },
    parse(F, H) {
      typeof F != "string" && (F = String(F)), this.reset();
      const A = this._write(F, !0);
      if (A > 0) {
        A > 1;
        let R = this.value();
        if (typeof R > "u" && A > 1) throw new Error("Pending value could not complete");
        return R = typeof H == "function" ? (function ue(Ne, Se) {
          let z, ie, Ke = Ne[Se];
          if (Ke && typeof Ke == "object")
            for (z in Ke) Object.prototype.hasOwnProperty.call(Ke, z) && (ie = ue(Ke, z), ie !== void 0 ? Ke[z] = ie : delete Ke[z]);
          return H.call(Ne, Se, Ke);
        })({ "": R }, "") : R, p = null, R;
      }
      this.finalError();
    },
    _write(F, H) {
      let A, R, ue, Ne = 0;
      function Se(E) {
        if (E === 13) {
          if (i < ue.length && ue.charCodeAt(i) === 10) return;
        } else if (E !== 10 && E !== 8232 && E !== 8233) return;
        n.line++, n.col = 0;
      }
      function z(E, g) {
        throw new Error(`${E} '${String.fromCodePoint(g)}' unexpected at ${i} (near '${ue.substr(i > 4 ? i - 4 : 0, i > 4 ? 3 : i - 1)}[${String.fromCodePoint(g)}]${ue.substr(i, 10)}') [${n.line}:${n.col}]`);
      }
      function ie() {
        r.value_type = fe, r.string = "", r.contains = null;
      }
      function Ke() {
        let E = null;
        switch (r.value_type) {
          case co:
            if ((r.string.length > 13 || r.string.length == 13 && r[0] > "2") && !ee && !Te && !ne && !de && (St = !0), St) {
              if (dg) return BigInt(r.string);
              throw new Error("no builtin BigInt()", 0);
            }
            if (ee) {
              const g = r.string.match(/\.(\d\d\d\d*)/), I = g ? g[1] : null;
              if (!I || I.length < 4) {
                const K = new Date(r.string);
                return isNaN(K.getTime()) && z("Bad Date format", A), K;
              } else {
                let K = I.substr(3);
                for (; K.length < 6; ) K = K + "0";
                const Oe = new ml(r.string, Number(K));
                return isNaN(Oe.getTime()) && z("Bad DateNS format" + Oe + Oe.getTime(), A), Oe;
              }
            }
            return (u ? -1 : 1) * Number(r.string);
          case gt:
            if (r.className) {
              if (E = o.get(r.className), E || (E = Pt.get(r.className)), r.className = null, E && (E.cb || !E.synthetic)) {
                const g = E.protoCon ? new E.protoCon(r.string) : r.string;
                if (E.cb) {
                  const I = E.cb.call(g, void 0, r.string);
                  return I === void 0 ? g : I;
                }
                return g;
              }
              return r.string;
            }
            return r.string;
          case Li:
            return !0;
          case Di:
            return !1;
          case Fi:
            return NaN;
          case Hi:
            return NaN;
          case ji:
            return -1 / 0;
          case Wi:
            return 1 / 0;
          case Ii:
            return null;
          case Ni:
            return;
          case wi:
            return;
          case $r:
            if (r.className && (E = o.get(r.className), E || (E = Pt.get(r.className)), r.className = null, E && E.cb)) {
              const g = E.cb.call(r.contains);
              return g !== void 0 && (r.contains = g), r.contains;
            }
            return r.contains;
          case Nr:
            if (M >= 0) {
              let g;
              if (r.className = null, r.contains.length) {
                if (typeof r.contains[0] != "string") throw new Error("Invalid base64 payload in " + uo[M] + "[...]; a payload starting with a digit must be quoted");
                g = Oc(r.contains[0]);
              } else g = Oc(r.string);
              if (M === 0)
                return M = -1, g;
              {
                const I = Ac[M].BYTES_PER_ELEMENT;
                if (g.byteLength % I) throw new Error("bad encoding for typed array data in " + uo[M] + "[...]; " + g.byteLength + " bytes is not a multiple of " + I);
                const K = new Ac[M](g);
                return M = -1, K;
              }
            } else if (M === -2) {
              const g = r.contains.slice();
              try {
                let I = f, K, Oe = -1;
                r.className = null;
                const hn = r.contains.length;
                for (K = 0; K < hn; K++) {
                  const ct = r.contains[K];
                  let it = I[ct];
                  if (!it) {
                    let Ie = b.first, Ue = 0;
                    for (; Ie && Ue < hn && Ue < b.length; ) {
                      const yr = r.contains[Ue];
                      if (!Ie.next || yr !== Ie.next.node.name) break;
                      if (Ie.next)
                        if (typeof yr == "number") {
                          const Fs = Ie.next.node.elements;
                          if (Fs && yr >= Fs.length)
                            if (Ue === b.length - 1) {
                              console.log("This is actually at the current object so use that", Ue, r.contains, v), it = v, Ue++, Ie = Ie.next;
                              break;
                            } else {
                              if (Ie.next.next && yr === Fs.length) {
                                it = Ie.next.next.node.elements, Ie = Ie.next, Ue++, I = it;
                                continue;
                              }
                              it = v, Ue++;
                              break;
                            }
                        } else if (yr !== Ie.next.node.name) {
                          it = Ie.next.node.elements[yr], K = Ue;
                          break;
                        } else Ie.next.next ? it = Ie.next.next.node.elements : it = v;
                      else it = it[yr];
                      Ie = Ie.next, Ue++;
                    }
                    if (Ue <= Oe) throw new Error("Path did not resolve properly:" + r.contains + " stalled at " + Ue + " (no progress)");
                    Oe = Ue, Ue < hn ? K = Ue - 1 : K = Ue;
                  }
                  if (it == null) throw new Error("Path did not resolve properly:" + r.contains + " at " + ct + "(" + K + ")");
                  if (it === r.contains) throw new Error("Reference points at the slot holding it: ref[" + r.contains + "]");
                  I = it;
                }
                if (M = -3, ye(I)) {
                  const ct = new wr(g, null);
                  return ct.owner = v, h || (h = []), h.push(ct), ct;
                }
                return I;
              } catch (I) {
                M = -3;
                const K = new wr(g, I);
                return K.owner = v, h || (h = []), h.push(K), K;
              }
            }
            if (r.className && (E = o.get(r.className), E || (E = Pt.get(r.className)), r.className = null, E && E.cb)) {
              const g = E.cb.call(r.contains);
              if (g !== void 0) return g;
            }
            return r.contains;
          default:
            console.log("Unhandled value conversion.", r);
        }
      }
      function At(E, g, I) {
        m || (m = []), m.push({
          ref: E,
          container: g,
          key: I
        });
      }
      function ye(E) {
        if (!E || typeof E != "object") return !1;
        if (E === v) return !0;
        for (let g = b.first; g; g = g.next) if (g.node && g.node.elements === E) return !0;
        return !1;
      }
      function Re() {
        if (!r.className) return;
        let E = o.get(r.className);
        if (E || (E = Pt.get(r.className)), r.className = null, E && E.cb) return E.cb.call(r.contains);
      }
      function Ns() {
        if (M == -3) {
          if (r.value_type === $r) v.push(r.contains);
          else if (r.value_type === Nr) {
            const E = Re();
            if (E !== void 0) {
              const g = v.lastIndexOf(r.contains);
              g >= 0 && (v[g] = E);
            }
          }
          M = -1;
          return;
        }
        if (r.value_type === wi)
          v.push(void 0), delete v[v.length - 1];
        else {
          const E = Ke();
          v.push(E), E instanceof wr && At(E, v, v.length - 1), M === -3 && (M = -1);
        }
        ie();
      }
      function dn() {
        v && L === 0 && Object.keys(v).length && z("class body mixes named and positional values; fault while parsing;", A);
        const E = N.fields[L++];
        return E === void 0 && z("class field has no matching field definitions;", A), E;
      }
      function Or() {
        if (M === -3 && r.value_type === Nr) {
          const g = Re();
          g !== void 0 && v[r.name] === r.contains && (r.name === "__proto__" ? Object.defineProperty(v, r.name, {
            value: g,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }) : v[r.name] = g), ie(), M = -1;
          return;
        }
        if (r.value_type === wi) return;
        !r.name && N && (r.name = dn());
        let E = Ke();
        P && P.protoDef && P.protoDef.cb ? (E = P.protoDef.cb.call(v, r.name, E), E !== void 0 && (r.name === "__proto__" ? Object.defineProperty(v, r.name, {
          value: E,
          writable: !0,
          enumerable: !0,
          configurable: !0
        }) : v[r.name] = E)) : r.name === "__proto__" ? Object.defineProperty(v, r.name, {
          value: E,
          writable: !0,
          enumerable: !0,
          configurable: !0
        }) : v[r.name] = E, v[r.name] instanceof wr && At(v[r.name], v, r.name), ie();
      }
      function re(E) {
        if (a !== B) {
          switch (u && z("fault while parsing number;", E), a) {
            case ae:
              switch (r.value_type) {
                case Li:
                  r.string += "true";
                  break;
                case Di:
                  r.string += "false";
                  break;
                case Ii:
                  r.string += "null";
                  break;
                case Wi:
                  r.string += "Infinity";
                  break;
                case ji:
                  z("fault while parsing number;", E);
                  break;
                case Hi:
                  r.string += "NaN";
                  break;
                case Fi:
                  z("fault while parsing number;", E);
                  break;
                case Ni:
                  r.string += "undefined";
                  break;
                case gt:
                  break;
                case fe:
                  break;
                default:
                  console.log("Value of type " + r.value_type + " is not restored...");
              }
              break;
            case fo:
              r.string += "t";
              break;
            case ho:
              r.string += "tr";
              break;
            case po:
              r.string += "tru";
              break;
            case mo:
              r.string += "f";
              break;
            case vo:
              r.string += "fa";
              break;
            case yo:
              r.string += "fal";
              break;
            case go:
              r.string += "fals";
              break;
            case bo:
              r.string += "n";
              break;
            case wo:
              r.string += "nu";
              break;
            case xo:
              r.string += "nul";
              break;
            case So:
              r.string += "u";
              break;
            case ko:
              r.string += "un";
              break;
            case Eo:
              r.string += "und";
              break;
            case Po:
              r.string += "unde";
              break;
            case Mo:
              r.string += "undef";
              break;
            case _o:
              r.string += "undefi";
              break;
            case Ao:
              r.string += "undefin";
              break;
            case To:
              r.string += "undefine";
              break;
            case Si:
              r.string += "N";
              break;
            case Co:
              r.string += "Na";
              break;
            case ki:
              r.string += "I";
              break;
            case Ro:
              r.string += "In";
              break;
            case Oo:
              r.string += "Inf";
              break;
            case zo:
              r.string += "Infi";
              break;
            case $o:
              r.string += "Infin";
              break;
            case No:
              r.string += "Infini";
              break;
            case Io:
              r.string += "Infinit";
              break;
            case B:
              break;
            case ke:
              break;
            case Le:
              break;
            case Ir:
          }
          r.value_type = gt, a < ke && (a = ae);
        } else
          a = ae, r.value_type = gt;
        if (E == 123) Il();
        else if (E == 91) Ll();
        else if (E != 44) {
          if (E == 32 || E == 13 || E == 10 || E == 9 || E == 11 || E == 12 || E == 65279 || E == 8232 || E == 8233) return;
          E == 44 || E == 125 || E == 93 || E == 58 || ((a === Le || a === Ir) && (r.className && (l = !1, z("too many strings in a row; fault while parsing;", E)), Ds(), r.className || (r.className = r.string), r.string = "", a = ae), r.string += s);
        }
      }
      function Is(E) {
        let g = 0;
        for (; g == 0 && i < ue.length; ) {
          s = ue.charAt(i);
          let I = ue.codePointAt(i++);
          if (I >= 65536 && (s += ue.charAt(i), i++), n.col++, Wt && (Wt = !1, I === 10)) {
            Se(I);
            continue;
          }
          if (I == E)
            Ce ? (ve ? z("Incomplete hexidecimal sequence", I) : nt ? z("Incomplete long unicode sequence", I) : vt && z("Incomplete unicode sequence", I), r.string += s, Ce = !1) : g = 1;
          else if (Ce) {
            if (vt) {
              if (I == 125) {
                r.string += String.fromCodePoint(oe), vt = !1, nt = !1, Ce = !1;
                continue;
              }
              if (oe *= 16, I >= 48 && I <= 57) oe += I - 48;
              else if (I >= 65 && I <= 70) oe += I - 65 + 10;
              else if (I >= 97 && I <= 102) oe += I - 97 + 10;
              else {
                z("(escaped character, parsing hex of \\u)", I), g = -1, vt = !1, Ce = !1;
                continue;
              }
              continue;
            } else if (ve || nt) {
              if (he === 0 && I === 123) {
                vt = !0;
                continue;
              }
              if (he < 2 || nt && he < 4) {
                if (oe *= 16, I >= 48 && I <= 57) oe += I - 48;
                else if (I >= 65 && I <= 70) oe += I - 65 + 10;
                else if (I >= 97 && I <= 102) oe += I - 97 + 10;
                else {
                  z(nt ? "(escaped character, parsing hex of \\u)" : "(escaped character, parsing hex of \\x)", I), g = -1, ve = !1, Ce = !1;
                  continue;
                }
                he++, nt ? he == 4 && (r.string += String.fromCodePoint(oe), nt = !1, Ce = !1) : he == 2 && (r.string += String.fromCodePoint(oe), ve = !1, Ce = !1);
                continue;
              }
            }
            switch (I) {
              case 13:
                Wt = !0, Ce = !1, Se(I);
                continue;
              case 8232:
              case 8233:
              case 10:
                Se(I);
                break;
              case 116:
                r.string += "	";
                break;
              case 98:
                r.string += "\b";
                break;
              case 110:
                r.string += `
`;
                break;
              case 114:
                r.string += "\r";
                break;
              case 102:
                r.string += "\f";
                break;
              case 118:
                r.string += "\v";
                break;
              case 48:
                r.string += "\0";
                break;
              case 120:
                ve = !0, he = 0, oe = 0;
                continue;
              case 117:
                nt = !0, he = 0, oe = 0;
                continue;
              default:
                r.string += s;
            }
            Ce = !1;
          } else I === 92 ? Ce ? (r.string += "\\", Ce = !1) : (Ce = !0, oe = 0, he = 0) : (Se(I), r.string += s);
        }
        return g;
      }
      function Ls() {
        let E;
        for (; (E = i) < ue.length; ) {
          s = ue.charAt(E);
          let g = ue.codePointAt(i++);
          if (g >= 256) {
            i = E;
            break;
          } else {
            if (n.col++, g == 95) continue;
            if (g >= 48 && g <= 57) {
              if (Z && ((r.string[1] === "b" || r.string[1] === "B") && g > 49 || (r.string[1] === "o" || r.string[1] === "O") && g > 55)) {
                l = !1, z("fault while parsing number;", g);
                break;
              }
              xe && (Te = !0), r.string += s;
            } else if (g == 45 || g == 43)
              r.string.length == 0 || xe && !ne && !Te ? (g == 45 && !xe && (u = !u), r.string += s, ne = !0) : (u && (r.string = "-" + r.string, u = !1), r.string += s, ee = !0);
            else if (g == 78) {
              if (a == B) {
                Ge = !1, a = Si;
                return;
              }
              z("fault while parsing number;", g);
              break;
            } else if (g == 73) {
              if (a == B) {
                Ge = !1, a = ki;
                return;
              }
              z("fault while parsing number;", g);
              break;
            } else if (g == 58 && ee)
              u && (r.string = "-" + r.string, u = !1), r.string += s, ee = !0;
            else if (g == 84 && ee)
              u && (r.string = "-" + r.string, u = !1), r.string += s, ee = !0;
            else if (g == 90 && ee)
              u && (r.string = "-" + r.string, u = !1), r.string += s, ee = !0;
            else if (g == 46)
              if (!de && !Z && !xe)
                r.string += s, de = !0;
              else {
                l = !1, z("fault while parsing number;", g);
                break;
              }
            else if (g == 110) {
              St = !0;
              break;
            } else if (Z && (r.string[1] === "x" || r.string[1] === "X") && (g >= 97 && g <= 102 || g >= 65 && g <= 70)) r.string += s;
            else if (g == 120 || g == 98 || g == 111 || g == 88 || g == 66 || g == 79)
              if (!Z && r.string == "0")
                Z = !0, r.string += s;
              else {
                l = !1, z("fault while parsing number;", g);
                break;
              }
            else if (g == 101 || g == 69)
              if (!xe)
                r.string += s, xe = !0;
              else {
                l = !1, z("fault while parsing number;", g);
                break;
              }
            else {
              if (g == 160) break;
              if (g == 32 || g == 13 || g == 10 || g == 9 || g == 47 || g == 35 || g == 11 || g == 12 || g == 65279 || g == 8232 || g == 8233 || g == 44 || g == 125 || g == 93 || g == 123 || g == 91 || g == 34 || g == 39 || g == 96 || g == 58) {
                n.col -= i - E, i = E;
                break;
              } else {
                H && (l = !1, z("fault while parsing number;", g));
                break;
              }
            }
          }
        }
        !H && i == ue.length ? Ge = !0 : (Ge = !1, r.value_type = co, S == ce && (q = !0));
      }
      function Il() {
        let E = st, g = null, I = {};
        a > B && a < ke && re(123);
        let K;
        if (K = Ds(), S == ce)
          if (a == ke || a == ae && (K || r.string.length)) {
            if (K && K.protoDef && K.protoDef.protoCon && (I = new K.protoDef.protoCon()), !K || !K.protoDef && r.string) {
              if (g = x.get(r.string), g)
                c ? (g.fields.length = 0, E = tr) : (I = new g.protoCon(), E = rr);
              else {
                let ct = function() {
                };
                var hn = ct;
                k.push(g = {
                  name: r.string,
                  protoCon: K && K.protoDef && K.protoDef.protoCon || ct.prototype.constructor,
                  fields: []
                }), x.set(g.name, g), E = tr;
              }
              c = !1;
            }
            N = g, a = B;
          } else a = ke;
        else if (a == ke || S === Tt || S === yt || S == rr)
          if (a != B || r.value_type == gt) {
            if (K && K.protoDef) I = new K.protoDef.protoCon();
            else if (g = x.get(r.string), g)
              E = rr, I = new g.protoCon();
            else {
              let ct = function() {
              };
              var hn = ct;
              o.set(r.string, {
                protoCon: ct.prototype.constructor,
                cb: null,
                synthetic: !0
              }), I = new ct();
            }
            a = B;
          } else a = B;
        else if (S == st && a == B)
          return z("fault while parsing; getting field name unexpected ", A), l = !1, !1;
        let Oe = Cc();
        return r.value_type = $r, S === ce ? v = I : S == Tt ? (M == -1, r.name = v.length) : (S == yt || S == rr) && (!r.name && N && (r.name = dn()), r.name === "__proto__" ? Object.defineProperty(v, r.name, {
          value: I,
          writable: !0,
          enumerable: !0,
          configurable: !0
        }) : v[r.name] = I), Oe.context = S, Oe.elements = v, Oe.name = r.name, Oe.current_proto = P, Oe.current_class = N, Oe.current_class_field = L, Oe.valueType = r.value_type, Oe.arrayType = M, Oe.className = r.className, r.className = null, r.name = null, P = K, N = g, L = 0, v = I, f || (f = v), b.push(Oe), ie(), S = E, !0;
      }
      function Ll() {
        if (a > B && a < ke && re(91), (a == ae || S !== ce && (a == Le || a == Ir) || S == ce && a == ke) && r.string.length) {
          let E = uo.findIndex((g) => g === r.string);
          a = B, E >= 0 ? (M = E, r.className = r.string, r.string = null) : r.string === "ref" ? (r.className = null, M = -2) : o.get(r.string) || Pt.get(r.string) ? r.className = r.string : r.className = null;
        } else if (S == st || a == ke || a == Le)
          return z("Fault while parsing; while getting field name unexpected", A), l = !1, !1;
        {
          let E = Cc();
          r.value_type = Nr;
          let g = [];
          if (S == ce) v = g;
          else if (S == Tt)
            M == -1 && v.push(g), r.name = v.length;
          else if (S == yt)
            if (r.name || (console.log("This says it's resolved......."), M = -3), P && P.protoDef)
              if (P.protoDef.cb) {
                const I = P.protoDef.cb.call(v, r.name, g);
                I !== void 0 && (r.name === "__proto__" ? Object.defineProperty(v, r.name, {
                  value: I,
                  writable: !0,
                  enumerable: !0,
                  configurable: !0
                }) : v[r.name] = I, g = I);
              } else r.name === "__proto__" ? Object.defineProperty(v, r.name, {
                value: g,
                writable: !0,
                enumerable: !0,
                configurable: !0
              }) : v[r.name] = g;
            else r.name === "__proto__" ? Object.defineProperty(v, r.name, {
              value: g,
              writable: !0,
              enumerable: !0,
              configurable: !0
            }) : v[r.name] = g;
          E.context = S, E.elements = v, E.name = r.name, E.current_proto = P, E.current_class = N, E.current_class_field = L, E.valueType = r.value_type, E.arrayType = M == -1 ? -3 : M, E.className = r.className, M = -1, r.className = null, r.name = null, P = null, N = null, L = 0, v = g, f || (f = g), b.push(E), ie(), S = Tt;
        }
        return !0;
      }
      function Ds() {
        const E = {
          protoDef: null,
          cls: null
        };
        return ((E.protoDef = o.get(r.string)) || (E.protoDef = Pt.get(r.string))) && (r.className || (r.className = r.string, r.string = null)), r.string && (E.cls = x.get(r.string), !E.protoDef && E.cls), E.protoDef || E.cls ? E : null;
      }
      if (!l) return -1;
      for (F && F.length ? (R = yg(), R.buf = F, We.push(R)) : (Ge && (Ge = !1, r.value_type = co, S == ce && (q = !0), Ne = 1), S !== ce && z("Unclosed object at end of stream.", A)); l && (R = We.shift()); ) {
        if (i = R.n, ue = R.buf, mt) {
          let E = Is(pt);
          E < 0 ? l = !1 : E > 0 && (mt = !1, l && (r.value_type = gt, S != st && S != tr && (a = ae)));
        }
        for (Ge && Ls(); !q && l && i < ue.length; ) {
          s = ue.charAt(i), A = ue.codePointAt(i++), A >= 65536 && (s += ue.charAt(i), i++);
          const E = d;
          if (d = !1, E && !(A >= 48 && A <= 57 || A == 46 || A == 73 || A == 78)) return z("extra data after token; sign is not followed by a number;", A);
          if (n.col++, W) {
            Se(A);
            let g = !1;
            if (W == 1 ? A == 42 ? W = 3 : A == 47 ? W = 2 : (W = 0, g = !0) : W == 2 ? vg(A) && (W = 0) : W == 3 ? A == 42 && (W = 4) : A == 47 ? W = 0 : A != 42 && (W = 3), !g) continue;
            {
              const I = s;
              s = "/", re(47), s = I;
            }
          }
          switch (A) {
            case 35:
              W = 2;
              break;
            case 47:
              W = 1;
              break;
            case 123:
            case 91:
              S !== ce && !Lo(r.value_type) && (l = !1, z("fault while parsing; two values with no separator between them;", A)), A === 123 ? Il() : Ll();
              break;
            case 58:
              if (S == rr)
                L > 0 && (l = !1, z("class body mixes named and positional values; fault while parsing;", A)), a = B, r.name = r.string, r.string = "", r.value_type = fe;
              else if (S == st || S == tr)
                if (S == tr) {
                  if (N && N.fields.length && (l = !1, z("class body mixes named and positional values; fault while parsing;", A)), !Object.keys(v).length) {
                    let g = function() {
                    };
                    var L1 = g;
                    o.set(b.last.node.current_class.name, {
                      protoCon: g.prototype.constructor,
                      cb: null,
                      synthetic: !0
                    }), v = new g(), S = yt, r.name = r.string, a = B, r.string = "", r.value_type = fe;
                  }
                } else
                  a != B && a != ae && a != ke && a != Le && re(32), a = B, r.name = r.string, r.string = "", S = S === st ? yt : hg, r.value_type = fe;
              else if (S == ce) {
                console.log("Override colon found, allow class redefinition", S), c = !0;
                break;
              } else
                S == Tt ? z("(in array, got colon out of string):parsing fault;", A) : S == yt ? z("String unexpected", A) : z("(outside any object, got colon out of string):parsing fault;", A), l = !1;
              break;
            case 125:
              if (a == ae && (a = B), S == tr)
                if (N) {
                  r.string && N.fields.push(r.string), ie();
                  let g = b.pop();
                  S = ce, a = B, r.name = g.name, v = g.elements, N = g.current_class, L = g.current_class_field, M = g.arrayType, r.value_type = g.valueType, r.className = g.className, r.value_type = fe, f = null, Ei(g);
                } else z("State error; gathering class fields, and lost the class", A);
              else if (S == st || S == rr) {
                r.value_type != fe && (!N && !r.name && z("Object field name with no value", A), N && !r.name && (r.name = dn()), Or()), r.value_type = $r, P && P.protoDef && (console.log("SOMETHING SHOULD AHVE BEEN REPLACED HERE??", P), console.log("The other version only revives on init"), v = new P.protoDef.cb(v, void 0, void 0)), r.contains = v, r.string = "";
                let g = b.pop();
                S = g.context, r.name = g.name, v = g.elements, N = g.current_class, P = g.current_proto, L = g.current_class_field, M = g.arrayType, r.value_type = g.valueType, r.className = g.className, Ei(g), S == ce && (q = !0);
              } else if (S == yt) {
                r.value_type === fe && (a == B ? z("Fault while parsing; unexpected", A) : re(A)), Or(), r.value_type = $r, r.contains = v, a = B;
                let g = b.pop();
                S = g.context, r.name = g.name, v = g.elements, P = g.current_proto, N = g.current_class, L = g.current_class_field, M = g.arrayType, r.value_type = g.valueType, r.className = g.className, Ei(g), S == ce && (q = !0);
              } else
                z("Fault while parsing; unexpected", A), l = !1;
              u = !1;
              break;
            case 93:
              if (a >= Le && (a = B), S == Tt) {
                r.value_type != fe ? Ns() : a !== B && (re(A), Ns()), r.contains = v;
                {
                  let g = b.pop();
                  r.name = g.name, r.className = g.className, S = g.context, v = g.elements, P = g.current_proto, N = g.current_class, L = g.current_class_field, M = g.arrayType, r.value_type = g.valueType, Ei(g);
                }
                r.value_type = Nr, S == ce && (q = !0);
              } else
                z(`bad context ${S}; fault while parsing`, A), l = !1;
              u = !1;
              break;
            case 44:
              a < Le && a != B && re(A), (a == ae || a == ke) && (a = B), S == tr ? N ? (N.fields.push(r.string), r.string = "", a = ke) : z("State error; gathering class fields, and lost the class", A) : S == st ? N ? (r.name = dn(), r.value_type != fe && (Or(), ie())) : ((r.string || r.value_type) && z("State error; comma in field name and/or lost the class", A), r.name = null) : S == rr ? (N ? (M != -3 && !r.name && (r.name = dn()), r.value_type != fe && (M != -3 && Or(), ie())) : r.value_type != fe && (Or(), ie()), r.name = null) : S == Tt ? (r.value_type == fe && (r.value_type = wi), Ns(), ie(), a = B) : S == yt && r.value_type != fe ? (S = st, r.value_type != fe && (Or(), ie()), r.name = null, a = B) : (l = !1, z("bad context; excessive commas while parsing;", A)), u = !1;
              break;
            default:
              switch (S !== ce && (a === B || a === Le || a === Ir) && !Lo(r.value_type) && !mg(A) && (l = !1, z("fault while parsing; two values with no separator between them;", A)), A) {
                default:
                  if (S == ce || S == yt && a == ke || S == st || a == ke || S == tr) switch (A) {
                    case 96:
                    case 34:
                    case 39:
                      a == B || a == ke ? (r.string.length && (console.log("IN ARRAY AND FIXING?"), r.className = r.string, r.string = ""), Is(A) ? r.value_type = gt : (pt = A, mt = !0)) : z("fault while parsing; quote not at start of field name", A);
                      break;
                    case 10:
                    case 13:
                    case 32:
                    case 8232:
                    case 8233:
                    case 9:
                    case 11:
                    case 12:
                    case 65279:
                      if (Se(A), S === ce && a === ae) {
                        a = B, S === ce && (q = !0);
                        break;
                      }
                      if (a === B || a === Le) {
                        S == ce && r.value_type && (q = !0);
                        break;
                      } else if (a === ke) {
                        if (S === ce) {
                          a = B, q = !0;
                          break;
                        }
                        r.string.length && console.log("STEP TO NEXT TOKEN."), a = Le;
                      } else
                        l = !1, z("fault while parsing; whitepsace unexpected", A);
                      break;
                    default:
                      if (a == B && (A >= 48 && A <= 57 || A == 43 || A == 46 || A == 45)) {
                        S !== ce && r.value_type !== fe && (l = !1, z("fault while parsing; two values with no separator between them;", A)), Z = !1, xe = !1, ee = !1, St = !1, ne = !1, Te = !1, de = !1, r.string = s, R.n = i, Ls();
                        break;
                      }
                      if (a === Le && (l = !1, z("fault while parsing; character unexpected", A)), a === B) {
                        a = ke, r.value_type = gt, r.string += s;
                        break;
                      }
                      if (r.value_type == fe)
                        a !== B && a !== ae && re(A);
                      else {
                        if (a === ae || a === ke) {
                          Do(r.value_type) ? re(A) : r.string += s;
                          break;
                        }
                        if (S == st) {
                          if (a == ke) {
                            r.string += s;
                            break;
                          }
                          z("Multiple values found in field name", A);
                        }
                        S == yt && z("String unexpected", A);
                      }
                  }
                  else {
                    if (a == B && (A >= 48 && A <= 57 || A == 43 || A == 46 || A == 45))
                      S !== ce && r.value_type !== fe && (l = !1, z("fault while parsing; two values with no separator between them;", A)), Z = !1, xe = !1, ee = !1, St = !1, ne = !1, Te = !1, de = !1, r.string = s, R.n = i, Ls();
                    else if (r.value_type == fe)
                      a != B ? re(A) : (a = ae, r.string += s, r.value_type = gt);
                    else if (S == st) z("Multiple values found in field name", A);
                    else if (S == yt) {
                      if (r.value_type != gt) {
                        (r.value_type == $r || r.value_type == Nr) && z("String unexpected", A), re(A);
                        break;
                      }
                      if (a == Le || a == Ir) {
                        r.className && (l = !1, z("too many strings in a row; fault while parsing;", A)), Ds(), r.className || (r.className = r.string), r.string = s, a = ae;
                        break;
                      } else a == ae ? r.string += s : z("String unexpected", A);
                    } else if (S == Tt)
                      if (a == Le) {
                        r.className && (l = !1, z("too many strings in a row; fault while parsing;", A)), r.className || (r.className = r.string, r.string = "", a = ae), r.string += s;
                        break;
                      } else a == ae && (Do(r.value_type) ? re(A) : r.string += s);
                    else S == rr && a == ae && (Do(r.value_type) ? re(A) : r.string += s);
                    break;
                  }
                  break;
                case 96:
                case 34:
                case 39:
                  S !== ce && !Lo(r.value_type) && (l = !1, z("fault while parsing; two values with no separator between them;", A)), r.className && (l = !1, z("too many strings in a row; fault while parsing;", A)), r.string && (r.className = r.string), r.string = "", Is(A) ? (r.value_type = gt, a = ae) : (pt = A, mt = !0);
                  break;
                case 10:
                case 32:
                case 9:
                case 13:
                case 11:
                case 12:
                case 8232:
                case 8233:
                case 65279:
                  if (Se(A), a == ae) {
                    if (S == ce) {
                      a = B, q = !0;
                      break;
                    } else if (S == yt) {
                      a = Ir;
                      break;
                    } else if (S == st) {
                      a = Le;
                      break;
                    } else if (S == Tt) {
                      a = Le;
                      break;
                    }
                  }
                  if (a == B || a == Le) break;
                  a == ke ? r.string.length && (a = Le) : a < ae && re(A);
                  break;
                case 116:
                  a == B ? a = fo : a == No ? a = Io : re(A);
                  break;
                case 114:
                  a == fo ? a = ho : re(A);
                  break;
                case 117:
                  a == ho ? a = po : a == bo ? a = wo : a == B ? a = So : re(A);
                  break;
                case 101:
                  a == po ? (r.value_type = Li, a = ae) : a == go ? (r.value_type = Di, a = ae) : a == Eo ? a = Po : a == Ao ? a = To : re(A);
                  break;
                case 110:
                  a == B ? a = bo : a == So ? a = ko : a == _o ? a = Ao : a == ki ? a = Ro : a == zo ? a = $o : re(A);
                  break;
                case 100:
                  a == ko ? a = Eo : a == To ? (r.value_type = Ni, a = ae) : re(A);
                  break;
                case 105:
                  a == Mo ? a = _o : a == Oo ? a = zo : a == $o ? a = No : re(A);
                  break;
                case 108:
                  a == wo ? a = xo : a == xo ? (r.value_type = Ii, a = ae) : a == vo ? a = yo : re(A);
                  break;
                case 102:
                  a == B ? a = mo : a == Po ? a = Mo : a == Ro ? a = Oo : re(A);
                  break;
                case 97:
                  a == mo ? a = vo : a == Si ? a = Co : re(A);
                  break;
                case 115:
                  a == yo ? a = go : re(A);
                  break;
                case 73:
                  a == B ? a = ki : re(A);
                  break;
                case 78:
                  a == B ? a = Si : a == Co ? (r.value_type = u ? Fi : Hi, u = !1, a = ae) : re(A);
                  break;
                case 121:
                  a == Io ? (r.value_type = u ? ji : Wi, u = !1, a = ae) : re(A);
                  break;
                case 45:
                  a == B ? (u = !u, d = !0) : re(A);
                  break;
                case 43:
                  a !== B ? re(A) : d = !0;
              }
          }
          if (q) {
            a == ae && (a = B);
            break;
          }
        }
        if (i == ue.length ? (gg(R), r.value_type == fe && H && a != B && re(32), mt || Ge || S == st ? Ne = 0 : S == ce && (r.value_type != fe || p) && (q = !0, Ne = 1)) : (R.n = i, We.unshift(R), Ne = 2), q) {
          f = null;
          break;
        }
      }
      if (!l) return -1;
      if (q && r.value_type != fe) {
        if (a = B, p = Ke(), h) {
          const E = h, g = m;
          h = null, m = null, p = bg(p, E, g);
        }
        u = !1, r.string = "", r.value_type = fe;
      }
      return q = !1, Ne;
    }
  };
};
var Fo = [Object.freeze(Y.begin())], Ia = 0;
Y.parse = function(e, t) {
  let r = Ia++;
  try {
    return wg(r, e, t);
  } finally {
    Ia = r;
  }
};
function wg(e, t, r) {
  let n;
  Fo.length <= e && Fo.push(Object.freeze(Y.begin())), n = Fo[e], typeof t != "string" && (t = String(t)), n.reset();
  const i = n._write(t, !0);
  if (i > 0) {
    i > 1;
    let s = n.value();
    if (typeof s > "u" && i > 1) throw new Error("Pending value could not complete");
    return s = typeof r == "function" ? (function o(a, l) {
      let c, u, d = a[l];
      if (d && typeof d == "object")
        for (c in d) Object.prototype.hasOwnProperty.call(d, c) && (u = o(d, c), u !== void 0 ? d[c] = u : delete d[c]);
      return r.call(a, l, d);
    })({ "": s }, "") : s, s;
  }
  if (n.finalError(), !t.trim().length) throw new Error("No value in document");
}
function Rc() {
  return this && this.valueOf();
}
Y.defineClass = function(e, t) {
  let r, n = Object.keys(t);
  for (let i = 1; i < n.length; i++) {
    let s, o;
    (s = n[i - 1]) > (o = n[i]) && (n[i - 1] = o, n[i] = s, i ? i -= 2 : i--);
  }
  qr.push(r = {
    name: e,
    tag: n.toString(),
    proto: Object.getPrototypeOf(t),
    fields: Object.keys(t)
  }), Vn.has(r.tag) || Vn.set(r.tag, r);
  for (let i = 1; i < r.fields.length; i++) if (r.fields[i] < r.fields[i - 1]) {
    let s = r.fields[i - 1];
    r.fields[i - 1] = r.fields[i], r.fields[i] = s, i > 1 && (i -= 2);
  }
  r.proto === Object.getPrototypeOf({}) && (r.proto = null);
};
Y.registerToJSOX = function(e, t, r) {
  throw new Error("registerToJSOX deprecated; please use toJSOX:" + prototypeName + prototype.toString());
};
Y.toJSOX = function(e, t, r) {
  if (!t.prototype || t.prototype !== Object.prototype) {
    if (pe.get(t.prototype)) throw new Error("Existing toJSOX has been registered for prototype " + e + " " + t?.name);
    pe.set(t.prototype, {
      external: !0,
      name: e || r.constructor.name,
      cb: r
    });
  } else {
    let n = Object.keys(t).toString();
    if (ts.get(n)) throw new Error("Existing toJSOX has been registered for object type");
    ts.set(n, {
      external: !0,
      name: e,
      cb: r
    });
  }
};
Y.fromJSOX = function(e, t, r) {
  function n() {
  }
  if (t || (t = n.prototype), Pt.get(e)) throw new Error("Existing fromJSOX has been registered for prototype");
  if (t && !("constructor" in t)) throw new Error("Please pass a prototype like thing...");
  Pt.set(e, {
    protoCon: t.prototype.constructor,
    cb: r
  });
};
Y.registerFromJSOX = function(e, t) {
  throw new Error("deprecated; please adjust code to use fromJSOX:" + e + t.toString());
};
Y.addType = function(e, t, r, n) {
  Y.toJSOX(e, t, r), Y.fromJSOX(e, t, n);
};
Y.registerToFrom = function(e, t) {
  throw new Error("registerToFrom deprecated; please use addType:" + e + t.toString());
};
Y.stringifier = function() {
  let e = [], t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), n = '"', i = /* @__PURE__ */ new WeakMap(), s = !0, o = 0;
  const a = [];
  let l = [];
  const c = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new Map();
  let d = null;
  const p = [];
  let f = !1;
  function h(x) {
    return typeof x == "string" && x === "" ? '""' : typeof x == "number" && !isNaN(x) ? [
      "'",
      x.toString(),
      "'"
    ].join("") : x.includes("\uFEFF") || x in pg || /[0-9\-]/.test(x[0]) || /[\n\r\t #\[\]{}()<>\~!+*/.:,\-"'`]/.test(x) ? n + Y.escape(x) + n : x;
  }
  pe.get(Object.prototype) || (pe.set(Object.prototype, {
    external: !1,
    name: Object.prototype.constructor.name,
    cb: null
  }), pe.set(Date.prototype, {
    external: !1,
    name: "Date",
    cb: function() {
      if (this.getTime() === -621672192e5) return "0000-01-01T00:00:00.000Z";
      let x = -this.getTimezoneOffset(), _ = x >= 0 ? "+" : "-", P = function(L) {
        let M = Math.floor(Math.abs(L));
        return (M < 10 ? "0" : "") + M;
      }, N = function(L) {
        let M = Math.floor(Math.abs(L));
        return (M < 100 ? "0" : "") + (M < 10 ? "0" : "") + M;
      };
      return [
        this.getFullYear(),
        "-",
        P(this.getMonth() + 1),
        "-",
        P(this.getDate()),
        "T",
        P(this.getHours()),
        ":",
        P(this.getMinutes()),
        ":",
        P(this.getSeconds()),
        "." + N(this.getMilliseconds()) + _,
        P(x / 60),
        ":",
        P(x % 60)
      ].join("");
    }
  }), pe.set(ml.prototype, {
    external: !1,
    name: "DateNS",
    cb: function() {
      let x = -this.getTimezoneOffset(), _ = x >= 0 ? "+" : "-", P = function(M) {
        let S = Math.floor(Math.abs(M));
        return (S < 10 ? "0" : "") + S;
      }, N = function(M) {
        let S = Math.floor(Math.abs(M));
        return (S < 100 ? "0" : "") + (S < 10 ? "0" : "") + S;
      }, L = function(M) {
        let S = Math.floor(Math.abs(M));
        return (S < 1e5 ? "0" : "") + (S < 1e4 ? "0" : "") + (S < 1e3 ? "0" : "") + (S < 100 ? "0" : "") + (S < 10 ? "0" : "") + S;
      };
      return [
        this.getFullYear(),
        "-",
        P(this.getMonth() + 1),
        "-",
        P(this.getDate()),
        "T",
        P(this.getHours()),
        ":",
        P(this.getMinutes()),
        ":",
        P(this.getSeconds()),
        "." + N(this.getMilliseconds()) + L(this.ns) + _,
        P(x / 60),
        ":",
        P(x % 60)
      ].join("");
    }
  }), pe.set(Boolean.prototype, {
    external: !1,
    name: "Boolean",
    cb: Rc
  }), pe.set(Number.prototype, {
    external: !1,
    name: "Number",
    cb: function() {
      return isNaN(this) ? "NaN" : isFinite(this) ? String(this) : this < 0 ? "-Infinity" : "Infinity";
    }
  }), pe.set(String.prototype, {
    external: !1,
    name: "String",
    cb: function() {
      return '"' + Y.escape(Rc.apply(this)) + '"';
    }
  }), typeof BigInt == "function" && pe.set(BigInt.prototype, {
    external: !1,
    name: "BigInt",
    cb: function() {
      return this + "n";
    }
  }), pe.set(ArrayBuffer.prototype, {
    external: !0,
    name: "ab",
    cb: function() {
      return "[" + h(id(this)) + "]";
    }
  }), pe.set(Uint8Array.prototype, {
    external: !0,
    name: "u8",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(Uint8ClampedArray.prototype, {
    external: !0,
    name: "cu8",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(Int8Array.prototype, {
    external: !0,
    name: "s8",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(Uint16Array.prototype, {
    external: !0,
    name: "u16",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(Int16Array.prototype, {
    external: !0,
    name: "s16",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(Uint32Array.prototype, {
    external: !0,
    name: "u32",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(Int32Array.prototype, {
    external: !0,
    name: "s32",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(Float32Array.prototype, {
    external: !0,
    name: "f32",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(Float64Array.prototype, {
    external: !0,
    name: "f64",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(Float64Array.prototype, {
    external: !0,
    name: "f64",
    cb: function() {
      return "[" + h(Ct(this)) + "]";
    }
  }), pe.set(RegExp.prototype, bn = {
    external: !0,
    name: "regex",
    cb: function(x, _) {
      return this.flags ? "'/" + Y.escape(this.source) + "/" + Y.escape(this.flags) + "'" : "'" + Y.escape(this.source) + "'";
    }
  }), Pt.set("regex", {
    protoCon: RegExp,
    cb: function(x, _) {
      const P = /^\/((?:\\.|[^\\/])*)\/([a-z]*)$/i.exec(_);
      return P ? new RegExp(P[1], P[2]) : new RegExp(_);
    }
  }), pe.set(Map.prototype, bn = {
    external: !0,
    name: "map",
    cb: null
  }), Pt.set("map", {
    protoCon: Map,
    cb: function(x, _) {
      if (x) {
        this.set(x, _);
        return;
      }
      return this;
    }
  }), pe.set(Array.prototype, xi = {
    external: !1,
    name: Array.prototype.constructor.name,
    cb: null
  }));
  const m = {
    defineClass(x, _) {
      let P, N = Object.keys(_);
      for (let L = 1; L < N.length; L++) {
        let M, S;
        (M = N[L - 1]) > (S = N[L]) && (N[L - 1] = S, N[L] = M, L ? L -= 2 : L--);
      }
      e.push(P = {
        name: x,
        tag: N.toString(),
        proto: Object.getPrototypeOf(_),
        fields: Object.keys(_)
      });
      for (let L = 1; L < P.fields.length; L++) if (P.fields[L] < P.fields[L - 1]) {
        let M = P.fields[L - 1];
        P.fields[L - 1] = P.fields[L], P.fields[L] = M, L > 1 && (L -= 2);
      }
      P.proto === Object.getPrototypeOf({}) && (P.proto = null), P.proto && !t.has(P.proto) && t.set(P.proto, P), r.has(P.tag) || r.set(P.tag, P);
    },
    setDefaultObjectToJSOX(x) {
      d = x;
    },
    isEncoding(x) {
      return !!l.find((_, P) => _ === x && P < l.length - 1);
    },
    encodeObject(x) {
      return d ? d.apply(x, [this]) : x;
    },
    stringify(x, _, P) {
      return k(x, _, P);
    },
    get sort() {
      return s;
    },
    set sort(x) {
      s = !!x;
    },
    get quote() {
      return n;
    },
    set quote(x) {
      n = x;
    },
    setQuote(x) {
      console.log("JSOX: setQuote() is deprecated, use `stringifier.quote = ...` instead."), n = x;
    },
    registerToJSOX(x, _, P) {
      return this.toJSOX(x, _, P);
    },
    toJSOX(x, _, P) {
      if (_.prototype && _.prototype !== Object.prototype) {
        if (c.get(_.prototype)) throw new Error("Existing toJSOX has been registered for prototype");
        c.set(_.prototype, {
          external: !0,
          name: x || P.constructor.name,
          cb: P
        });
      } else {
        let N = Object.keys(_).toString();
        if (u.get(N)) throw new Error("Existing toJSOX has been registered for object type");
        u.set(N, {
          external: !0,
          name: x,
          cb: P
        });
      }
    },
    get ignoreNonEnumerable() {
      return f;
    },
    set ignoreNonEnumerable(x) {
      f = x;
    }
  };
  return m;
  function v(x) {
    if (x === null) return;
    let _ = i.get(x);
    if (!_) {
      i.set(x, fg.stringify(a));
      return;
    }
    return "ref" + _;
  }
  function b(x, _) {
    let P, N, L = Object.getPrototypeOf(x);
    if (N = L ? t.get(L) : void 0, N) return N;
    if (e.length || qr.length) {
      if (_)
        _ = _.map((M) => {
          if (typeof M == "string") return M;
        }), P = _.toString();
      else {
        let M = Object.keys(x);
        for (let S = 1; S < M.length; S++) {
          let W, Z;
          (W = M[S - 1]) > (Z = M[S]) && (M[S - 1] = Z, M[S] = W, S ? S -= 2 : S--);
        }
        P = M.toString();
      }
      N = r.get(P), N || (N = Vn.get(P));
    }
    return N;
  }
  function k(x, _, P) {
    if (x === void 0) return "undefined";
    if (x === null) return;
    let N, L;
    if (_ && typeof _ == "object" && !Array.isArray(_)) {
      const Te = _;
      _ = Te.replacer, P === void 0 && (P = Te.pretty !== void 0 ? Te.pretty : Te.space), Te.sort !== void 0 && (N = s, s = !!Te.sort), Te.quote !== void 0 && (L = n, n = Te.quote);
    }
    let M, S, W, Z;
    const de = typeof P, xe = typeof _;
    if (M = "", S = "", de === "number") for (Z = 0; Z < P; Z += 1) S += " ";
    else de === "string" && (S = P);
    if (W = _, _ && xe !== "function" && (xe !== "object" || typeof _.length != "number")) throw new Error("JSOX.stringify");
    o || (a.length = 0, i = /* @__PURE__ */ new WeakMap()), o++;
    try {
      return ne("", { "": x });
    } finally {
      o--, o || (qr.length = 0, Vn.clear()), N !== void 0 && (s = N), L !== void 0 && (n = L);
    }
    function ne(Te, We) {
      var pt = M;
      const mt = xi.cb, Ge = bn.cb;
      xi.cb = Wt, bn.cb = vt;
      const Ce = nt(Te, We);
      return xi.cb = mt, bn.cb = Ge, Ce;
      function Wt() {
        let ve, oe = [], he = a.length;
        M += S;
        for (let q = 0; q < this.length; q += 1)
          a[he] = q, oe[q] = ne(q, this) || "null";
        return a.length = he, l.length = he, ve = oe.length === 0 ? "[]" : M ? [
          `[
`,
          M,
          oe.join(`,
` + M),
          `
`,
          pt,
          "]"
        ].join("") : "[" + oe.join(",") + "]", M = pt, ve;
      }
      function vt() {
        let ve = { tmp: null }, oe = "{", he = !0;
        for (let [q, ee] of this) {
          ve.tmp = ee;
          let St = a.length;
          a[St] = q, oe += (he ? "" : ",") + h(q) + ":" + ne("tmp", ve), a.length = St, he = !1;
        }
        return oe += "}", oe;
      }
      function nt(ve, oe) {
        let he, q, ee, St, Be, F, H = a.length, A = !0, R = oe[ve], ue = typeof R == "object", Ne;
        ue && R !== null && d && (p.find((At) => At === R) || (p.push(R), l[H] = R, A = !1, R = d.apply(R, [m]), ue = typeof R == "object", p.pop(), l.length = H, ue = typeof R == "object"));
        const Se = R != null && Object.getPrototypeOf(R);
        let z = Se && (c.get(Se) || pe.get(Se) || null), ie = !z && R !== void 0 && R !== null && (u.get(Object.keys(R).toString()) || ts.get(Object.keys(R).toString()) || null);
        typeof W == "function" && (R = W.call(oe, ve, R));
        let Ke = z && z.cb || ie && ie.cb;
        if (R != null && typeof R == "object" && typeof Ke == "function")
          if (p.find((At) => At === R))
            ee = v(R);
          else {
            if (typeof R == "object" && (ee = v(R), ee))
              return ee;
            p.push(R), l[H] = R, R = Ke.call(R, m), A = !1, p.pop(), z && z.name && typeof R == "string" && R[0] !== "-" && (R[0] < "0" || R[0] > "9") && R[0] !== '"' && R[0] !== "'" && R[0] !== "`" && R[0] !== "[" && R[0] !== "{" && (R = " " + R), l.length = H;
          }
        else if (typeof R == "object" && (ee = v(R), ee))
          return ee;
        switch (typeof R) {
          case "bigint":
            return R + "n";
          case "string": {
            R = A ? h(R) : R;
            let ye = "";
            return ve === "" && (ye = e.map((Re) => Re.name + "{" + Re.fields.join(",") + "}").join(M ? `
` : "") + qr.map((Re) => Re.name + "{" + Re.fields.join(",") + "}").join(M ? `
` : "") + (M ? `
` : "")), z && z.external ? ye + z.name + R : ie && ie.external ? ye + ie.name + R : ye + R;
          }
          case "number":
          case "boolean":
          case "null":
            return String(R);
          case "object":
            if (ee) return ee;
            if (!R) return "null";
            if (M += S, Be = null, F = [], W && typeof W == "object") {
              for (St = W.length, Be = b(R, W), he = 0; he < St; he += 1) typeof W[he] == "string" && (q = W[he], a[H] = q, ee = ne(q, R), ee !== void 0 && (Be ? F.push(ee) : F.push(h(q) + (M ? ": " : ":") + ee)));
              a.splice(H, 1);
            } else {
              Be = b(R);
              let ye = [];
              for (q in R)
                if (!(f && !Object.prototype.propertyIsEnumerable.call(R, q)) && Object.prototype.hasOwnProperty.call(R, q)) {
                  if (!s && !Be) {
                    ye.push(q);
                    continue;
                  }
                  let Re = 0;
                  for (; Re < ye.length; Re++) if (ye[Re] > q) {
                    ye.splice(Re, 0, q);
                    break;
                  }
                  Re == ye.length && ye.push(q);
                }
              for (let Re = 0; Re < ye.length; Re++)
                q = ye[Re], Object.prototype.hasOwnProperty.call(R, q) && (a[H] = q, ee = ne(q, R), ee !== void 0 && (Be ? F.push(ee) : F.push(h(q) + (M ? ": " : ":") + ee)));
              a.splice(H, 1);
            }
            ve === "" ? Ne = (e.map((ye) => ye.name + "{" + ye.fields.join(",") + "}").join(M ? `
` : "") || qr.map((ye) => ye.name + "{" + ye.fields.join(",") + "}").join(M ? `
` : "")) + (M ? `
` : "") : Ne = "", z && z.external && (Ne = Ne + h(z.name));
            let At = null;
            return Be && (At = h(Be.name)), ee = Ne + (F.length === 0 ? "{}" : M ? (Be ? At : "") + `{
` + M + F.join(`,
` + M) + `
` + pt + "}" : (Be ? At : "") + "{" + F.join(",") + "}"), M = pt, ee;
        }
      }
    }
  }
};
var Ot = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$_", Vt = {
  "~": -1,
  "=": -1,
  $: 62,
  _: 63,
  "+": 62,
  "-": 62,
  ".": 62,
  "/": 63,
  ",": 63
};
for (let e = 0; e < 64; e++) Vt[Ot[e]] = e;
Object.freeze(Vt);
function Ct(e) {
  return id(new Uint8Array(e.buffer, e.byteOffset, e.byteLength));
}
function id(e) {
  let t = "", r = e instanceof Uint8Array ? e : new Uint8Array(e), n = r.byteLength, i = n % 3, s = n - i, o, a, l, c, u;
  for (let d = 0; d < s; d = d + 3)
    u = r[d] << 16 | r[d + 1] << 8 | r[d + 2], o = (u & 16515072) >> 18, a = (u & 258048) >> 12, l = (u & 4032) >> 6, c = u & 63, t += Ot[o] + Ot[a] + Ot[l] + Ot[c];
  return i == 1 ? (u = r[s], o = (u & 252) >> 2, a = (u & 3) << 4, t += Ot[o] + Ot[a] + "==") : i == 2 && (u = r[s] << 8 | r[s + 1], o = (u & 64512) >> 10, a = (u & 1008) >> 4, l = (u & 15) << 2, t += Ot[o] + Ot[a] + Ot[l] + "="), t;
}
function Oc(e) {
  let t;
  e.length % 4 == 1 ? t = ((e.length + 3) / 4 | 0) * 3 - 3 : e.length % 4 == 2 ? t = ((e.length + 3) / 4 | 0) * 3 - 2 : e.length % 4 == 3 ? t = ((e.length + 3) / 4 | 0) * 3 - 1 : Vt[e[e.length - 3]] == -1 ? t = ((e.length + 3) / 4 | 0) * 3 - 3 : Vt[e[e.length - 2]] == -1 ? t = ((e.length + 3) / 4 | 0) * 3 - 2 : Vt[e[e.length - 1]] == -1 ? t = ((e.length + 3) / 4 | 0) * 3 - 1 : t = ((e.length + 3) / 4 | 0) * 3;
  let r = new ArrayBuffer(t), n = new Uint8Array(r), i, s = e.length + 3 >> 2;
  for (i = 0; i < s; i++) {
    let o = Vt[e[i * 4]], a = i * 4 + 1 < e.length ? Vt[e[i * 4 + 1]] : -1, l = a >= 0 && i * 4 + 2 < e.length ? Vt[e[i * 4 + 2]] : -1, c = l >= 0 && i * 4 + 3 < e.length ? Vt[e[i * 4 + 3]] : -1;
    a >= 0 && (n[i * 3 + 0] = o << 2 | a >> 4), l >= 0 && (n[i * 3 + 1] = a << 4 | l >> 2 & 15), c >= 0 && (n[i * 3 + 2] = l << 6 | c & 63);
  }
  return r;
}
Y.stringify = function(e, t, r) {
  return Y.stringifier().stringify(e, t, r);
};
[[
  0,
  256,
  [
    16767487,
    16739071,
    130048,
    3670016,
    0,
    16777208,
    16777215,
    8388607
  ]
]].map((e) => ({
  firstChar: e[0],
  lastChar: e[1],
  bits: e[2]
}));
var xg = (e) => e ? e instanceof Map ? Array.from(e.entries()) : Array.isArray(e) ? e.map((t, r) => Array.isArray(t) && t.length === 2 ? t : [r, t]) : e instanceof Set ? Array.from(e.values()).map((t, r) => [r, t]) : typeof e == "object" ? Object.entries(e) : [] : [], Sg = Object.prototype.hasOwnProperty, rs = (e) => !e || typeof e != "object" || Array.isArray(e) ? !1 : !(e instanceof Map) && !(e instanceof Set), Bi = (e, t) => {
  if (e && typeof e == "object") {
    if ("id" in e && e.id != null) return e.id;
    if ("key" in e && e.key != null) return e.key;
  }
  return t;
}, zc = (e, t, r) => {
  if (e != null) return e;
  const n = Bi(t);
  return n ?? r;
}, sd = (e, t) => {
  for (const r of Object.keys(t)) {
    const n = t[r], i = e[r];
    if (rs(i) && rs(n)) {
      sd(i, n);
      continue;
    }
    const s = Tn(i, n);
    e[r] !== s && (e[r] = s);
  }
  return e;
}, Tn = (e, t) => {
  if (e === t) return e;
  const r = t && typeof t == "object";
  return e instanceof Map && r || e instanceof Set && r || Array.isArray(e) && r ? (lr(e, t), e) : rs(e) && rs(t) ? (sd(e, t), e) : t;
}, lr = (e, t) => {
  if (!e || !t) return e;
  const r = xg(t);
  if (!r.length) return e;
  if (e instanceof Set) {
    const n = /* @__PURE__ */ new Map();
    for (const s of e.values()) {
      const o = Bi(s);
      o != null && n.set(o, s);
    }
    const i = /* @__PURE__ */ new Set();
    for (const [s, o] of r) {
      const a = zc(s, o);
      if (a == null) {
        e.has(o) || e.add(o);
        continue;
      }
      const l = n.has(a), c = l ? n.get(a) : void 0;
      if (l) {
        const u = Tn(c, o);
        u !== c && (e.delete(c), e.add(u), n.set(a, u));
      } else
        e.add(o), n.set(a, o);
      i.add(a);
    }
    if (i.size) for (const s of Array.from(e.values())) {
      const o = Bi(s);
      o != null && !i.has(o) && e.delete(s);
    }
    return e;
  }
  if (e instanceof Map) {
    const n = new Map(r);
    for (const i of Array.from(e.keys())) n.has(i) || e.delete(i);
    for (const [i, s] of n.entries()) if (e.has(i)) {
      const o = e.get(i), a = Tn(o, s);
      a !== o && e.set(i, a);
    } else e.set(i, s);
    return e;
  }
  if (Array.isArray(e)) {
    const n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new WeakMap();
    e.forEach((u, d) => {
      n.add(d);
      const p = Bi(u, d);
      p != null && !i.has(p) && i.set(p, d), u && typeof u == "object" && s.set(u, d);
    });
    const o = (u) => {
      if (u != null && n.has(u))
        return n.delete(u), u;
    }, a = () => {
      const u = n.values().next();
      if (u.done) return;
      const d = u.value;
      return n.delete(d), d;
    };
    let l = 0, c = 0;
    for (const [u, d] of r) {
      const p = zc(u, d, c++);
      let f = o(p != null ? i.get(p) : void 0);
      f == null && d && typeof d == "object" && (f = o(s.get(d))), f == null && (f = a());
      const h = f != null ? e[f] : void 0, m = h !== void 0 ? Tn(h, d) : d;
      l < e.length ? e[l] !== m && (e[l] = m) : e.push(m), l++;
    }
    for (; e.length > l; ) e.pop();
    return e;
  }
  if (typeof e == "object") {
    const n = new Set(r.map(([i]) => String(i)));
    for (const i of Object.keys(e)) n.has(i) || delete e[i];
    for (const [i, s] of r) {
      const o = String(i);
      if (Sg.call(e, o)) {
        const a = e[o], l = Tn(a, s);
        l !== a && (e[o] = l);
      } else e[o] = s;
    }
    return e;
  }
  return e;
}, wn = (e, t = "id") => {
  if (e && (e instanceof Set || Array.isArray(e))) {
    const r = Array.from(e?.values?.() || []).map((n) => [n?.[t], n]).filter((n) => n?.[0] != null);
    return lr(e, new Map(r));
  }
  return e;
}, Pi = () => typeof chrome < "u" && chrome?.storage?.local, Ho = "__CWSP_UI_STATE_SAVE_BY_KEY_V1__", od = () => {
  const e = globalThis;
  return e[Ho] instanceof Map || (e[Ho] = /* @__PURE__ */ new Map()), e[Ho];
}, n2 = (e, t) => {
  const r = od().get(e);
  typeof r == "function" && r(t);
}, i2 = (e, t, r, n = (o) => Bh(o), i = "id", s = 6e3) => {
  let o = null;
  o = wn(t?.() || {}, i);
  let a = !Pi();
  if (Pi()) chrome.storage.local.get([e], (u) => {
    try {
      if (u[e]) {
        const d = r(Y.parse(u?.[e] || "{}"));
        lr(o, d), wn(o, i);
      }
    } finally {
      a = !0;
    }
  });
  else if (typeof localStorage < "u") {
    if (localStorage.getItem(e)) {
      const u = r(Y.parse(localStorage.getItem(e) || "{}"));
      lr(o, u), wn(o, i);
    } else localStorage.setItem(e, Y.stringify(n(o)));
    a = !0;
  }
  let l = "";
  const c = (u) => {
    if (!a) return;
    const d = Y.stringify(n(wn(o, i)));
    l = d, Pi() ? chrome.storage.local.set({ [e]: d }) : typeof localStorage < "u" && localStorage.setItem(e, d);
  };
  if (od().set(e, c), ms(c, s), typeof window < "u" && typeof document < "u") {
    const u = [
      $(document, "visibilitychange", (d) => {
        document.visibilityState === "hidden" && c(d);
      }),
      $(window, "beforeunload", (d) => c(d)),
      $(window, "pagehide", (d) => c(d)),
      $(window, "storage", (d) => {
        d.storageArea == localStorage && d.key == e && lr(o, r(Y.parse(d?.newValue || Y.stringify(n(wn(o, i))))));
      })
    ];
    be(o, Symbol.dispose, () => u.forEach((d) => d?.()));
  }
  if (Pi()) {
    const u = (d, p) => {
      if (p === "local" && d[e]) {
        const f = d[e].newValue;
        if (!f || f === l) return;
        l = typeof f == "string" ? f : Y.stringify(f), lr(o, r(typeof f == "string" ? Y.parse(f) : f));
      }
    };
    chrome.storage.onChanged.addListener(u);
  }
  if (o && typeof o == "object") try {
    Object.defineProperty(o, "$save", {
      value: c,
      configurable: !0,
      enumerable: !1,
      writable: !0
    });
  } catch {
    o.$save = c;
  }
  return o;
}, kg = class {
  recognition = null;
  isListening = !1;
  options;
  constructor(e = {}) {
    this.options = {
      language: "en-US",
      continuous: !1,
      interimResults: !1,
      maxAlternatives: 1,
      ...e
    }, this.initializeRecognition();
  }
  initializeRecognition() {
    const e = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!e) {
      console.warn("Speech recognition not supported in this browser");
      return;
    }
    this.recognition = new e(), this.recognition.lang = this.options.language, this.recognition.continuous = this.options.continuous, this.recognition.interimResults = this.options.interimResults, this.recognition.maxAlternatives = this.options.maxAlternatives;
  }
  isSupported() {
    return this.recognition !== null;
  }
  startListening() {
    return new Promise((e, t) => {
      if (!this.recognition) {
        t(/* @__PURE__ */ new Error("Speech recognition not supported"));
        return;
      }
      if (this.isListening) {
        t(/* @__PURE__ */ new Error("Already listening"));
        return;
      }
      let r = !1;
      const n = (i) => {
        if (!r) {
          r = !0, this.isListening = !1;
          try {
            this.recognition.stop();
          } catch {
          }
          i ? e(i) : t(/* @__PURE__ */ new Error("No speech detected"));
        }
      };
      this.recognition.onresult = (i) => {
        const s = String(i?.results?.[0]?.[0]?.transcript || "").trim();
        n(s || null);
      }, this.recognition.onerror = () => n(null), this.recognition.onend = () => n(null);
      try {
        this.isListening = !0, this.recognition.start();
      } catch (i) {
        this.isListening = !1, t(i);
      }
    });
  }
  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch {
      }
      this.isListening = !1;
    }
  }
  getIsListening() {
    return this.isListening;
  }
  setLanguage(e) {
    this.options.language = e, this.recognition && (this.recognition.lang = e);
  }
  getAvailableLanguages() {
    return [
      "en-US",
      "en-GB",
      "en-AU",
      "en-CA",
      "en-IN",
      "en-IE",
      "es-ES",
      "es-US",
      "es-MX",
      "es-AR",
      "es-CO",
      "es-CL",
      "fr-FR",
      "fr-CA",
      "de-DE",
      "it-IT",
      "pt-BR",
      "pt-PT",
      "ru-RU",
      "ja-JP",
      "ko-KR",
      "zh-CN",
      "zh-TW",
      "ar-SA",
      "hi-IN",
      "nl-NL",
      "sv-SE",
      "no-NO",
      "da-DK",
      "fi-FI"
    ];
  }
  destroy() {
    this.stopListening(), this.recognition = null;
  }
};
async function s2(e = {}) {
  const { timeout: t = 1e4, ...r } = e, n = new kg(r);
  if (!n.isSupported())
    return console.warn("Speech recognition not supported"), null;
  try {
    const i = n.startListening(), s = new Promise((o, a) => {
      setTimeout(() => {
        n.stopListening(), a(/* @__PURE__ */ new Error("Speech recognition timeout"));
      }, t);
    });
    return await Promise.race([i, s]);
  } catch (i) {
    return console.warn("Speech recognition failed:", i), null;
  } finally {
    n.destroy();
  }
}
function o2() {
  return !!window.SpeechRecognition || !!window.webkitSpeechRecognition;
}
async function a2() {
  try {
    return (await navigator.mediaDevices.getUserMedia({ audio: !0 })).getTracks().forEach((e) => e.stop()), !0;
  } catch {
    return !1;
  }
}
var La = "ui-tabbed-box", l2 = (e, t) => {
  (e || globalThis)?.addEventListener("paste", (r) => {
    if (wa(r?.target, La)) {
      const n = r.clipboardData, i = n?.items, s = n?.files ?? [];
      (i || s && s?.length > 0) && (r.preventDefault(), r.stopPropagation()), n ? t(n) : navigator.clipboard?.read()?.then?.((o) => {
        o && o.length > 0 && t({
          items: o,
          files: s
        });
      }).catch((o) => (console.error("Failed to read clipboard:", o), null));
    }
  });
}, c2 = (e, t) => {
  e.addEventListener("dragover", (r) => {
    wa(r?.target, La) && (r.preventDefault(), r.stopPropagation());
  }), e.addEventListener("drop", (r) => {
    if (wa(r?.target, La)) {
      const n = r.dataTransfer, i = n?.files ?? [];
      (n?.items || i && i?.length > 0) && (r.preventDefault(), r.stopPropagation()), t(n);
    }
  });
}, Eg = (e = typeof document < "u" ? document?.documentElement : null) => {
  if (!e) return () => {
  };
  const t = [w(0), w(0)];
  return t.push(_u(fl((r) => {
    t[0].value = r.clientX, t[1].value = r.clientY;
  }, e))), (t[2]?.deref?.() ?? t[2]) && be(t, Symbol.dispose, t[2]?.deref?.() ?? t[2]), t;
}, u2 = (e) => {
  const t = Kt(!1), r = fl((n) => {
    const i = typeof document < "u" ? document.elementFromPoint(n.clientX, n.clientY) : null;
    t.value = i?.matches?.(e) ?? !1;
  });
  return r && be(t, Symbol.dispose, r), t;
}, f2 = (e = "data-tooltip") => {
  const t = we(""), r = fl((n) => {
    const i = typeof document < "u" ? document.elementFromPoint(n.clientX, n.clientY) : null;
    t.value = i?.getAttribute?.(e)?.(`[${e}]`) ?? "";
  });
  return r && be(t, Symbol.dispose, r), t;
}, ad = /* @__PURE__ */ Symbol.for("__extract"), Pg = /* @__PURE__ */ Symbol.for("__element"), ld = (e) => hasSchedulerYield() ? afterYield(e) : queueMicrotask(e), Mg = {
  [/* @__PURE__ */ Symbol.for("__extract")](e) {
    return e.source;
  },
  get(e, t, r) {
    return t in e ? Reflect.get(e, t, r ?? e) : t == "value" ? (e?.currentTime ?? 0) / (e?.duration ?? 1) : t == Qa && (e instanceof ScrollTimeline || e instanceof ViewTimeline) ? (n, i) => {
      const s = () => {
        ld?.(() => n((e?.currentTime ?? 0) / (e?.duration ?? 1), "value"));
      };
      if (e instanceof ScrollTimeline) {
        e?.source?.addEventListener?.("scroll", s);
        const o = new ResizeObserver((a) => a.forEach((l) => s?.()));
        return o.observe(e?.source, { box: "content-box" }), e?.source?.addEventListener?.("scroll", s), () => {
          o.disconnect(), e?.source?.removeEventListener?.("scroll", s);
        };
      } else if (e instanceof ViewTimeline) {
        const o = new IntersectionObserver((a) => a.forEach((l) => s?.()), e?.observerOptions ?? {
          root: e?.source?.offsetParent ?? document.documentElement,
          rootMargin: "0px",
          threshold: [
            0,
            0.1,
            0.2,
            0.3,
            0.4,
            0.5,
            0.6,
            0.7,
            0.8,
            0.9,
            1
          ]
        });
        return o.observe(e?.source), e?.source?.addEventListener?.("scroll", s), () => {
          o.disconnect(), e?.source?.removeEventListener?.("scroll", s);
        };
      }
    } : t == ad ? e : t == Pg || t == "element" ? e.source?.element ?? e.source : Reflect.get(e.source, t, r ?? e.source);
  },
  set(e, t, r, n) {
    return t in e ? Reflect.set(e, t, r, n ?? e) : e.source && Reflect.set(e.source, t, r, n ?? e.source), !0;
  },
  has(e, t) {
    return Reflect.has(e, t) || Reflect.has(e.source, t);
  },
  deleteProperty(e, t) {
    return t in e ? Reflect.deleteProperty(e, t) : e.source ? Reflect.deleteProperty(e.source, t) : !0;
  },
  ownKeys(e) {
    return [...Reflect.ownKeys(e), ...Reflect.ownKeys(e.source)];
  },
  getOwnPropertyDescriptor(e, t) {
    return {
      ...Reflect.getOwnPropertyDescriptor(e, t),
      ...Reflect.getOwnPropertyDescriptor(e.source, t)
    };
  },
  getPrototypeOf(e) {
    return Reflect.getPrototypeOf(e);
  },
  setPrototypeOf(e, t) {
    return Reflect.setPrototypeOf(e, t);
  },
  isExtensible(e) {
    return Reflect.isExtensible(e);
  },
  preventExtensions(e) {
    return Reflect.preventExtensions(e);
  }
}, _g = (e, t) => new Proxy(new ScrollTimeline({
  source: e?.element ?? e,
  axis: t
}), Mg), Ag = class {
  source;
  axis;
  timeline;
  anchor;
  constructor(e, t) {
    let r = e instanceof HTMLElement ? {} : e;
    e instanceof HTMLElement ? (this.source = e, this.axis = typeof t == "string" ? t : "inline") : (this.source = r?.source, this.axis = r?.axis ?? "inline", this.anchor = r?.anchorElement), this.timeline = _g(this.source, this.axis), typeof t != "string" && t?.useAnchor && !this.anchor && (this.anchor = Hf(this.source));
  }
  get [ad]() {
    return this.timeline?.source ?? this.source;
  }
  get [Qa]() {
    return (e, t) => {
      const r = () => {
        ld?.(() => e((this.timeline?.currentTime ?? 0) / (this.timeline?.duration ?? 1), "value"));
      };
      return this.timeline?.addEventListener?.("scroll", r), () => this.timeline?.removeEventListener?.("scroll", r);
    };
  }
  get element() {
    const e = this.timeline?.source ?? this.source;
    return e?.element ?? e;
  }
  get value() {
    return this.progress;
  }
  get currentTime() {
    return this.timeline?.currentTime ?? 0;
  }
  get duration() {
    return this.timeline?.duration ?? 1;
  }
  get progress() {
    try {
      const e = this.source[["scrollWidth", "scrollHeight"][this.axis === "inline" ? 0 : 1]] - this.source[["clientWidth", "clientHeight"][this.axis === "inline" ? 0 : 1]], t = this.source[["scrollLeft", "scrollTop"][this.axis === "inline" ? 0 : 1]];
      return e > 0 ? t / e : 0;
    } catch {
      return 0;
    }
  }
  scrollTo(e, t = !0) {
    const r = this.source[["scrollWidth", "scrollHeight"][this.axis === "inline" ? 0 : 1]] - this.source[["clientWidth", "clientHeight"][this.axis === "inline" ? 0 : 1]], n = Math.max(0, Math.min(1, e)) * r;
    this.source.scrollTo({
      [["left", "top"][this.axis === "inline" ? 0 : 1]]: n,
      behavior: t ? "smooth" : "instant"
    });
  }
  scrollBy(e, t = !0) {
    this.source.scrollBy({
      [["left", "top"][this.axis === "inline" ? 0 : 1]]: e,
      behavior: t ? "smooth" : "instant"
    });
  }
  getScrollInfo() {
    const e = this.axis === "inline" ? 0 : 1;
    return {
      scrollSize: this.source[["scrollWidth", "scrollHeight"][e]],
      clientSize: this.source[["clientWidth", "clientHeight"][e]],
      scrollPos: this.source[["scrollLeft", "scrollTop"][e]],
      maxScroll: this.source[["scrollWidth", "scrollHeight"][e]] - this.source[["clientWidth", "clientHeight"][e]],
      progress: this.progress
    };
  }
}, Tg = (e, t) => {
  if (typeof ScrollTimeline < "u") return new Ag({
    source: e?.element ?? e,
    axis: t
  });
  const r = tt(e), n = xs(e, ["inline", "block"][t]), i = Dn(or(e, ["inline", "block"][t], "content-box"), (o) => o + tl(e, ["inline", "block"][t])), s = Dn(n, (o) => (o || 0) / (qi(r)?.[["scrollWidth", "scrollHeight"][t]] - i?.value || 1));
  return Q(i, (o) => (n?.value || 0) / (qi(r)?.[["scrollWidth", "scrollHeight"][t]] - o || 1)), s;
}, Cg = class {
  container;
  queries;
  activeQueries = /* @__PURE__ */ new Set();
  queryStates = /* @__PURE__ */ new Map();
  constructor(e = {}) {
    this.container = e.container || document.documentElement, this.queries = /* @__PURE__ */ new Map();
    const t = {
      mobile: "(max-width: 767px)",
      tablet: "(min-width: 768px) and (max-width: 1023px)",
      desktop: "(min-width: 1024px)",
      touch: "(hover: none) and (pointer: coarse)",
      hover: "(hover: hover) and (pointer: fine)",
      dark: "(prefers-color-scheme: dark)",
      light: "(prefers-color-scheme: light)",
      "reduced-motion": "(prefers-reduced-motion: reduce)",
      ...e.queries || {}
    };
    for (const [r, n] of Object.entries(t)) this.addQuery(r, n);
    e.defaultQuery && this.queries.has(e.defaultQuery) && this.activeQueries.add(e.defaultQuery);
  }
  addQuery(e, t) {
    const r = globalThis.matchMedia(t);
    this.queries.set(e, r), this.queryStates.set(e, w(r.matches ? 1 : 0)), r.addEventListener("change", (n) => {
      const i = this.queryStates.get(e);
      i && (i.value = n.matches ? 1 : 0), n.matches ? this.activeQueries.add(e) : this.activeQueries.delete(e);
    }), r.matches && this.activeQueries.add(e);
  }
  removeQuery(e) {
    this.queries.get(e) && (this.queries.delete(e), this.queryStates.delete(e), this.activeQueries.delete(e));
  }
  matches(e) {
    return this.activeQueries.has(e);
  }
  getState(e) {
    return this.queryStates.get(e);
  }
  getActiveQueries() {
    return Array.from(this.activeQueries);
  }
  onQueryChange(e, t) {
    const r = this.queryStates.get(e);
    return r ? Q(r, (n) => t(n === 1)) : () => {
    };
  }
  destroy() {
    this.queries.clear(), this.queryStates.clear(), this.activeQueries.clear();
  }
}, Rg = class {
  container;
  sizeRef = w(0);
  widthRef = w(0);
  heightRef = w(0);
  aspectRatioRef = w(0);
  resizeObserver;
  constructor(e) {
    this.container = e, this.updateSize(), typeof ResizeObserver < "u" ? (this.resizeObserver = new ResizeObserver(() => {
      this.updateSize();
    }), this.resizeObserver.observe(e)) : $(window, "resize", () => this.updateSize());
  }
  updateSize() {
    const e = this.container.getBoundingClientRect();
    this.widthRef.value = e.width, this.heightRef.value = e.height, this.sizeRef.value = Math.sqrt(e.width * e.height), this.aspectRatioRef.value = e.width / e.height;
  }
  get width() {
    return this.widthRef;
  }
  get height() {
    return this.heightRef;
  }
  get size() {
    return this.sizeRef;
  }
  get aspectRatio() {
    return this.aspectRatioRef;
  }
  destroy() {
    this.resizeObserver?.disconnect();
  }
};
function Og(e) {
  const t = new Rg(e), r = new Cg({ container: e }), n = {
    mobile: {
      thickness: 12,
      showOnHover: !1,
      autoHide: !1,
      fadeDelay: 0
    },
    tablet: {
      thickness: 10,
      showOnHover: !0,
      autoHide: !0,
      fadeDelay: 1e3
    },
    desktop: {
      thickness: 8,
      showOnHover: !0,
      autoHide: !0,
      fadeDelay: 1500
    }
  }, i = w(0), s = () => {
    r.matches("desktop") ? i.value = 2 : r.matches("tablet") ? i.value = 1 : i.value = 0;
  };
  return r.onQueryChange("desktop", s), r.onQueryChange("tablet", s), r.onQueryChange("mobile", s), s(), {
    sizeTracker: t,
    queryManager: r,
    configs: n,
    currentConfig: i,
    getCurrentConfig: () => {
      const o = i.value;
      return n[Object.keys(n)[o]];
    },
    destroy: () => {
      t.destroy(), r.destroy();
    }
  };
}
var nr = {
  light: {
    trackColor: "rgba(0, 0, 0, 0.1)",
    thumbColor: "rgba(0, 0, 0, 0.3)",
    thumbHoverColor: "rgba(0, 0, 0, 0.5)",
    thumbActiveColor: "rgba(0, 0, 0, 0.7)",
    thickness: 8,
    borderRadius: 4,
    minThumbSize: 30,
    showOnHover: !0,
    autoHide: !0,
    fadeDelay: 1500,
    smoothScroll: !0,
    transitionDuration: 0.2,
    transitionEasing: "ease-out",
    focusOutlineColor: "#007acc",
    focusOutlineWidth: 2
  },
  dark: {
    trackColor: "rgba(255, 255, 255, 0.1)",
    thumbColor: "rgba(255, 255, 255, 0.3)",
    thumbHoverColor: "rgba(255, 255, 255, 0.5)",
    thumbActiveColor: "rgba(255, 255, 255, 0.7)",
    thickness: 8,
    borderRadius: 4,
    minThumbSize: 30,
    showOnHover: !0,
    autoHide: !0,
    fadeDelay: 1500,
    smoothScroll: !0,
    transitionDuration: 0.2,
    transitionEasing: "ease-out",
    focusOutlineColor: "#00aacc",
    focusOutlineWidth: 2
  },
  minimal: {
    trackColor: "transparent",
    thumbColor: "rgba(0, 0, 0, 0.2)",
    thumbHoverColor: "rgba(0, 0, 0, 0.4)",
    thumbActiveColor: "rgba(0, 0, 0, 0.6)",
    thickness: 6,
    borderRadius: 3,
    minThumbSize: 20,
    showOnHover: !0,
    autoHide: !0,
    fadeDelay: 1e3,
    smoothScroll: !0,
    transitionDuration: 0.15,
    transitionEasing: "ease-out",
    focusOutlineColor: "#666",
    focusOutlineWidth: 1
  },
  rounded: {
    trackColor: "rgba(0, 0, 0, 0.05)",
    thumbColor: "rgba(0, 0, 0, 0.3)",
    thumbHoverColor: "rgba(0, 0, 0, 0.5)",
    thumbActiveColor: "rgba(0, 0, 0, 0.7)",
    thickness: 10,
    borderRadius: 5,
    minThumbSize: 40,
    showOnHover: !0,
    autoHide: !0,
    fadeDelay: 2e3,
    smoothScroll: !0,
    transitionDuration: 0.3,
    transitionEasing: "ease-in-out",
    focusOutlineColor: "#007acc",
    focusOutlineWidth: 2
  },
  colorful: {
    trackColor: "rgba(255, 255, 255, 0.1)",
    thumbColor: "linear-gradient(45deg, #ff6b6b, #4ecdc4)",
    thumbHoverColor: "linear-gradient(45deg, #ff5252, #26d0ce)",
    thumbActiveColor: "linear-gradient(45deg, #ff3838, #00b8d4)",
    thickness: 12,
    borderRadius: 6,
    minThumbSize: 50,
    showOnHover: !0,
    autoHide: !1,
    fadeDelay: 0,
    smoothScroll: !0,
    transitionDuration: 0.4,
    transitionEasing: "cubic-bezier(0.4, 0, 0.2, 1)",
    focusOutlineColor: "#ff6b6b",
    focusOutlineWidth: 3
  }
}, zg = class {
  currentTheme;
  scrollbarElement;
  styleElement;
  constructor(e, t = nr.light) {
    this.scrollbarElement = e, this.currentTheme = { ...t }, this.applyTheme();
  }
  setTheme(e) {
    if (typeof e == "string") {
      const t = nr[e];
      t ? this.currentTheme = { ...t } : (console.warn(`Scrollbar theme "${e}" not found. Using light theme as fallback.`), this.currentTheme = { ...nr.light });
    } else this.currentTheme = { ...e };
    this.applyTheme();
  }
  updateTheme(e) {
    this.currentTheme = {
      ...this.currentTheme,
      ...e
    }, this.applyTheme();
  }
  getCurrentTheme() {
    return { ...this.currentTheme };
  }
  applyTheme() {
    const e = this.currentTheme, t = {
      "--scrollbar-thickness": `${e.thickness}px`,
      "--scrollbar-border-radius": `${e.borderRadius}px`,
      "--scrollbar-min-thumb-size": `${e.minThumbSize}px`,
      "--scrollbar-track-color": e.trackColor,
      "--scrollbar-thumb-color": e.thumbColor,
      "--scrollbar-thumb-hover-color": e.thumbHoverColor,
      "--scrollbar-thumb-active-color": e.thumbActiveColor,
      "--scrollbar-transition-duration": `${e.transitionDuration}s`,
      "--scrollbar-transition-easing": e.transitionEasing,
      "--scrollbar-focus-outline-color": e.focusOutlineColor,
      "--scrollbar-focus-outline-width": `${e.focusOutlineWidth}px`
    };
    Object.entries(t).forEach(([r, n]) => {
      this.scrollbarElement.style.setProperty(r, n || "");
    }), this.scrollbarElement.setAttribute("data-scrollbar-autohide", e.autoHide ? "true" : "false"), this.scrollbarElement.setAttribute("data-scrollbar-hover", e.showOnHover ? "true" : "false"), this.scrollbarElement.setAttribute("data-scrollbar-smooth", e.smoothScroll ? "true" : "false"), e.customCSS ? (this.ensureStyleElement(), this.styleElement && (this.styleElement.textContent = e.customCSS)) : this.styleElement && (this.styleElement.textContent = "");
  }
  ensureStyleElement() {
    this.styleElement || (this.styleElement = document.createElement("style"), this.styleElement.setAttribute("data-scrollbar-theme", "custom"), document.head.appendChild(this.styleElement));
  }
  static light() {
    return nr.light;
  }
  static dark() {
    return nr.dark;
  }
  static minimal() {
    return nr.minimal;
  }
  static rounded() {
    return nr.rounded;
  }
  static colorful() {
    return nr.colorful;
  }
  destroy() {
    this.styleElement && this.styleElement.parentNode && this.styleElement.parentNode.removeChild(this.styleElement);
  }
};
function d2(e, t) {
  return `
        ${e} {
            --scrollbar-thickness: ${t.thickness}px;
            --scrollbar-border-radius: ${t.borderRadius}px;
            --scrollbar-min-thumb-size: ${t.minThumbSize}px;
            --scrollbar-track-color: ${t.trackColor};
            --scrollbar-thumb-color: ${t.thumbColor};
            --scrollbar-thumb-hover-color: ${t.thumbHoverColor};
            --scrollbar-thumb-active-color: ${t.thumbActiveColor};
            --scrollbar-transition-duration: ${t.transitionDuration}s;
            --scrollbar-transition-easing: ${t.transitionEasing};
            --scrollbar-focus-outline-color: ${t.focusOutlineColor};
            --scrollbar-focus-outline-width: ${t.focusOutlineWidth}px;
        }

        ${e}::-webkit-scrollbar {
            width: var(--scrollbar-thickness);
            height: var(--scrollbar-thickness);
        }

        ${e}::-webkit-scrollbar-track {
            background: var(--scrollbar-track-color);
            border-radius: var(--scrollbar-border-radius);
        }

        ${e}::-webkit-scrollbar-thumb {
            background: var(--scrollbar-thumb-color);
            border-radius: var(--scrollbar-border-radius);
            transition: background-color var(--scrollbar-transition-duration) var(--scrollbar-transition-easing);
        }

        ${e}::-webkit-scrollbar-thumb:hover {
            background: var(--scrollbar-thumb-hover-color);
        }

        ${e}::-webkit-scrollbar-thumb:active {
            background: var(--scrollbar-thumb-active-color);
        }

        ${e}[data-scrollbar-autohide="true"] {
            scrollbar-width: thin;
        }

        ${e}[data-scrollbar-autohide="true"]:not(:hover)::-webkit-scrollbar {
            width: 0;
            height: 0;
        }

        ${e}:focus {
            outline: var(--scrollbar-focus-outline-width) solid var(--scrollbar-focus-outline-color);
            outline-offset: 2px;
        }
    `;
}
var $g = class {
  element;
  options;
  isActive = !1;
  startTime = 0;
  startPosition = {
    x: 0,
    y: 0
  };
  currentPosition = {
    x: 0,
    y: 0
  };
  velocity = {
    x: 0,
    y: 0
  };
  lastPosition = {
    x: 0,
    y: 0
  };
  lastTime = 0;
  pointers = /* @__PURE__ */ new Map();
  initialDistance = 0;
  currentDistance = 0;
  onStart;
  onMove;
  onEnd;
  onMomentum;
  onSwipe;
  onPinch;
  momentumFrame;
  constructor(e, t = {}) {
    this.element = e, this.options = {
      enableMomentum: !0,
      momentumDecay: 0.95,
      minVelocity: 0.01,
      maxVelocity: 4,
      enablePinch: !1,
      pinchThreshold: 10,
      enableSwipe: !0,
      swipeThreshold: 50,
      touchAction: "none",
      ...t
    }, this.setupEventListeners(), this.element.style.touchAction = this.options.touchAction;
  }
  setupEventListeners() {
    const e = {
      pointerdown: this.handlePointerDown.bind(this),
      pointermove: this.handlePointerMove.bind(this),
      pointerup: this.handlePointerUp.bind(this),
      pointercancel: this.handlePointerCancel.bind(this),
      pointerleave: this.handlePointerCancel.bind(this)
    };
    Mt(this.element, e);
  }
  handlePointerDown(e) {
    e.preventDefault(), this.pointers.set(e.pointerId, e), this.element.setPointerCapture(e.pointerId), this.pointers.size === 1 ? this.startGesture(e) : this.pointers.size === 2 && this.options.enablePinch && this.startPinch();
  }
  handlePointerMove(e) {
    e.preventDefault(), this.pointers.set(e.pointerId, e), this.pointers.size === 1 && this.isActive ? this.updateGesture(e) : this.pointers.size === 2 && this.options.enablePinch && this.updatePinch();
  }
  handlePointerUp(e) {
    e.preventDefault(), this.pointers.delete(e.pointerId), this.element.releasePointerCapture(e.pointerId), this.pointers.size === 0 && this.isActive && this.endGesture();
  }
  handlePointerCancel(e) {
    this.pointers.delete(e.pointerId), this.element.releasePointerCapture(e.pointerId), this.pointers.size === 0 && this.isActive && this.cancelGesture();
  }
  startGesture(e) {
    this.isActive = !0, this.startTime = performance.now(), this.lastTime = this.startTime, this.startPosition = {
      x: e.clientX,
      y: e.clientY
    }, this.currentPosition = { ...this.startPosition }, this.lastPosition = { ...this.startPosition }, this.velocity = {
      x: 0,
      y: 0
    }, this.onStart?.({
      startPosition: this.startPosition,
      timestamp: this.startTime
    });
  }
  updateGesture(e) {
    const t = performance.now(), r = t - this.lastTime;
    this.lastPosition = { ...this.currentPosition }, this.currentPosition = {
      x: e.clientX,
      y: e.clientY
    }, r > 0 && (this.velocity.x = (this.currentPosition.x - this.lastPosition.x) / r, this.velocity.y = (this.currentPosition.y - this.lastPosition.y) / r, this.velocity.x = Math.max(-this.options.maxVelocity, Math.min(this.options.maxVelocity, this.velocity.x)), this.velocity.y = Math.max(-this.options.maxVelocity, Math.min(this.options.maxVelocity, this.velocity.y))), this.lastTime = t, this.onMove?.({
      currentPosition: this.currentPosition,
      delta: {
        x: this.currentPosition.x - this.lastPosition.x,
        y: this.currentPosition.y - this.lastPosition.y
      },
      velocity: this.velocity,
      timestamp: t
    });
  }
  endGesture() {
    this.isActive = !1;
    const e = performance.now() - this.startTime, t = {
      x: this.currentPosition.x - this.startPosition.x,
      y: this.currentPosition.y - this.startPosition.y
    };
    if (this.options.enableSwipe && e < 500 && Math.hypot(t.x, t.y) > this.options.swipeThreshold) {
      const r = Math.atan2(t.y, t.x) * 180 / Math.PI;
      let n = "";
      r >= -45 && r < 45 ? n = "right" : r >= 45 && r < 135 ? n = "down" : r >= -135 && r < -45 ? n = "up" : n = "left";
      const i = Math.hypot(this.velocity.x, this.velocity.y);
      this.onSwipe?.(n, i);
    }
    this.options.enableMomentum && Math.hypot(this.velocity.x, this.velocity.y) > this.options.minVelocity && this.startMomentum(), this.onEnd?.({
      startPosition: this.startPosition,
      endPosition: this.currentPosition,
      totalDelta: t,
      velocity: this.velocity,
      duration: e
    });
  }
  cancelGesture() {
    this.isActive = !1, this.momentumFrame && (cancelAnimationFrame(this.momentumFrame), this.momentumFrame = void 0);
  }
  startPinch() {
    const e = Array.from(this.pointers.values()), t = e[0], r = e[1];
    this.initialDistance = Math.hypot(r.clientX - t.clientX, r.clientY - t.clientY);
  }
  updatePinch() {
    if (!this.options.enablePinch) return;
    const e = Array.from(this.pointers.values()), t = e[0], r = e[1];
    if (this.currentDistance = Math.hypot(r.clientX - t.clientX, r.clientY - t.clientY), Math.abs(this.currentDistance - this.initialDistance) > this.options.pinchThreshold) {
      const n = this.currentDistance / this.initialDistance, i = {
        x: (t.clientX + r.clientX) / 2,
        y: (t.clientY + r.clientY) / 2
      };
      this.onPinch?.(n, i);
    }
  }
  startMomentum() {
    let e = { ...this.velocity };
    const t = () => {
      e.x *= this.options.momentumDecay, e.y *= this.options.momentumDecay, Math.hypot(e.x, e.y) > this.options.minVelocity ? (this.onMomentum?.(e), this.momentumFrame = requestAnimationFrame(t)) : this.momentumFrame = void 0;
    };
    this.momentumFrame = requestAnimationFrame(t);
  }
  setCallbacks(e) {
    Object.assign(this, e);
  }
  destroy() {
    this.momentumFrame && cancelAnimationFrame(this.momentumFrame), jr(this.element, [
      "pointerdown",
      "pointermove",
      "pointerup",
      "pointercancel",
      "pointerleave"
    ]), this.pointers.clear();
  }
}, Ng = class extends $g {
  scrollbar;
  content;
  axis;
  scrollPosition = 0;
  constructor(e, t, r, n) {
    super(e, {
      enableMomentum: !0,
      enableSwipe: !1,
      enablePinch: !1,
      ...n
    }), this.scrollbar = e, this.content = t, this.axis = r, this.setCallbacks({
      onStart: this.handleGestureStart.bind(this),
      onMove: this.handleGestureMove.bind(this),
      onEnd: this.handleGestureEnd.bind(this),
      onMomentum: this.handleMomentum.bind(this)
    });
  }
  handleGestureStart(e) {
    this.scrollPosition = this.axis === "horizontal" ? this.content.scrollLeft : this.content.scrollTop;
  }
  handleGestureMove(e) {
    const t = this.axis === "horizontal" ? this.scrollbar.offsetWidth : this.scrollbar.offsetHeight, r = this.axis === "horizontal" ? this.content.scrollWidth : this.content.scrollHeight, n = this.axis === "horizontal" ? this.content.clientWidth : this.content.clientHeight;
    if (n >= r) return;
    const i = t * (n / r), s = (this.axis === "horizontal" ? e.delta.x : e.delta.y) / (t - i) * (r - n), o = Math.max(0, Math.min(r - n, this.scrollPosition + s));
    this.axis === "horizontal" ? this.content.scrollLeft = o : this.content.scrollTop = o;
  }
  handleGestureEnd(e) {
  }
  handleMomentum(e) {
    const t = this.axis === "horizontal" ? e.x : e.y, r = this.axis === "horizontal" ? this.scrollbar.offsetWidth : this.scrollbar.offsetHeight, n = this.axis === "horizontal" ? this.content.scrollWidth : this.content.scrollHeight, i = this.axis === "horizontal" ? this.content.clientWidth : this.content.clientHeight;
    if (i >= n) return;
    const s = t / (r - r * (i / n)) * (n - i);
    this.axis === "horizontal" ? this.content.scrollBy({
      left: s,
      behavior: "auto"
    }) : this.content.scrollBy({
      top: s,
      behavior: "auto"
    });
  }
}, $c = [{
  name: "x",
  tName: "inline",
  cssScrollProperty: ["--scroll-left", "calc(var(--percent-x, 0) * max(calc(var(--scroll-size, 1) - var(--content-size, 1)), 0))"],
  cssPercentProperty: "--percent-x"
}, {
  name: "y",
  tName: "block",
  cssScrollProperty: ["--scroll-top", "calc(var(--percent-y, 0) * max(calc(var(--scroll-size, 1) - var(--content-size, 1)), 0))"],
  cssPercentProperty: "--percent-y"
}], jo = ["clientX", "clientY"], Wo = (e) => e instanceof WeakRef || typeof e?.deref == "function" ? e : new WeakRef(e);
Ou();
var h2 = {
  fill: "both",
  delay: 0,
  easing: "linear",
  rangeStart: "cover 0%",
  rangeEnd: "cover 100%",
  duration: 1
};
try {
  CSS.registerProperty({
    name: "--percent-x",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  });
} catch {
}
try {
  CSS.registerProperty({
    name: "--percent-y",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  });
} catch {
}
try {
  CSS.registerProperty({
    name: "--scroll-coef",
    syntax: "<number>",
    inherits: !0,
    initialValue: "1"
  });
} catch {
}
try {
  CSS.registerProperty({
    name: "--determinant",
    syntax: "<number>",
    inherits: !0,
    initialValue: "0"
  });
} catch {
}
try {
  CSS.registerProperty({
    name: "--scroll-size",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  });
} catch {
}
try {
  CSS.registerProperty({
    name: "--content-size",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  });
} catch {
}
try {
  CSS.registerProperty({
    name: "--clamped-size",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  });
} catch {
}
try {
  CSS.registerProperty({
    name: "--thumb-size",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  });
} catch {
}
try {
  CSS.registerProperty({
    name: "--max-offset",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  });
} catch {
}
try {
  CSS.registerProperty({
    name: "--max-size",
    syntax: "<length-percentage>",
    inherits: !0,
    initialValue: "0px"
  });
} catch {
}
var Nc = (e, t, r, n = 0, i = {}, s, o) => {
  const a = Wo(i), l = Wo(t), c = Wo(o), u = (f) => {
    const h = f, m = a?.deref?.();
    if (self && m?.pointerId == h.pointerId) {
      f?.preventDefault?.();
      const v = h[jo[n]] || 0, b = v - m.point || 0, k = t?.[["scrollWidth", "scrollHeight"][n]] - t?.[["clientWidth", "clientHeight"][n]], x = r?.[["clientWidth", "clientHeight"][n]] - d?.[["offsetWidth", "offsetHeight"][n] || 0], _ = b * k / x;
      m.point = v, l?.deref?.()?.scrollBy?.({
        [["left", "top"][n]]: _,
        behavior: "instant"
      });
    }
  }, d = r?.querySelector?.("*") ?? r, p = (f) => {
    const h = f, m = a?.deref?.();
    m && m?.pointerId == h.pointerId && (f?.preventDefault?.(), m.point = h[jo[n]] || 0, c?.deref?.() && (c.deref().value = 0), (d?.element ?? h.target)?.releasePointerCapture?.(m.pointerId), m.pointerId = -1, jr(d, {
      pointerup: p,
      pointermove: u,
      pointercancel: p
    }));
  };
  d && $(d, "pointerdown", (f) => {
    const h = f, m = a?.deref?.();
    self && m?.pointerId < 0 && (f?.preventDefault?.(), (d?.element ?? h.target)?.setPointerCapture?.(m.pointerId = h.pointerId || 0), c?.deref?.() && (c.deref().value = 1), m.point = h[jo[n]] || 0, m.scroll = l?.deref?.()?.[["scrollLeft", "scrollTop"][n]] || 0, Mt(d, {
      pointerup: p,
      pointermove: u,
      pointercancel: p
    }));
  });
}, p2 = class {
  scrollbar;
  content;
  status;
  holder;
  inputChange;
  layout;
  preferAutoHide;
  axis = 0;
  _thumbSyncCleanup;
  spatialAnchor;
  pointerAnchor;
  _spatialAnchorCleanup;
  _pointerAnchorCleanup;
  enhancedTimeline;
  isVisible = w(1);
  isDragging = w(0);
  thumbPosition = J(0, 0);
  thumbSize = J(20, 20);
  containerSize = J(0, 0);
  thumbTransform = new If();
  scrollbarOpacity = w(1);
  responsiveConfig;
  _unsubscribeAutoHide;
  _unsubscribeAccessibility;
  gestureHandler;
  themeManager;
  constructor({ holder: e, scrollbar: t, content: r, inputChange: n, layout: i = "anchored", autoHide: s = !0 }, o = 0) {
    if (this.scrollbar = t, this.holder = e, this.content = r, this.status = {
      delta: 0,
      scroll: 0,
      point: 0,
      pointerId: -1
    }, this.inputChange = n, this.layout = i, this.preferAutoHide = s, this.axis = o, this.layout === "anchored") {
      this.scrollbarOpacity.value = 1, Nc(this.holder, this.content, this.scrollbar, o, this.status, this.inputChange, this.isDragging), this.bindThumbMetrics(o), this.setupAccessibility();
      return;
    }
    this.initializeResponsiveBehavior(), this.initializeGestureHandling(o), this.initializeTheming(), this.preferAutoHide ? this.setupAutoHideBehavior() : this.scrollbarOpacity.value = 1, this.setupAccessibility();
    const a = $c[o], l = this.scrollbar, c = this.content ?? this.holder;
    l?.style?.setProperty(...a.cssScrollProperty, "");
    const u = { [a.cssPercentProperty]: [0, 1] };
    (this.enhancedTimeline = Tg(c, o === 0 ? "inline" : "block")) && Ap(l, u, this.enhancedTimeline), Nc(this.holder, this.content, this.scrollbar, o, this.status, this.inputChange, this.isDragging), C(this.scrollbar, "--content-size", j.asPx(zv(this.content, o, this.inputChange)), D), C(this.scrollbar, "--scroll-size", j.asPx(Ov(this.content, o, this.inputChange)), D), C(this.scrollbar, "opacity", this.scrollbarOpacity, D), C(this.scrollbar, "--is-dragging", this.isDragging, D), this.bindThumbMetrics(o), this.layout === "spatial" && this.initializeSpatialAwareness(o);
  }
  bindThumbMetrics(e) {
    const t = this.scrollbar.querySelector(".ui-thumb, .thumb, *") ?? null;
    if (!t) return;
    const r = $c[e].cssPercentProperty;
    let n = 0;
    const i = () => {
      const c = this.scrollbar.getBoundingClientRect(), u = e === 0 ? c.width : c.height;
      return u > 0 ? u : e === 0 ? this.scrollbar.clientWidth : this.scrollbar.clientHeight;
    }, s = () => {
      const c = this.content[["scrollWidth", "scrollHeight"][e]] || 1, u = this.content[["clientWidth", "clientHeight"][e]] || 1, d = this.content[["scrollLeft", "scrollTop"][e]] || 0, p = Math.max(0, c - u), f = i();
      if (f <= 0) {
        n++ < 120 && requestAnimationFrame(s);
        return;
      }
      n = 0;
      const h = p <= 0 ? f : Math.max(20, u / c * f), m = Math.max(0, f - h), v = p <= 0 ? 0 : Math.min(1, Math.max(0, d / p));
      e === 0 ? (t.style.boxSizing = "border-box", t.style.width = `${h}px`, t.style.height = "100%", t.style.transform = `translate3d(${m * v}px, 0, 0)`, this.thumbSize.x.value = h) : (t.style.boxSizing = "border-box", t.style.height = `${h}px`, t.style.width = "100%", t.style.transform = `translate3d(0, ${m * v}px, 0)`, this.thumbSize.y.value = h), this.scrollbar.style.setProperty(r, String(v)), this.scrollbar.style.setProperty("--scroll-coef", String(p <= 0 ? 1 : u / c)), this.scrollbar.setAttribute("aria-valuenow", String(Math.round(v * 100)));
    }, o = () => s();
    this.content.addEventListener("scroll", o, { passive: !0 });
    const a = new ResizeObserver(() => s());
    a.observe(this.content), a.observe(this.scrollbar);
    const l = new MutationObserver(() => et(s));
    l.observe(this.content, {
      childList: !0,
      subtree: !0,
      characterData: !0
    }), et(s), requestAnimationFrame(s), this._thumbSyncCleanup = () => {
      this.content.removeEventListener("scroll", o), a.disconnect(), l.disconnect();
    };
  }
  initializeSpatialAwareness(e) {
    const t = Ss(this.content, {
      observeResize: !0,
      observeMutations: !0
    });
    Array.isArray(t) && (this.spatialAnchor = t);
    const r = Eg(this.holder);
    Array.isArray(r) && (this.pointerAnchor = r.slice(0, 2), this._pointerAnchorCleanup = r[2]), this.spatialAnchor && Q(this.spatialAnchor[e === 0 ? 2 : 3], () => {
      this.updateSpatialPosition(e);
    });
  }
  initializeResponsiveBehavior() {
    this.responsiveConfig = Og(this.holder), Q(this.responsiveConfig.currentConfig, () => {
      const t = this.responsiveConfig.getCurrentConfig();
      this.updateScrollbarThickness(t.thickness);
    });
    const e = this.responsiveConfig.getCurrentConfig();
    this.updateScrollbarThickness(e.thickness);
  }
  updateScrollbarThickness(e) {
    this.scrollbar.style.setProperty("--scrollbar-thickness", `${e}px`), this.axis === 0 ? (!this.scrollbar.style.height || !this.scrollbar.style.height.includes("var(--scrollbar-thickness)")) && (this.scrollbar.style.height = `${e}px`) : (!this.scrollbar.style.width || !this.scrollbar.style.width.includes("var(--scrollbar-thickness)")) && (this.scrollbar.style.width = `${e}px`);
  }
  initializeGestureHandling(e) {
    this.gestureHandler = new Ng(this.scrollbar, this.content, e === 0 ? "horizontal" : "vertical", {
      enableMomentum: !0,
      momentumDecay: 0.92,
      minVelocity: 0.1,
      maxVelocity: 3,
      touchAction: "none"
    }), this.gestureHandler.setCallbacks({
      onStart: (t) => {
        this.isDragging.value = 1;
      },
      onEnd: (t) => {
        this.isDragging.value = 0;
      }
    });
  }
  updateSpatialPosition(e) {
    if (!this.spatialAnchor || !this.scrollbar) return;
    const [t, r, n, i] = this.spatialAnchor;
    e === 0 ? this.scrollbar.offsetWidth : this.scrollbar.offsetHeight, e === 0 ? n.value : i.value, e === 0 ? (this.scrollbar.style.left = `${t.value}px`, this.scrollbar.style.top = `${r.value + i.value}px`, this.scrollbar.style.width = `${n.value}px`) : (this.scrollbar.style.left = `${t.value + n.value}px`, this.scrollbar.style.top = `${r.value}px`, this.scrollbar.style.height = `${i.value}px`);
  }
  setupAutoHideBehavior() {
    let e, t;
    const r = () => this.responsiveConfig?.getCurrentConfig() || {
      showOnHover: !0,
      autoHide: !0,
      fadeDelay: 1500
    }, n = () => {
      const o = r();
      o.autoHide && (this.scrollbarOpacity.value = 1, clearTimeout(e), e = globalThis.setTimeout(() => {
        this.isDragging.value === 0 && (this.scrollbarOpacity.value = 0);
      }, o.fadeDelay));
    }, i = () => {
      const o = r();
      o.autoHide && this.isDragging.value === 0 && (e = globalThis.setTimeout(() => {
        this.scrollbarOpacity.value = 0;
      }, o.fadeDelay));
    }, s = () => {
      const o = r();
      $(this.content, "scroll", n, { passive: !0 }), o.showOnHover && ($(this.scrollbar, "mouseenter", n), $(this.scrollbar, "mouseleave", i)), $(this.scrollbar, "focus", n), this.scrollbarOpacity.value = o.autoHide ? 0 : 1;
    };
    t = Q(this.responsiveConfig.currentConfig, () => {
      s();
    }), s(), this._unsubscribeAutoHide = () => {
      t?.(), clearTimeout(e), jr(this.content, ["scroll"]), jr(this.scrollbar, [
        "mouseenter",
        "mouseleave",
        "focus"
      ]);
    };
  }
  setupAccessibility() {
    const e = (this.content.scrollWidth > this.content.clientWidth ? 0 : 1) == 0 ? "horizontal" : "vertical";
    this.content.id || (this.content.id = `scrollable-content-${Math.random().toString(36).substr(2, 9)}`), this.scrollbar.setAttribute("role", "scrollbar"), this.scrollbar.setAttribute("aria-controls", this.content.id), this.scrollbar.setAttribute("aria-orientation", e), this.scrollbar.setAttribute("tabindex", "0"), this.scrollbar.setAttribute("aria-label", `Scroll ${e}`);
    const t = document.createElement("div");
    t.setAttribute("aria-live", "polite"), t.setAttribute("aria-atomic", "true"), t.style.position = "absolute", t.style.left = "-10000px", t.style.width = "1px", t.style.height = "1px", t.style.overflow = "hidden", this.scrollbar.appendChild(t);
    const r = () => {
      const i = this.getScrollInfo();
      if (!i) return;
      const s = Math.round(i.progress * 100), o = 100, a = s;
      this.scrollbar.setAttribute("aria-valuenow", a.toString()), this.scrollbar.setAttribute("aria-valuemin", "0"), this.scrollbar.setAttribute("aria-valuemax", o.toString()), t.textContent = `Scrolled ${s}% ${e}`, this.scrollbar.setAttribute("aria-valuetext", `${s}% scrolled`);
    };
    r();
    const n = Q(this.enhancedTimeline?.progress || w(0), r);
    $(this.content, "scroll", r, { passive: !0 }), $(this.scrollbar, "focus", () => {
      this.scrollbar.setAttribute("aria-expanded", "true"), this.scrollbarOpacity.value = 1;
    }), $(this.scrollbar, "blur", () => {
      this.scrollbar.setAttribute("aria-expanded", "false");
    }), this._unsubscribeAccessibility = () => {
      n?.(), Mn(this.content, "scroll", r), Mn(this.scrollbar, "keydown", () => {
      }), Mn(this.scrollbar, "focus", () => {
      }), Mn(this.scrollbar, "blur", () => {
      });
    };
  }
  initializeTheming() {
    this.themeManager = new zg(this.scrollbar);
  }
  setTheme(e) {
    return this.themeManager?.setTheme(e), this;
  }
  updateTheme(e) {
    return this.themeManager?.updateTheme(e), this;
  }
  getTheme() {
    return this.themeManager?.getCurrentTheme();
  }
  scrollTo(e, t = !0) {
    this.enhancedTimeline?.scrollTo(e, t);
  }
  scrollBy(e, t = !0) {
    this.enhancedTimeline?.scrollBy(e, t);
  }
  getScrollInfo() {
    return this.enhancedTimeline?.getScrollInfo();
  }
  destroy() {
    this._thumbSyncCleanup?.(), this._thumbSyncCleanup = void 0, this.spatialAnchor?.forEach((e) => {
      e && typeof e[Symbol.dispose] == "function" && e[Symbol.dispose]();
    }), this._pointerAnchorCleanup?.(), this.responsiveConfig?.destroy(), this._unsubscribeAutoHide?.(), this.gestureHandler?.destroy(), this._unsubscribeAccessibility?.(), this.themeManager?.destroy(), jr(this.content, ["scroll"]), jr(this.scrollbar, [
      "mouseenter",
      "mouseleave",
      "focus",
      "keydown"
    ]);
  }
}, m2 = (e) => Wh(e, "badge-check", "badge"), v2 = (e) => Dn(e, (t) => (parseFloat(t) || 0)?.toLocaleString?.("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 1
})), cd = (e, t) => {
  const r = t ? new Lf(t) : null, n = hd(e);
  return y([n, r?.width || w(100)], () => {
    const i = r?.width.value || 100;
    return n.value * i;
  });
}, y2 = (e, t) => {
  const r = cd(e, t);
  return new If(), y([r], () => `translateX(${r.value}px)`);
}, g2 = (e) => {
  const [t, r, n] = an(e);
  if (e?.type == "number" || e?.type == "range") return (t - r) / (n - r);
  if (e?.type == "checkbox") return t ? 1 : 0;
  if (e?.type == "radio") {
    const i = [...e?.parentNode?.querySelectorAll?.('input[type="radio"]')], s = i?.length;
    return i.indexOf(e) / (s - 1);
  }
  return t;
}, ud = (e, t, r) => {
  const n = (t?.[0]?.value || 0) / (r?.offsetWidth || 1), [i, s, o] = an(e);
  return e?.type == "checkbox" ? Math.sign(t?.[0]?.value) : e?.type == "range" || e?.type == "number" ? n * (o - s) : e?.type == "radio" ? Math.round(n * o) : n;
}, fd = (e, t) => {
  if (e?.type == "number" || e?.type == "range") return t;
  if (e?.type == "checkbox") return t > 0.5;
  if (e?.type == "radio") {
    const r = [...e?.parentNode?.querySelectorAll?.('input[type="radio"]')].length;
    return Math.max(Math.min(Math.round(t), r), 0);
  }
}, Ig = (e, t, r) => {
  const n = t / (r?.offsetWidth || 1), [i, s, o] = an(e), a = n * (o - s) + s;
  return fd(e, a);
}, Lg = (e, t) => {
  const r = an(e);
  return fd(e, r?.[0] + t);
}, dd = (e, t) => {
  const [r, n, i] = an(e);
  if (e?.type == "number" || e?.type == "range")
    t != e.valueAsNumber && (e.valueAsNumber = t, e?.dispatchEvent?.(new Event("change", { bubbles: !0 })));
  else if (e?.type == "checkbox") dr(e, t > 0.5);
  else if (e?.type == "radio") {
    const s = [...e?.parentNode?.querySelectorAll?.('input[type="radio"]')];
    t != 0 && dr(s[Math.max(Math.min(Math.round(t), i), n)], t);
  }
}, Dg = (e, t) => dd(e, Lg(e, t)), Fg = (e, t, r) => dd(e, Ig(e, t, r)), Hg = (e, t, r) => {
  Dg(e, ud(e, t, r));
  try {
    t[0].value = 0, t[1].value = 0;
  } catch {
  }
  return [0, 0];
}, an = (e) => {
  if ((e?.type == "number" || e?.type == "range") && e?.valueAsNumber != null) return [
    e?.valueAsNumber || 0,
    parseFloat(e?.min || 0),
    parseFloat(e?.max || 0)
  ];
  if (e?.type == "checkbox") return [
    e?.checked ? 1 : 0,
    0,
    1
  ];
  if (e?.type == "radio") {
    const t = [...e?.parentNode?.querySelectorAll?.('input[type="radio"]')], r = t?.length;
    return [
      t?.indexOf?.(e) ?? -1,
      0,
      r - 1
    ];
  }
  return [
    0,
    0,
    0
  ];
}, jg = (e, t, r) => (e - t) / (r - t), Ic = (e) => jg(...an(e)), hd = (e) => {
  const t = w(Ic(e));
  return Du?.(e, (n) => {
    t.value = Ic(n?.target ?? e);
  }), t;
}, b2 = (e, t, r) => {
  const n = { id: -1 }, i = () => {
    try {
      a[0].value = 0, a[1].value = 0;
    } catch {
    }
    return [0, 0];
  }, s = (p) => {
    const f = cl((v) => {
      e?.setPointerCapture?.(n.id = v?.pointerId), e?.setAttribute?.("data-dragging", "true"), i(), p?.(v, e);
    }, e), h = $(t, "pointerdown", f), m = $(e, "pointerdown", f);
    return o.push(h, m), h;
  }, o = [$(t, "click", (p) => {
    (r?.type == "checkbox" || r?.type == "radio") && dr(r, r?.checked, p);
  }), $(t, "pointerdown", (p) => {
    p?.target?.matches?.(".ui-thumb") || p?.target?.closest?.(".ui-thumb") || (p?.target == (t?.element ?? t) || t.contains(p?.target)) && Fg(r, p?.layerX || 0, t);
  })], a = [w(0), w(0)], l = y([a[0]], () => `translateX(${a[0].value}px)`);
  cd(r, t), at.bindTransform(e, l), at.bindTransform(t, l);
  const c = y([a[0]], (p) => ud(r, a, t)), u = hd(r);
  C?.(t, "--relate", c, D), C?.(t, "--value", u, D);
  const d = ul(s, (p) => {
    e?.removeAttribute?.("data-dragging"), n.id >= 0 && (e?.releasePointerCapture?.(n.id), n.id = -1), Hg(r, p, t);
  }, a, i);
  return () => {
    o.forEach((p) => p?.()), d?.dispose?.();
  };
}, Wg = class {
  storageKey;
  templates = [];
  defaultTemplates;
  constructor(e = {}) {
    this.storageKey = e.storageKey || "rs-prompt-templates", this.defaultTemplates = e.defaultTemplates || this.getDefaultTemplates(), this.loadTemplates();
  }
  getAllTemplates() {
    return [...this.templates];
  }
  getTemplateById(e) {
    return this.templates.find((t) => t.id === e);
  }
  addTemplate(e) {
    const t = {
      ...e,
      id: this.generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      usageCount: 0
    };
    return this.templates.push(t), this.saveTemplates(), t;
  }
  updateTemplate(e, t) {
    const r = this.templates.findIndex((n) => n.id === e);
    return r === -1 ? !1 : (this.templates[r] = {
      ...this.templates[r],
      ...t,
      updatedAt: Date.now()
    }, this.saveTemplates(), !0);
  }
  removeTemplate(e) {
    const t = this.templates.findIndex((r) => r.id === e);
    return t === -1 ? !1 : (this.templates.splice(t, 1), this.saveTemplates(), !0);
  }
  incrementUsageCount(e) {
    const t = this.templates.find((r) => r.id === e);
    t && (t.usageCount = (t.usageCount || 0) + 1, this.saveTemplates());
  }
  searchTemplates(e) {
    const t = e.toLowerCase();
    return this.templates.filter((r) => r.name.toLowerCase().includes(t) || r.prompt.toLowerCase().includes(t) || r.tags?.some((n) => n.toLowerCase().includes(t)));
  }
  getTemplatesByCategory(e) {
    return this.templates.filter((t) => t.category === e);
  }
  getMostUsedTemplates(e = 5) {
    return this.templates.sort((t, r) => (r.usageCount || 0) - (t.usageCount || 0)).slice(0, e);
  }
  exportTemplates() {
    return JSON.stringify(this.templates, null, 2);
  }
  importTemplates(e) {
    try {
      const t = JSON.parse(e);
      if (!Array.isArray(t)) throw new Error("Invalid template data: not an array");
      for (const n of t) if (!n.name || !n.prompt) throw new Error("Invalid template: missing name or prompt");
      const r = t.map((n) => ({
        ...n,
        id: this.generateId(),
        createdAt: n.createdAt || Date.now(),
        updatedAt: Date.now()
      }));
      return this.templates.push(...r), this.saveTemplates(), !0;
    } catch (t) {
      return console.error("Failed to import templates:", t), !1;
    }
  }
  resetToDefaults() {
    this.templates = this.defaultTemplates.map((e) => ({
      ...e,
      id: this.generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      usageCount: 0
    })), this.saveTemplates();
  }
  createTemplateEditor(e, t) {
    const r = Ee`<div class="template-editor-modal">
      <div class="modal-overlay">
        <div class="modal-content">
          <div class="modal-header">
            <h3>Prompt Templates</h3>
          </div>

          <div class="template-list">
            ${this.templates.map((n, i) => Ee`<div class="template-item">
                <div class="template-header">
                  <input type="text" class="template-name" value="${n.name}" data-index="${i}" placeholder="Template name">
                  <button class="btn small remove-template" data-index="${i}" title="Remove template">✕</button>
                </div>
                <textarea class="template-prompt" data-index="${i}" placeholder="Enter your prompt template...">${n.prompt}</textarea>
                <div class="template-meta">
                  ${n.usageCount ? Ee`<span class="usage-count">Used ${n.usageCount} times</span>` : ""}
                  ${n.category ? Ee`<span class="category">${n.category}</span>` : ""}
                </div>
              </div>`)}
          </div>

          <div class="modal-actions">
            <button class="btn" data-action="add-template">Add Template</button>
            <button class="btn" data-action="reset-defaults">Reset to Defaults</button>
            <button class="btn primary" data-action="save-templates">Save Changes</button>
            <button class="btn" data-action="close-editor">Close</button>
          </div>
        </div>
      </div>
    </div>`;
    r.addEventListener("click", (n) => {
      const i = n.target, s = i.getAttribute("data-action"), o = i.getAttribute("data-index");
      if (s === "add-template")
        this.addTemplate({
          name: "New Template",
          prompt: "Enter your prompt template here...",
          category: "Custom"
        }), r.remove(), this.createTemplateEditor(e, t);
      else if (s === "reset-defaults")
        confirm("Are you sure you want to reset all templates to defaults? This will remove all custom templates.") && (this.resetToDefaults(), r.remove(), this.createTemplateEditor(e, t));
      else if (s === "save-templates") {
        const a = r.querySelectorAll(".template-name"), l = r.querySelectorAll(".template-prompt");
        this.templates = Array.from(a).map((c, u) => {
          const d = parseInt(c.getAttribute("data-index") || "0");
          return {
            ...this.templates[d],
            name: c.value.trim() || "Untitled Template",
            prompt: l[u].value.trim() || "Enter your prompt...",
            updatedAt: Date.now()
          };
        }), this.saveTemplates(), r.remove(), t?.();
      } else if (s === "close-editor") r.remove();
      else if (i.classList.contains("remove-template") && o !== null) {
        const a = parseInt(o), l = this.templates[a];
        confirm(`Remove template "${l.name}"?`) && (this.removeTemplate(l.id), r.remove(), this.createTemplateEditor(e, t));
      }
    }), e.append(r);
  }
  createTemplateSelect(e) {
    const t = document.createElement("select");
    t.className = "template-select";
    const r = document.createElement("option");
    return r.value = "", r.textContent = "Select Template...", t.append(r), this.templates.forEach((n) => {
      const i = document.createElement("option");
      i.value = n.prompt, i.textContent = n.name, n.category && (i.textContent += ` (${n.category})`), t.append(i);
    }), e && (t.value = e), t;
  }
  getDefaultTemplates() {
    return [].map((e) => ({
      ...e,
      id: this.generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      usageCount: 0
    }));
  }
  generateId() {
    return `template_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  loadTemplates() {
    try {
      const e = localStorage.getItem(this.storageKey);
      if (e) {
        const t = JSON.parse(e);
        this.templates = t.map((r) => ({
          ...r,
          id: r.id || this.generateId(),
          createdAt: r.createdAt || Date.now(),
          updatedAt: r.updatedAt || Date.now(),
          usageCount: r.usageCount || 0
        }));
      } else this.resetToDefaults();
    } catch (e) {
      console.warn("Failed to load templates from storage:", e), this.resetToDefaults();
    }
  }
  saveTemplates() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.templates));
    } catch (e) {
      console.warn("Failed to save templates to storage:", e);
    }
  }
};
function w2(e) {
  return new Wg(e);
}
var x2 = () => {
  const e = mr("battery-charging"), t = navigator.getBattery?.(), r = /* @__PURE__ */ new Map([
    [0, "battery-warning"],
    [25, "battery"],
    [50, "battery-low"],
    [75, "battery-medium"],
    [100, "battery-full"]
  ]), n = (s = 1) => r.get(Math.max(Math.min(Math.round(s * 4) * 25, 100), 0)) || "battery", i = () => {
    let s = "battery-charging";
    t ? t?.then?.((o) => {
      o.charging ? s = "battery-charging" : s = n(o.level) || "battery", e.value = s;
    })?.catch?.(console.warn.bind(console)) : e.value = s;
  };
  return i(), ms(i, 1e3), t?.then?.((s) => {
    $(s, "chargingchange", i), $(s, "levelchange", i), i();
  }), e;
}, S2 = () => {
  const e = mr("00:00:00"), t = () => e.value = (/* @__PURE__ */ new Date()).toLocaleTimeString(navigator.language, {
    hour12: !1,
    timeStyle: "short"
  });
  return ms(t, 15e3), document.addEventListener("DOMContentLoaded", t, { once: !0 }), e;
}, k2 = () => {
  const e = mr("wifi-off"), t = () => e.value = r[navigator.onLine ? navigator?.connection?.effectiveType || "4g" : "offline"], r = {
    offline: "wifi-off",
    "4g": "wifi",
    "3g": "wifi-high",
    "2g": "wifi-low",
    "slow-2g": "wifi-zero"
  };
  return $(navigator.connection, "change", t), ms(t, 1e3), t?.(), e;
}, Bg = {
  "bottom-start": [
    "top-start",
    "bottom-end",
    "top-end"
  ],
  "bottom-end": [
    "top-end",
    "bottom-start",
    "top-start"
  ],
  "top-start": [
    "bottom-start",
    "top-end",
    "bottom-end"
  ],
  "top-end": [
    "bottom-end",
    "top-start",
    "bottom-start"
  ],
  "right-start": [
    "left-start",
    "right-end",
    "left-end"
  ],
  "right-end": [
    "left-end",
    "right-start",
    "left-start"
  ],
  "left-start": [
    "right-start",
    "left-end",
    "right-end"
  ],
  "left-end": [
    "right-end",
    "left-start",
    "right-start"
  ]
}, Ug = (e) => e.type === "element" ? e.rect : {
  left: e.x,
  top: e.y,
  right: e.x,
  bottom: e.y,
  width: 0,
  height: 0
}, Lc = (e, t, r, n) => {
  switch (r) {
    case "bottom-start":
      return {
        left: e.left,
        top: e.bottom + n
      };
    case "bottom-end":
      return {
        left: e.right - t.width,
        top: e.bottom + n
      };
    case "top-start":
      return {
        left: e.left,
        top: e.top - t.height - n
      };
    case "top-end":
      return {
        left: e.right - t.width,
        top: e.top - t.height - n
      };
    case "right-start":
      return {
        left: e.right + n,
        top: e.top
      };
    case "right-end":
      return {
        left: e.right + n,
        top: e.bottom - t.height
      };
    case "left-start":
      return {
        left: e.left - t.width - n,
        top: e.top
      };
    case "left-end":
      return {
        left: e.left - t.width - n,
        top: e.bottom - t.height
      };
  }
}, Vg = (e, t, r, n) => {
  const i = r.left + n, s = r.top + n, o = r.right - n, a = r.bottom - n;
  return Math.max(0, i - e.left) + Math.max(0, s - e.top) + Math.max(0, e.left + t.width - o) + Math.max(0, e.top + t.height - a);
}, qg = (e, t, r, n) => {
  const i = r.left + n, s = r.top + n, o = Math.max(i, r.right - n - t.width), a = Math.max(s, r.bottom - n - t.height);
  return {
    left: Math.min(Math.max(e.left, i), o),
    top: Math.min(Math.max(e.top, s), a)
  };
}, Xg = ({ origin: e, overlay: t, viewport: r, placement: n = "bottom-start", fallbacks: i = Bg[n], gap: s = 4, margin: o = 8 }) => {
  const a = Ug(e), l = Array.from(/* @__PURE__ */ new Set([n, ...i]));
  let c = null;
  for (const d of l) {
    const p = Lc(a, t, d, s), f = Vg(p, t, r, o);
    if (f === 0) return {
      ...p,
      placement: d,
      clamped: !1
    };
    (!c || f < c.overflow) && (c = {
      placement: d,
      position: p,
      overflow: f
    });
  }
  const u = c ?? {
    placement: n,
    position: Lc(a, t, n, s),
    overflow: 0
  };
  return {
    ...qg(u.position, t, r, o),
    placement: u.placement,
    clamped: u.overflow > 0
  };
}, Yg = 0, Jg = (e) => ({
  left: e.left,
  top: e.top,
  right: e.right,
  bottom: e.bottom,
  width: e.width,
  height: e.height
}), Gg = (e) => e.type === "point" ? e : {
  type: "element",
  rect: Jg(e.element.getBoundingClientRect())
}, Kg = () => {
  try {
    return typeof CSS < "u" && (CSS.supports("position-anchor: --fest-placement") || CSS.supports("anchor-name: --fest-placement")) && CSS.supports("position-try-fallbacks: flip-inline");
  } catch {
    return !1;
  }
}, Qg = (e) => {
  switch (e) {
    case "bottom-start":
      return "bottom span-right";
    case "bottom-end":
      return "bottom span-left";
    case "top-start":
      return "top span-right";
    case "top-end":
      return "top span-left";
    case "right-start":
      return "right span-bottom";
    case "right-end":
      return "right span-top";
    case "left-start":
      return "left span-bottom";
    case "left-end":
      return "left span-top";
  }
}, Bo = (e, t) => new Map(t.map((r) => [r, e.style.getPropertyValue(r)])), Uo = (e, t) => {
  for (const [r, n] of t) n ? e.style.setProperty(r, n) : e.style.removeProperty(r);
}, E2 = (e, { origin: t, placement: r = "bottom-start", fallbacks: n, gap: i, margin: s, viewport: o, strategy: a = "auto" }) => {
  const l = t.type === "element" && a !== "js" && Kg();
  let c = !1;
  if (l) {
    const p = t.element, f = `--fest-placement-${++Yg}`, h = Bo(p, ["anchor-name"]), m = Bo(e, [
      "left",
      "top",
      "position-anchor",
      "position-area",
      "position-try-fallbacks"
    ]), v = p.style.getPropertyValue("anchor-name").trim();
    return p.style.setProperty("anchor-name", [v, f].filter(Boolean).join(" ")), e.style.removeProperty("left"), e.style.removeProperty("top"), e.style.setProperty("position-anchor", f), e.style.setProperty("position-area", Qg(r)), e.style.setProperty("position-try-fallbacks", "flip-inline, flip-block"), {
      strategy: "css-anchor",
      update: () => null,
      dispose: () => {
        c || (c = !0, Uo(p, h), Uo(e, m));
      }
    };
  }
  const u = Bo(e, ["left", "top"]), d = () => {
    const p = e.getBoundingClientRect(), f = Xg({
      origin: Gg(t),
      overlay: {
        width: p.width,
        height: p.height
      },
      viewport: o ?? ip(),
      placement: r,
      fallbacks: n,
      gap: i,
      margin: s
    });
    return e.style.setProperty("left", `${f.left}px`), e.style.setProperty("top", `${f.top}px`), f;
  };
  return d(), {
    strategy: "js",
    update: d,
    dispose: () => {
      c || (c = !0, Uo(e, u));
    }
  };
}, Zg = (e) => hasSchedulerYield() ? afterYield(e) : queueMicrotask(e), P2 = () => {
  const e = document.createElement("canvas"), t = document.createElement("div");
  e.width = 1, e.height = 1, e.classList.add("u2-renderer"), e.classList.add("u2-implement"), t.classList.add("u2-fallback"), t.classList.add("u2-renderer"), t.style.inlineSize = "stretch", t.style.blockSize = "stretch", t.style.contain = "layout paint", t.style.containIntrinsicInlineSize = "1px", t.style.containIntrinsicBlockSize = "1px", t.style.maxInlineSize = "min(100cqi, 100dvi)", t.style.maxBlockSize = "min(100cqb, 100dvb)", t.style.pointerEvents = "auto", e.style.inlineSize = "stretch", e.style.blockSize = "stretch", e.style.objectFit = "contain", e.style.objectPosition = "center", e.style.imageRendering = "auto", e.style.imageRendering = "optimizeQuality", e.style.imageRendering = "smooth", e.style.imageRendering = "high-quality", e.style.contain = "layout paint", e.style.containIntrinsicInlineSize = "1px", e.style.containIntrinsicBlockSize = "1px", e.style.maxInlineSize = "min(100cqi, 100dvi)", e.style.maxBlockSize = "min(100cqb, 100dvb)", e.style.pointerEvents = "auto", e.layoutsubtree = !0, e.setAttribute("layoutsubtree", "true");
  const r = e?.getContext?.("2d");
  if (!r || r?.drawElement == null && r?.drawElementImage == null) return t;
  const n = r?.drawElementImage != null ? r?.drawElementImage?.bind?.(r) : r?.drawElement?.bind?.(r);
  if (n == null) return t;
  const i = (l) => {
    const c = l ?? e.children?.[0];
    if (c != null)
      try {
        r.setHitTestRegions([{
          element: c,
          rect: {
            x: 0,
            y: 0,
            width: c?.offsetWidth * devicePixelRatio,
            height: c?.offsetHeight * devicePixelRatio
          }
        }]);
      } catch (u) {
        console.warn(u);
      }
  }, s = Vh(), o = () => {
    const l = e.children?.[0];
    if (!(n == null || l == null || !e.checkVisibility() || e.dataset.dragging != null || e.closest?.("[data-dragging]") != null)) {
      r.reset(), r.save(), r.scale(devicePixelRatio || 1, devicePixelRatio || 1);
      try {
        n(l, 0, 0, e.width / devicePixelRatio, e.height / devicePixelRatio);
      } catch (c) {
        console.warn(c);
      }
      i(), r.restore();
    }
  }, a = new ResizeObserver((l) => {
    const c = l.find((p) => p.target === e), u = Math.min(c?.devicePixelContentBoxSize?.[0]?.inlineSize || e.width, (e?.offsetParent || document.documentElement)?.clientWidth * devicePixelRatio), d = Math.min(c?.devicePixelContentBoxSize?.[0]?.blockSize || e.height, (e?.offsetParent || document.documentElement)?.clientHeight * devicePixelRatio);
    u != e.width && (e.width = u), d != e.height && (e.height = d), (u != e.width || d != e.height) && s(o);
  });
  return Zg?.(() => {
    a.observe(e, {
      box: ["device-pixel-content-box"],
      fireOnEveryPaint: !0
    });
  }), (async () => {
    for (; ; )
      await new Promise((l) => requestAnimationFrame(l)), e.checkVisibility() && e.dataset.dragging == null && e.closest?.("[data-dragging]") == null && o();
  })(), e;
}, He = (e, t = 100) => typeof globalThis.requestIdleCallback == "function" ? globalThis.requestIdleCallback(e, { timeout: t }) : setTimeout(() => e({
  didTimeout: !1,
  timeRemaining: () => 0
}), 0), M2 = "electronBridge";
function e0(e) {
  if (typeof e != "string") return null;
  let t = e.trim().toLowerCase();
  if (t === "transparent") return 0;
  if (t.startsWith("#")) {
    const i = t;
    if (i.length === 4 || i.length === 7) return 1;
    if (i.length === 5) {
      const s = i[4], o = s + s;
      return Mi(parseInt(o, 16) / 255, 0, 1);
    }
    if (i.length === 9) {
      const s = i.slice(7, 9);
      return Mi(parseInt(s, 16) / 255, 0, 1);
    }
    return null;
  }
  const r = t.match(/^([a-z-]+)\((.*)\)$/i);
  if (!r) return null;
  r[1];
  const n = r[2].trim();
  {
    const i = n.lastIndexOf("/");
    if (i !== -1) {
      const s = Dc(n.slice(i + 1).trim());
      return s != null ? Mi(s, 0, 1) : null;
    }
  }
  if (n.includes(",")) {
    const i = n.split(",").map((s) => s.trim());
    if (i.length >= 4) {
      const s = Dc(i[3]);
      return s != null ? Mi(s, 0, 1) : null;
    }
    return 1;
  }
  return 1;
}
function Dc(e) {
  if (!e) return null;
  if (e.endsWith("%")) {
    const r = parseFloat(e);
    return Number.isNaN(r) ? null : r / 100;
  }
  const t = parseFloat(e);
  return Number.isNaN(t) ? null : t;
}
function Mi(e, t, r) {
  return Math.min(r, Math.max(t, e));
}
var Qr = (e) => !e || e == null ? 0 : (e0?.(e) || 0) > 0.1, vl = (e, t = 1e3, ...r) => {
  He(async () => {
    if (!(!e || typeof e != "function"))
      for (; ; )
        await Promise.try(e, ...r), await new Promise((n) => setTimeout(n, t)), await new Promise((n) => He(n, 100)), await new Promise((n) => requestAnimationFrame(n));
  }, 1e3);
}, t0 = () => {
  if (typeof document > "u") return null;
  try {
    const e = document.querySelectorAll("[data-shell]");
    for (const t of e) {
      const r = t.shadowRoot;
      if (!r) continue;
      const n = r.querySelector(".app-shell__nav, .app-shell__toolbar");
      if (!n) continue;
      const i = getComputedStyle(n).backgroundColor;
      if (Qr(i)) return i;
    }
  } catch {
  }
  return null;
}, r0 = () => {
  if (typeof document > "u" || !globalThis.matchMedia?.("(display-mode: window-controls-overlay)")?.matches) return null;
  const e = document.createElement("div");
  e.setAttribute("data-wco-theme-probe", "true"), e.style.cssText = [
    "position:fixed",
    "visibility:hidden",
    "pointer-events:none",
    "z-index:-2147483648",
    "left:env(titlebar-area-x,0px)",
    "top:env(titlebar-area-y,0px)",
    "width:env(titlebar-area-width,0px)",
    "height:env(titlebar-area-height,0px)"
  ].join(";"), document.documentElement.appendChild(e);
  try {
    const t = e.getBoundingClientRect();
    if (t.width < 1 || t.height < 1) return null;
    const r = Math.floor(t.left + Math.min(40, t.width * 0.2)), n = Math.floor(t.top + t.height * 0.5), i = ns(r, n);
    return Qr(i) ? i : null;
  } finally {
    e.remove();
  }
}, ns = (e, t, r = null) => {
  const n = Array.from(document.elementsFromPoint(e, t))?.filter?.((i) => i instanceof HTMLElement && i != r && (i?.dataset?.alpha != null ? parseFloat(i?.dataset?.alpha) > 0.01 : !0) && i?.checkVisibility?.({
    contentVisibilityAuto: !0,
    opacityProperty: !0,
    visibilityProperty: !0
  }) && i?.matches?.(":not([data-hidden])") && i?.style?.getPropertyValue("display") != "none").map((i) => {
    const s = getComputedStyle?.(i);
    return {
      element: i,
      zIndex: parseInt(s?.zIndex || "0", 10) || 0,
      color: s?.backgroundColor || "transparent"
    };
  }).sort((i, s) => Math.sign(s.zIndex - i.zIndex)).filter(({ color: i }) => Qr(i));
  return n?.[0]?.element instanceof HTMLElement && n?.[0]?.color || "transparent";
}, Da = (e) => {
  const t = e?.getBoundingClientRect();
  if (t) {
    const r = 0.5 * (Zh?.() || 1), n = [(t.left + t.right) * r, (t.top + t.bottom) * r];
    return ns(...n, e);
  }
}, pd = (e = document.documentElement) => {
  let t = e?.querySelector?.("meta[data-theme-color]") ?? e?.querySelector?.('meta[name="theme-color"]');
  !t && e == document.documentElement && (t = document.createElement("meta"), t.setAttribute("name", "theme-color"), t.setAttribute("data-theme-color", ""), t.setAttribute("content", "transparent"), document.head.appendChild(t));
  try {
    const o = !!globalThis?.__CWSP_NATIVE_THEME_COLOR_OWNED__, a = document.querySelector("ui-window[native-mode]:not([minimized])") || document.querySelector("ui-window[data-desk-max]:not([minimized]), ui-window[maximized]:not([minimized]), ui-window[data-mobile-max]:not([minimized])");
    if (o || a) {
      if (o) return;
      if (a?.shadowRoot && e == document.documentElement) {
        const l = a.shadowRoot.querySelector(".title-handler"), c = l && getComputedStyle(l).getPropertyValue("--ui-win-titlebar-bg").trim() || getComputedStyle(a).getPropertyValue("--ui-win-titlebar-bg").trim() || getComputedStyle(document.documentElement).getPropertyValue("--color-surface-container").trim(), u = l ? getComputedStyle(l).backgroundColor : "", d = (u && Qr(u) ? u : null) || (c && Qr(c) ? c : null);
        if (d) {
          const p = String(d).toLowerCase();
          !/#007acc\b/.test(p) && !/rgba?\(\s*0\s*,\s*122\s*,\s*204/.test(p) && t?.setAttribute?.("content", d);
          return;
        }
      }
      return;
    }
  } catch {
  }
  const r = t0(), n = r ? null : r0(), i = !r && !n ? (() => {
    try {
      const o = getComputedStyle(document.documentElement).getPropertyValue("--color-surface-container").trim();
      return o && Qr(o) ? o : null;
    } catch {
      return null;
    }
  })() : null, s = r || n || i;
  s && s !== "transparent" && (t || window?.electronBridge) && e == document.documentElement && t?.setAttribute?.("content", s);
}, Fa = (e = document.documentElement) => {
  e.querySelectorAll("body, body > *, body > * > *").forEach((t) => {
    t && Da(t);
  });
}, n0 = (e = document.documentElement) => {
  const t = "__LURE_DYNAMIC_THEME_STARTED__";
  if (globalThis?.[t]) return;
  globalThis[t] = !0, matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ({}) => Fa(e));
  const r = () => {
    pd(e), Fa(e);
  };
  $(e, "u2-appear", () => He(r, 100)), $(e, "u2-hidden", () => He(r, 100)), $(e, "u2-theme-change", () => He(r, 100)), $(window, "load", () => He(r, 100)), $(document, "visibilitychange", () => He(r, 100)), vl(r, 500);
}, _2 = (e, t, r = document.documentElement, n = 500) => {
  const i = ns(e, t, r), s = we(i), o = () => {
    const a = ns(e, t, r);
    s.value = a;
  };
  return $(r, "u2-appear", () => He(o, 100)), $(r, "u2-hidden", () => He(o, 100)), $(r, "u2-theme-change", () => He(o, 100)), $(window, "load", () => He(o, 100)), $(document, "visibilitychange", () => He(o, 100)), vl(o, n), s;
}, A2 = (e, t = document.documentElement, r = 500) => {
  const n = Da(e), i = we(n), s = () => {
    const o = Da(e);
    i.value = o;
  };
  return $(t, "u2-appear", () => He(s, 100)), $(t, "u2-hidden", () => He(s, 100)), $(t, "u2-theme-change", () => He(s, 100)), $(window, "load", () => He(s, 100)), $(document, "visibilitychange", () => He(s, 100)), vl(s, r), i;
}, i0 = async () => {
  pd(), Fa();
}, s0 = () => {
  typeof document > "u" || globalThis?.__LURE_AUTO_THEME_ENGINE__ === !0 && (requestAnimationFrame(() => i0?.()), n0?.());
};
s0();
var md = (e, t) => {
  if (typeof e == "number") {
    if (t === 3) return {
      mode: "rgb",
      r: (e >> 8 & 15 | e >> 4 & 240) / 255,
      g: (e >> 4 & 15 | e & 240) / 255,
      b: (e & 15 | e << 4 & 240) / 255
    };
    if (t === 4) return {
      mode: "rgb",
      r: (e >> 12 & 15 | e >> 8 & 240) / 255,
      g: (e >> 8 & 15 | e >> 4 & 240) / 255,
      b: (e >> 4 & 15 | e & 240) / 255,
      alpha: (e & 15 | e << 4 & 240) / 255
    };
    if (t === 6) return {
      mode: "rgb",
      r: (e >> 16 & 255) / 255,
      g: (e >> 8 & 255) / 255,
      b: (e & 255) / 255
    };
    if (t === 8) return {
      mode: "rgb",
      r: (e >> 24 & 255) / 255,
      g: (e >> 16 & 255) / 255,
      b: (e >> 8 & 255) / 255,
      alpha: (e & 255) / 255
    };
  }
}, o0 = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, a0 = (e) => md(o0[e.toLowerCase()], 6), l0 = /^#?([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})$/i, c0 = (e) => {
  let t;
  return (t = e.match(l0)) ? md(parseInt(t[1], 16), t[1].length) : void 0;
}, Lt = "([+-]?\\d*\\.?\\d+(?:[eE][+-]?\\d+)?)", In = `${Lt}%`, yl = `(?:${Lt}%|${Lt})`, u0 = `(?:${Lt}%|${Lt}|none)`, f0 = `(?:${Lt}(deg|grad|rad|turn)|${Lt})`, sn = "\\s*,\\s*", T2 = new RegExp("^" + u0 + "$"), d0 = new RegExp(`^rgba?\\(\\s*${Lt}${sn}${Lt}${sn}${Lt}\\s*(?:,\\s*${yl}\\s*)?\\)$`), h0 = new RegExp(`^rgba?\\(\\s*${In}${sn}${In}${sn}${In}\\s*(?:,\\s*${yl}\\s*)?\\)$`), p0 = (e) => {
  let t = { mode: "rgb" }, r;
  if (r = e.match(d0))
    r[1] !== void 0 && (t.r = r[1] / 255), r[2] !== void 0 && (t.g = r[2] / 255), r[3] !== void 0 && (t.b = r[3] / 255);
  else if (r = e.match(h0))
    r[1] !== void 0 && (t.r = r[1] / 100), r[2] !== void 0 && (t.g = r[2] / 100), r[3] !== void 0 && (t.b = r[3] / 100);
  else return;
  return r[4] !== void 0 ? t.alpha = Math.max(0, Math.min(1, r[4] / 100)) : r[5] !== void 0 && (t.alpha = Math.max(0, Math.min(1, +r[5]))), t;
}, m0 = (e, t) => e === void 0 ? void 0 : typeof e != "object" ? bd(e) : e.mode !== void 0 ? e : t ? {
  ...e,
  mode: t
} : void 0, v0 = (e = "rgb") => (t) => (t = m0(t, e)) !== void 0 ? t.mode === e ? t : $t[t.mode][e] ? $t[t.mode][e](t) : e === "rgb" ? $t[t.mode].rgb(t) : $t.rgb[e]($t[t.mode].rgb(t)) : void 0, $t = {}, vd = {}, is = [], yd = {}, y0 = (e) => e, se = (e) => ($t[e.mode] = {
  ...$t[e.mode],
  ...e.toMode
}, Object.keys(e.fromMode || {}).forEach((t) => {
  $t[t] || ($t[t] = {}), $t[t][e.mode] = e.fromMode[t];
}), e.ranges || (e.ranges = {}), e.difference || (e.difference = {}), e.channels.forEach((t) => {
  if (e.ranges[t] === void 0 && (e.ranges[t] = [0, 1]), !e.interpolate[t]) throw new Error(`Missing interpolator for: ${t}`);
  typeof e.interpolate[t] == "function" && (e.interpolate[t] = { use: e.interpolate[t] }), e.interpolate[t].fixup || (e.interpolate[t].fixup = y0);
}), vd[e.mode] = e, (e.parse || []).forEach((t) => {
  b0(t, e.mode);
}), v0(e.mode)), g0 = (e) => vd[e], b0 = (e, t) => {
  if (typeof e == "string") {
    if (!t) throw new Error("'mode' required when 'parser' is a string");
    yd[e] = t;
  } else typeof e == "function" && is.indexOf(e) < 0 && is.push(e);
}, Ha = /[^\x00-\x7F]|[a-zA-Z_]/, w0 = /[^\x00-\x7F]|[-\w]/, T = {
  Function: "function",
  Ident: "ident",
  Number: "number",
  Percentage: "percentage",
  ParenClose: ")",
  None: "none",
  Hue: "hue",
  Alpha: "alpha"
}, U = 0;
function _i(e) {
  let t = e[U], r = e[U + 1];
  return t === "-" || t === "+" ? /\d/.test(r) || r === "." && /\d/.test(e[U + 2]) : t === "." ? /\d/.test(r) : /\d/.test(t);
}
function ja(e) {
  if (U >= e.length) return !1;
  let t = e[U];
  if (Ha.test(t)) return !0;
  if (t === "-") {
    if (e.length - U < 2) return !1;
    let r = e[U + 1];
    return !!(r === "-" || Ha.test(r));
  }
  return !1;
}
var x0 = {
  deg: 1,
  rad: 180 / Math.PI,
  grad: 0.9,
  turn: 360
};
function xn(e) {
  let t = "";
  if ((e[U] === "-" || e[U] === "+") && (t += e[U++]), t += Ai(e), e[U] === "." && /\d/.test(e[U + 1]) && (t += e[U++] + Ai(e)), (e[U] === "e" || e[U] === "E") && ((e[U + 1] === "-" || e[U + 1] === "+") && /\d/.test(e[U + 2]) ? t += e[U++] + e[U++] + Ai(e) : /\d/.test(e[U + 1]) && (t += e[U++] + Ai(e))), ja(e)) {
    let r = ss(e);
    return r === "deg" || r === "rad" || r === "turn" || r === "grad" ? {
      type: T.Hue,
      value: t * x0[r]
    } : void 0;
  }
  return e[U] === "%" ? (U++, {
    type: T.Percentage,
    value: +t
  }) : {
    type: T.Number,
    value: +t
  };
}
function Ai(e) {
  let t = "";
  for (; /\d/.test(e[U]); ) t += e[U++];
  return t;
}
function ss(e) {
  let t = "";
  for (; U < e.length && w0.test(e[U]); ) t += e[U++];
  return t;
}
function S0(e) {
  let t = ss(e);
  return e[U] === "(" ? (U++, {
    type: T.Function,
    value: t
  }) : t === "none" ? {
    type: T.None,
    value: void 0
  } : {
    type: T.Ident,
    value: t
  };
}
function k0(e = "") {
  let t = e.trim(), r = [], n;
  for (U = 0; U < t.length; ) {
    if (n = t[U++], n === `
` || n === "	" || n === " ") {
      for (; U < t.length && (t[U] === `
` || t[U] === "	" || t[U] === " "); ) U++;
      continue;
    }
    if (n === ",") return;
    if (n === ")") {
      r.push({ type: T.ParenClose });
      continue;
    }
    if (n === "+") {
      if (U--, _i(t)) {
        r.push(xn(t));
        continue;
      }
      return;
    }
    if (n === "-") {
      if (U--, _i(t)) {
        r.push(xn(t));
        continue;
      }
      if (ja(t)) {
        r.push({
          type: T.Ident,
          value: ss(t)
        });
        continue;
      }
      return;
    }
    if (n === ".") {
      if (U--, _i(t)) {
        r.push(xn(t));
        continue;
      }
      return;
    }
    if (n === "/") {
      for (; U < t.length && (t[U] === `
` || t[U] === "	" || t[U] === " "); ) U++;
      let i;
      if (_i(t) && (i = xn(t), i.type !== T.Hue)) {
        r.push({
          type: T.Alpha,
          value: i
        });
        continue;
      }
      if (ja(t) && ss(t) === "none") {
        r.push({
          type: T.Alpha,
          value: {
            type: T.None,
            value: void 0
          }
        });
        continue;
      }
      return;
    }
    if (/\d/.test(n)) {
      U--, r.push(xn(t));
      continue;
    }
    if (Ha.test(n)) {
      U--, r.push(S0(t));
      continue;
    }
    return;
  }
  return r;
}
function E0(e) {
  e._i = 0;
  let t = e[e._i++];
  if (!t || t.type !== T.Function || t.value !== "color" || (t = e[e._i++], t.type !== T.Ident)) return;
  const r = yd[t.value];
  if (!r) return;
  const n = { mode: r }, i = gd(e, !1);
  if (!i) return;
  const s = g0(r).channels;
  for (let o = 0, a, l; o < s.length; o++)
    a = i[o], l = s[o], a.type !== T.None && (n[l] = a.type === T.Number ? a.value : a.value / 100, l === "alpha" && (n[l] = Math.max(0, Math.min(1, n[l]))));
  return n;
}
function gd(e, t) {
  const r = [];
  let n;
  for (; e._i < e.length; ) {
    if (n = e[e._i++], n.type === T.None || n.type === T.Number || n.type === T.Alpha || n.type === T.Percentage || t && n.type === T.Hue) {
      r.push(n);
      continue;
    }
    if (n.type === T.ParenClose) {
      if (e._i < e.length) return;
      continue;
    }
    return;
  }
  if (!(r.length < 3 || r.length > 4)) {
    if (r.length === 4) {
      if (r[3].type !== T.Alpha) return;
      r[3] = r[3].value;
    }
    return r.length === 3 && r.push({
      type: T.None,
      value: void 0
    }), r.every((i) => i.type !== T.Alpha) ? r : void 0;
  }
}
function P0(e, t) {
  e._i = 0;
  let r = e[e._i++];
  if (!r || r.type !== T.Function) return;
  let n = gd(e, t);
  if (n)
    return n.unshift(r.value), n;
}
var bd = (e) => {
  if (typeof e != "string") return;
  const t = k0(e), r = t ? P0(t, !0) : void 0;
  let n, i = 0, s = is.length;
  for (; i < s; ) if ((n = is[i++](e, r)) !== void 0) return n;
  return t ? E0(t) : void 0;
};
function M0(e, t) {
  if (!t || t[0] !== "rgb" && t[0] !== "rgba") return;
  const r = { mode: "rgb" }, [, n, i, s, o] = t;
  if (!(n.type === T.Hue || i.type === T.Hue || s.type === T.Hue))
    return n.type !== T.None && (r.r = n.type === T.Number ? n.value / 255 : n.value / 100), i.type !== T.None && (r.g = i.type === T.Number ? i.value / 255 : i.value / 100), s.type !== T.None && (r.b = s.type === T.Number ? s.value / 255 : s.value / 100), o.type !== T.None && (r.alpha = Math.min(1, Math.max(0, o.type === T.Number ? o.value : o.value / 100))), r;
}
var _0 = (e) => e === "transparent" ? {
  mode: "rgb",
  r: 0,
  g: 0,
  b: 0,
  alpha: 0
} : void 0, A0 = (e, t, r) => e + r * (t - e), T0 = (e) => {
  let t = [];
  for (let r = 0; r < e.length - 1; r++) {
    let n = e[r], i = e[r + 1];
    n === void 0 && i === void 0 ? t.push(void 0) : n !== void 0 && i !== void 0 ? t.push([n, i]) : t.push(n !== void 0 ? [n, n] : [i, i]);
  }
  return t;
}, C0 = (e) => (t) => {
  let r = T0(t);
  return (n) => {
    let i = n * r.length, s = n >= 1 ? r.length - 1 : Math.max(Math.floor(i), 0), o = r[s];
    return o === void 0 ? void 0 : e(o[0], o[1], i - s);
  };
}, O = C0(A0), Ae = (e) => {
  let t = !1, r = e.map((n) => n !== void 0 ? (t = !0, n) : 1);
  return t ? r : e;
}, ln = {
  mode: "rgb",
  channels: [
    "r",
    "g",
    "b",
    "alpha"
  ],
  parse: [
    M0,
    c0,
    p0,
    a0,
    _0,
    "srgb"
  ],
  serialize: "srgb",
  interpolate: {
    r: O,
    g: O,
    b: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  gamut: !0,
  white: {
    r: 1,
    g: 1,
    b: 1
  },
  black: {
    r: 0,
    g: 0,
    b: 0
  }
}, Vo = (e = 0) => Math.pow(Math.abs(e), 563 / 256) * Math.sign(e), Fc = (e) => {
  let t = Vo(e.r), r = Vo(e.g), n = Vo(e.b), i = {
    mode: "xyz65",
    x: 0.5766690429101305 * t + 0.1855582379065463 * r + 0.1882286462349947 * n,
    y: 0.297344975250536 * t + 0.6273635662554661 * r + 0.0752914584939979 * n,
    z: 0.0270313613864123 * t + 0.0706888525358272 * r + 0.9913375368376386 * n
  };
  return e.alpha !== void 0 && (i.alpha = e.alpha), i;
}, qo = (e) => Math.pow(Math.abs(e), 256 / 563) * Math.sign(e), Hc = ({ x: e, y: t, z: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "a98",
    r: qo(e * 2.0415879038107465 - t * 0.5650069742788597 - 0.3447313507783297 * r),
    g: qo(e * -0.9692436362808798 + t * 1.8759675015077206 + 0.0415550574071756 * r),
    b: qo(e * 0.0134442806320312 - t * 0.1183623922310184 + 1.0151749943912058 * r)
  };
  return n !== void 0 && (i.alpha = n), i;
}, Xo = (e = 0) => {
  const t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * Math.pow((t + 0.055) / 1.055, 2.4);
}, cn = ({ r: e, g: t, b: r, alpha: n }) => {
  let i = {
    mode: "lrgb",
    r: Xo(e),
    g: Xo(t),
    b: Xo(r)
  };
  return n !== void 0 && (i.alpha = n), i;
}, Cr = (e) => {
  let { r: t, g: r, b: n, alpha: i } = cn(e), s = {
    mode: "xyz65",
    x: 0.4123907992659593 * t + 0.357584339383878 * r + 0.1804807884018343 * n,
    y: 0.2126390058715102 * t + 0.715168678767756 * r + 0.0721923153607337 * n,
    z: 0.0193308187155918 * t + 0.119194779794626 * r + 0.9505321522496607 * n
  };
  return i !== void 0 && (s.alpha = i), s;
}, Yo = (e = 0) => {
  const t = Math.abs(e);
  return t > 31308e-7 ? (Math.sign(e) || 1) * (1.055 * Math.pow(t, 1 / 2.4) - 0.055) : e * 12.92;
}, un = ({ r: e, g: t, b: r, alpha: n }, i = "rgb") => {
  let s = {
    mode: i,
    r: Yo(e),
    g: Yo(t),
    b: Yo(r)
  };
  return n !== void 0 && (s.alpha = n), s;
}, Rr = ({ x: e, y: t, z: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = un({
    r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * r,
    g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * r,
    b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * r
  });
  return n !== void 0 && (i.alpha = n), i;
}, R0 = {
  ...ln,
  mode: "a98",
  parse: ["a98-rgb"],
  serialize: "a98-rgb",
  fromMode: {
    rgb: (e) => Hc(Cr(e)),
    xyz65: Hc
  },
  toMode: {
    rgb: (e) => Rr(Fc(e)),
    xyz65: Fc
  }
}, je = (e) => (e = e % 360) < 0 ? e + 360 : e, O0 = (e, t) => e.map((r, n, i) => {
  if (r === void 0) return r;
  let s = je(r);
  return n === 0 || e[n - 1] === void 0 ? s : t(s - je(i[n - 1]));
}).reduce((r, n) => !r.length || n === void 0 || r[r.length - 1] === void 0 ? (r.push(n), r) : (r.push(n + r[r.length - 1]), r), []), Zt = (e) => O0(e, (t) => Math.abs(t) <= 180 ? t : t - 360 * Math.sign(t)), ze = [
  -0.14861,
  1.78277,
  -0.29227,
  -0.90649,
  1.97294,
  0
], z0 = Math.PI / 180, $0 = 180 / Math.PI, jc = ze[3] * ze[4], Wc = ze[1] * ze[4], Bc = ze[1] * ze[2] - ze[0] * ze[3], N0 = ({ r: e, g: t, b: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (Bc * r + e * jc - t * Wc) / (Bc + jc - Wc), s = r - i, o = (ze[4] * (t - i) - ze[2] * s) / ze[3], a = {
    mode: "cubehelix",
    l: i,
    s: i === 0 || i === 1 ? void 0 : Math.sqrt(s * s + o * o) / (ze[4] * i * (1 - i))
  };
  return a.s && (a.h = Math.atan2(o, s) * $0 - 120), n !== void 0 && (a.alpha = n), a;
}, I0 = ({ h: e, s: t, l: r, alpha: n }) => {
  let i = { mode: "rgb" };
  e = (e === void 0 ? 0 : e + 120) * z0, r === void 0 && (r = 0);
  let s = t === void 0 ? 0 : t * r * (1 - r), o = Math.cos(e), a = Math.sin(e);
  return i.r = r + s * (ze[0] * o + ze[1] * a), i.g = r + s * (ze[2] * o + ze[3] * a), i.b = r + s * (ze[4] * o + ze[5] * a), n !== void 0 && (i.alpha = n), i;
}, Es = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.s || !t.s) return 0;
  let r = je(e.h), n = je(t.h), i = Math.sin((n - r + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(e.s * t.s) * i;
}, L0 = (e, t) => {
  if (e.h === void 0 || t.h === void 0) return 0;
  let r = je(e.h), n = je(t.h);
  return Math.abs(n - r) > 180 ? r - (n - 360 * Math.sign(n - r)) : n - r;
}, Ps = (e, t) => {
  if (e.h === void 0 || t.h === void 0 || !e.c || !t.c) return 0;
  let r = je(e.h), n = je(t.h), i = Math.sin((n - r + 360) / 2 * Math.PI / 180);
  return 2 * Math.sqrt(e.c * t.c) * i;
}, er = (e) => {
  let t = e.reduce((n, i) => {
    if (i !== void 0) {
      let s = i * Math.PI / 180;
      n.sin += Math.sin(s), n.cos += Math.cos(s);
    }
    return n;
  }, {
    sin: 0,
    cos: 0
  }), r = Math.atan2(t.sin, t.cos) * 180 / Math.PI;
  return r < 0 ? 360 + r : r;
}, D0 = {
  mode: "cubehelix",
  channels: [
    "h",
    "s",
    "l",
    "alpha"
  ],
  parse: ["--cubehelix"],
  serialize: "--cubehelix",
  ranges: {
    h: [0, 360],
    s: [0, 4.614],
    l: [0, 1]
  },
  fromMode: { rgb: N0 },
  toMode: { rgb: I0 },
  interpolate: {
    h: {
      use: O,
      fixup: Zt
    },
    s: O,
    l: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  difference: { h: Es },
  average: { h: er }
}, hr = ({ l: e, a: t, b: r, alpha: n }, i = "lch") => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let s = Math.sqrt(t * t + r * r), o = {
    mode: i,
    l: e,
    c: s
  };
  return s && (o.h = je(Math.atan2(r, t) * 180 / Math.PI)), n !== void 0 && (o.alpha = n), o;
}, pr = ({ l: e, c: t, h: r, alpha: n }, i = "lab") => {
  r === void 0 && (r = 0);
  let s = {
    mode: i,
    l: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return n !== void 0 && (s.alpha = n), s;
}, wd = Math.pow(29, 3) / Math.pow(3, 3), xd = Math.pow(6, 3) / Math.pow(29, 3), Me = {
  X: 0.3457 / 0.3585,
  Y: 1,
  Z: 0.2958 / 0.3585
}, Zr = {
  X: 0.3127 / 0.329,
  Y: 1,
  Z: 0.3583 / 0.329
}, C2 = Math.pow(29, 3) / Math.pow(3, 3), R2 = Math.pow(6, 3) / Math.pow(29, 3), Jo = (e) => Math.pow(e, 3) > xd ? Math.pow(e, 3) : (116 * e - 16) / wd, Sd = ({ l: e, a: t, b: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (e + 16) / 116, s = t / 500 + i, o = i - r / 200, a = {
    mode: "xyz65",
    x: Jo(s) * Zr.X,
    y: Jo(i) * Zr.Y,
    z: Jo(o) * Zr.Z
  };
  return n !== void 0 && (a.alpha = n), a;
}, Ms = (e) => Rr(Sd(e)), Go = (e) => e > xd ? Math.cbrt(e) : (wd * e + 16) / 116, kd = ({ x: e, y: t, z: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Go(e / Zr.X), s = Go(t / Zr.Y), o = Go(r / Zr.Z), a = {
    mode: "lab65",
    l: 116 * s - 16,
    a: 500 * (i - s),
    b: 200 * (s - o)
  };
  return n !== void 0 && (a.alpha = n), a;
}, _s = (e) => {
  let t = kd(Cr(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, qn = 26 / 180 * Math.PI, os = Math.cos(qn), as = Math.sin(qn), Ed = 100 / Math.log(1.39), Wa = ({ l: e, c: t, h: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "lab65",
    l: (Math.exp(e * 1 / Ed) - 1) / 39e-4
  }, s = (Math.exp(0.0435 * t * 1 * 1) - 1) / 0.075, o = s * Math.cos(r / 180 * Math.PI - qn), a = s * Math.sin(r / 180 * Math.PI - qn);
  return i.a = o * os - a / 0.83 * as, i.b = o * as + a / 0.83 * os, n !== void 0 && (i.alpha = n), i;
}, Ba = ({ l: e, a: t, b: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = t * os + r * as, s = 0.83 * (r * os - t * as), o = Math.sqrt(i * i + s * s), a = {
    mode: "dlch",
    l: Ed / 1 * Math.log(1 + 39e-4 * e),
    c: Math.log(1 + 0.075 * o) / (0.0435 * 1 * 1)
  };
  return a.c && (a.h = je((Math.atan2(s, i) + qn) / Math.PI * 180)), n !== void 0 && (a.alpha = n), a;
}, Uc = (e) => Wa(hr(e, "dlch")), Vc = (e) => pr(Ba(e), "dlab"), F0 = {
  mode: "dlab",
  parse: ["--din99o-lab"],
  serialize: "--din99o-lab",
  toMode: {
    lab65: Uc,
    rgb: (e) => Ms(Uc(e))
  },
  fromMode: {
    lab65: Vc,
    rgb: (e) => Vc(_s(e))
  },
  channels: [
    "l",
    "a",
    "b",
    "alpha"
  ],
  ranges: {
    l: [0, 100],
    a: [-40.09, 45.501],
    b: [-40.469, 44.344]
  },
  interpolate: {
    l: O,
    a: O,
    b: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  }
}, H0 = {
  mode: "dlch",
  parse: ["--din99o-lch"],
  serialize: "--din99o-lch",
  toMode: {
    lab65: Wa,
    dlab: (e) => pr(e, "dlab"),
    rgb: (e) => Ms(Wa(e))
  },
  fromMode: {
    lab65: Ba,
    dlab: (e) => hr(e, "dlch"),
    rgb: (e) => Ba(_s(e))
  },
  channels: [
    "l",
    "c",
    "h",
    "alpha"
  ],
  ranges: {
    l: [0, 100],
    c: [0, 51.484],
    h: [0, 360]
  },
  interpolate: {
    l: O,
    c: O,
    h: {
      use: O,
      fixup: Zt
    },
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  difference: { h: Ps },
  average: { h: er }
};
function j0({ h: e, s: t, i: r, alpha: n }) {
  e = je(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.abs(e / 60 % 2 - 1), s;
  switch (Math.floor(e / 60)) {
    case 0:
      s = {
        r: r * (1 + t * (3 / (2 - i) - 1)),
        g: r * (1 + t * (3 * (1 - i) / (2 - i) - 1)),
        b: r * (1 - t)
      };
      break;
    case 1:
      s = {
        r: r * (1 + t * (3 * (1 - i) / (2 - i) - 1)),
        g: r * (1 + t * (3 / (2 - i) - 1)),
        b: r * (1 - t)
      };
      break;
    case 2:
      s = {
        r: r * (1 - t),
        g: r * (1 + t * (3 / (2 - i) - 1)),
        b: r * (1 + t * (3 * (1 - i) / (2 - i) - 1))
      };
      break;
    case 3:
      s = {
        r: r * (1 - t),
        g: r * (1 + t * (3 * (1 - i) / (2 - i) - 1)),
        b: r * (1 + t * (3 / (2 - i) - 1))
      };
      break;
    case 4:
      s = {
        r: r * (1 + t * (3 * (1 - i) / (2 - i) - 1)),
        g: r * (1 - t),
        b: r * (1 + t * (3 / (2 - i) - 1))
      };
      break;
    case 5:
      s = {
        r: r * (1 + t * (3 / (2 - i) - 1)),
        g: r * (1 - t),
        b: r * (1 + t * (3 * (1 - i) / (2 - i) - 1))
      };
      break;
    default:
      s = {
        r: r * (1 - t),
        g: r * (1 - t),
        b: r * (1 - t)
      };
  }
  return s.mode = "rgb", n !== void 0 && (s.alpha = n), s;
}
function W0({ r: e, g: t, b: r, alpha: n }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.max(e, t, r), s = Math.min(e, t, r), o = {
    mode: "hsi",
    s: e + t + r === 0 ? 0 : 1 - 3 * s / (e + t + r),
    i: (e + t + r) / 3
  };
  return i - s !== 0 && (o.h = (i === e ? (t - r) / (i - s) + (t < r) * 6 : i === t ? (r - e) / (i - s) + 2 : (e - t) / (i - s) + 4) * 60), n !== void 0 && (o.alpha = n), o;
}
var B0 = {
  mode: "hsi",
  toMode: { rgb: j0 },
  parse: ["--hsi"],
  serialize: "--hsi",
  fromMode: { rgb: W0 },
  channels: [
    "h",
    "s",
    "i",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  interpolate: {
    h: {
      use: O,
      fixup: Zt
    },
    s: O,
    i: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  difference: { h: Es },
  average: { h: er }
};
function U0({ h: e, s: t, l: r, alpha: n }) {
  e = je(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = r + t * (r < 0.5 ? r : 1 - r), s = i - (i - r) * 2 * Math.abs(e / 60 % 2 - 1), o;
  switch (Math.floor(e / 60)) {
    case 0:
      o = {
        r: i,
        g: s,
        b: 2 * r - i
      };
      break;
    case 1:
      o = {
        r: s,
        g: i,
        b: 2 * r - i
      };
      break;
    case 2:
      o = {
        r: 2 * r - i,
        g: i,
        b: s
      };
      break;
    case 3:
      o = {
        r: 2 * r - i,
        g: s,
        b: i
      };
      break;
    case 4:
      o = {
        r: s,
        g: 2 * r - i,
        b: i
      };
      break;
    case 5:
      o = {
        r: i,
        g: 2 * r - i,
        b: s
      };
      break;
    default:
      o = {
        r: 2 * r - i,
        g: 2 * r - i,
        b: 2 * r - i
      };
  }
  return o.mode = "rgb", n !== void 0 && (o.alpha = n), o;
}
function V0({ r: e, g: t, b: r, alpha: n }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.max(e, t, r), s = Math.min(e, t, r), o = {
    mode: "hsl",
    s: i === s ? 0 : (i - s) / (1 - Math.abs(i + s - 1)),
    l: 0.5 * (i + s)
  };
  return i - s !== 0 && (o.h = (i === e ? (t - r) / (i - s) + (t < r) * 6 : i === t ? (r - e) / (i - s) + 2 : (e - t) / (i - s) + 4) * 60), n !== void 0 && (o.alpha = n), o;
}
var q0 = (e, t) => {
  switch (t) {
    case "deg":
      return +e;
    case "rad":
      return e / Math.PI * 180;
    case "grad":
      return e / 10 * 9;
    case "turn":
      return e * 360;
  }
}, X0 = new RegExp(`^hsla?\\(\\s*${f0}${sn}${In}${sn}${In}\\s*(?:,\\s*${yl}\\s*)?\\)$`), Y0 = (e) => {
  let t = e.match(X0);
  if (!t) return;
  let r = { mode: "hsl" };
  return t[3] !== void 0 ? r.h = +t[3] : t[1] !== void 0 && t[2] !== void 0 && (r.h = q0(t[1], t[2])), t[4] !== void 0 && (r.s = Math.min(Math.max(0, t[4] / 100), 1)), t[5] !== void 0 && (r.l = Math.min(Math.max(0, t[5] / 100), 1)), t[6] !== void 0 ? r.alpha = Math.max(0, Math.min(1, t[6] / 100)) : t[7] !== void 0 && (r.alpha = Math.max(0, Math.min(1, +t[7]))), r;
};
function J0(e, t) {
  if (!t || t[0] !== "hsl" && t[0] !== "hsla") return;
  const r = { mode: "hsl" }, [, n, i, s, o] = t;
  if (n.type !== T.None) {
    if (n.type === T.Percentage) return;
    r.h = n.value;
  }
  if (i.type !== T.None) {
    if (i.type === T.Hue) return;
    r.s = i.value / 100;
  }
  if (s.type !== T.None) {
    if (s.type === T.Hue) return;
    r.l = s.value / 100;
  }
  return o.type !== T.None && (r.alpha = Math.min(1, Math.max(0, o.type === T.Number ? o.value : o.value / 100))), r;
}
var Pd = {
  mode: "hsl",
  toMode: { rgb: U0 },
  fromMode: { rgb: V0 },
  channels: [
    "h",
    "s",
    "l",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [J0, Y0],
  serialize: (e) => `hsl(${e.h !== void 0 ? e.h : "none"} ${e.s !== void 0 ? e.s * 100 + "%" : "none"} ${e.l !== void 0 ? e.l * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: O,
      fixup: Zt
    },
    s: O,
    l: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  difference: { h: Es },
  average: { h: er }
};
function Md({ h: e, s: t, v: r, alpha: n }) {
  e = je(e !== void 0 ? e : 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.abs(e / 60 % 2 - 1), s;
  switch (Math.floor(e / 60)) {
    case 0:
      s = {
        r,
        g: r * (1 - t * i),
        b: r * (1 - t)
      };
      break;
    case 1:
      s = {
        r: r * (1 - t * i),
        g: r,
        b: r * (1 - t)
      };
      break;
    case 2:
      s = {
        r: r * (1 - t),
        g: r,
        b: r * (1 - t * i)
      };
      break;
    case 3:
      s = {
        r: r * (1 - t),
        g: r * (1 - t * i),
        b: r
      };
      break;
    case 4:
      s = {
        r: r * (1 - t * i),
        g: r * (1 - t),
        b: r
      };
      break;
    case 5:
      s = {
        r,
        g: r * (1 - t),
        b: r * (1 - t * i)
      };
      break;
    default:
      s = {
        r: r * (1 - t),
        g: r * (1 - t),
        b: r * (1 - t)
      };
  }
  return s.mode = "rgb", n !== void 0 && (s.alpha = n), s;
}
function _d({ r: e, g: t, b: r, alpha: n }) {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.max(e, t, r), s = Math.min(e, t, r), o = {
    mode: "hsv",
    s: i === 0 ? 0 : 1 - s / i,
    v: i
  };
  return i - s !== 0 && (o.h = (i === e ? (t - r) / (i - s) + (t < r) * 6 : i === t ? (r - e) / (i - s) + 2 : (e - t) / (i - s) + 4) * 60), n !== void 0 && (o.alpha = n), o;
}
var Ad = {
  mode: "hsv",
  toMode: { rgb: Md },
  parse: ["--hsv"],
  serialize: "--hsv",
  fromMode: { rgb: _d },
  channels: [
    "h",
    "s",
    "v",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  interpolate: {
    h: {
      use: O,
      fixup: Zt
    },
    s: O,
    v: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  difference: { h: Es },
  average: { h: er }
};
function G0({ h: e, w: t, b: r, alpha: n }) {
  if (t === void 0 && (t = 0), r === void 0 && (r = 0), t + r > 1) {
    let i = t + r;
    t /= i, r /= i;
  }
  return Md({
    h: e,
    s: r === 1 ? 1 : 1 - t / (1 - r),
    v: 1 - r,
    alpha: n
  });
}
function K0(e) {
  let t = _d(e);
  if (t === void 0) return;
  let r = t.s !== void 0 ? t.s : 0, n = t.v !== void 0 ? t.v : 0, i = {
    mode: "hwb",
    w: (1 - r) * n,
    b: 1 - n
  };
  return t.h !== void 0 && (i.h = t.h), t.alpha !== void 0 && (i.alpha = t.alpha), i;
}
function Q0(e, t) {
  if (!t || t[0] !== "hwb") return;
  const r = { mode: "hwb" }, [, n, i, s, o] = t;
  if (n.type !== T.None) {
    if (n.type === T.Percentage) return;
    r.h = n.value;
  }
  if (i.type !== T.None) {
    if (i.type === T.Hue) return;
    r.w = i.value / 100;
  }
  if (s.type !== T.None) {
    if (s.type === T.Hue) return;
    r.b = s.value / 100;
  }
  return o.type !== T.None && (r.alpha = Math.min(1, Math.max(0, o.type === T.Number ? o.value : o.value / 100))), r;
}
var Z0 = {
  mode: "hwb",
  toMode: { rgb: G0 },
  fromMode: { rgb: K0 },
  channels: [
    "h",
    "w",
    "b",
    "alpha"
  ],
  ranges: { h: [0, 360] },
  gamut: "rgb",
  parse: [Q0],
  serialize: (e) => `hwb(${e.h !== void 0 ? e.h : "none"} ${e.w !== void 0 ? e.w * 100 + "%" : "none"} ${e.b !== void 0 ? e.b * 100 + "%" : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: O,
      fixup: Zt
    },
    w: O,
    b: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  difference: { h: L0 },
  average: { h: er }
}, As = 0.1593017578125, Td = 78.84375, Ts = 0.8359375, Cs = 18.8515625, Rs = 18.6875;
function Ko(e) {
  if (e < 0) return 0;
  const t = Math.pow(e, 1 / Td);
  return 1e4 * Math.pow(Math.max(0, t - Ts) / (Cs - Rs * t), 1 / As);
}
function Qo(e) {
  if (e < 0) return 0;
  const t = Math.pow(e / 1e4, As);
  return Math.pow((Ts + Cs * t) / (1 + Rs * t), Td);
}
var Zo = (e) => Math.max(e / 203, 0), qc = ({ i: e, t, p: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = Ko(e + 0.008609037037932761 * t + 0.11102962500302593 * r), s = Ko(e - 0.00860903703793275 * t - 0.11102962500302599 * r), o = Ko(e + 0.5600313357106791 * t - 0.32062717498731885 * r), a = {
    mode: "xyz65",
    x: Zo(2.070152218389422 * i - 1.3263473389671556 * s + 0.2066510476294051 * o),
    y: Zo(0.3647385209748074 * i + 0.680566024947227 * s - 0.0453045459220346 * o),
    z: Zo(-0.049747207535812 * i - 0.0492609666966138 * s + 1.1880659249923042 * o)
  };
  return n !== void 0 && (a.alpha = n), a;
}, ea = (e = 0) => Math.max(e * 203, 0), Xc = ({ x: e, y: t, z: r, alpha: n }) => {
  const i = ea(e), s = ea(t), o = ea(r), a = Qo(0.3592832590121217 * i + 0.6976051147779502 * s - 0.0358915932320289 * o), l = Qo(-0.1920808463704995 * i + 1.1004767970374323 * s + 0.0753748658519118 * o), c = Qo(0.0070797844607477 * i + 0.0748396662186366 * s + 0.8433265453898765 * o), u = {
    mode: "itp",
    i: 0.5 * a + 0.5 * l,
    t: 1.61376953125 * a - 3.323486328125 * l + 1.709716796875 * c,
    p: 4.378173828125 * a - 4.24560546875 * l - 0.132568359375 * c
  };
  return n !== void 0 && (u.alpha = n), u;
}, eb = {
  mode: "itp",
  channels: [
    "i",
    "t",
    "p",
    "alpha"
  ],
  parse: ["--ictcp"],
  serialize: "--ictcp",
  toMode: {
    xyz65: qc,
    rgb: (e) => Rr(qc(e))
  },
  fromMode: {
    xyz65: Xc,
    rgb: (e) => Xc(Cr(e))
  },
  ranges: {
    i: [0, 0.581],
    t: [-0.369, 0.272],
    p: [-0.164, 0.331]
  },
  interpolate: {
    i: O,
    t: O,
    p: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  }
}, tb = 134.03437499999998, rb = 16295499532821565e-27, ta = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e / 1e4, As);
  return Math.pow((Ts + Cs * t) / (1 + Rs * t), tb);
}, ra = (e = 0) => Math.max(e * 203, 0), Cd = ({ x: e, y: t, z: r, alpha: n }) => {
  e = ra(e), t = ra(t), r = ra(r);
  let i = 1.15 * e - 0.15 * r, s = 0.66 * t + 0.34 * e, o = ta(0.41478972 * i + 0.579999 * s + 0.014648 * r), a = ta(-0.20151 * i + 1.120649 * s + 0.0531008 * r), l = ta(-0.0166008 * i + 0.2648 * s + 0.6684799 * r), c = (o + a) / 2, u = {
    mode: "jab",
    j: 0.44 * c / (1 - 0.56 * c) - rb,
    a: 3.524 * o - 4.066708 * a + 0.542708 * l,
    b: 0.199076 * o + 1.096799 * a - 1.295875 * l
  };
  return n !== void 0 && (u.alpha = n), u;
}, nb = 134.03437499999998, Yc = 16295499532821565e-27, na = (e) => {
  if (e < 0) return 0;
  let t = Math.pow(e, 1 / nb);
  return 1e4 * Math.pow((Ts - t) / (Rs * t - Cs), 1 / As);
}, ia = (e) => e / 203, Rd = ({ j: e, a: t, b: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (e + Yc) / (0.44 + 0.56 * (e + Yc)), s = na(i + 0.13860504 * t + 0.058047316 * r), o = na(i - 0.13860504 * t - 0.058047316 * r), a = na(i - 0.096019242 * t - 0.8118919 * r), l = {
    mode: "xyz65",
    x: ia(1.661373024652174 * s - 0.914523081304348 * o + 0.23136208173913045 * a),
    y: ia(-0.3250758611844533 * s + 1.571847026732543 * o - 0.21825383453227928 * a),
    z: ia(-0.090982811 * s - 0.31272829 * o + 1.5227666 * a)
  };
  return n !== void 0 && (l.alpha = n), l;
}, Od = (e) => {
  let t = Cd(Cr(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, zd = (e) => Rr(Rd(e)), ib = {
  mode: "jab",
  channels: [
    "j",
    "a",
    "b",
    "alpha"
  ],
  parse: ["--jzazbz"],
  serialize: "--jzazbz",
  fromMode: {
    rgb: Od,
    xyz65: Cd
  },
  toMode: {
    rgb: zd,
    xyz65: Rd
  },
  ranges: {
    j: [0, 0.222],
    a: [-0.109, 0.129],
    b: [-0.185, 0.134]
  },
  interpolate: {
    j: O,
    a: O,
    b: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  }
}, Jc = ({ j: e, a: t, b: r, alpha: n }) => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.sqrt(t * t + r * r), s = {
    mode: "jch",
    j: e,
    c: i
  };
  return i && (s.h = je(Math.atan2(r, t) * 180 / Math.PI)), n !== void 0 && (s.alpha = n), s;
}, Gc = ({ j: e, c: t, h: r, alpha: n }) => {
  r === void 0 && (r = 0);
  let i = {
    mode: "jab",
    j: e,
    a: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    b: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return n !== void 0 && (i.alpha = n), i;
}, sb = {
  mode: "jch",
  parse: ["--jzczhz"],
  serialize: "--jzczhz",
  toMode: {
    jab: Gc,
    rgb: (e) => zd(Gc(e))
  },
  fromMode: {
    rgb: (e) => Jc(Od(e)),
    jab: Jc
  },
  channels: [
    "j",
    "c",
    "h",
    "alpha"
  ],
  ranges: {
    j: [0, 0.221],
    c: [0, 0.19],
    h: [0, 360]
  },
  interpolate: {
    h: {
      use: O,
      fixup: Zt
    },
    c: O,
    j: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  difference: { h: Ps },
  average: { h: er }
}, Os = Math.pow(29, 3) / Math.pow(3, 3), gl = Math.pow(6, 3) / Math.pow(29, 3), sa = (e) => Math.pow(e, 3) > gl ? Math.pow(e, 3) : (116 * e - 16) / Os, bl = ({ l: e, a: t, b: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = (e + 16) / 116, s = t / 500 + i, o = i - r / 200, a = {
    mode: "xyz50",
    x: sa(s) * Me.X,
    y: sa(i) * Me.Y,
    z: sa(o) * Me.Z
  };
  return n !== void 0 && (a.alpha = n), a;
}, ti = ({ x: e, y: t, z: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = un({
    r: e * 3.1341359569958707 - t * 1.6173863321612538 - 0.4906619460083532 * r,
    g: e * -0.978795502912089 + t * 1.916254567259524 + 0.03344273116131949 * r,
    b: e * 0.07195537988411677 - t * 0.2289768264158322 + 1.405386058324125 * r
  });
  return n !== void 0 && (i.alpha = n), i;
}, $d = (e) => ti(bl(e)), ri = (e) => {
  let { r: t, g: r, b: n, alpha: i } = cn(e), s = {
    mode: "xyz50",
    x: 0.436065742824811 * t + 0.3851514688337912 * r + 0.14307845442264197 * n,
    y: 0.22249319175623702 * t + 0.7168870538238823 * r + 0.06061979053616537 * n,
    z: 0.013923904500943465 * t + 0.09708128566574634 * r + 0.7140993584005155 * n
  };
  return i !== void 0 && (s.alpha = i), s;
}, oa = (e) => e > gl ? Math.cbrt(e) : (Os * e + 16) / 116, wl = ({ x: e, y: t, z: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = oa(e / Me.X), s = oa(t / Me.Y), o = oa(r / Me.Z), a = {
    mode: "lab",
    l: 116 * s - 16,
    a: 500 * (i - s),
    b: 200 * (s - o)
  };
  return n !== void 0 && (a.alpha = n), a;
}, Nd = (e) => {
  let t = wl(ri(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
};
function ob(e, t) {
  if (!t || t[0] !== "lab") return;
  const r = { mode: "lab" }, [, n, i, s, o] = t;
  if (!(n.type === T.Hue || i.type === T.Hue || s.type === T.Hue))
    return n.type !== T.None && (r.l = Math.min(Math.max(0, n.value), 100)), i.type !== T.None && (r.a = i.type === T.Number ? i.value : i.value * 125 / 100), s.type !== T.None && (r.b = s.type === T.Number ? s.value : s.value * 125 / 100), o.type !== T.None && (r.alpha = Math.min(1, Math.max(0, o.type === T.Number ? o.value : o.value / 100))), r;
}
var xl = {
  mode: "lab",
  toMode: {
    xyz50: bl,
    rgb: $d
  },
  fromMode: {
    xyz50: wl,
    rgb: Nd
  },
  channels: [
    "l",
    "a",
    "b",
    "alpha"
  ],
  ranges: {
    l: [0, 100],
    a: [-125, 125],
    b: [-125, 125]
  },
  parse: [ob],
  serialize: (e) => `lab(${e.l !== void 0 ? e.l : "none"} ${e.a !== void 0 ? e.a : "none"} ${e.b !== void 0 ? e.b : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    l: O,
    a: O,
    b: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  }
}, ab = {
  ...xl,
  mode: "lab65",
  parse: ["--lab-d65"],
  serialize: "--lab-d65",
  toMode: {
    xyz65: Sd,
    rgb: Ms
  },
  fromMode: {
    xyz65: kd,
    rgb: _s
  },
  ranges: {
    l: [0, 100],
    a: [-125, 125],
    b: [-125, 125]
  }
};
function lb(e, t) {
  if (!t || t[0] !== "lch") return;
  const r = { mode: "lch" }, [, n, i, s, o] = t;
  if (n.type !== T.None) {
    if (n.type === T.Hue) return;
    r.l = Math.min(Math.max(0, n.value), 100);
  }
  if (i.type !== T.None && (r.c = Math.max(0, i.type === T.Number ? i.value : i.value * 150 / 100)), s.type !== T.None) {
    if (s.type === T.Percentage) return;
    r.h = s.value;
  }
  return o.type !== T.None && (r.alpha = Math.min(1, Math.max(0, o.type === T.Number ? o.value : o.value / 100))), r;
}
var Sl = {
  mode: "lch",
  toMode: {
    lab: pr,
    rgb: (e) => $d(pr(e))
  },
  fromMode: {
    rgb: (e) => hr(Nd(e)),
    lab: hr
  },
  channels: [
    "l",
    "c",
    "h",
    "alpha"
  ],
  ranges: {
    l: [0, 100],
    c: [0, 150],
    h: [0, 360]
  },
  parse: [lb],
  serialize: (e) => `lch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  interpolate: {
    h: {
      use: O,
      fixup: Zt
    },
    c: O,
    l: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  difference: { h: Ps },
  average: { h: er }
}, cb = {
  ...Sl,
  mode: "lch65",
  parse: ["--lch-d65"],
  serialize: "--lch-d65",
  toMode: {
    lab65: (e) => pr(e, "lab65"),
    rgb: (e) => Ms(pr(e, "lab65"))
  },
  fromMode: {
    rgb: (e) => hr(_s(e), "lch65"),
    lab65: (e) => hr(e, "lch65")
  },
  ranges: {
    l: [0, 100],
    c: [0, 150],
    h: [0, 360]
  }
}, Id = ({ l: e, u: t, v: r, alpha: n }) => {
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.sqrt(t * t + r * r), s = {
    mode: "lchuv",
    l: e,
    c: i
  };
  return i && (s.h = je(Math.atan2(r, t) * 180 / Math.PI)), n !== void 0 && (s.alpha = n), s;
}, Ld = ({ l: e, c: t, h: r, alpha: n }) => {
  r === void 0 && (r = 0);
  let i = {
    mode: "luv",
    l: e,
    u: t ? t * Math.cos(r / 180 * Math.PI) : 0,
    v: t ? t * Math.sin(r / 180 * Math.PI) : 0
  };
  return n !== void 0 && (i.alpha = n), i;
}, Dd = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), Fd = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), ub = Dd(Me.X, Me.Y, Me.Z), fb = Fd(Me.X, Me.Y, Me.Z), db = (e) => e <= gl ? Os * e : 116 * Math.cbrt(e) - 16, Ua = ({ x: e, y: t, z: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = db(t / Me.Y), s = Dd(e, t, r), o = Fd(e, t, r);
  !isFinite(s) || !isFinite(o) ? i = s = o = 0 : (s = 13 * i * (s - ub), o = 13 * i * (o - fb));
  let a = {
    mode: "luv",
    l: i,
    u: s,
    v: o
  };
  return n !== void 0 && (a.alpha = n), a;
}, hb = (e, t, r) => 4 * e / (e + 15 * t + 3 * r), pb = (e, t, r) => 9 * t / (e + 15 * t + 3 * r), mb = hb(Me.X, Me.Y, Me.Z), vb = pb(Me.X, Me.Y, Me.Z), Va = ({ l: e, u: t, v: r, alpha: n }) => {
  if (e === void 0 && (e = 0), e === 0) return {
    mode: "xyz50",
    x: 0,
    y: 0,
    z: 0
  };
  t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = t / (13 * e) + mb, s = r / (13 * e) + vb, o = Me.Y * (e <= 8 ? e / Os : Math.pow((e + 16) / 116, 3)), a = {
    mode: "xyz50",
    x: o * (9 * i) / (4 * s),
    y: o,
    z: o * (12 - 3 * i - 20 * s) / (4 * s)
  };
  return n !== void 0 && (a.alpha = n), a;
}, yb = (e) => Id(Ua(ri(e))), gb = (e) => ti(Va(Ld(e))), bb = {
  mode: "lchuv",
  toMode: {
    luv: Ld,
    rgb: gb
  },
  fromMode: {
    rgb: yb,
    luv: Id
  },
  channels: [
    "l",
    "c",
    "h",
    "alpha"
  ],
  parse: ["--lchuv"],
  serialize: "--lchuv",
  ranges: {
    l: [0, 100],
    c: [0, 176.956],
    h: [0, 360]
  },
  interpolate: {
    h: {
      use: O,
      fixup: Zt
    },
    c: O,
    l: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  },
  difference: { h: Ps },
  average: { h: er }
}, wb = {
  ...ln,
  mode: "lrgb",
  toMode: { rgb: un },
  fromMode: { rgb: cn },
  parse: ["srgb-linear"],
  serialize: "srgb-linear"
}, xb = {
  mode: "luv",
  toMode: {
    xyz50: Va,
    rgb: (e) => ti(Va(e))
  },
  fromMode: {
    xyz50: Ua,
    rgb: (e) => Ua(ri(e))
  },
  channels: [
    "l",
    "u",
    "v",
    "alpha"
  ],
  parse: ["--luv"],
  serialize: "--luv",
  ranges: {
    l: [0, 100],
    u: [-84.936, 175.042],
    v: [-125.882, 87.243]
  },
  interpolate: {
    l: O,
    u: O,
    v: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  }
}, Hd = ({ r: e, g: t, b: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.cbrt(0.412221469470763 * e + 0.5363325372617348 * t + 0.0514459932675022 * r), s = Math.cbrt(0.2119034958178252 * e + 0.6806995506452344 * t + 0.1073969535369406 * r), o = Math.cbrt(0.0883024591900564 * e + 0.2817188391361215 * t + 0.6299787016738222 * r), a = {
    mode: "oklab",
    l: 0.210454268309314 * i + 0.7936177747023054 * s - 0.0040720430116193 * o,
    a: 1.9779985324311684 * i - 2.42859224204858 * s + 0.450593709617411 * o,
    b: 0.0259040424655478 * i + 0.7827717124575296 * s - 0.8086757549230774 * o
  };
  return n !== void 0 && (a.alpha = n), a;
}, zs = (e) => {
  let t = Hd(cn(e));
  return e.r === e.b && e.b === e.g && (t.a = t.b = 0), t;
}, ni = ({ l: e, a: t, b: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = Math.pow(e + 0.3963377773761749 * t + 0.2158037573099136 * r, 3), s = Math.pow(e - 0.1055613458156586 * t - 0.0638541728258133 * r, 3), o = Math.pow(e - 0.0894841775298119 * t - 1.2914855480194092 * r, 3), a = {
    mode: "lrgb",
    r: 4.076741636075957 * i - 3.3077115392580616 * s + 0.2309699031821044 * o,
    g: -1.2684379732850317 * i + 2.6097573492876887 * s - 0.3413193760026573 * o,
    b: -0.0041960761386756 * i - 0.7034186179359362 * s + 1.7076146940746117 * o
  };
  return n !== void 0 && (a.alpha = n), a;
}, $s = (e) => un(ni(e));
function qa(e) {
  const n = 1.170873786407767;
  return 0.5 * (n * e - 0.206 + Math.sqrt((n * e - 0.206) * (n * e - 0.206) + 4 * 0.03 * n * e));
}
function ls(e) {
  return (e * e + 0.206 * e) / (1.206 / 1.03 * (e + 0.03));
}
function Sb(e, t) {
  let r, n, i, s, o, a, l, c;
  -1.88170328 * e - 0.80936493 * t > 1 ? (r = 1.19086277, n = 1.76576728, i = 0.59662641, s = 0.75515197, o = 0.56771245, a = 4.0767416621, l = -3.3077115913, c = 0.2309699292) : 1.81444104 * e - 1.19445276 * t > 1 ? (r = 0.73956515, n = -0.45954404, i = 0.08285427, s = 0.1254107, o = 0.14503204, a = -1.2684380046, l = 2.6097574011, c = -0.3413193965) : (r = 1.35733652, n = -915799e-8, i = -1.1513021, s = -0.50559606, o = 692167e-8, a = -0.0041960863, l = -0.7034186147, c = 1.707614701);
  let u = r + n * e + i * t + s * e * e + o * e * t, d = 0.3963377774 * e + 0.2158037573 * t, p = -0.1055613458 * e - 0.0638541728 * t, f = -0.0894841775 * e - 1.291485548 * t;
  {
    let h = 1 + u * d, m = 1 + u * p, v = 1 + u * f, b = h * h * h, k = m * m * m, x = v * v * v, _ = 3 * d * h * h, P = 3 * p * m * m, N = 3 * f * v * v, L = 6 * d * d * h, M = 6 * p * p * m, S = 6 * f * f * v, W = a * b + l * k + c * x, Z = a * _ + l * P + c * N, de = a * L + l * M + c * S;
    u = u - W * Z / (Z * Z - 0.5 * W * de);
  }
  return u;
}
function kl(e, t) {
  let r = Sb(e, t), n = ni({
    l: 1,
    a: r * e,
    b: r * t
  }), i = Math.cbrt(1 / Math.max(n.r, n.g, n.b));
  return [i, i * r];
}
function kb(e, t, r, n, i, s = null) {
  s || (s = kl(e, t));
  let o;
  if ((r - i) * s[1] - (s[0] - i) * n <= 0) o = s[1] * i / (n * s[0] + s[1] * (i - r));
  else {
    o = s[1] * (i - 1) / (n * (s[0] - 1) + s[1] * (i - r));
    {
      let a = r - i, l = n, c = 0.3963377774 * e + 0.2158037573 * t, u = -0.1055613458 * e - 0.0638541728 * t, d = -0.0894841775 * e - 1.291485548 * t, p = a + l * c, f = a + l * u, h = a + l * d;
      {
        let m = i * (1 - o) + o * r, v = o * n, b = m + v * c, k = m + v * u, x = m + v * d, _ = b * b * b, P = k * k * k, N = x * x * x, L = 3 * p * b * b, M = 3 * f * k * k, S = 3 * h * x * x, W = 6 * p * p * b, Z = 6 * f * f * k, de = 6 * h * h * x, xe = 4.0767416621 * _ - 3.3077115913 * P + 0.2309699292 * N - 1, ne = 4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, Te = 4.0767416621 * W - 3.3077115913 * Z + 0.2309699292 * de, We = ne / (ne * ne - 0.5 * xe * Te), pt = -xe * We, mt = -1.2684380046 * _ + 2.6097574011 * P - 0.3413193965 * N - 1, Ge = -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, Ce = -1.2684380046 * W + 2.6097574011 * Z - 0.3413193965 * de, Wt = Ge / (Ge * Ge - 0.5 * mt * Ce), vt = -mt * Wt, nt = -0.0041960863 * _ - 0.7034186147 * P + 1.707614701 * N - 1, ve = -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S, oe = -0.0041960863 * W - 0.7034186147 * Z + 1.707614701 * de, he = ve / (ve * ve - 0.5 * nt * oe), q = -nt * he;
        pt = We >= 0 ? pt : 1e6, vt = Wt >= 0 ? vt : 1e6, q = he >= 0 ? q : 1e6, o += Math.min(pt, Math.min(vt, q));
      }
    }
  }
  return o;
}
function El(e, t, r = null) {
  r || (r = kl(e, t));
  let n = r[0], i = r[1];
  return [i / n, i / (1 - n)];
}
function jd(e, t, r) {
  let n = kl(t, r), i = kb(t, r, e, 1, e, n), s = El(t, r, n), o = 0.11516993 + 1 / (7.4477897 + 4.1590124 * r + t * (-2.19557347 + 1.75198401 * r + t * (-2.13704948 - 10.02301043 * r + t * (-4.24894561 + 5.38770819 * r + 4.69891013 * t)))), a = 0.11239642 + 1 / (1.6132032 - 0.68124379 * r + t * (0.40370612 + 0.90148123 * r + t * (-0.27087943 + 0.6122399 * r + t * (299215e-8 - 0.45399568 * r - 0.14661872 * t)))), l = i / Math.min(e * s[0], (1 - e) * s[1]), c = e * o, u = (1 - e) * a, d = 0.9 * l * Math.sqrt(Math.sqrt(1 / (1 / (c * c * c * c) + 1 / (u * u * u * u))));
  return c = e * 0.4, u = (1 - e) * 0.8, [
    Math.sqrt(1 / (1 / (c * c) + 1 / (u * u))),
    d,
    i
  ];
}
function Kc(e) {
  const t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, n = e.b !== void 0 ? e.b : 0, i = {
    mode: "okhsl",
    l: qa(t)
  };
  e.alpha !== void 0 && (i.alpha = e.alpha);
  let s = Math.sqrt(r * r + n * n);
  if (!s)
    return i.s = 0, i;
  let [o, a, l] = jd(t, r / s, n / s), c;
  if (s < a) {
    let u = 0, d = 0.8 * o, p = 1 - d / a;
    c = (s - u) / (d + p * (s - u)) * 0.8;
  } else {
    let u = a, d = 0.2 * a * a * 1.25 * 1.25 / o, p = 1 - d / (l - a);
    c = 0.8 + 0.2 * ((s - u) / (d + p * (s - u)));
  }
  return c && (i.s = c, i.h = je(Math.atan2(n, r) * 180 / Math.PI)), i;
}
function Qc(e) {
  let t = e.h !== void 0 ? e.h : 0, r = e.s !== void 0 ? e.s : 0, n = e.l !== void 0 ? e.l : 0;
  const i = {
    mode: "oklab",
    l: ls(n)
  };
  if (e.alpha !== void 0 && (i.alpha = e.alpha), !r || n === 1)
    return i.a = i.b = 0, i;
  let s = Math.cos(t / 180 * Math.PI), o = Math.sin(t / 180 * Math.PI), [a, l, c] = jd(i.l, s, o), u, d, p, f;
  r < 0.8 ? (u = 1.25 * r, d = 0, p = 0.8 * a, f = 1 - p / l) : (u = 5 * (r - 0.8), d = l, p = 0.2 * l * l * 1.25 * 1.25 / a, f = 1 - p / (c - l));
  let h = d + u * p / (1 - f * u);
  return i.a = h * s, i.b = h * o, i;
}
var Eb = {
  ...Pd,
  mode: "okhsl",
  channels: [
    "h",
    "s",
    "l",
    "alpha"
  ],
  parse: ["--okhsl"],
  serialize: "--okhsl",
  fromMode: {
    oklab: Kc,
    rgb: (e) => Kc(zs(e))
  },
  toMode: {
    oklab: Qc,
    rgb: (e) => $s(Qc(e))
  }
};
function Zc(e) {
  let t = e.l !== void 0 ? e.l : 0, r = e.a !== void 0 ? e.a : 0, n = e.b !== void 0 ? e.b : 0, i = Math.sqrt(r * r + n * n), s = i ? r / i : 1, o = i ? n / i : 1, [a, l] = El(s, o), c = 0.5, u = 1 - c / a, d = l / (i + t * l), p = d * t, f = d * i, h = ls(p), m = f * h / p, v = ni({
    l: h,
    a: s * m,
    b: o * m
  }), b = Math.cbrt(1 / Math.max(v.r, v.g, v.b, 0));
  t = t / b, i = i / b * qa(t) / t, t = qa(t);
  const k = {
    mode: "okhsv",
    s: i ? (c + l) * f / (l * c + l * u * f) : 0,
    v: t ? t / p : 0
  };
  return k.s && (k.h = je(Math.atan2(n, r) * 180 / Math.PI)), e.alpha !== void 0 && (k.alpha = e.alpha), k;
}
function eu(e) {
  const t = { mode: "oklab" };
  e.alpha !== void 0 && (t.alpha = e.alpha);
  const r = e.h !== void 0 ? e.h : 0, n = e.s !== void 0 ? e.s : 0, i = e.v !== void 0 ? e.v : 0, s = Math.cos(r / 180 * Math.PI), o = Math.sin(r / 180 * Math.PI), [a, l] = El(s, o), c = 0.5, u = 1 - c / a, d = 1 - n * c / (c + l - l * u * n), p = n * l * c / (c + l - l * u * n), f = ls(d), h = p * f / d, m = ni({
    l: f,
    a: s * h,
    b: o * h
  }), v = Math.cbrt(1 / Math.max(m.r, m.g, m.b, 0)), b = ls(i * d), k = p * b / d;
  return t.l = b * v, t.a = k * s * v, t.b = k * o * v, t;
}
var Pb = {
  ...Ad,
  mode: "okhsv",
  channels: [
    "h",
    "s",
    "v",
    "alpha"
  ],
  parse: ["--okhsv"],
  serialize: "--okhsv",
  fromMode: {
    oklab: Zc,
    rgb: (e) => Zc(zs(e))
  },
  toMode: {
    oklab: eu,
    rgb: (e) => $s(eu(e))
  }
};
function Mb(e, t) {
  if (!t || t[0] !== "oklab") return;
  const r = { mode: "oklab" }, [, n, i, s, o] = t;
  if (!(n.type === T.Hue || i.type === T.Hue || s.type === T.Hue))
    return n.type !== T.None && (r.l = Math.min(Math.max(0, n.type === T.Number ? n.value : n.value / 100), 1)), i.type !== T.None && (r.a = i.type === T.Number ? i.value : i.value * 0.4 / 100), s.type !== T.None && (r.b = s.type === T.Number ? s.value : s.value * 0.4 / 100), o.type !== T.None && (r.alpha = Math.min(1, Math.max(0, o.type === T.Number ? o.value : o.value / 100))), r;
}
var _b = {
  ...xl,
  mode: "oklab",
  toMode: {
    lrgb: ni,
    rgb: $s
  },
  fromMode: {
    lrgb: Hd,
    rgb: zs
  },
  ranges: {
    l: [0, 1],
    a: [-0.4, 0.4],
    b: [-0.4, 0.4]
  },
  parse: [Mb],
  serialize: (e) => `oklab(${e.l !== void 0 ? e.l : "none"} ${e.a !== void 0 ? e.a : "none"} ${e.b !== void 0 ? e.b : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`
};
function Ab(e, t) {
  if (!t || t[0] !== "oklch") return;
  const r = { mode: "oklch" }, [, n, i, s, o] = t;
  if (n.type !== T.None) {
    if (n.type === T.Hue) return;
    r.l = Math.min(Math.max(0, n.type === T.Number ? n.value : n.value / 100), 1);
  }
  if (i.type !== T.None && (r.c = Math.max(0, i.type === T.Number ? i.value : i.value * 0.4 / 100)), s.type !== T.None) {
    if (s.type === T.Percentage) return;
    r.h = s.value;
  }
  return o.type !== T.None && (r.alpha = Math.min(1, Math.max(0, o.type === T.Number ? o.value : o.value / 100))), r;
}
var Tb = {
  ...Sl,
  mode: "oklch",
  toMode: {
    oklab: (e) => pr(e, "oklab"),
    rgb: (e) => $s(pr(e, "oklab"))
  },
  fromMode: {
    rgb: (e) => hr(zs(e), "oklch"),
    oklab: (e) => hr(e, "oklch")
  },
  parse: [Ab],
  serialize: (e) => `oklch(${e.l !== void 0 ? e.l : "none"} ${e.c !== void 0 ? e.c : "none"} ${e.h !== void 0 ? e.h : "none"}${e.alpha < 1 ? ` / ${e.alpha}` : ""})`,
  ranges: {
    l: [0, 1],
    c: [0, 0.4],
    h: [0, 360]
  }
}, tu = (e) => {
  let { r: t, g: r, b: n, alpha: i } = cn(e), s = {
    mode: "xyz65",
    x: 0.486570948648216 * t + 0.265667693169093 * r + 0.1982172852343625 * n,
    y: 0.2289745640697487 * t + 0.6917385218365062 * r + 0.079286914093745 * n,
    z: 0 * t + 0.0451133818589026 * r + 1.043944368900976 * n
  };
  return i !== void 0 && (s.alpha = i), s;
}, ru = ({ x: e, y: t, z: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = un({
    r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * r,
    g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * r,
    b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * r
  }, "p3");
  return n !== void 0 && (i.alpha = n), i;
}, Cb = {
  ...ln,
  mode: "p3",
  parse: ["display-p3"],
  serialize: "display-p3",
  fromMode: {
    rgb: (e) => ru(Cr(e)),
    xyz65: ru
  },
  toMode: {
    rgb: (e) => Rr(tu(e)),
    xyz65: tu
  }
}, aa = (e) => {
  let t = Math.abs(e);
  return t >= 1 / 512 ? Math.sign(e) * Math.pow(t, 1 / 1.8) : 16 * e;
}, nu = ({ x: e, y: t, z: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "prophoto",
    r: aa(e * 1.3457868816471585 - t * 0.2555720873797946 - 0.0511018649755453 * r),
    g: aa(e * -0.5446307051249019 + t * 1.5082477428451466 + 0.0205274474364214 * r),
    b: aa(e * 0 + t * 0 + 1.2119675456389452 * r)
  };
  return n !== void 0 && (i.alpha = n), i;
}, la = (e = 0) => {
  let t = Math.abs(e);
  return t >= 0.03125 ? Math.sign(e) * Math.pow(t, 1.8) : e / 16;
}, iu = (e) => {
  let t = la(e.r), r = la(e.g), n = la(e.b), i = {
    mode: "xyz50",
    x: 0.7977666449006423 * t + 0.1351812974005331 * r + 0.0313477341283922 * n,
    y: 0.2880748288194013 * t + 0.7118352342418731 * r + 899369387256e-16 * n,
    z: 0 * t + 0 * r + 0.8251046025104602 * n
  };
  return e.alpha !== void 0 && (i.alpha = e.alpha), i;
}, Rb = {
  ...ln,
  mode: "prophoto",
  parse: ["prophoto-rgb"],
  serialize: "prophoto-rgb",
  fromMode: {
    xyz50: nu,
    rgb: (e) => nu(ri(e))
  },
  toMode: {
    xyz50: iu,
    rgb: (e) => ti(iu(e))
  }
}, Ob = 1.09929682680944, zb = 0.018053968510807, ca = (e) => {
  const t = Math.abs(e);
  return t > zb ? (Math.sign(e) || 1) * (Ob * Math.pow(t, 0.45) - 0.09929682680944008) : 4.5 * e;
}, su = ({ x: e, y: t, z: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  let i = {
    mode: "rec2020",
    r: ca(e * 1.7166511879712683 - t * 0.3556707837763925 - 0.2533662813736599 * r),
    g: ca(e * -0.6666843518324893 + t * 1.6164812366349395 + 0.0157685458139111 * r),
    b: ca(e * 0.0176398574453108 - t * 0.0427706132578085 + 0.9421031212354739 * r)
  };
  return n !== void 0 && (i.alpha = n), i;
}, ou = 1.09929682680944, $b = 0.018053968510807, ua = (e = 0) => {
  let t = Math.abs(e);
  return t < $b * 4.5 ? e / 4.5 : (Math.sign(e) || 1) * Math.pow((t + ou - 1) / ou, 1 / 0.45);
}, au = (e) => {
  let t = ua(e.r), r = ua(e.g), n = ua(e.b), i = {
    mode: "xyz65",
    x: 0.6369580483012911 * t + 0.1446169035862083 * r + 0.1688809751641721 * n,
    y: 0.262700212011267 * t + 0.6779980715188708 * r + 0.059301716469862 * n,
    z: 0 * t + 0.0280726930490874 * r + 1.0609850577107909 * n
  };
  return e.alpha !== void 0 && (i.alpha = e.alpha), i;
}, Nb = {
  ...ln,
  mode: "rec2020",
  fromMode: {
    xyz65: su,
    rgb: (e) => su(Cr(e))
  },
  toMode: {
    xyz65: au,
    rgb: (e) => Rr(au(e))
  },
  parse: ["rec2020"],
  serialize: "rec2020"
}, Er = 0.0037930732552754493, Wd = Math.cbrt(Er), fa = (e) => Math.cbrt(e) - Wd, Ib = (e) => {
  const { r: t, g: r, b: n, alpha: i } = cn(e), s = fa(0.3 * t + 0.622 * r + 0.078 * n + Er), o = fa(0.23 * t + 0.692 * r + 0.078 * n + Er), a = fa(0.2434226892454782 * t + 0.2047674442449682 * r + 0.5518098665095535 * n + Er), l = {
    mode: "xyb",
    x: (s - o) / 2,
    y: (s + o) / 2,
    b: a - (s + o) / 2
  };
  return i !== void 0 && (l.alpha = i), l;
}, da = (e) => Math.pow(e + Wd, 3), Lb = ({ x: e, y: t, b: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = da(e + t) - Er, s = da(t - e) - Er, o = da(r + t) - Er, a = un({
    r: 11.031566904639861 * i - 9.866943908131562 * s - 0.16462299650829934 * o,
    g: -3.2541473810744237 * i + 4.418770377582723 * s - 0.16462299650829934 * o,
    b: -3.6588512867136815 * i + 2.7129230459360922 * s + 1.9459282407775895 * o
  });
  return n !== void 0 && (a.alpha = n), a;
}, Db = {
  mode: "xyb",
  channels: [
    "x",
    "y",
    "b",
    "alpha"
  ],
  parse: ["--xyb"],
  serialize: "--xyb",
  toMode: { rgb: Lb },
  fromMode: { rgb: Ib },
  ranges: {
    x: [-0.0154, 0.0281],
    y: [0, 0.8453],
    b: [-0.2778, 0.388]
  },
  interpolate: {
    x: O,
    y: O,
    b: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  }
}, Fb = {
  mode: "xyz50",
  parse: ["xyz-d50"],
  serialize: "xyz-d50",
  toMode: {
    rgb: ti,
    lab: wl
  },
  fromMode: {
    rgb: ri,
    lab: bl
  },
  channels: [
    "x",
    "y",
    "z",
    "alpha"
  ],
  ranges: {
    x: [0, 0.964],
    y: [0, 0.999],
    z: [0, 0.825]
  },
  interpolate: {
    x: O,
    y: O,
    z: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  }
}, Hb = (e) => {
  let { x: t, y: r, z: n, alpha: i } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), n === void 0 && (n = 0);
  let s = {
    mode: "xyz50",
    x: 1.0479298208405488 * t + 0.0229467933410191 * r - 0.0501922295431356 * n,
    y: 0.0296278156881593 * t + 0.990434484573249 * r - 0.0170738250293851 * n,
    z: -0.0092430581525912 * t + 0.0150551448965779 * r + 0.7518742899580008 * n
  };
  return i !== void 0 && (s.alpha = i), s;
}, jb = (e) => {
  let { x: t, y: r, z: n, alpha: i } = e;
  t === void 0 && (t = 0), r === void 0 && (r = 0), n === void 0 && (n = 0);
  let s = {
    mode: "xyz65",
    x: 0.9554734527042182 * t - 0.0230985368742614 * r + 0.0632593086610217 * n,
    y: -0.0283697069632081 * t + 1.0099954580058226 * r + 0.021041398966943 * n,
    z: 0.0123140016883199 * t - 0.0205076964334779 * r + 1.3303659366080753 * n
  };
  return i !== void 0 && (s.alpha = i), s;
}, Wb = {
  mode: "xyz65",
  toMode: {
    rgb: Rr,
    xyz50: Hb
  },
  fromMode: {
    rgb: Cr,
    xyz50: jb
  },
  ranges: {
    x: [0, 0.95],
    y: [0, 1],
    z: [0, 1.088]
  },
  channels: [
    "x",
    "y",
    "z",
    "alpha"
  ],
  parse: ["xyz", "xyz-d65"],
  serialize: "xyz-d65",
  interpolate: {
    x: O,
    y: O,
    z: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  }
}, Bb = ({ r: e, g: t, b: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = {
    mode: "yiq",
    y: 0.29889531 * e + 0.58662247 * t + 0.11448223 * r,
    i: 0.59597799 * e - 0.2741761 * t - 0.32180189 * r,
    q: 0.21147017 * e - 0.52261711 * t + 0.31114694 * r
  };
  return n !== void 0 && (i.alpha = n), i;
}, Ub = ({ y: e, i: t, q: r, alpha: n }) => {
  e === void 0 && (e = 0), t === void 0 && (t = 0), r === void 0 && (r = 0);
  const i = {
    mode: "rgb",
    r: e + 0.95608445 * t + 0.6208885 * r,
    g: e - 0.27137664 * t - 0.6486059 * r,
    b: e - 1.10561724 * t + 1.70250126 * r
  };
  return n !== void 0 && (i.alpha = n), i;
}, Vb = {
  mode: "yiq",
  toMode: { rgb: Ub },
  fromMode: { rgb: Bb },
  channels: [
    "y",
    "i",
    "q",
    "alpha"
  ],
  parse: ["--yiq"],
  serialize: "--yiq",
  ranges: {
    i: [-0.595, 0.595],
    q: [-0.522, 0.522]
  },
  interpolate: {
    y: O,
    i: O,
    q: O,
    alpha: {
      use: O,
      fixup: Ae
    }
  }
}, O2 = se(R0), z2 = se(D0), $2 = se(F0), N2 = se(H0), I2 = se(B0), L2 = se(Pd), D2 = se(Ad), F2 = se(Z0), H2 = se(eb), j2 = se(ib), W2 = se(sb), B2 = se(xl), U2 = se(ab), V2 = se(Sl), q2 = se(cb), X2 = se(bb), Y2 = se(wb), J2 = se(xb), G2 = se(Eb), K2 = se(Pb), Q2 = se(_b), Z2 = se(Tb), eE = se(Cb), tE = se(Rb), rE = se(Nb), nE = se(ln), iE = se(Db), sE = se(Fb), oE = se(Wb), aE = se(Vb), qb = (e) => !!bd(e), Ti = (e, t = "#5a9ec8") => {
  try {
    CSS?.registerProperty?.({
      name: e,
      syntax: "<color>",
      inherits: !0,
      initialValue: t
    });
  } catch (r) {
    console.debug(r);
  }
}, lE = async (e = null) => {
  const t = wf("--primary", e);
  e != null && t.value != e && (t.value = e);
  const r = String(t.value || e || "").trim();
  if (!qb(r)) return;
  Ti("--color-primary", r), Ti("--base-color", r), Ti("--wf-md-primary", r), Ti("--wf-md-seed", r), Wn(document.documentElement, { style: {
    "--primary": t,
    ...r ? {
      "--color-primary": r,
      "--base-color": r,
      "--wf-md-primary": r,
      "--wf-md-seed": r
    } : {}
  } });
  const n = $e("body, html, .wf-demo-root, ui-window, .view-explorer, [data-view='explorer'], .view-viewer, [data-view='viewer'], .view-settings, [data-view='settings'], .cw-network-view, .cw-network-view-host");
  return n.style.setProperty("--color-primary", r), n.style.setProperty("--base-color", r), n.style.setProperty("--wf-md-primary", r), n.style.setProperty("--wf-md-seed", r), r && document.dispatchEvent(new CustomEvent("u2-theme-change", { detail: {
    source: "style-rules",
    primary: r
  } })), [t];
}, Xb = (e, t, r = "text", n = {}) => {
  if (!e) return () => {
  };
  const i = () => mv(e, t, r, n) ?? (() => {
  }), s = n.connect === !1 ? i() : Fu(e, i);
  return t && (typeof t == "object" || typeof t == "function") && be(t, Symbol.dispose, s), s;
}, cE = (e, t = "text", r = {}) => {
  const n = r.initial, i = t === "number" ? w(Number(n) || 0) : t === "checked" ? Kt(!!n) : we(n == null ? "" : String(n));
  return Xb(e, i, t, r), i;
}, uE = "/idb/", Bd = "cwsp.opfs.enabled", Pl = /* @__PURE__ */ Symbol.for("fest.idb-fs"), Yb = "fest-idb-fs", cs = "nodes", Jb = 1, Ud = null, Gb = (e) => {
  Ud = e;
}, Xt = (e, t) => {
  if (typeof DOMException < "u") return new DOMException(t, e);
  const r = new Error(t);
  return r.name = e, r;
}, ft = (e) => {
  const t = [];
  for (const r of String(e || "/").split("/"))
    if (!(!r || r === ".")) {
      if (r === "..") {
        t.pop();
        continue;
      }
      t.push(r);
    }
  return t.length ? `/${t.join("/")}` : "/";
}, ha = (e, t) => {
  const r = String(t || "").replace(/[/\\]/g, "");
  if (!r || r === "." || r === "..") throw Xt("TypeMismatchError", `Invalid entry name: ${t}`);
  const n = ft(e);
  return n === "/" ? `/${r}` : `${n}/${r}`;
}, Kb = (e) => {
  const t = ft(e);
  if (t === "/") return "";
  const r = t.lastIndexOf("/");
  return r <= 0 ? "/" : t.slice(0, r);
}, Vd = async (e) => {
  (await e.get("/"))?.kind !== "directory" && await e.put({
    path: "/",
    name: "",
    parent: "",
    kind: "directory"
  });
}, fE = () => {
  const e = /* @__PURE__ */ new Map();
  return {
    async get(t) {
      return e.get(ft(t));
    },
    async put(t) {
      const r = ft(t.path);
      e.set(r, {
        ...t,
        path: r
      });
    },
    async delete(t) {
      e.delete(ft(t));
    },
    async list(t) {
      const r = ft(t);
      return [...e.values()].filter((n) => n.path !== "/" && n.parent === r);
    }
  };
}, Sn = (e) => new Promise((t, r) => {
  e.onsuccess = () => t(e.result), e.onerror = () => r(e.error);
}), Qb = () => new Promise((e, t) => {
  const r = indexedDB.open(Yb, Jb);
  r.onerror = () => t(r.error), r.onsuccess = () => e(r.result), r.onupgradeneeded = () => {
    const n = r.result;
    n.objectStoreNames.contains(cs) || n.createObjectStore(cs, { keyPath: "path" }).createIndex("parent", "parent", { unique: !1 });
  };
}), Zb = async () => {
  const e = await Qb(), t = async (n, i) => i(e.transaction(cs, n).objectStore(cs)), r = {
    async get(n) {
      return t("readonly", (i) => Sn(i.get(ft(n))));
    },
    async put(n) {
      const i = ft(n.path);
      await t("readwrite", (s) => Sn(s.put({
        ...n,
        path: i
      })));
    },
    async delete(n) {
      await t("readwrite", (i) => Sn(i.delete(ft(n))));
    },
    async list(n) {
      const i = ft(n);
      return t("readonly", async (s) => s.indexNames.contains("parent") ? (await Sn(s.index("parent").getAll(i)) || []).filter((o) => o.path !== "/") : (await Sn(s.getAll()) || []).filter((o) => o.path !== "/" && o.parent === i));
    }
  };
  return await Vd(r), r;
}, qd = () => {
  try {
    return typeof indexedDB < "u";
  } catch {
    return !1;
  }
}, ew = () => {
  try {
    return typeof navigator < "u" && typeof navigator.storage?.getDirectory == "function";
  } catch {
    return !1;
  }
}, tw = () => {
  try {
    if (typeof localStorage > "u") return !0;
    const e = localStorage.getItem(Bd);
    return e !== "0" && e !== "false";
  } catch {
    return !0;
  }
}, dE = (e) => {
  try {
    localStorage?.setItem?.(Bd, e ? "1" : "0");
  } catch {
  }
  Ud?.();
}, Ft = () => ew() && tw(), Jt = (e) => !!e && typeof e == "object" && e[Pl] === !0, Xd = async (e, t) => {
  const r = ft(t), n = await e.list(r);
  for (const i of n) i.kind === "directory" ? await Xd(e, i.path) : await e.delete(i.path);
  r !== "/" && await e.delete(r);
}, lu = class {
  kind = "file";
  [Pl] = !0;
  name;
  #e;
  #t;
  #r;
  constructor(e, t, r, n = "") {
    this.#e = e, this.#t = ft(t), this.name = r, this.#r = n;
  }
  async getFile() {
    const e = await this.#e.get(this.#t);
    if (!e || e.kind !== "file") throw Xt("NotFoundError", `File not found: ${this.#t}`);
    const t = e.data ?? new Blob(), r = t instanceof Blob ? t : new Blob([t]);
    return new File([r], this.name, {
      type: e.type || r.type || this.#r,
      lastModified: e.lastModified || Date.now()
    });
  }
  async createWritable() {
    const e = [];
    let t = !1;
    const r = this.#e, n = this.#t, i = this.name, s = this.#r;
    return {
      async write(o) {
        if (t) throw Xt("AbortError", "Writable aborted");
        const a = o && typeof o == "object" && "data" in o ? o.data : o;
        e.push(a);
      },
      async seek() {
      },
      async truncate() {
        e.length = 0;
      },
      async abort() {
        t = !0, e.length = 0;
      },
      async close() {
        if (t) return;
        const o = new Blob(e, { type: s || void 0 });
        await r.put({
          path: n,
          name: i,
          parent: Kb(n),
          kind: "file",
          type: o.type || s,
          lastModified: Date.now(),
          size: o.size,
          data: o
        });
      }
    };
  }
}, cu = class Xa {
  kind = "directory";
  [Pl] = !0;
  name;
  #e;
  #t;
  constructor(t, r, n) {
    this.#e = t, this.#t = ft(r), this.name = n;
  }
  async getDirectoryHandle(t, r = {}) {
    const n = ha(this.#t, t);
    let i = await this.#e.get(n);
    if (!i) {
      if (!r.create) throw Xt("NotFoundError", `Directory not found: ${n}`);
      i = {
        path: n,
        name: String(t),
        parent: this.#t,
        kind: "directory"
      }, await this.#e.put(i);
    }
    if (i.kind !== "directory") throw Xt("TypeMismatchError", `Not a directory: ${n}`);
    return new Xa(this.#e, n, i.name);
  }
  async getFileHandle(t, r = {}) {
    const n = ha(this.#t, t);
    let i = await this.#e.get(n);
    if (!i) {
      if (!r.create) throw Xt("NotFoundError", `File not found: ${n}`);
      i = {
        path: n,
        name: String(t),
        parent: this.#t,
        kind: "file",
        type: "",
        lastModified: Date.now(),
        size: 0,
        data: new Blob()
      }, await this.#e.put(i);
    }
    if (i.kind !== "file") throw Xt("TypeMismatchError", `Not a file: ${n}`);
    return new lu(this.#e, n, i.name, i.type);
  }
  async removeEntry(t, r = {}) {
    const n = ha(this.#t, t), i = await this.#e.get(n);
    if (!i) throw Xt("NotFoundError", `Entry not found: ${n}`);
    if (i.kind === "directory") {
      if ((await this.#e.list(n)).length && !r.recursive) throw Xt("InvalidModificationError", `Directory not empty: ${n}`);
      await Xd(this.#e, n);
      return;
    }
    await this.#e.delete(n);
  }
  async *entries() {
    const t = await this.#e.list(this.#t);
    for (const r of t) {
      const n = r.kind === "directory" ? new Xa(this.#e, r.path, r.name) : new lu(this.#e, r.path, r.name, r.type);
      yield [r.name, n];
    }
  }
  async *keys() {
    for await (const [t] of this.entries()) yield t;
  }
  async *values() {
    for await (const [, t] of this.entries()) yield t;
  }
}, uu = null, Ml = async (e) => e ? (await Vd(e), new cu(e, "/", "")) : qd() ? (uu ??= (async () => {
  try {
    const t = await Zb();
    return new cu(t, "/", "");
  } catch {
    return null;
  }
})(), uu) : null, Yd = async (e, t) => {
  try {
    if (e?.kind === "directory") {
      for await (const [i, s] of e.entries()) if (s?.kind === "directory") {
        const o = await t.getDirectoryHandle(i, { create: !0 });
        await Yd(s, o);
      } else {
        const o = await s.getFile(), a = await (await t.getFileHandle(i, { create: !0 })).createWritable();
        await a.write(o), await a.close();
      }
      return !0;
    }
    const r = await e.getFile(), n = await t.createWritable();
    return await n.write(r), await n.close(), !0;
  } catch {
    return !1;
  }
}, _l = /* @__PURE__ */ new Map(), Al = (e) => {
  const t = String(e || "").trim() || "/";
  return t === "/" ? "/" : t.endsWith("/") ? t : `${t}/`;
}, hE = (e) => !!e && typeof e == "object" && !(e instanceof Blob) && e.kind === "directory" && Array.isArray(e.entries), Tl = (e) => typeof File < "u" && e instanceof File ? e : null, rw = (e) => {
  !e?.root || typeof e.list != "function" || _l.set(Al(e.root), e);
}, pE = (e) => {
  _l.delete(Al(e));
}, nw = (e) => {
  let t = String(e || "").trim() || "/";
  t.startsWith("/") || (t = `/${t}`);
  let r = null, n = -1;
  for (const [i, s] of _l)
    i !== "/" && (t === i.slice(0, -1) || t === i || t.startsWith(i)) && i.length > n && (r = s, n = i.length);
  return r;
}, iw = (e, t) => {
  const r = String(e || "").trim() || "/", n = Al(t);
  return n === "/" ? r.startsWith("/") ? r : `/${r}` : r === n.slice(0, -1) || r === n ? "/" : r.startsWith(n) ? `/${r.slice(n.length)}`.replace(/\/{2,}/g, "/") || "/" : xt(r);
}, Jd = (e, t) => {
  if (t?.asDirectory) return !0;
  const r = String(e || "").trim();
  if (!r || r.endsWith("/")) return !0;
  const n = r.replace(/\/+$/, "");
  return n === "/user" || n === "/idb" || n === "/sdcard" || n === "/saf" || n === "/mounts" || n === "/desktop" || n === "/assets";
}, sw = (e) => !!e && e.kind === "directory" && typeof e.getDirectoryHandle == "function", ow = (e, t, r) => `${String(e || "/").endsWith("/") ? e : `${e}/`}${t}${r === "directory" ? "/" : ""}`, aw = async (e, t) => {
  if (!e?.entries) return [];
  const r = [];
  try {
    for await (const [n, i] of e.entries()) {
      const s = i?.kind === "directory" ? "directory" : "file";
      r.push({
        name: String(n),
        kind: s,
        path: ow(t, String(n), s)
      });
    }
  } catch {
    return [];
  }
  return r;
}, fu = async (e, t) => {
  const r = String(e || "/").trim() || "/", n = r.endsWith("/") || r === "/" ? r : `${r}/`;
  return {
    kind: "directory",
    name: n.split("/").filter(Boolean).pop() || n.replace(/\//g, "") || "root",
    path: n,
    handle: t,
    entries: await aw(t, n)
  };
}, pa = async (e, t, r, n) => {
  const i = String(t || "/").split("/").filter(Boolean);
  let s = e;
  const o = r ? null : i.pop();
  for (const a of i)
    if (s = await s?.getDirectoryHandle?.(a, { create: n }), !s) return null;
  return o ? s?.getFileHandle?.(o, { create: n }) ?? null : s;
}, lw = async (e, t, r, n = !1, i) => {
  if (!sw(e)) return null;
  const s = Jd(t, i), o = iw(t, r);
  if (s) {
    const c = await pa(e, o, !0, !!n).catch(() => null);
    return c ? fu(t, c) : null;
  }
  const a = await pa(e, o, !1, !!n).catch(() => null);
  if (a?.kind === "file" || typeof a?.getFile == "function")
    return n ? a.createWritable?.() ?? null : await a.getFile?.() ?? null;
  const l = await pa(e, o, !0, !1).catch(() => null);
  return l ? fu(t, l) : null;
}, cw = (e, t) => {
  const r = [];
  return {
    async write(n) {
      const i = n && typeof n == "object" && "data" in n ? n.data : n;
      r.push(i);
    },
    async seek() {
    },
    async truncate() {
      r.length = 0;
    },
    async abort() {
      r.length = 0;
    },
    async close() {
      const n = t.split("/").filter(Boolean).pop() || "file", i = new File([new Blob(r)], n);
      await e.writeFile?.(t, i);
    }
  };
}, uw = async (e, t, r = !1, n) => {
  if (Jd(t, n)) {
    const i = await e.list(t).catch(() => []), s = t.endsWith("/") ? t : `${t}/`;
    return {
      kind: "directory",
      name: s.split("/").filter(Boolean).pop() || e.root.replace(/\//g, ""),
      path: s,
      entries: i
    };
  }
  return r && e.writeFile ? cw(e, t) : await e.readFile?.(t).catch(() => null) ?? null;
};
function fw(e) {
  return new Worker("/assets/OPFS.uniform.worker-B2zMPsrh.js", { name: e?.name });
}
var Ci = null, Cl = typeof ServiceWorkerGlobalScope < "u" && self instanceof ServiceWorkerGlobalScope, dw = "opfs-sw-bridge-v1", du = /* @__PURE__ */ new Map(), Ri = null, Oi = null, hw = 0, pw = () => {
  if (!Cl) return null;
  if (Oi) return Oi;
  try {
    return typeof BroadcastChannel > "u" ? null : (Oi = new BroadcastChannel(dw), Oi);
  } catch {
    return null;
  }
}, mw = (e, t = {}, r = 2500) => {
  const n = pw();
  if (!n) return Promise.reject(/* @__PURE__ */ new Error("SW OPFS bridge is unavailable"));
  const i = `sw-opfs-${Date.now()}-${++hw}`;
  return new Promise((s, o) => {
    let a = null;
    const l = (c) => {
      const u = c?.data || {};
      !u || typeof u != "object" || u?.type === "opfs-sw-response" && String(u?.requestId || "") === i && (n.removeEventListener("message", l), a && clearTimeout(a), u?.ok ? s(u?.result) : o(new Error(String(u?.error || "Unknown bridge error"))));
    };
    n.addEventListener("message", l), a = setTimeout(() => {
      n.removeEventListener("message", l), o(/* @__PURE__ */ new Error("SW OPFS bridge timeout"));
    }, r), n.postMessage({
      type: "opfs-sw-request",
      requestId: i,
      action: e,
      payload: t
    });
  });
}, vw = () => Ri || (Ri = new Promise(async (e) => {
  if (typeof Worker < "u" && !Cl) try {
    const t = await gp({
      name: "opfs-worker",
      script: fw
    });
    Ci = new yp("opfs-worker", async () => t, {
      timeout: 3e4,
      retries: 3,
      batching: !0,
      compression: !1
    }), e(Ci);
  } catch (t) {
    console.warn("OPFSUniformWorker instantiation failed, falling back to main thread...", t), Ci = null, e(null);
  }
  else
    Ci = null, e(null);
}), Ri), Rt = {
  readDirectory: async ({ rootId: e, path: t, create: r }) => {
    try {
      const n = await navigator.storage.getDirectory(), i = (t || "").trim().replace(/\/+/g, "/").split("/").filter((a) => a);
      let s = n;
      for (const a of i) s = await s.getDirectoryHandle(a, { create: r });
      const o = [];
      for await (const [a, l] of s.entries()) o.push([a, l]);
      return o;
    } catch (n) {
      return console.warn("Direct readDirectory error:", n), [];
    }
  },
  readFile: async ({ rootId: e, path: t, type: r }) => {
    try {
      const n = await navigator.storage.getDirectory(), i = (t || "").trim().replace(/\/+/g, "/").split("/").filter((l) => l), s = i.pop();
      let o = n;
      for (const l of i) o = await o.getDirectoryHandle(l, { create: !1 });
      const a = await (await o.getFileHandle(s, { create: !1 })).getFile();
      return r === "text" ? await a.text() : r === "arrayBuffer" ? await a.arrayBuffer() : a;
    } catch (n) {
      return console.warn("Direct readFile error:", n), null;
    }
  },
  writeFile: async ({ rootId: e, path: t, data: r }) => {
    try {
      const n = await navigator.storage.getDirectory(), i = (t || "").trim().replace(/\/+/g, "/").split("/").filter((l) => l), s = i.pop();
      let o = n;
      for (const l of i) o = await o.getDirectoryHandle(l, { create: !0 });
      const a = await (await o.getFileHandle(s, { create: !0 })).createWritable();
      return await a.write(r), await a.close(), !0;
    } catch (n) {
      return console.warn("Direct writeFile error:", n), !1;
    }
  },
  remove: async ({ rootId: e, path: t, recursive: r }) => {
    try {
      const n = await navigator.storage.getDirectory(), i = (t || "").trim().replace(/\/+/g, "/").split("/").filter((a) => a), s = i.pop();
      let o = n;
      for (const a of i) o = await o.getDirectoryHandle(a, { create: !1 });
      return await o.removeEntry(s, { recursive: r }), !0;
    } catch {
      return !1;
    }
  },
  copy: async ({ from: e, to: t }) => {
    try {
      const r = async (n, i) => {
        if (n.kind === "directory") for await (const [s, o] of n.entries()) if (o.kind === "directory") {
          const a = await i.getDirectoryHandle(s, { create: !0 });
          await r(o, a);
        } else {
          const a = await o.getFile(), l = await (await i.getFileHandle(s, { create: !0 })).createWritable();
          await l.write(a), await l.close();
        }
        else {
          const s = await n.getFile(), o = await i.createWritable();
          await o.write(s), await o.close();
        }
      };
      return await r(e, t), !0;
    } catch (r) {
      return console.warn("Direct copy error:", r), !1;
    }
  },
  observe: async () => !1,
  unobserve: async () => !0,
  mount: async () => !0,
  unmount: async () => !0
}, Dt = (e, t = {}, r = []) => Cl && Rt[e] ? mw(e, t).catch(() => Rt[e](t)) : new Promise(async (n, i) => {
  try {
    const s = await vw();
    if (!s)
      return Rt[e] ? n(Rt[e](t)) : i(/* @__PURE__ */ new Error("No worker channel available"));
    let o;
    try {
      o = await s.request(e, t);
    } catch (a) {
      if (Rt[e]) return n(Rt[e](t));
      throw a;
    }
    if (o === !1 && (e === "writeFile" || e === "remove" || e === "copy") && Rt[e])
      return n(Rt[e](t));
    n(o);
  } catch (s) {
    if (Rt[e]) try {
      return n(Rt[e](t));
    } catch (o) {
      return i(o);
    }
    i(s);
  }
}), Gd = (e) => {
  if (typeof e != "string") return e;
  e = e?.trim?.() || e, e?.endsWith?.("/") || (e = e?.trim?.()?.split?.("/")?.slice(0, -1)?.join?.("/")?.trim?.() || e);
  const t = e?.trim()?.endsWith("/") ? e : e + "/";
  return t?.startsWith("/") ? t : "/" + t;
}, yw = {
  startIn: "pictures",
  multiple: !1,
  types: [{
    description: "wallpaper",
    accept: { "image/*": [
      ".png",
      ".gif",
      ".jpg",
      ".jpeg",
      ".webp",
      ".jxl"
    ] }
  }]
}, gw = {
  startIn: "documents",
  multiple: !1,
  types: [{
    description: "files",
    accept: { "application/*": [
      ".txt",
      ".md",
      ".html",
      ".htm",
      ".css",
      ".js",
      ".json",
      ".csv",
      ".xml",
      ".jpg",
      ".jpeg",
      ".png",
      ".gif",
      ".webp",
      ".svg",
      ".ico",
      ".mp3",
      ".wav",
      ".mp4",
      ".webm",
      ".pdf",
      ".zip",
      ".rar",
      ".7z"
    ] }
  }]
}, Kd = async () => await navigator?.storage?.getDirectory?.() ?? null, us = async () => Ft() ? Kd() : Ml(), Nt = /* @__PURE__ */ new Map([
  ["/", us],
  ["/user/", us],
  ["/assets/", async () => (console.warn("Backend related API not implemented!"), null)]
]), Qd = () => {
  Nt.set("/", us), Nt.set("/user/", us), Ft() && qd() ? Nt.set("/idb/", () => Ml()) : Nt.delete("/idb/");
};
Gb(Qd);
Qd();
var fs = (e) => !!e && e.kind === "directory" && typeof e.getDirectoryHandle == "function", Mr = /* @__PURE__ */ new Map(), Zd = (e) => {
  const t = String(e || "").trim();
  if (!t || /^(?:https?:|blob:|data:|file:|mailto:)/i.test(t) || !t.startsWith("/")) return !1;
  let r = t;
  try {
    /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(t) && (r = new URL(t).pathname);
  } catch {
  }
  if (r.startsWith("/") || (r = `/${r}`), r === "/user" || r.startsWith("/user/") || r === "/idb" || r.startsWith("/idb/") || r === "/mounts" || r.startsWith("/mounts/") || r === "/sdcard" || r.startsWith("/sdcard/") || r === "/saf" || r.startsWith("/saf/") || r === "/desktop" || r.startsWith("/desktop/")) return !0;
  for (const n of Nt.keys())
    if (!(n === "/" || n === "/user/" || n === "/assets/") && (r === n || r.startsWith(n) || `${r}/` === n))
      return !0;
  return !1;
}, eh = (e) => {
  let t = String(e || "").trim() || "/";
  try {
    /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(t) && (t = new URL(t).pathname || t);
  } catch {
  }
  t.startsWith("/") || (t = `/${t}`);
  let r = null, n = -1;
  for (const [i, s] of Nt.entries()) (t === i || t.startsWith(i) || `${t}/` === i) && i.length > n && (r = {
    root: i,
    resolver: s
  }, n = i.length);
  return r;
}, bw = async (e, t) => {
  const r = String(t || "").split("/").filter(Boolean);
  if (!r.length) return null;
  let n = e;
  for (const i of r.slice(0, -1)) try {
    n = await n.getDirectoryHandle(i, { create: !1 });
  } catch {
    return null;
  }
  try {
    return await n.getFileHandle(r[r.length - 1], { create: !1 });
  } catch {
    return null;
  }
}, ww = (e, t) => {
  if (!t) return;
  const r = String(e || "").endsWith("/") ? String(e) : `${e}/`;
  if (!r.startsWith("/")) return;
  Nt.set(r, async () => t);
  const n = r.split("/").filter(Boolean);
  n[0] === "mounts" && n[1] && Mr.set(n[1], t), Mr.set(r, t);
}, mE = (e) => {
  const t = String(e || "").endsWith("/") ? String(e) : `${e}/`;
  Nt.delete(t), Mr.delete(t);
  const r = t.split("/").filter(Boolean);
  r[0] === "mounts" && r[1] && Mr.delete(r[1]);
}, vE = async (e, t) => {
  const r = e?.trim?.()?.replace?.(/^\//, "")?.trim?.()?.split?.("/")?.filter?.((i) => !!i?.trim?.())?.at?.(0), n = Mr?.get(r) ?? await showDirectoryPicker?.({
    mode: "readwrite",
    id: `${r}`
  })?.catch?.(console.warn.bind(console));
  if (n && r && typeof r == "string" && Mr?.set?.(r, n), n && typeof localStorage < "u" && localStorage?.setItem?.("opfs.mounted", JSON.stringify([...JSON.parse(localStorage?.getItem?.("opfs.mounted") || "[]"), r])), n && Dt("mount", {
    id: r,
    handle: n
  }), t && n && r == "user") {
    const i = await navigator?.storage?.getDirectory?.();
    await on(i, n, {})?.catch?.(console.warn.bind(console));
  }
  return n;
}, yE = async (e) => {
  typeof localStorage < "u" && localStorage?.setItem?.("opfs.mounted", JSON.stringify(JSON.parse(localStorage?.getItem?.("opfs.mounted") || "[]").filter((t) => t != e))), Dt("unmount", { id: e });
};
async function fn(e, t = "") {
  const r = async () => Ft() ? Kd() : Ml(), n = eh(t);
  if ((e == null || e == null || e?.trim?.()?.length == 0) && n && n.root !== "/") {
    const c = await n.resolver().catch(() => null);
    if (c) return c;
  }
  if ((e == null || e == null || e?.trim?.()?.length == 0) && (e = "/user/"), fs(e)) return e;
  const i = typeof e == "string" ? e?.trim?.()?.replace?.(/^\//, "")?.trim?.()?.split?.("/")?.filter?.((c) => !!c?.trim?.())?.at?.(0) : null;
  if (i && (typeof localStorage < "u" && JSON.parse(localStorage?.getItem?.("opfs.mounted") || "[]").includes(i) && (e = Mr?.get(i)), e || (e = await Nt?.get?.(`/${i}/`)?.() ?? await r())), fs(e)) return e;
  const s = t?.trim?.() || "/", o = s.startsWith("/") ? s : "/" + s;
  let a = null, l = 0;
  for (const [c, u] of Nt.entries()) o.startsWith(c) && c.length > l && (a = u, l = c.length);
  try {
    return (a ? await a() : null) || await r();
  } catch (c) {
    return console.warn("Failed to resolve root handle, falling back to user storage:", c), await r();
  }
}
function th(e = "", t) {
  if (!t?.trim()) return e;
  const r = t.trim();
  if (r.startsWith("/")) return r;
  const n = e.split("/").filter((s) => s?.trim()), i = r.split("/").filter((s) => s?.trim());
  for (const s of i) s !== "." && (s === ".." ? n.length > 0 && n.pop() : n.push(s));
  return "/" + n.join("/");
}
async function jt(e, t, r = "") {
  const n = th(r, t);
  return {
    rootHandle: await fn(e, n),
    resolvedPath: n
  };
}
function lt(e, t, r) {
  return e?.(t, r), null;
}
function Je(e, t) {
  console.trace(`[${e}] ${t}`);
}
function gE(e) {
  return e?.trim?.()?.split?.(".")?.[1];
}
function rh(e) {
  return e?.trim()?.endsWith?.("/") ? "directory" : "file";
}
function bE(e) {
  return {
    txt: "text/plain",
    md: "text/markdown",
    html: "text/html",
    htm: "text/html",
    css: "text/css",
    js: "application/javascript",
    json: "application/json",
    csv: "text/csv",
    xml: "application/xml",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    gif: "image/gif",
    webp: "image/webp",
    svg: "image/svg+xml",
    ico: "image/x-icon",
    mp3: "audio/mpeg",
    wav: "audio/wav",
    mp4: "video/mp4",
    webm: "video/webm",
    pdf: "application/pdf",
    zip: "application/zip",
    rar: "application/vnd.rar",
    "7z": "application/x-7z-compressed"
  }[e?.split?.(".")?.pop?.()?.toLowerCase?.()] || "application/octet-stream";
}
var xw = (e) => e?.trim?.()?.split?.(".")?.[1]?.trim?.()?.length > 0;
async function _t(e, t, { create: r = !1, basePath: n = "" } = {}, i = Je) {
  try {
    const { rootHandle: s, resolvedPath: o } = await jt(e, t, n), a = xt(o).split("/").filter((c) => !!c?.trim?.());
    a.length > 0 && xw(a[a.length - 1]?.trim?.()) && a?.pop?.();
    let l = s;
    if (a?.length > 0) {
      for (const c of a)
        if (l = await l?.getDirectoryHandle?.(c, { create: r }), !l) break;
    }
    return l;
  } catch (s) {
    return lt(i, "error", `getDirectoryHandle: ${s.message}`);
  }
}
async function ii(e, t, { create: r = !1, basePath: n = "" } = {}, i = Je) {
  try {
    const { rootHandle: s, resolvedPath: o } = await jt(e, t, n), a = xt(o), l = a.split("/").filter((d) => !!d?.trim?.());
    if (l?.length == 0) return null;
    const c = l.length > 0 ? l[l.length - 1]?.trim?.()?.replace?.(/\s+/g, "-") : "", u = l.length > 1 ? l?.slice(0, -1)?.join?.("/")?.trim?.()?.replace?.(/\s+/g, "-") : "";
    return a?.trim?.()?.endsWith?.("/") ? null : (await _t(s, u, {
      create: r,
      basePath: n
    }, i))?.getFileHandle?.(c, { create: r });
  } catch (s) {
    return lt(i, "error", `getFileHandle: ${s.message}`);
  }
}
async function Sw(e, t, r = {}, n = Je) {
  try {
    const { rootHandle: i, resolvedPath: s } = await jt(e, t, r?.basePath || "");
    if (rh(s) == "directory") {
      const o = await _t(i, s?.trim?.()?.replace?.(/\/$/, ""), r, n);
      if (o) return {
        type: "directory",
        handle: o
      };
    } else {
      const o = await ii(i, s, r, n);
      if (o) return {
        type: "file",
        handle: o
      };
    }
    return null;
  } catch (i) {
    return lt(n, "error", `getHandler: ${i.message}`);
  }
}
async function wE(e, t, r = {}, n = Je) {
  try {
    const { rootHandle: i, resolvedPath: s } = await jt(e, t, r?.basePath || "");
    return rh(s) == "directory" ? await _t(i, s?.trim?.()?.replace?.(/\/$/, ""), r, n) : await ii(i, s, r, n);
  } catch (i) {
    return lt(n, "error", `createHandler: ${i.message}`);
  }
}
var ma = /* @__PURE__ */ new Map(), xE = (e, t, r = console.warn.bind(console)) => {
  if (typeof e?.then == "function") return e?.then?.(t)?.catch?.(r);
  try {
    return t(e);
  } catch (n) {
    return r(n), null;
  }
};
function SE(e, t, r = { create: !1 }, n = Je) {
  let i = "", s = Fe(/* @__PURE__ */ new Map());
  const o = (async () => {
    try {
      const { rootHandle: p, resolvedPath: f } = await jt(e, t, r?.basePath || "");
      return i = `${p?.name || "root"}:${f}`, {
        rootHandle: p,
        resolvedPath: f
      };
    } catch {
      return {
        rootHandle: null,
        resolvedPath: ""
      };
    }
  })().then(async ({ rootHandle: p, resolvedPath: f }) => {
    if (!f) return null;
    const h = ma.get(i);
    if (h)
      return h.refCount++, s = h.mapCache, h;
    const m = Fe(/* @__PURE__ */ new Map());
    s = m;
    const v = Mu(), b = _t(p, f, r, n), k = async () => {
      const L = xt(f), M = await b, S = Jt(M) || Jt(p) || !Ft() ? await Promise.all(await Array.fromAsync(M?.entries?.() ?? [])) : await Dt("readDirectory", {
        rootId: "",
        path: L,
        create: r.create
      }, p ? [p] : []);
      if (!S) return m;
      const W = new Map(S);
      for (const Z of m.keys()) W.has(Z) || m.delete(Z);
      for (const [Z, de] of W) m.has(Z) || m.set(Z, de);
      return m;
    }, x = () => {
      Dt("unobserve", { id: v }), du.delete(v), ma.delete(i);
    };
    du.set(v, (L) => {
      for (const M of L)
        M?.name && (M.type === "modified" || M.type === "created" || M.type === "appeared" ? m.set(M.name, M.handle) : (M.type === "deleted" || M.type === "disappeared") && m.delete(M.name));
    });
    const _ = xt(f);
    !Jt(p) && Ft() && Dt("observe", {
      rootId: "",
      path: _,
      id: v
    }, p ? [p] : []), k();
    const P = {
      mapCache: m,
      dirHandle: b,
      resolvePath: f,
      observationId: v,
      refCount: 1,
      cleanup: x,
      updateCache: k
    };
    ma.set(i, P);
    const N = await Promise.all(await Array.fromAsync((await b)?.entries?.() ?? []));
    for (const [L, M] of N) m.has(L) || m.set(L, M);
    return {
      ...P,
      mapCache: m
    };
  });
  let a = !1;
  const l = () => {
    a || (a = !0, o.then((p) => {
      p && (p.refCount--, p.refCount <= 0 && p.cleanup());
    }).catch(console.warn));
  }, c = {
    get(p, f) {
      if (!(f === Symbol.toStringTag || f === Symbol.iterator || f === "toString" || f === "valueOf" || f === "inspect" || f === "constructor" || f === "__proto__" || f === "prototype")) {
        if (f === "dispose") return l;
        if (f === "getMap") return () => s;
        if (f === "entries") return () => s.entries();
        if (f === "keys") return () => s.keys();
        if (f === "values") return () => s.values();
        if (f === Symbol.iterator) return () => s[Symbol.iterator]();
        if (f === "size") return s.size;
        if (f === "has") return (h) => s.has(h);
        if (f === "get") return (h) => s.get(h);
        if (f === "entries") return () => s.entries();
        if (f === "keys") return () => s.keys();
        if (f === "values") return () => s.values();
        if (f === "refresh") return () => o.then((h) => h?.updateCache?.()).then(() => d);
        if (f === "then" || f === "catch" || f === "finally") {
          const h = o.then(() => !0);
          return h[f].bind(h);
        }
        return (...h) => o.then(async (m) => {
          if (!m) return;
          const v = await m.dirHandle, b = v?.[f];
          return typeof b == "function" ? b.apply(v, h) : b;
        });
      }
    },
    ownKeys() {
      return Array.from(s.keys());
    },
    getOwnPropertyDescriptor() {
      return {
        enumerable: !0,
        configurable: !0
      };
    }
  }, u = function() {
  }, d = new Proxy(u, c);
  return d;
}
async function nh(e, t, r = {}, n = Je) {
  try {
    const { rootHandle: i, resolvedPath: s } = await jt(e, t, r?.basePath || ""), o = xt(s);
    return Jt(i) || !Ft() ? await (await ii(i, s, r, n))?.getFile?.() : await Dt("readFile", {
      rootId: "",
      path: o,
      type: "blob"
    }, i ? [i] : []);
  } catch (i) {
    return lt(n, "error", `readFile: ${i.message}`);
  }
}
async function kE(e, t, r = {}, n = Je) {
  try {
    const i = await nh(e, t, r, n);
    return i ? URL.createObjectURL(i) : null;
  } catch (i) {
    return lt(n, "error", `readAsObjectURL: ${i.message}`);
  }
}
async function EE(e, t, r = {}, n = Je) {
  try {
    const i = await nh(e, t, r, n);
    return i ? await i.text() : "";
  } catch (i) {
    return lt(n, "error", `readFileUTF8: ${i.message}`);
  }
}
async function Hr(e, t, r, n = Je) {
  if (r?.kind === "file" && typeof r.getFile == "function" && (r = await r.getFile()), fs(r)) {
    const i = await _t(await fn(e, t), t + (t?.trim?.()?.endsWith?.("/") ? "" : "/") + (r?.name || "")?.trim?.()?.replace?.(/\s+/g, "-"), { create: !0 });
    return await on(r, i, {})?.catch?.(console.warn.bind(console));
  } else try {
    const { rootHandle: i, resolvedPath: s } = await jt(e, t, ""), o = xt(s);
    if (Jt(i) || !Ft()) {
      const a = await (await ii(i, s, { create: !0 }, n))?.createWritable?.();
      return a ? (await a.write(r), await a.close(), !0) : !1;
    }
    return await Dt("writeFile", {
      rootId: "",
      path: o,
      data: r
    }, i ? [i] : []) !== !1;
  } catch (i) {
    return lt(n, "error", `writeFile: ${i.message}`);
  }
}
async function PE(e, t, r = { create: !0 }, n = Je) {
  try {
    const { rootHandle: i, resolvedPath: s } = await jt(e, t, r?.basePath || "");
    return (await ii(i, s, r, n))?.createWritable?.();
  } catch (i) {
    return lt(n, "error", `getFileWriter: ${i.message}`);
  }
}
async function Rl(e, t, r = { recursive: !0 }, n = Je) {
  try {
    const { rootHandle: i, resolvedPath: s } = await jt(e, t, r?.basePath || ""), o = Dh(s);
    if (Jt(i) || !Ft()) {
      const l = xt(s).split("/").filter((d) => !!d?.trim?.());
      if (!l.length) return !1;
      const c = l.pop(), u = await _t(i, l.join("/") || "/", { create: !1 }, n);
      return u ? (await u.removeEntry(c, { recursive: r.recursive }), !0) : !1;
    }
    let a = !1;
    for (const l of o)
      if (a = await Dt("remove", {
        rootId: "",
        path: l,
        recursive: r.recursive
      }, i ? [i] : []), a !== !1) return !0;
    return a !== !1;
  } catch (i) {
    return lt(n, "error", `removeFile: ${i.message}`);
  }
}
async function ME(e, t, r = { recursive: !0 }, n = Je) {
  try {
    return Rl(e, t, r, n);
  } catch (i) {
    return lt(n, "error", `removeDirectory: ${i.message}`);
  }
}
async function _E(e, t, r = {}, n = Je) {
  try {
    return Rl(e, t, {
      recursive: !0,
      ...r
    }, n);
  } catch (i) {
    return lt(n, "error", `remove: ${i.message}`);
  }
}
var AE = async () => {
  const e = "showOpenFilePicker";
  return (window?.[e]?.bind?.(window) ?? (await import("./showOpenFilePicker-B7Qhd_hp.js"))?.[e])(yw);
}, kw = async (e, t) => {
  if (e instanceof FileSystemFileHandle && (e = await e.getFile()), typeof e == "string" && (e = Tl(await Ol(e))), t = t ?? e?.name, !t) return;
  if ("msSaveOrOpenBlob" in self.navigator && self.navigator.msSaveOrOpenBlob(e, t), e instanceof FileSystemDirectoryHandle) {
    let n = await showDirectoryPicker?.({ mode: "readwrite" })?.catch?.(console.warn.bind(console));
    return e && n ? (n = await _t(n, e?.name || "", { create: !0 })?.catch?.(console.warn.bind(console)) || n, await on(e, n, {})?.catch?.(console.warn.bind(console))) : void 0;
  }
  const r = await (self?.showOpenFilePicker ? new Promise((n) => n({
    showOpenFilePicker: self?.showOpenFilePicker?.bind?.(window),
    showSaveFilePicker: self?.showSaveFilePicker?.bind?.(window)
  })) : import("./showOpenFilePicker-B7Qhd_hp.js"));
  if (window?.showSaveFilePicker) {
    const n = await (await r?.showSaveFilePicker?.({ suggestedName: t })?.catch?.(console.warn.bind(console)))?.createWritable?.({ keepExistingData: !0 })?.catch?.(console.warn.bind(console));
    await n?.write?.(e)?.catch?.(console.warn.bind(console)), await n?.close?.()?.catch?.(console.warn.bind(console));
  } else {
    const n = document.createElement("a");
    try {
      n.href = URL.createObjectURL(e);
    } catch (i) {
      console.warn(i);
    }
    n.download = t, document.body.appendChild(n), n.click(), setTimeout(function() {
      document.body.removeChild(n), globalThis.URL.revokeObjectURL(n.href);
    }, 0);
  }
}, Ol = async (e = "", t = !1, r) => {
  const n = (typeof e == "string" ? e : e?.url || "").trim();
  if (!n) return null;
  let i = n;
  try {
    i = new URL(n, location?.origin || self?.location?.origin || "http://localhost").pathname || n;
  } catch {
  }
  const s = i?.trim?.() || "/", o = eh(s), a = nw(s), l = o && o.root !== "/" && o.root !== "/assets/" ? o.root : s.startsWith("/idb") ? "/idb/" : s.startsWith("/user") ? "/user/" : "";
  if (l) {
    const c = await fn(null, s).catch(() => null);
    if (fs(c)) {
      const u = await lw(c, s, l, t, r);
      if (u) return u;
    }
  }
  if (a) {
    const c = await uw(a, s, t, r);
    if (c) return c;
  }
  if (Zd(s) || t) return null;
  try {
    const c = String(location?.origin || self?.location?.origin || "").trim(), u = s.startsWith("/") ? new URL(s, c || "http://localhost").toString() : n, d = await fetch(u), p = await d?.blob()?.catch?.(console.warn.bind(console)), f = d?.headers?.get?.("Last-Modified"), h = f ? Date.parse(f) : 0;
    if (p) {
      const m = s?.substring?.(s?.lastIndexOf?.("/") + 1) || "resource";
      return new File([p], m, {
        type: p?.type,
        lastModified: isNaN(h) ? 0 : h
      });
    }
  } catch (c) {
    return lt(Je, "error", `provide: ${c.message}`);
  }
  return null;
}, Ew = (e) => e?.types?.length > 0 ? e?.getType?.(Array.from(e?.types || [])?.at?.(-1)) : null, ih = async (e, t = "/user/".trim?.()?.replace?.(/\s+/g, "-"), r) => {
  const n = await fn(null), i = Gd(xt(t))?.replace?.("/user", "")?.trim?.();
  e = e instanceof File ? e : new File([e], Mu() + "." + (e?.type?.split?.("/")?.[1] || "tmp"));
  const s = i + (e?.name || "wallpaper")?.trim?.()?.replace?.(/\s+/g, "-");
  return await Hr(n, s, e), r?.set?.("/user" + s?.trim?.()?.replace?.(/\s+/g, "-"), e), "/user" + s?.trim?.();
}, TE = async (e = "/user/", t = null) => {
  if (e = xt(e), !globalThis.showDirectoryPicker) return;
  const r = await showDirectoryPicker?.({
    mode: "readonly",
    id: t
  })?.catch?.(console.warn.bind(console));
  if (!r) return;
  const n = await _t(await fn(null), e + (e?.trim?.()?.endsWith?.("/") ? "" : "/") + r.name?.trim?.()?.replace?.(/\s+/g, "-"), { create: !0 });
  if (n)
    return await on(r, n, {})?.catch?.(console.warn.bind(console));
}, CE = async (e = "/user/".trim?.()?.replace?.(/\s+/g, "-"), t) => {
  const r = "showOpenFilePicker";
  return e = xt(e), (window?.[r]?.bind?.(window) ?? (await import("./showOpenFilePicker-B7Qhd_hp.js"))?.[r])({
    ...gw,
    multiple: !0
  })?.then?.(async (n = []) => {
    for (const i of n) {
      const s = i instanceof File ? i : await i?.getFile?.();
      await ih(s, e, t);
    }
  });
}, kn = typeof Image < "u" ? new Image() : null;
if (kn) {
  kn.decoding = "async", kn.width = 24, kn.height = 24;
  try {
    kn.src = URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 384 512"><!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path d="M0 64C0 28.7 28.7 0 64 0L224 0l0 128c0 17.7 14.3 32 32 32l128 0 0 288c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm384 64l-128 0L256 0 384 128z"/></svg>'], { type: "image/svg+xml" }));
  } catch {
  }
}
var RE = (e, t, r = "") => {
  try {
    const n = URL.createObjectURL(t);
    t?.type && t?.type != "text/plain" ? e?.items?.add?.(t, t?.type || "text/plain") : e?.add?.(t), r && e?.items?.add?.(r, "text/plain"), e?.setData?.("text/uri-list", n), e?.setData?.("DownloadURL", t?.type + ":" + t?.name + ":" + n);
  } catch {
  }
}, OE = async (e) => {
  const t = e?.items?.[0], r = t?.types?.find?.((i) => i?.startsWith?.("image/")), n = await (e?.files?.[0] ?? ((r ? t?.getType?.(r) : null) || Ew(t)));
  return ih(n, "/user/temp/".trim?.()?.replace?.(/\s+/g, "-"));
}, zE = async (e = null, t = "", r = {}, n = Je) => {
  try {
    const { rootHandle: i, resolvedPath: s } = await jt(e, t, r?.basePath || ""), o = xt(s);
    if (Jt(i) || !Ft()) return Rl(i, s, {
      recursive: !0,
      basePath: r?.basePath
    }, n);
    await Dt("remove", {
      rootId: "",
      path: o,
      recursive: !0
    }, i ? [i] : []);
  } catch (i) {
    return lt(n, "error", `clearAllInDirectory: ${i.message}`);
  }
}, on = async (e, t, r = {}, n = Je) => Jt(e) || Jt(t) || !Ft() ? Yd(e, t) : Dt("copy", {
  from: e,
  to: t
}, [e, t]), Pw = (e, t = "/user/", r = null, n) => {
  const i = [], s = Array.from(e?.items ?? []), o = Array.from(e?.files ?? []), a = Array.isArray(e) ? e : [...e?.[Symbol.iterator] ? e : [e]];
  return Promise.try(async () => {
    const l = await fn(r), c = async (d) => {
      let p;
      if (d.kind === "file" || d.kind === "directory") try {
        p = await d.getAsFileSystemHandle?.();
      } catch {
      }
      if (p) {
        if (p.kind === "directory") {
          const f = await _t(l, t + (p.name || "").trim().replace(/\s+/g, "-"), { create: !0 });
          f && i.push(on(p, f, { create: !0 }));
        } else {
          const f = await p.getFile(), h = t + (f.name || p.name).trim().replace(/\s+/g, "-");
          i.push(Hr(l, h, f).then(() => n?.(f, h)));
        }
        return;
      }
      if (d.kind === "file" || d instanceof File) {
        const f = d instanceof File ? d : d.getAsFile();
        if (f) {
          const h = t + f.name.trim().replace(/\s+/g, "-");
          i.push(Hr(l, h, f).then(() => n?.(f, h)));
        }
        return;
      }
    };
    if (s?.length > 0) for (const d of s) await c(d);
    if (o?.length > 0) for (const d of o) await c(d);
    if (a?.length > 0) for (const d of a) await c(d);
    const u = e?.getData?.("text/uri-list") || e?.getData?.("text/plain");
    if (u && typeof u == "string") {
      const d = u.split(/\r?\n/).filter(Boolean);
      for (const p of d)
        if (!p.startsWith("file://"))
          if (p.startsWith("/user/")) {
            const f = p.trim();
            i.push(Promise.try(async () => {
              const h = await Sw(l, f);
              if (h?.handle) {
                const m = f.split("/").filter(Boolean).pop();
                if (h.type === "directory") {
                  const v = await _t(l, t + m, { create: !0 });
                  await on(h.handle, v, { create: !0 });
                } else {
                  const v = await h.handle.getFile(), b = t + m;
                  await Hr(l, b, v), n?.(v, b);
                }
              }
            }));
          } else i.push(Promise.try(async () => {
            const f = Tl(await Ol(p));
            if (f) {
              const h = t + f.name;
              await Hr(l, h, f), n?.(f, h);
            }
          }));
    }
    if (a?.[0] instanceof ClipboardItem) {
      for (const d of a) for (const p of d.types) if (p.startsWith("image/") || p.startsWith("text/")) {
        const f = await d.getType(p), h = p.split("/")[1].split("+")[0] || "txt", m = new File([f], `clipboard-${Date.now()}.${h}`, { type: p }), v = t + m.name;
        i.push(Hr(l, v, m).then(() => n?.(m, v)));
      }
    }
    await Promise.allSettled(i).catch(console.warn.bind(console));
  });
};
function $E(e) {
  const t = typeof e == "string" ? e : e.name, r = typeof e == "string" ? "" : e.type;
  return /\.(md|markdown|mdown|mkd|mkdn|mdtxt|mdtext)$/i.test(t) || r === "text/markdown";
}
function NE(e) {
  const t = typeof e == "string" ? e : e.name;
  return (typeof e == "string" ? "" : e.type).startsWith("text/") ? !0 : /\.(txt|text|log|json|xml|yaml|yml|toml|ini|cfg|conf)$/i.test(t);
}
function IE(e) {
  const t = typeof e == "string" ? e : e.name;
  return (typeof e == "string" ? "" : e.type).startsWith("image/") ? !0 : /\.(jpg|jpeg|png|gif|webp|svg|bmp|ico|avif)$/i.test(t);
}
function LE(e) {
  const t = typeof e == "string" ? e : e.name;
  return /\.(js|ts|jsx|tsx|py|rb|go|rs|c|cpp|h|hpp|java|kt|swift|php|cs|css|scss|sass|less|html|vue|svelte)$/i.test(t);
}
async function Mw(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(n.result), n.onerror = () => r(/* @__PURE__ */ new Error("Failed to read file")), n.readAsText(e);
  });
}
async function DE(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(n.result), n.onerror = () => r(/* @__PURE__ */ new Error("Failed to read file")), n.readAsDataURL(e);
  });
}
async function FE(e) {
  return new Promise((t, r) => {
    const n = new FileReader();
    n.onload = () => t(n.result), n.onerror = () => r(/* @__PURE__ */ new Error("Failed to read file")), n.readAsArrayBuffer(e);
  });
}
function HE(e, t, r = "text/plain") {
  return new File([e], t, { type: r });
}
function jE(e, t = "document.md") {
  return new File([e], t, { type: "text/markdown" });
}
function WE(e, t = "data.json") {
  const r = JSON.stringify(e, null, 2);
  return new File([r], t, { type: "application/json" });
}
function sh(e, t, r = "text/plain") {
  const n = new Blob([e], { type: r });
  kw(n, t);
}
function BE(e, t = "document.md") {
  sh(e, t, "text/markdown");
}
async function _w(e = "*") {
  return new Promise((t) => {
    const r = document.createElement("input");
    r.type = "file", r.accept = e, r.onchange = () => {
      t(r.files?.[0] || null);
    }, r.oncancel = () => t(null), r.click();
  });
}
async function UE(e = "*") {
  return new Promise((t) => {
    const r = document.createElement("input");
    r.type = "file", r.accept = e, r.multiple = !0, r.onchange = () => {
      t(Array.from(r.files || []));
    }, r.oncancel = () => t([]), r.click();
  });
}
async function VE(e, t = "document.md", r = [{
  description: "Markdown",
  accept: { "text/markdown": [".md"] }
}]) {
  try {
    if ("showSaveFilePicker" in window) {
      const n = await (await window.showSaveFilePicker({
        suggestedName: t,
        types: r
      })).createWritable();
      return await n.write(e), await n.close(), !0;
    }
  } catch (n) {
    if (n.name === "AbortError") return !1;
  }
  return sh(e, t), !0;
}
async function qE(e = [{
  description: "Markdown",
  accept: { "text/markdown": [".md", ".markdown"] }
}]) {
  try {
    if ("showOpenFilePicker" in window) {
      const [r] = await window.showOpenFilePicker({ types: e }), n = await r.getFile();
      return {
        content: await n.text(),
        filename: n.name
      };
    }
  } catch (r) {
    if (r.name === "AbortError") return null;
  }
  const t = await _w();
  return t ? {
    content: await Mw(t),
    filename: t.name
  } : null;
}
var Aw = (e) => {
  const t = String(e || "").split("/").filter(Boolean);
  if (!t.length || t.some((r) => r === "." || r === "..")) throw new Error("A non-empty safe storage namespace is required");
  return `/${t.join("/")}`;
}, En = (e, t = "") => {
  const r = String(t || "").trim(), n = (r.startsWith("/") ? r : `${e}/${r}`).split("/").filter(Boolean);
  if (!n.length || n.some((s) => s === "." || s === "..")) throw new Error("Unsafe OPFS storage path");
  const i = `/${n.join("/")}`;
  if (i !== e && !i.startsWith(`${e}/`)) throw new Error("Storage path escapes its namespace");
  return i;
}, Tw = (e) => [...new Uint8Array(e)].map((t) => t.toString(16).padStart(2, "0")).join(""), Cw = async (e) => {
  if (!globalThis.crypto?.subtle) throw new Error("Web Crypto is required for content-addressed storage");
  return Tw(await globalThis.crypto.subtle.digest("SHA-256", await e.arrayBuffer()));
}, hu = null, Rw = () => (hu ??= import("./OPFS-Dl3uDlAZ.js").then(({ readFile: e, removeFile: t, writeFile: r }) => ({
  async read(n) {
    return await e(null, n).catch(() => null);
  },
  async write(n, i) {
    if (!await r(null, n, typeof i == "string" ? new Blob([i], { type: "application/json" }) : i).catch(() => !1)) throw new Error(`Could not write ${n}`);
  },
  async removeTree(n) {
    if (!await t(null, n, { recursive: !0 }).catch(() => !1)) throw new Error(`Could not clear ${n}`);
  }
})), hu), XE = (e, t) => {
  const r = Aw(e), n = () => t ? Promise.resolve(t) : Rw();
  return {
    async put(i) {
      if (!(i instanceof File)) throw new TypeError("Content store accepts File instances only");
      const s = await Cw(i), o = En(r, `blobs/${s}`), a = await n();
      return await a.read(o) || await a.write(o, i), {
        hash: s,
        path: o,
        name: i.name || "attachment",
        type: i.type || "application/octet-stream",
        size: i.size,
        lastModified: i.lastModified || Date.now()
      };
    },
    async get(i) {
      try {
        if (!i?.path || !i?.hash) return null;
        const s = En(r, i.path), o = await (await n()).read(s);
        return o ? new File([o], i.name || "attachment", {
          type: i.type || o.type || "application/octet-stream",
          lastModified: i.lastModified || Date.now()
        }) : null;
      } catch {
        return null;
      }
    },
    async readJson(i) {
      try {
        const s = await (await n()).read(En(r, i));
        return s ? JSON.parse(await s.text()) : null;
      } catch {
        return null;
      }
    },
    async writeJson(i, s) {
      await (await n()).write(En(r, i), new Blob([JSON.stringify(s)], { type: "application/json" }));
    },
    async clear(i = "") {
      await (await n()).removeTree(En(r, i));
    }
  };
}, YE = {
  FRONTEND_CHOICE: "rs-frontend-choice",
  FRONTEND_REMEMBER: "rs-frontend-choice-remember",
  THEME: "rs-theme",
  SETTINGS: "rs-settings",
  BOOT_STYLE: "rs-boot-style",
  BOOT_SHELL: "rs-boot-shell",
  BOOT_SHELL_LAST_ACTIVE: "rs-boot-shell-last-active",
  BOOT_VIEW: "rs-boot-view",
  BOOT_REMEMBER: "rs-boot-remember",
  SHELL_CHOICE: "rs-shell-choice",
  SHELL_REMEMBER: "rs-shell-remember",
  WORKCENTER_STATE: "rs-workcenter-state",
  VIEWER_STATE: "rs-viewer-state",
  EDITOR_STATE: "rs-editor-state",
  EXPLORER_STATE: "view-explorer-state",
  EXPLORER_PATH: "view-explorer-path",
  LAST_MARKDOWN: "rs-last-markdown",
  HISTORY: "rs-history",
  RECENT_FILES: "rs-recent-files",
  AI_CONFIG: "rs-ai-config"
};
function JE(e, t) {
  try {
    const r = localStorage.getItem(e);
    return r === null ? t : JSON.parse(r);
  } catch {
    return t;
  }
}
function GE(e, t) {
  try {
    return localStorage.setItem(e, JSON.stringify(t)), !0;
  } catch {
    return !1;
  }
}
function KE(e) {
  try {
    return localStorage.removeItem(e), !0;
  } catch {
    return !1;
  }
}
function QE(e, t = "") {
  try {
    return localStorage.getItem(e) || t;
  } catch {
    return t;
  }
}
function ZE(e, t) {
  try {
    return localStorage.setItem(e, t), !0;
  } catch {
    return !1;
  }
}
function eP() {
  try {
    const e = "__storage_test__";
    return localStorage.setItem(e, e), localStorage.removeItem(e), !0;
  } catch {
    return !1;
  }
}
function tP(e, t) {
  try {
    const r = sessionStorage.getItem(e);
    return r === null ? t : JSON.parse(r);
  } catch {
    return t;
  }
}
function rP(e, t) {
  try {
    return sessionStorage.setItem(e, JSON.stringify(t)), !0;
  } catch {
    return !1;
  }
}
function nP(e) {
  try {
    return sessionStorage.removeItem(e), !0;
  } catch {
    return !1;
  }
}
var Ow = "crossword-storage", _r = "keyvalue", zw = 1, zi = null;
function zl(e = Ow, t = _r) {
  return zi || (zi = new Promise((r, n) => {
    const i = indexedDB.open(e, zw);
    i.onerror = () => n(i.error), i.onsuccess = () => r(i.result), i.onupgradeneeded = () => {
      const s = i.result;
      s.objectStoreNames.contains(t) || s.createObjectStore(t);
    };
  }), zi);
}
async function iP(e) {
  try {
    const t = await zl();
    return new Promise((r, n) => {
      const i = t.transaction(_r, "readonly").objectStore(_r).get(e);
      i.onerror = () => n(i.error), i.onsuccess = () => r(i.result ?? null);
    });
  } catch {
    return null;
  }
}
async function sP(e, t) {
  try {
    const r = await zl();
    return new Promise((n, i) => {
      const s = r.transaction(_r, "readwrite").objectStore(_r).put(t, e);
      s.onerror = () => i(s.error), s.onsuccess = () => n(!0);
    });
  } catch {
    return !1;
  }
}
async function oP(e) {
  try {
    const t = await zl();
    return new Promise((r, n) => {
      const i = t.transaction(_r, "readwrite").objectStore(_r).delete(e);
      i.onerror = () => n(i.error), i.onsuccess = () => r(!0);
    });
  } catch {
    return !1;
  }
}
var $l = class {
  dbName;
  storeName;
  db = null;
  constructor(e, t) {
    this.dbName = e, this.storeName = t;
  }
  async open() {
    return this.db ? this.db : new Promise((e, t) => {
      const r = indexedDB.open(this.dbName, 1);
      r.onerror = () => t(r.error), r.onsuccess = () => {
        this.db = r.result, e(this.db);
      }, r.onupgradeneeded = (n) => {
        const i = n.target.result;
        i.objectStoreNames.contains(this.storeName) || i.createObjectStore(this.storeName, { keyPath: "id" });
      };
    });
  }
  async get(e) {
    const t = await this.open();
    return new Promise((r, n) => {
      const i = t.transaction([this.storeName], "readonly").objectStore(this.storeName).get(e);
      i.onerror = () => n(i.error), i.onsuccess = () => r(i.result || null);
    });
  }
  async set(e, t) {
    const r = await this.open();
    return new Promise((n, i) => {
      const s = r.transaction([this.storeName], "readwrite").objectStore(this.storeName).put({
        id: e,
        ...t
      });
      s.onerror = () => i(s.error), s.onsuccess = () => n();
    });
  }
  async delete(e) {
    const t = await this.open();
    return new Promise((r, n) => {
      const i = t.transaction([this.storeName], "readwrite").objectStore(this.storeName).delete(e);
      i.onerror = () => n(i.error), i.onsuccess = () => r();
    });
  }
  async getAll() {
    const e = await this.open();
    return new Promise((t, r) => {
      const n = e.transaction([this.storeName], "readonly").objectStore(this.storeName).getAll();
      n.onerror = () => r(n.error), n.onsuccess = () => t(n.result || []);
    });
  }
  async clear() {
    const e = await this.open();
    return new Promise((t, r) => {
      const n = e.transaction([this.storeName], "readwrite").objectStore(this.storeName).clear();
      n.onerror = () => r(n.error), n.onsuccess = () => t();
    });
  }
  close() {
    this.db?.close(), this.db = null;
  }
}, aP = new $l("rs-workcenter", "data"), lP = new $l("rs-history", "entries"), cP = new $l("rs-settings", "config"), Gt = "application/octet-stream", $w = /^data:(?<mime>[^;,]+)?(?<params>(?:;[^,]*)*?),(?<data>[\s\S]*)$/i;
function Nw() {
  return typeof Uint8Array.fromBase64 == "function";
}
function Iw(e) {
  return typeof e.toBase64 == "function";
}
function Xr(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function Ya(e) {
  return /%[0-9A-Fa-f]{2}/.test(e) || e.includes("+");
}
function Lw(e) {
  const t = (e || "").toLowerCase();
  return t.startsWith("text/") || t.includes("json") || t.includes("xml") || t.includes("svg") || t.includes("javascript") || t.includes("ecmascript");
}
function pu(e) {
  const t = e.buffer;
  if (t instanceof ArrayBuffer) return t.slice(e.byteOffset, e.byteOffset + e.byteLength);
  const r = new ArrayBuffer(e.byteLength);
  return new Uint8Array(r).set(e), r;
}
function Ja(e) {
  const t = (e || "").trim();
  if (!t.toLowerCase().startsWith("data:")) return null;
  const r = t.match($w);
  return r?.groups ? {
    mimeType: (r.groups.mime || Gt).trim() || Gt,
    isBase64: (r.groups.params || "").toLowerCase().includes(";base64"),
    data: r.groups.data ?? ""
  } : null;
}
function mu(e, t = {}) {
  const r = t.alphabet || "base64", n = t.lastChunkHandling || "loose", i = (e || "").trim();
  if (Nw()) return Uint8Array.fromBase64(i, {
    alphabet: r,
    lastChunkHandling: n
  });
  const s = r === "base64url" ? i.replace(/-/g, "+").replace(/_/g, "/") : i, o = (4 - s.length % 4) % 4, a = s + "=".repeat(o), l = typeof atob == "function" ? atob(a) : "", c = new Uint8Array(l.length);
  for (let u = 0; u < l.length; u++) c[u] = l.charCodeAt(u);
  return c;
}
function Dw(e, t = {}) {
  const r = t.alphabet || "base64";
  if (Iw(e)) return e.toBase64({ alphabet: r });
  const n = 32768;
  let i = "";
  for (let o = 0; o < e.length; o += n) i += String.fromCharCode(...e.subarray(o, o + n));
  const s = typeof btoa == "function" ? btoa(i) : "";
  return r !== "base64url" ? s : s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
async function Nl(e) {
  const t = await e.arrayBuffer();
  return new Uint8Array(t);
}
async function Fw(e, t = "utf-8") {
  if (typeof e.text == "function") return await e.text();
  const r = await Nl(e);
  return new TextDecoder(t).decode(r);
}
async function Hw(e, t = {}) {
  return Dw(await Nl(e), t);
}
async function jw(e, t = {}) {
  const r = (t.mimeType || e.type || Gt).trim() || Gt;
  if (t.base64 ?? !Lw(r)) return `data:${r};base64,${await Hw(e, t.base64Options || {})}`;
  const n = await Fw(e, t.textEncoding || "utf-8");
  return `data:${r},${t.uriComponent ? encodeURIComponent(n) : n}`;
}
async function uP(e, t = {}) {
  return await jw(e, t);
}
function oh(e) {
  const t = (e || "").trim();
  if (!t) return {
    isBase64: !1,
    alphabet: "base64"
  };
  const r = /[-_]/.test(t) && !/[+/]/.test(t) ? "base64url" : "base64", n = (r === "base64url" ? t.replace(/-/g, "+").replace(/_/g, "/") : t).replace(/[\r\n\s]/g, "");
  return /^[A-Za-z0-9+/]*={0,2}$/.test(n) ? n.length < 8 ? {
    isBase64: !1,
    alphabet: r
  } : {
    isBase64: !0,
    alphabet: r
  } : {
    isBase64: !1,
    alphabet: r
  };
}
function vu(e) {
  try {
    return typeof URL > "u" ? !1 : typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function Ww(e) {
  const t = (e || "").toLowerCase().split(";")[0].trim();
  if (!t) return "bin";
  const r = {
    "text/plain": "txt",
    "text/markdown": "md",
    "text/html": "html",
    "application/json": "json",
    "application/xml": "xml",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/svg+xml": "svg",
    "application/pdf": "pdf"
  };
  if (r[t]) return r[t];
  const n = t.indexOf("/");
  if (n <= 0 || n >= t.length - 1) return "bin";
  let i = t.slice(n + 1);
  return i.includes("+") && (i = i.split("+")[0]), i.includes(".") && (i = i.split(".").pop() || i), i || "bin";
}
function yu(e) {
  let t = 2166136261;
  for (let r = 0; r < e.length; r++)
    t ^= e[r], t = Math.imul(t, 16777619);
  return (t >>> 0).toString(16).padStart(8, "0").repeat(8);
}
async function Bw(e) {
  try {
    const t = globalThis.crypto?.subtle;
    if (!t) return yu(e);
    const r = await t.digest("SHA-256", e), n = new Uint8Array(r);
    return Array.from(n, (i) => i.toString(16).padStart(2, "0")).join("");
  } catch {
    return yu(e);
  }
}
function gu(e) {
  return oh(e).isBase64;
}
async function fP(e, t = {}) {
  const r = t.maxBytes ?? 52428800, n = (t.namePrefix || "asset").trim() || "asset", i = t.preserveFileName ?? !1;
  let s = "text", o, a = null;
  if (e instanceof File)
    s = "file", a = e, o = t.mimeType && t.mimeType !== e.type ? new Blob([await e.arrayBuffer()], { type: t.mimeType }) : e;
  else if (e instanceof Blob)
    s = "blob", o = t.mimeType && t.mimeType !== e.type ? new Blob([await e.arrayBuffer()], { type: t.mimeType }) : e;
  else {
    const m = (e instanceof URL ? e.toString() : String(e ?? "")).trim(), v = Ja(m), b = t.uriComponent || Ya(m) ? Xr(m) : m;
    v ? s = "data-url" : vu(m) ? s = "url" : gu(m) ? s = "base64" : b !== m && (Ja(b) || gu(b) || vu(b)) ? s = "uri" : s = "text", o = await Uw(s === "uri" ? b : m, {
      mimeType: t.mimeType,
      uriComponent: t.uriComponent,
      isBase64: s === "base64" ? !0 : void 0,
      maxBytes: r
    });
  }
  const l = await Nl(o);
  if (l.byteLength > r) throw new Error(`Data too large: ${l.byteLength} bytes`);
  const c = await Bw(l), u = (t.mimeType || o.type || Gt).trim() || Gt, d = Ww(u), p = t.filename || `${n}-${c.slice(0, 16)}.${d}`, f = i && a?.name ? a.name : p, h = a && i && !t.mimeType ? a : new File([o], f, { type: u });
  return {
    hash: c,
    name: h.name,
    type: h.type || u,
    size: h.size,
    source: s,
    file: h
  };
}
async function ah(e, t = {}) {
  const r = t.maxBytes ?? 52428800, n = (e ?? "").trim(), i = Ja(n);
  if (i) {
    const u = t.mimeType || i.mimeType || Gt, d = t.uriComponent || Ya(i.data) ? Xr(i.data) : i.data;
    if (t.isBase64 ?? i.isBase64) {
      const f = mu(d, {
        alphabet: t.base64?.alphabet || "base64",
        lastChunkHandling: t.base64?.lastChunkHandling || "loose"
      });
      if (f.byteLength > r) throw new Error(`Decoded data too large: ${f.byteLength} bytes`);
      const h = new Blob([pu(f)], { type: u });
      return t.asFile ? new File([h], t.filename || "file", { type: u }) : h;
    }
    const p = new Blob([d], { type: u });
    return t.asFile ? new File([p], t.filename || "file", { type: u }) : p;
  }
  try {
    if (typeof URL < "u" && URL.canParse?.(n)) {
      const u = await (await fetch(n)).blob(), d = t.mimeType || u.type || Gt, p = u.type === d ? u : new Blob([await u.arrayBuffer()], { type: d });
      return t.asFile ? new File([p], t.filename || "file", { type: d }) : p;
    }
  } catch {
  }
  const s = t.uriComponent || Ya(n) ? Xr(n) : n, o = oh(s), a = t.isBase64 ?? o.isBase64, l = t.mimeType || (a ? Gt : "text/plain;charset=utf-8");
  if (a) {
    const u = mu(s, {
      alphabet: t.base64?.alphabet || o.alphabet,
      lastChunkHandling: t.base64?.lastChunkHandling || "loose"
    });
    if (u.byteLength > r) throw new Error(`Decoded data too large: ${u.byteLength} bytes`);
    const d = new Blob([pu(u)], { type: l });
    return t.asFile ? new File([d], t.filename || "file", { type: l }) : d;
  }
  const c = new Blob([s], { type: l });
  return t.asFile ? new File([c], t.filename || "file", { type: l }) : c;
}
async function Uw(e, t = {}) {
  return await ah(e, {
    ...t,
    asFile: !1
  });
}
async function dP(e, t, r = {}) {
  return await ah(e, {
    ...r,
    asFile: !0,
    filename: t
  });
}
var Vw = (e) => {
  if (typeof Buffer < "u") return new Uint8Array(Buffer.from(e, "base64"));
  const t = atob(e), r = new Uint8Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = t.charCodeAt(n);
  return r;
}, lh = (e) => {
  if (!e.ok || !e.file?.body) return null;
  const t = e.file.encoding === "utf8" ? new TextEncoder().encode(e.file.body) : Vw(e.file.body);
  return new File([t], e.file.name || "file", { type: e.file.type || "" });
}, qw = (e = Pu) => ({ async request(t) {
  const r = t.id || Ka(), n = await fetch(e, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      t: "fs",
      id: r,
      ...t
    })
  }), i = await n.json().catch(() => null);
  return Vi(i) ? i : {
    t: "fs-result",
    id: r,
    ok: !1,
    error: `https ${n.status}`
  };
} }), Xw = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.addEventListener("message", (r) => {
    const n = typeof r.data == "string" ? r.data : "";
    let i = null;
    try {
      i = JSON.parse(n);
    } catch {
      return;
    }
    Vi(i) && (t.get(i.id)?.(i), t.delete(i.id));
  }), { request(r) {
    const n = r.id || Ka();
    return new Promise((i, s) => {
      if (e.readyState !== 1) {
        s(/* @__PURE__ */ new Error("ws closed"));
        return;
      }
      t.set(n, i), e.send(JSON.stringify({
        t: "fs",
        id: n,
        ...r
      })), setTimeout(() => {
        t.delete(n) && s(/* @__PURE__ */ new Error("ws timeout"));
      }, 8e3);
    });
  } };
}, Yw = (e, t = Ph) => ({ request(r) {
  const n = r.id || Ka(), i = {
    t: "fs",
    id: n,
    ...r
  };
  return new Promise((s, o) => {
    const a = setTimeout(() => o(/* @__PURE__ */ new Error("sio timeout")), 8e3), l = (c) => {
      clearTimeout(a), Vi(c) ? s(c) : o(/* @__PURE__ */ new Error("sio bad reply"));
    };
    try {
      e.emit(t, i, l);
    } catch {
      e.emit(t, i);
      const c = (u) => {
        Vi(u) && u.id === n && (e.on, l(u));
      };
      e.on(t, c);
    }
  });
} }), Jw = (e) => {
  const t = typeof location < "u" ? location.origin : "http://localhost", r = new URL(e.replace(/\/+$/, "") + "/ws", t);
  return r.pathname = Mh, r.protocol = r.protocol === "https:" ? "wss:" : "ws:", r.toString();
}, Gw = (e, t = 1500) => new Promise((r) => {
  if (typeof WebSocket > "u") {
    r(null);
    return;
  }
  let n = !1;
  const i = (s) => {
    n || (n = !0, r(s));
  };
  try {
    const s = new WebSocket(e), o = setTimeout(() => {
      try {
        s.close();
      } catch {
      }
      i(null);
    }, t);
    s.addEventListener("open", () => {
      clearTimeout(o), i(s);
    }), s.addEventListener("error", () => {
      clearTimeout(o), i(null);
    });
  } catch {
    i(null);
  }
}), Kw = async () => {
  const e = globalThis.io;
  if (typeof e != "function") return null;
  try {
    const t = e({
      path: "/socket.io",
      transports: ["websocket", "polling"]
    });
    return t ? (await new Promise((r, n) => {
      const i = setTimeout(() => n(/* @__PURE__ */ new Error("sio connect")), 1500);
      t.on?.("connect", () => {
        clearTimeout(i), r();
      }), t.on?.("connect_error", () => {
        clearTimeout(i), n(/* @__PURE__ */ new Error("sio connect"));
      });
    }).catch(() => {
      throw t.close?.(), new Error("sio connect");
    }), Yw(t)) : null;
  } catch {
    return null;
  }
}, Qw = async (e) => {
  const t = e?.httpPath || Pu, r = qw(t), n = await r.request({ op: "mounts" }).catch(() => null);
  if (!n?.ok) return null;
  if (e?.wsUrl || n.ws === !0) {
    const i = await Gw(e?.wsUrl || Jw(t));
    if (i) {
      const s = Xw(i);
      if ((await s.request({ op: "mounts" }).catch(() => null))?.ok) return s;
      try {
        i.close();
      } catch {
      }
    }
  }
  if (n.socketio === !0) {
    const i = await Kw();
    if (i && (await i.request({ op: "mounts" }).catch(() => null))?.ok)
      return i;
  }
  return r;
}, Zw = (e, t) => ({
  root: e,
  async list(r) {
    const n = await t.request({
      op: "list",
      path: r
    });
    return n.ok ? n.entries ?? [] : [];
  },
  async readFile(r) {
    const n = await t.request({
      op: "read",
      path: r
    });
    return lh(n);
  },
  async writeFile(r, n) {
    const i = new Uint8Array(await n.arrayBuffer()), s = typeof Buffer < "u" ? Buffer.from(i).toString("base64") : btoa(String.fromCharCode(...i)), o = await t.request({
      op: "write",
      path: r,
      file: {
        name: n.name,
        type: n.type || "",
        encoding: "base64",
        body: s
      }
    });
    if (!o.ok) throw new Error(o.error || "remote write failed");
    return !0;
  }
}), bu = null, ch = () => (bu ??= Qw().then((e) => e ? e.request({ op: "mounts" }).then((t) => {
  if (!t.ok) return e;
  for (const r of t.mounts ?? []) rw(Zw(r.virtual, e));
  return e;
}).catch(() => e) : null).catch(() => null), bu), hP = async (e) => {
  const t = await ch();
  if (!t) return null;
  const r = await t.request({
    op: "list",
    path: e
  }).catch(() => null);
  return r?.ok ? r.entries ?? [] : null;
}, pP = async (e) => {
  const t = await ch();
  if (!t) return null;
  const r = await t.request({
    op: "read",
    path: e
  }).catch(() => null);
  return r ? lh(r) : null;
};
async function mP(e) {
  const { dirPath: t, transform: r, filter: n, indent: i = 2, dryRun: s = !1, prettyStable: o = !0 } = e;
  t1();
  const a = await navigator.storage.getDirectory()?.catch?.(() => null);
  if (!a) return {
    processed: 0,
    changed: 0,
    errors: 0
  };
  const l = e1(t), c = await r1(a, l);
  if (!c) return {
    processed: 0,
    changed: 0,
    errors: 0
  };
  let u = 0, d = 0, p = 0;
  for await (const { handle: f, name: h, fullPath: m } of uh(c, l))
    if (!(f.kind !== "file" || !h.toLowerCase().endsWith(".json")) && !(n && !n(h, m)))
      try {
        const v = await (await f.getFile()).text();
        let b;
        try {
          b = v.trim() === "" ? null : Y.parse(v);
        } catch {
          try {
            b = v.trim() === "" ? null : JSON.parse(v);
          } catch (P) {
            console.warn(`JSON parse error: ${m}`, P), p++;
            continue;
          }
        }
        const k = await r(b, {
          path: l,
          name: h,
          fullPath: m
        });
        if (typeof k > "u") {
          u++;
          continue;
        }
        const x = n1(k, {
          indent: i,
          prettyStable: o
        });
        if (wu(x) === wu(v)) {
          u++;
          continue;
        }
        if (s) console.log(`[dry-run] Would update: ${m}`);
        else {
          const _ = await f.createWritable();
          await _.truncate(0), await _.write(x), await _.close(), console.log(`Updated: ${m}`);
        }
        u++, d++;
      } catch (v) {
        console.error(`Failed on ${m}:`, v), p++;
      }
  return {
    processed: u,
    changed: d,
    errors: p
  };
}
function e1(e) {
  return !e || e === "/" || e === "." ? "" : e.split("/").filter(Boolean).join("/");
}
function t1() {
  if (!("storage" in navigator) || typeof navigator.storage.getDirectory != "function") throw new Error("OPFS is not available in this browser/context. Need navigator.storage.getDirectory().");
}
async function r1(e, t) {
  if (!t || t === "/" || t === ".") return e;
  const r = t.split("/").map((i) => i.trim()).filter(Boolean);
  let n = e;
  for (const i of r) {
    try {
      n = await n?.getDirectoryHandle?.(i, { create: !1 });
    } catch (s) {
      if (s?.name === "NotFoundError" || s?.name === "AbortError") return null;
      throw s;
    }
    if (!n) return null;
  }
  return n;
}
async function* uh(e, t = "") {
  for await (const [r, n] of e.entries()) {
    const i = t ? `${t}/${r}` : r;
    n.kind === "directory" ? yield* uh(n, i) : yield {
      handle: n,
      name: r,
      fullPath: i
    };
  }
}
function n1(e, { indent: t = 2, prettyStable: r = !0 } = {}) {
  return JSON.stringify(e, r ? i1 : void 0, t) + `
`;
}
function i1(e, t) {
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const r = {};
    for (const n of Object.keys(t).sort()) r[n] = t[n];
    return r;
  }
  return t;
}
function wu(e) {
  return e.replace(/\r\n/g, `
`);
}
var vP = (e, t) => {
  const r = (s) => {
    s.preventDefault(), e.dataset.dragover = "true";
  }, n = () => {
    delete e.dataset.dragover;
  }, i = async (s) => {
    s.preventDefault(), delete e.dataset.dragover;
    try {
      await Pw(s.dataTransfer, t);
      const o = s.dataTransfer?.items?.length || s.dataTransfer?.files?.length || 0;
      e.dispatchEvent(new CustomEvent("dir-dropped", {
        detail: { count: o },
        bubbles: !0
      }));
    } catch (o) {
      console.warn(o);
    }
  };
  return e.addEventListener("dragover", r), e.addEventListener("dragleave", n), e.addEventListener("drop", i), () => {
    e.removeEventListener("dragover", r), e.removeEventListener("dragleave", n), e.removeEventListener("drop", i);
  };
}, s1 = async (e, t) => {
  const r = Array.from(t);
  for (const n of r)
    e = e?.trim?.(), e = e?.endsWith?.("/") ? e : e + "/", await h1(null, e, n);
  return r.length;
}, yP = async (e, t = "*/*", r = !0) => {
  const n = document.createElement("input");
  return n.type = "file", n.accept = t, n.multiple = r, await new Promise((i) => {
    n.onchange = async () => {
      e = e?.trim?.(), e = e?.endsWith?.("/") ? e : e + "/";
      try {
        i(await s1(e, n.files || []));
      } catch {
        i(0);
      }
    }, n.click();
  });
}, gP = async (e, t) => {
  const r = e.lastIndexOf("/"), n = e.slice(0, Math.max(0, r + 1)), i = t || e.slice(r + 1), s = await (await (await _t(null, n)).getFileHandle(i, { create: !1 })).getFile(), o = URL.createObjectURL(s), a = document.createElement("a");
  a.href = o, a.download = i, a.click(), setTimeout(() => URL.revokeObjectURL(o), 1e3);
}, va = null, fh = () => (va || (va = import("./lure.js").then((e) => ({
  readFile: e.readFile,
  writeFile: e.writeFile
}))), va), bP = (e, t = "") => {
  const r = (String(e || "").split("/").pop() || "").replace(/\s+/g, "-").replace(/[^a-zA-Z0-9_.\-+#&]/g, "-");
  return t && !r.includes(".") ? `${r || Date.now()}${t.startsWith(".") ? "" : "."}${t}` : r || `${Date.now()}`;
}, dh = (e, t = !0) => {
  let r = String(e || "").trim();
  return t && (r = r.toLowerCase()), r = r.replace(/\s+/g, "-"), r = r.replace(/[^a-z0-9_.\-+#&]/g, "-"), r = r.replace(/-+/g, "-"), r;
}, o1 = (e = "") => e ? e.includes("json") ? "json" : e.includes("markdown") ? "md" : e.includes("plain") ? "txt" : e === "image/jpeg" || e === "image/jpg" ? "jpg" : e === "image/png" ? "png" : e.startsWith("image/") ? e.split("/").pop() || "" : e.includes("html") ? "html" : "" : "", hh = (e) => String(e || "").split("/").filter(Boolean), a1 = (e) => e.endsWith("/") ? e : e + "/", l1 = (e, t = !0) => (t ? "/" : "") + e.filter(Boolean).join("/"), c1 = (e) => {
  const t = hh(e);
  return l1(t.map((r) => dh(r)));
}, u1 = [
  "id",
  "_id",
  "key",
  "slug",
  "name"
], ds = (e) => Object.prototype.toString.call(e) === "[object Object]";
function f1(e, t) {
  const r = Array.isArray(t.arrayKey) ? t.arrayKey : t.arrayKey ? [t.arrayKey] : u1, n = [], i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  for (const a of e)
    if (a != null)
      if (ds(a)) {
        let l;
        for (const c of r) if (c in a && a[c] != null) {
          l = String(a[c]);
          break;
        }
        if (l != null)
          s.has(l) || (s.set(l, a), n.push(a));
        else {
          const c = xu(a);
          o.has(c) || (o.add(c), n.push(a));
        }
      } else if (Array.isArray(a)) {
        const l = xu(a);
        o.has(l) || (o.add(l), n.push(a));
      } else i.has(a) || (i.add(a), n.push(a));
  return n;
}
function ph(e, t, r) {
  if (Array.isArray(e) && Array.isArray(t)) switch (r.arrayStrategy) {
    case "replace":
      return t.slice();
    case "concat":
      return e.concat(t);
    default:
      return f1(e.concat(t), { arrayKey: r.arrayKey });
  }
  if (ds(e) && ds(t)) {
    const n = { ...e };
    for (const i of Object.keys(t)) i in e ? n[i] = ph(e[i], t[i], r) : n[i] = t[i];
    return n;
  }
  return t;
}
function xu(e) {
  if (!ds(e)) return JSON.stringify(e);
  const t = Object.keys(e).sort(), r = {};
  for (const n of t) r[n] = e[n];
  return JSON.stringify(r);
}
async function mh(e) {
  return await e.text();
}
async function d1(e, t) {
  try {
    const { readFile: r } = await fh(), n = await r(e, t)?.catch?.(console.warn.bind(console));
    if (!n) return null;
    const i = await mh(n);
    return i?.trim() ? Y.parse(i) : null;
  } catch {
    return null;
  }
}
var h1 = async (e, t, r, n = {}) => {
  const { writeFile: i } = await fh(), { forceExt: s, ensureJson: o, toLower: a = !0, sanitize: l = !0, mergeJson: c, arrayStrategy: u = "union", arrayKey: d, jsonSpace: p = 2 } = n;
  let f = String(t || "").trim();
  const h = f.endsWith("/"), m = !h && hh(f).length > 0 && f.includes(".");
  let v = h ? f : m ? f.split("/").slice(0, -1).join("/") : f, b = m ? f.split("/").pop() || "" : r?.name || "";
  v = v || "/", b = b || Date.now() + "";
  const k = b.lastIndexOf(".");
  let x = k > 0 ? b.slice(0, k) : b, _ = s || (o ? "json" : k > 0 ? b.slice(k + 1) : o1(r?.type || "")) || "";
  l && (v = c1(v), x = dh(x, a));
  const P = _ ? `${x}.${_}` : x, N = a1(v) + P;
  if (c !== !1 && (o || _.toLowerCase() === "json" || r?.type === "application/json")) try {
    let S;
    if (r instanceof File || r instanceof Blob) {
      const ne = await mh(r);
      S = ne?.trim() ? Y.parse(ne) : {};
    } else S = r;
    const W = await d1(e, N)?.catch?.(console.warn.bind(console));
    let Z = W != null ? ph(W, S, {
      arrayStrategy: u,
      arrayKey: d
    }) : S;
    const de = JSON.stringify(Z, void 0, p), xe = await i(e, N, new File([de], P, { type: "application/json" }))?.catch?.(console.warn.bind(console));
    return typeof document < "u" && document?.dispatchEvent?.(new CustomEvent("rs-fs-changed", {
      detail: xe,
      bubbles: !0,
      composed: !0,
      cancelable: !0
    })), xe;
  } catch (S) {
    console.warn("writeFileSmart JSON merge failed, falling back to raw write:", S);
  }
  let L;
  if (r instanceof File)
    if (r.name === P) L = r;
    else {
      const S = r.type || (_ ? `application/${_}` : "application/octet-stream"), W = await r.arrayBuffer();
      L = new File([W], P, { type: S });
    }
  else {
    const S = r.type || (_ ? `application/${_}` : "application/octet-stream");
    L = new File([await r.arrayBuffer()], P, { type: S });
  }
  const M = await i(e, N, L)?.catch?.(console.warn.bind(console));
  return typeof document < "u" && document?.dispatchEvent?.(new CustomEvent("rs-fs-changed", {
    detail: M,
    bubbles: !0,
    composed: !0,
    cancelable: !0
  })), M;
}, p1 = (e = "", t = "") => {
  const r = t.endsWith("/") ? t : `${t}/`;
  return e.startsWith(r);
}, vh = new BroadcastChannel("rs-fs"), xr = /* @__PURE__ */ new Map();
vh.addEventListener("close", () => xr.clear());
vh.addEventListener("message", (e) => {
  const t = e?.data;
  if (!t || t.type !== "commit-result" && t.type !== "commit-to-clipboard") return;
  const r = t?.results ?? [];
  if (!(!Array.isArray(r) || !r.length)) {
    for (const [n, i] of xr.entries())
      if (i.size && r.some((s) => p1(s?.path, n)))
        for (const s of i) try {
          s();
        } catch (o) {
          console.warn(o);
        }
  }
});
var wP = () => xr.clear(), xP = (e, t) => {
  if (!e || typeof t != "function") return () => {
  };
  const r = e.endsWith("/") ? e : `${e}/`;
  let n = xr.get(r);
  return n || (n = /* @__PURE__ */ new Set(), xr.set(r, n)), n.add(t), () => {
    const i = xr.get(r);
    i && (i.delete(t), i.size || xr.delete(r));
  };
}, SP = async (e) => await (await e?.getFile?.())?.text?.() || "", kP = async (e) => {
  if (Array.isArray(e) && (e = e?.[0]), !e) return null;
  const t = await e?.getFile?.();
  return m1(await t?.text?.() || "{}");
}, m1 = (e) => {
  if (!e) return null;
  if (typeof e != "string") return e;
  try {
    return JSON.parse(e);
  } catch {
    return console.warn("Failed to parse JSON", e), e;
  }
}, v1 = class {
  options;
  dragOverElements = /* @__PURE__ */ new Set();
  constructor(e) {
    this.options = { ...e };
  }
  addFiles(e) {
    if (!(!Array.isArray(e) || e.length === 0))
      return this.options.onFilesAdded(e);
  }
  setupFileInput(e, t = "*") {
    const r = document.createElement("input");
    return r.type = "file", r.multiple = !0, r.accept = t, r.style.display = "none", r.addEventListener("change", (n) => {
      const i = Array.from(n.target.files || []);
      i.length > 0 && this.options.onFilesAdded(i), r.value = "";
    }), e.append(r), r;
  }
  setupDragAndDrop(e) {
    e.addEventListener("dragover", (t) => {
      t.preventDefault(), t.stopPropagation(), this.addDragOver(e);
    }), e.addEventListener("dragleave", (t) => {
      t.preventDefault(), t.stopPropagation(), this.removeDragOver(e);
    }), e.addEventListener("drop", (t) => {
      t.preventDefault(), t.stopPropagation(), this.removeDragOver(e);
      const r = Array.from(t.dataTransfer?.files || []);
      r.length > 0 && this.options.onFilesAdded(r);
    });
  }
  setupPasteHandling(e) {
    e.addEventListener("paste", (t) => {
      const r = Array.from(t.clipboardData?.files || []);
      r.length > 0 && (t.preventDefault(), this.options.onFilesAdded(r));
    });
  }
  setupCompleteFileHandling(e, t, r, n = "*") {
    const i = this.setupFileInput(e, n);
    t.addEventListener("click", () => {
      i.click();
    }), r && this.setupDragAndDrop(r), this.setupPasteHandling(e);
  }
  validateFiles(e, t = {}) {
    const { maxSize: r, allowedTypes: n, maxFiles: i } = t, s = [], o = [];
    i && e.length > i && (o.push(...e.slice(i).map((a) => ({
      file: a,
      reason: `Too many files. Maximum ${i} files allowed.`
    }))), e = e.slice(0, i));
    for (const a of e) {
      let l = !0, c = "";
      r && a.size > r && (l = !1, c = `File too large. Maximum size is ${this.formatFileSize(r)}.`), n && n.length > 0 && (n.some((u) => u.includes("*") ? a.type.startsWith(u.replace("/*", "/")) : a.type === u) || (l = !1, c = c || `File type not allowed. Allowed types: ${n.join(", ")}.`)), l ? s.push(a) : o.push({
        file: a,
        reason: c
      });
    }
    return {
      valid: s,
      invalid: o
    };
  }
  async readFileAsText(e, t) {
    return new Promise((r, n) => {
      const i = new FileReader();
      i.onload = () => r(i.result), i.onerror = () => n(/* @__PURE__ */ new Error(`Failed to read file: ${e.name}`)), t && (i.onprogress = (s) => {
        s.lengthComputable && t(s.loaded, s.total);
      }), i.readAsText(e);
    });
  }
  async readFileAsArrayBuffer(e) {
    return new Promise((t, r) => {
      const n = new FileReader();
      n.onload = () => t(n.result), n.onerror = () => r(/* @__PURE__ */ new Error(`Failed to read file: ${e.name}`)), n.readAsArrayBuffer(e);
    });
  }
  async readFileAsDataURL(e) {
    return new Promise((t, r) => {
      const n = new FileReader();
      n.onload = () => t(n.result), n.onerror = () => r(/* @__PURE__ */ new Error(`Failed to read file: ${e.name}`)), n.readAsDataURL(e);
    });
  }
  async readFilesAsText(e, t) {
    const r = [];
    for (const n of e) try {
      const i = await this.readFileAsText(n, (s, o) => {
        t?.(n, s, o);
      });
      r.push({
        file: n,
        content: i
      });
    } catch (i) {
      console.warn(`Failed to read file ${n.name}:`, i);
    }
    return r;
  }
  getFileIcon(e) {
    return e.startsWith("image/") ? "🖼️" : e === "application/pdf" ? "📄" : e.includes("json") ? "📋" : e.includes("text") || e.includes("markdown") ? "📝" : e.includes("javascript") || e.includes("typescript") ? "📜" : e.includes("css") ? "🎨" : e.includes("html") ? "🌐" : e.startsWith("video/") ? "🎥" : e.startsWith("audio/") ? "🎵" : e.includes("zip") || e.includes("rar") ? "📦" : "📄";
  }
  formatFileSize(e) {
    return e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : e < 1073741824 ? `${(e / 1048576).toFixed(1)} MB` : `${(e / 1073741824).toFixed(1)} GB`;
  }
  isMarkdownFile(e) {
    const t = e.name.toLowerCase(), r = e.type.toLowerCase();
    return t.endsWith(".md") || t.endsWith(".markdown") || t.endsWith(".mdown") || t.endsWith(".mkd") || t.endsWith(".mkdn") || t.endsWith(".mdtxt") || t.endsWith(".mdtext") || r.includes("markdown") || r.includes("text");
  }
  isImageFile(e) {
    return e.type.startsWith("image/");
  }
  isTextFile(e) {
    return e.type.startsWith("text/") || this.isMarkdownFile(e) || e.type.includes("javascript") || e.type.includes("typescript") || e.type.includes("css") || e.type.includes("html") || e.type.includes("json") || e.type.includes("xml");
  }
  isBinaryFile(e) {
    return !this.isTextFile(e) && !this.isImageFile(e);
  }
  getFileMetadata(e) {
    const t = e.name.split(".").pop()?.toLowerCase() || "", r = this.isTextFile(e), n = this.isImageFile(e), i = this.isBinaryFile(e);
    return {
      name: e.name,
      extension: t,
      size: e.size,
      type: e.type,
      lastModified: e.lastModified,
      isText: r,
      isImage: n,
      isBinary: i,
      formattedSize: this.formatFileSize(e.size),
      icon: this.getFileIcon(e.type)
    };
  }
  getFilesMetadata(e) {
    return e.map((t) => this.getFileMetadata(t));
  }
  addDragOver(e) {
    this.dragOverElements.has(e) || (this.dragOverElements.add(e), e.classList.add("drag-over"));
  }
  removeDragOver(e) {
    this.dragOverElements.has(e) && (this.dragOverElements.delete(e), e.classList.remove("drag-over"));
  }
  processFiles(e) {
    this.options.onFilesAdded(e);
  }
  createDownloadableFile(e, t, r) {
    let n;
    e instanceof Blob ? n = e : e instanceof ArrayBuffer ? n = new Blob([e], { type: r || "application/octet-stream" }) : n = new Blob([e], { type: r || "text/plain;charset=utf-8" });
    const i = URL.createObjectURL(n), s = document.createElement("a");
    s.href = i, s.download = t, s.style.display = "none", document.body.appendChild(s), s.click(), document.body.removeChild(s), setTimeout(() => URL.revokeObjectURL(i), 100);
  }
  createFileURL(e) {
    return URL.createObjectURL(e);
  }
  revokeFileURL(e) {
    URL.revokeObjectURL(e);
  }
  destroy() {
    this.dragOverElements.clear();
  }
};
function EP(e) {
  return new v1(e);
}
async function PP(e) {
  try {
    const t = await fetch(e, {
      credentials: "include",
      cache: "no-store"
    });
    if (!t.ok) return null;
    const r = t.headers.get("content-type") || "";
    return !r.includes("text") && !r.includes("markdown") ? null : await t.text();
  } catch {
    return null;
  }
}
async function MP(e) {
  try {
    const t = e.getData("text/uri-list");
    if (t?.trim()) return t.trim();
  } catch {
  }
  try {
    const t = e.getData("text/plain");
    if (t?.trim()) return t;
  } catch {
  }
  return null;
}
var y1 = (e) => {
  const t = String(e || "").trim();
  return !!t && !/^(?:[a-zA-Z][a-zA-Z\d+\-.]*:|\/\/|#|data:|blob:)/.test(t);
}, g1 = (e) => {
  const t = String(e || "").trim();
  if (!t || t.startsWith("#") || t.startsWith("blob:") || t.startsWith("data:")) return "";
  if (y1(t)) return t;
  try {
    const r = new URL(t, globalThis.location?.href || "http://localhost/");
    if (globalThis.location?.origin && r.origin === globalThis.location.origin) return r.pathname.replace(/^\/+/, "");
  } catch {
  }
  return "";
}, _P = async (e, t, r) => {
  const n = g1(t) || String(t || "").trim();
  if (!n) return null;
  const i = [];
  r && Zd(r) && i.push(Gd(r)), e && i.push(e);
  const s = /* @__PURE__ */ new Set();
  for (const o of i) for (const a of yh(n)) {
    const l = th(o, a);
    if (!l || s.has(l)) continue;
    s.add(l);
    const c = Tl(await Ol(l).catch(() => null));
    if (c) return c;
  }
  return null;
}, yh = (e) => {
  const t = String(e || "").trim().replace(/^\.\//, "").replace(/^\/+/, "");
  if (!t || /^(?:[a-zA-Z][a-zA-Z\d+\-.]*:|\/\/)/.test(t)) return [];
  const r = t.split(/[\\/]/).filter(Boolean);
  return r.map((n, i) => r.slice(i).join("/"));
}, gh = async (e, t, r = 5) => {
  try {
    return await (await e.getFileHandle(t, { create: !1 })).getFile();
  } catch {
  }
  if (r <= 0) return null;
  for await (const [, n] of e.entries()) {
    if (n.kind !== "directory") continue;
    const i = await gh(n, t, r - 1);
    if (i) return i;
  }
  return null;
}, bh = async (e, t = "", r = 8, n = []) => {
  if (r < 0) return n;
  for await (const [i, s] of e.entries()) {
    const o = t ? `${t}/${i}` : i;
    if (s.kind === "file") try {
      n.push({
        rel: o,
        file: await s.getFile()
      });
    } catch {
    }
    else s.kind === "directory" && await bh(s, o, r - 1, n);
  }
  return n;
}, AP = async (e, t) => {
  if (!e) return null;
  const r = yh(t);
  for (const i of r) {
    const s = await bw(e, i);
    if (s)
      try {
        return await s.getFile();
      } catch {
      }
  }
  const n = r.at(-1);
  return !n || n.includes("/") ? null : gh(e, n);
}, wh = async (e = {}) => {
  const t = globalThis.showDirectoryPicker;
  if (typeof t != "function") return null;
  try {
    return await t({
      mode: e.mode || "read",
      id: e.id || "markdown-assets",
      startIn: e.startIn
    });
  } catch (r) {
    return r?.name === "AbortError" || console.warn("[markdown-assets] showDirectoryPicker failed", r), null;
  }
}, TP = (e, t) => {
  const r = globalThis.FileSystemObserver;
  if (typeof r != "function" || !e) return null;
  try {
    const n = new r((s) => t(s)), i = n;
    return Promise.resolve(i.observe(e, { recursive: !0 })).catch(() => Promise.resolve(i.observe(e))).catch(() => {
    }), { disconnect: () => n.disconnect?.() };
  } catch {
    return null;
  }
}, xh = (e, t = "md") => {
  const r = `/mounts/${t}-${Date.now().toString(36)}/`;
  return ww(r, e), r;
}, Sh = async (e, t) => {
  for await (const [r, n] of e.entries()) if (n.kind === "file") try {
    if (await n.isSameEntry(t)) return r;
  } catch {
  }
  else if (n.kind === "directory") {
    const i = await Sh(n, t);
    if (i) return `${r}/${i}`;
  }
  return null;
}, b1 = /^(?:[a-zA-Z][a-zA-Z\d+\-.]*:|\/\/|#|data:|blob:)/, w1 = (e) => {
  const t = /* @__PURE__ */ new Set(), r = String(e || "");
  for (const n of [/!\[[^\]]*\]\(\s*<?([^)\s>]+)>?/g, /\b(?:src|href)=["']([^"']+)["']/gi]) {
    n.lastIndex = 0;
    let i = n.exec(r);
    for (; i; ) {
      const s = String(i[1] || "").trim();
      s && !b1.test(s) && t.add(s.replace(/^\.\//, "")), i = n.exec(r);
    }
  }
  return [...t];
}, Su = (e) => String(e || "").split(/[\\/]/).pop() || String(e || ""), x1 = (e, t = []) => {
  const r = w1(e);
  if (!r.length) return !1;
  const n = new Set(t.map((i) => Su(i).toLowerCase()).filter(Boolean));
  return r.some((i) => !n.has(Su(i).toLowerCase()));
}, CP = async (e) => {
  const t = Array.isArray(e.files) ? e.files : [], r = String(e.filename || "").trim(), n = r && t.find((u) => u.name === r) || t.find((u) => /\.(?:md|markdown|mdown|mkd|mkdn|mdtxt|mdtext)$/i.test(u.name)) || t[0];
  let i = String(e.markdownText || "");
  if (!i && n) try {
    i = await n.text();
  } catch {
    i = "";
  }
  const s = t.filter((u) => u !== n).map((u) => u.name);
  if (!x1(i, s)) return null;
  const o = await wh({
    startIn: e.startIn,
    id: "markdown-assets",
    mode: "read"
  });
  if (!o) return null;
  const a = xh(o, "md");
  let l = n?.name || r || "document.md";
  const c = e.startIn;
  if (c && c.kind === "file") {
    const u = await Sh(o, c);
    u && (l = u);
  }
  return {
    root: a,
    virtualPath: `${a}${l}`
  };
}, S1 = ".md,.markdown,.mdown,.mkd,.mkdn,.mdtxt,.mdtext,.txt,text/markdown,text/plain", kh = (e) => new Promise((t) => {
  const r = document.createElement("input");
  r.type = "file", e.accept && (r.accept = e.accept), e.multiple && (r.multiple = !0), e.directory && (r.setAttribute("webkitdirectory", ""), r.setAttribute("directory", ""), r.multiple = !0);
  const n = (i) => t(i);
  r.addEventListener("change", () => n(Array.from(r.files || [])), { once: !0 }), r.addEventListener("cancel", () => n([]), { once: !0 }), r.click();
}), k1 = () => {
  try {
    return globalThis.location?.protocol === "chrome-extension:";
  } catch {
    return !1;
  }
}, Ga = null, RP = (e) => {
  Ga = e;
}, E1 = () => {
  try {
    const e = globalThis.Capacitor;
    return typeof e?.isNativePlatform == "function" && e.isNativePlatform();
  } catch {
    return !1;
  }
}, OP = async () => {
  if (Ga) {
    const r = await Ga().catch(() => {
    });
    if (r?.file) return r;
    if (r === null || E1()) return null;
  }
  const e = globalThis.showOpenFilePicker;
  if (!k1() && typeof e == "function") try {
    const [r] = await e({
      multiple: !1,
      types: [{
        description: "Markdown",
        accept: {
          "text/markdown": [
            ".md",
            ".markdown",
            ".mdown",
            ".mkd"
          ],
          "text/plain": [".txt"]
        }
      }]
    });
    return r ? {
      file: await r.getFile(),
      sidecars: [],
      handle: r
    } : null;
  } catch (r) {
    if (r?.name === "AbortError") return null;
  }
  const t = await kh({ accept: S1 });
  return t[0] ? {
    file: t[0],
    sidecars: []
  } : null;
}, zP = async () => {
  const e = await wh({
    id: "markdown-assets",
    mode: "read"
  });
  return e ? {
    files: (await bh(e)).map((t) => {
      try {
        Object.defineProperty(t.file, "webkitRelativePath", { value: t.rel });
      } catch {
      }
      return t.file;
    }),
    directory: e,
    root: xh(e, "md")
  } : {
    files: await kh({ directory: !0 }),
    directory: null,
    root: null
  };
}, P1 = [{
  description: "Markdown files",
  accept: { "text/markdown": [".md", ".markdown"] }
}], ku = async (e, t) => {
  if (!e || typeof e.createWritable != "function") return !1;
  try {
    const r = e.queryPermission?.({ mode: "readwrite" });
    if (r && await r !== "granted") {
      const i = await e.requestPermission?.({ mode: "readwrite" });
      if (i && i !== "granted") return !1;
    }
    const n = await e.createWritable();
    return await n.write(t), await n.close(), !0;
  } catch {
    return !1;
  }
}, M1 = async (e) => {
  const t = globalThis.showSaveFilePicker;
  if (typeof t != "function") return null;
  const r = String(e || "document.md").trim() || "document.md";
  try {
    return await t({
      suggestedName: r,
      types: P1
    });
  } catch (n) {
    return n?.name === "AbortError" ? "cancelled" : null;
  }
}, _1 = async (e, t, r) => {
  const n = String(t || "document.md").trim() || "document.md";
  if (r && await ku(r, e)) return {
    result: "saved",
    handle: r
  };
  const i = await M1(n);
  if (i === "cancelled") return { result: "cancelled" };
  if (i && await ku(i, e))
    return {
      result: "saved",
      handle: i
    };
  const s = globalThis.chrome?.downloads?.download, o = new Blob([e], { type: e instanceof Uint8Array ? "application/octet-stream" : "text/markdown;charset=utf-8" });
  if (typeof s == "function") {
    const c = URL.createObjectURL(o);
    try {
      return await s({
        url: c,
        filename: n,
        saveAs: !0
      }), { result: "downloaded" };
    } catch {
      URL.revokeObjectURL(c);
    }
  }
  const a = new File([o], n, { type: e instanceof Uint8Array ? "application/octet-stream" : "text/markdown" }), l = navigator;
  if (typeof l.share == "function" && (!l.canShare || l.canShare({ files: [a] }))) try {
    return await l.share({
      files: [a],
      title: n
    }), { result: "shared" };
  } catch (c) {
    if (c?.name === "AbortError") return { result: "cancelled" };
  }
  try {
    const c = URL.createObjectURL(o), u = document.createElement("a");
    return u.href = c, u.download = n, u.click(), setTimeout(() => URL.revokeObjectURL(c), 250), { result: "downloaded" };
  } catch {
    return { result: "failed" };
  }
}, $P = async (e, t) => (await _1(e, t)).result;
async function A1(e, t) {
  const { cssPath: r, componentName: n } = t;
  if (console.log(`[LazyLoader] Loading component: ${n}`), r) try {
    await T1(r);
  } catch (i) {
    console.warn(`[LazyLoader] Failed to load CSS for ${n}:`, i);
  }
  try {
    const i = await e();
    return console.log(`[LazyLoader] Successfully loaded component: ${n}`), { component: i };
  } catch (i) {
    throw console.error(`[LazyLoader] Failed to load component ${n}:`, i), i;
  }
}
async function T1(e) {
  return new Promise((t, r) => {
    if (document.querySelectorAll(`link[href="${e}"]`).length > 0) {
      t();
      return;
    }
    const n = document.createElement("link");
    n.rel = "stylesheet", n.href = e, n.onload = () => t(), n.onerror = () => r(/* @__PURE__ */ new Error(`Failed to load CSS: ${e}`)), document.head.appendChild(n);
  });
}
var en = /* @__PURE__ */ new Map();
async function NP(e, t, r) {
  if (en.has(e)) return en.get(e);
  const n = await A1(t, r);
  return en.set(e, n), n;
}
function IP() {
  en.clear();
}
function LP() {
  for (const [, e] of en) e.dispose && e.dispose();
  en.clear();
}
var Ui = "#text", Eh = "#comment", C1 = (e) => String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), R1 = (e) => String(e ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"), O1 = /* @__PURE__ */ new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
]), z1 = (e) => {
  if (!e) return "";
  if (e.tag === Ui) return C1(e.text ?? "");
  if (e.tag === Eh) return `<!--${e.text ?? ""}-->`;
  const t = e.tag, r = Object.entries(e.attrs ?? {}).filter(([, n]) => n != null).map(([n, i]) => ` ${n}="${R1(i)}"`).join("");
  return O1.has(t) ? `<${t}${r}>` : `<${t}${r}>${(e.children ?? []).map(z1).join("")}</${t}>`;
}, $1 = (e) => {
  if (e == null || typeof e != "object") return e;
  if ("element" in e && e.element != null) return e.element;
  if ("value" in e) {
    const t = e.value;
    return t && typeof t == "object" && "value" in t ? t.value : t;
  }
  return e;
}, N1 = (e) => String(e?.tagName ?? e?.localName ?? e?.nodeName ?? e?.tag ?? "").toLowerCase() || "div", Eu = (e) => {
  const t = $1(e);
  if (t == null) return {
    tag: Ui,
    attrs: {},
    children: [],
    text: ""
  };
  if (typeof t == "string" || typeof t == "number") return {
    tag: Ui,
    attrs: {},
    children: [],
    text: String(t)
  };
  if (!t.nodeType && typeof t.tag == "string" && !t.childNodes) {
    const a = {};
    for (const [c, u] of Object.entries(t.attrs ?? {})) u != null && (a[c] = String(u));
    const l = (t.children ?? []).map((c) => Eu(c));
    return {
      tag: String(t.tag).toLowerCase(),
      attrs: a,
      children: l
    };
  }
  const r = t.nodeType;
  if (r === 3) return {
    tag: Ui,
    attrs: {},
    children: [],
    text: String(t.data ?? t.textContent ?? "")
  };
  if (r === 8) return {
    tag: Eh,
    attrs: {},
    children: [],
    text: String(t.data ?? "")
  };
  const n = {}, i = t.attributes ?? t.getAttributeNames?.() ?? [];
  if (Array.isArray(i)) for (const a of i) {
    const l = t.getAttribute?.(a);
    l != null && (n[a] = String(l));
  }
  else if (i && typeof i.length == "number") for (let a = 0; a < i.length; a++) {
    const l = i[a];
    l?.name && (n[l.name] = String(l.value ?? ""));
  }
  const s = [], o = t.childNodes ?? [];
  for (let a = 0; a < (o?.length ?? 0); a++) s.push(Eu(o[a]));
  return {
    tag: N1(t),
    attrs: n,
    children: s
  };
}, I1 = "__festLureAstro", DP = (e) => {
  const t = ((r) => e(r));
  return t[I1] = !0, t.displayName = e.name || "LureComponent", t;
}, FP = (e) => typeof e == "function" && e.__festLureAstro === !0;
bm();
export {
  Vl as $behavior,
  $m as $createElement,
  Hn as $mapped,
  Ip as $observeAttribute,
  Np as $observeInput,
  zp as $virtual,
  Bu as C,
  uc as CODE_SELECTION_HIGHLIGHT,
  Vk as COPY_HACK,
  oc as CSM,
  Cy as CSSAnchor,
  at as CSSBinder,
  rn as CSSCalc,
  uk as CSSCustomProps,
  fk as CSSInputControls,
  pk as CSSInteractionStates,
  hk as CSSMomentumScrolling,
  bc as CSSPosition,
  dk as CSSScrollbarControls,
  An as CSSTransform,
  yy as CSSUnitConverter,
  j as CSSUnitUtils,
  zt as ClosePriority,
  ks as DESKTOP_DRAFT_KEY,
  pl as DESKTOP_MAIN_KEY,
  ck as DOMMatrixAdapter,
  hy as DecorWith,
  mk as DragHandler,
  Wn as E,
  rm as EventHandler,
  v1 as FileHandler,
  Pa as Fragment,
  DS as GLitElement,
  GS as GridAnimationUtils,
  fr as GridCellUtils,
  X as GridCoordUtils,
  KS as GridInteractionUtils,
  vy as GridLayoutUtils,
  Ee as H,
  ug as HistoryManager,
  Dm as I,
  $l as IDBStorage,
  uE as IDB_FS_ROOT,
  cg as ITEM_COMPACT_KIND,
  cu as IdbDirectoryHandle,
  lu as IdbFileHandle,
  no as JUNCTION_DRAG_EVENTS,
  io as JUNCTION_RESIZE_EVENTS,
  bi as JUNCTION_SELECT_EVENTS,
  xy as JunctionDragMixin,
  Sy as JunctionResizeMixin,
  wy as JunctionSelectMixin,
  I1 as LURE_ASTRO_MARKER,
  gk as LongHoverHandler,
  bk as LongPressHandler,
  nl as M,
  gv as Matrix2D,
  bv as Matrix3D,
  mf as Matrix4D,
  VS as OOBTrigger,
  Bd as OPFS_SUPPORT_KEY,
  $e as Q,
  zm as Qp,
  Ek as ReactiveAnimation,
  kk as ReactiveCSSValue,
  Lf as ReactiveElementSize,
  Pk as ReactiveMediaQuery,
  Mk as ReactiveScroll,
  If as ReactiveTransform,
  _y as ReactiveViewport,
  vk as ResizeHandler,
  p2 as ScrollBar,
  zg as ScrollbarThemeManager,
  yk as SelectionController,
  YE as StorageKeys,
  ec as SwM,
  wk as SwipeHandler,
  tn as T,
  mc as Task,
  Wg as TemplateManager,
  Ny as UnderlyingShadow,
  G as Vector2D,
  Qt as Vector3D,
  vr as Vector4D,
  kg as VoiceInputManager,
  Nx as absolutePosition,
  aS as absoluteRef,
  tS as acosRef,
  cy as addProxiedEvent,
  Vx as addRef,
  Dp as addToBank,
  ur as addVector2D,
  hS as addVector3D,
  wS as addVector4D,
  qS as agWrapEvent,
  Op as alives,
  Wf as appendAsLayer,
  Oy as appendAsOverlay,
  Bf as appendAsUnderlying,
  jn as appendChild,
  zy as appendScrollbarOverlay,
  so as applyAnchorName,
  Tl as asProvidedFile,
  eS as asinRef,
  nS as atan2Ref,
  rS as atanRef,
  FS as attachCodeOverlay,
  RE as attachFile,
  sf as attrLink,
  Mv as attrRef,
  V1 as bank,
  x2 as batteryStatusRef,
  Sk as bindAnchorableDragResize,
  Qe as bindAnimated,
  Z1 as bindAnimatedBatch,
  q1 as bindBeh,
  tx as bindConditionalAnimation,
  Du as bindCtrl,
  CP as bindDirectoryForLaunchedFiles,
  ul as bindDraggable,
  vP as bindDropToDir,
  Xb as bindFormControl,
  Y1 as bindForms,
  Jn as bindHandler,
  Hy as bindMenuItemClickHandler,
  Fp as bindMorph,
  BS as bindOutsideDismiss,
  ex as bindPreset,
  xc as bindScrollbarPosition,
  Ut as bindSpring,
  Gb as bindStorageRootsRefresher,
  Et as bindTransition,
  Om as bindTriggerHandlers,
  Fu as bindWhileConnected,
  C as bindWith,
  Q1 as bindWithAnimation,
  _k as bindWithRect,
  Hw as blobToBase64,
  Nl as blobToBytes,
  jw as blobToDataUrl,
  Fw as blobToText,
  m2 as boolDepIconRef,
  H1 as booleanRef,
  Ss as boundingBoxAnchorRef,
  K1 as cancelAnimations,
  ek as ceilCell,
  ak as checkCellCollision,
  lf as checkedLink,
  Tv as checkedRef,
  QS as clampCell,
  ws as clampPointToRect,
  cS as clampRef,
  hd as clampedValueRef,
  zE as clearAllInDirectory,
  IP as clearComponentCache,
  Kk as clearDesktopDraft,
  gc as clickPrevention,
  px as closeByGroup,
  Jm as closeHighestPriority,
  w1 as collectRelativeMarkdownAssetRefs,
  i0 as colorScheme,
  lg as compactIconSrcForStorage,
  Qw as connectRemoteMountedFs,
  Ix as constrainRectAspectRatio,
  Ig as convertPointerToValue,
  ud as convertPointerToValueShift,
  g2 as convertValueToPointer,
  Qy as copy,
  hc as copyCodeMetrics,
  on as copyFromOneHandlerToAnother,
  Yd as copyHandleTree,
  qk as copyWithResult,
  fd as correctValue,
  Qx as cosRef,
  J1 as createAnimatedRef,
  G1 as createAnimationSequence,
  gx as createBackNavigableModal,
  zk as createBlurShadow,
  Vf as createBoxShadow,
  XE as createContentAddressedStore,
  Ok as createDropShadow,
  Wr as createElement,
  EP as createFileHandler,
  wE as createHandler,
  r2 as createHistoryManager,
  qw as createHttpsFsTransport,
  Zb as createIndexedDbFsStore,
  WE as createJsonFile,
  jE as createMarkdownFile,
  fE as createMemoryIdbFsStore,
  Nk as createPanelUnderShadow,
  Tk as createReactiveScrollbarOverlay,
  al as createRect2D,
  Zw as createRemoteProvideBackend,
  $k as createShapedTileShadow,
  Yw as createSocketIoFsTransport,
  w2 as createTemplateManager,
  HE as createTextFile,
  hl as createUnderlyingShadow,
  Xw as createWebSocketFsTransport,
  gS as crossProduct3D,
  fv as cssVarLink,
  TS as cssVarRef,
  Dk as ctxMenuTrigger,
  oS as cubeRootRef,
  A2 as currentColorFromCenterRef,
  _2 as currentColorFromPointRef,
  Mr as currentHandleMap,
  LS as customElement,
  uv as datasetLink,
  _S as datasetRef,
  mu as decodeBase64ToBytes,
  _c as decodeDesktopState,
  Vy as decodeToastMessage,
  Je as defaultLogger,
  Df as defaultZIndexShift,
  Kv as defineElement,
  Eu as describeLureTree,
  rh as detectTypeByRelPath,
  Rt as directHandlers,
  ma as directoryCacheMap,
  LP as disposeCachedComponents,
  Yx as divideRef,
  uS as divideVector2D,
  vS as divideVector3D,
  kS as divideVector4D,
  zf as doObserve,
  fS as dotProduct2D,
  yS as dotProduct3D,
  ES as dotProduct4D,
  gP as downloadByPath,
  kw as downloadFile,
  BE as downloadMarkdown,
  sh as downloadTextFile,
  b2 as dragSlider,
  JS as draggingPointerMap,
  OE as dropAsTempFile,
  ih as dropFile,
  Fk as dropMenuTrigger,
  Fa as dynamicBgColors,
  pd as dynamicNativeFrame,
  n0 as dynamicTheme,
  jx as easeInOutCubic,
  Wx as easeOutBounce,
  h2 as effectProperty,
  Sr as elMap,
  M2 as electronAPI,
  py as elementPointerMap,
  Dw as encodeBytesToBase64,
  Qf as encodeDesktopState,
  jf as enhancedIntersectionBoxAnchorRef,
  Bp as ensureExitHost,
  ch as ensureRemoteMountedFs,
  vw as ensureWorker,
  Tr as eventTrigger,
  Zk as expandIconSrcForDom,
  nx as extendQueryPrototype,
  MP as extractTextFromDataTransfer,
  ed as faviconRefForHref,
  ag as faviconUrlForHostname,
  uP as fileToDataUrl,
  Sh as findEntryRelPath,
  ok as findPathBetweenCells,
  ZS as floorCell,
  mv as formLink,
  cE as formRef,
  gw as generalFileImportDesc,
  Py as generateAnchorId,
  NS as generateName,
  d2 as generateScrollbarCSS,
  ef as getActiveCloseable,
  Ym as getActiveCloseables,
  ik as getAdjacentCells,
  Ta as getBy,
  NP as getCachedComponent,
  nk as getCellDistance,
  sk as getCellsInRange,
  Ic as getClampedValue,
  My as getComputedZIndex,
  Gd as getDir,
  _t as getDirectoryHandle,
  za as getExistsZIndex,
  gE as getFileExtension,
  ii as getFileHandle,
  PE as getFileWriter,
  ar as getFocused,
  Xf as getGlobalContextMenu,
  Sw as getHandler,
  iP as getIDBItem,
  Ml as getIdbRoot,
  il as getIgnoreNextPopState,
  an as getInputValues,
  JE as getItem,
  kP as getJSONFromFile,
  fx as getJsxGlobals,
  Ew as getLeast,
  SP as getMarkDownFromFile,
  bE as getMimeTypeByFilename,
  Nn as getParentOrShadowRoot,
  tP as getSessionItem,
  s2 as getSpeechPrompt,
  QE as getString,
  Lg as getValueWithShift,
  kn as ghostImage,
  my as grabForDrag,
  fl as handleByPointer,
  lt as handleError,
  xk as handleForFixPosition,
  Pw as handleIncomingEntries,
  mx as hasActiveCloseable,
  xw as hasFileExtension,
  X1 as hasInBank,
  Cw as hashBlob,
  ov as hashTargetLink,
  RS as hashTargetRef,
  HS as historyBack,
  V as historyState,
  lP as historyStorage,
  hx as historyViewRef,
  nn as hostnameToFaviconRef,
  Uv as html,
  qv as htmlBuilder,
  iS as hypotRef,
  ir as ignoreNextPopState,
  yw as imageImportDesc,
  c2 as implementDropEvent,
  l2 as implementPasteEvent,
  bh as indexDirectoryFiles,
  v2 as indicationRef,
  Km as initBackNavigation,
  jk as initClipboardReceiver,
  Xk as initGlobalClipboard,
  Vm as initHistory,
  ux as installJsxGlobals,
  ix as installLurDOMPatch,
  bm as installLureDiagnostics,
  Ak as intersectionBoxAnchorRef,
  gu as isBase64Like,
  rg as isChromeExtension,
  Wk as isClipboardAvailable,
  Bk as isClipboardWriteAvailable,
  LE as isCodeFile,
  ql as isExitLayerEnabled,
  Up as isExitVisibilityHidden,
  ig as isExternalHttpHrefForFavicon,
  fs as isFsDirectoryHandle,
  qd as isIdbAvailable,
  Jt as isIdbFsHandle,
  IE as isImageFile,
  eP as isLocalStorageAvailable,
  ox as isLurDOMPatchInstalled,
  FP as isLureComponent,
  $E as isMarkdownFile,
  y1 as isMarkdownRelativeRef,
  Zs as isNotExtended,
  Ft as isOpfsBackendActive,
  ew as isOpfsCapabilityAvailable,
  tw as isOpfsSupportEnabled,
  hE as isProvidedDirectory,
  o2 as isSpeechRecognitionAvailable,
  NE as isTextFile,
  qb as isValidColor,
  Zd as isVirtualFsPath,
  Dy as itemClickHandle,
  Fm as jsx,
  cx as jsxDEV,
  lx as jsxs,
  ro as junctionToBox,
  kr as lazyAddEventListener,
  A1 as lazyLoadComponent,
  tg as listenForClipboardRequests,
  Gu as listenerOptionsFor,
  Yk as loadDesktopRaw,
  sv as localStorageLink,
  Ur as localStorageLinkMap,
  wf as localStorageRef,
  DP as lureComponent,
  gm as lureDiagnostic,
  bf as magnitude2D,
  Ev as magnitude3D,
  Pv as magnitude4D,
  Hf as makeAnchorElement,
  US as makeClickOutsideTrigger,
  Nc as makeInteractive,
  Of as makeInterruptTrigger,
  Ht as makeLinker,
  Yf as makeMenuHandler,
  rt as makeRef,
  P2 as makeRenderer,
  cl as makeShiftTrigger,
  eo as makeTask,
  WS as makeTasks,
  i2 as makeUIState,
  OS as makeWeakRef,
  Nt as mappedRoots,
  x1 as markdownNeedsBoundDirectory,
  eh as matchMappedRoot,
  av as matchMediaLink,
  Rv as matchMediaRef,
  nw as matchProvideBackend,
  Sx as matrix2x2Ref,
  Ex as matrix3x3Ref,
  Mx as matrix4x4Ref,
  xE as mayNotPromise,
  s0 as maybeStartThemeEngine,
  wn as mergeByKey,
  Zi as mixinDisposers,
  Jx as modulusRef,
  Bx as momentumScroll,
  vE as mountAsRoot,
  xh as mountPickedDirectory,
  Xx as multiplyRef,
  _a as multiplyVector2D,
  mS as multiplyVector3D,
  SS as multiplyVector4D,
  nf as mutationTrigger,
  qm as navigate,
  jS as navigationEnable,
  dS as normalize2D,
  bS as normalize3D,
  PS as normalize4D,
  fP as normalizeDataAsset,
  Qk as normalizeIconSrcFromPayload,
  ft as normalizeIdbNodePath,
  th as normalizePath,
  j1 as numberRef,
  Na as observeConnect,
  $a as observeDisconnect,
  TP as observeFileSystemHandle,
  wx as observeSizeLink,
  SE as openDirectory,
  qE as openFile,
  AE as openImageFilePicker,
  yP as openPickerAndWrite,
  y as operated,
  mP as opfsModifyJson,
  lk as optimizeCellLayout,
  vv as orientLink,
  MS as orientRef,
  dx as originalBack,
  Um as originalForward,
  Bm as originalGo,
  jm as originalPush,
  g1 as originalRelFromRef,
  Wm as originalReplace,
  sg as packHrefInline,
  zv as paddingBoxSize,
  Ja as parseDataUrl,
  t2 as parseDesktopItemCompact,
  m1 as parseJsonSafely,
  Gk as persistDesktopDraft,
  Jk as persistDesktopMain,
  wh as pickAssetDirectory,
  ns as pickBgColor,
  _w as pickFile,
  UE as pickFiles,
  Da as pickFromCenter,
  OP as pickMarkdownFile,
  M1 as pickMarkdownSaveHandle,
  zP as pickSidecarDirectoryFiles,
  E2 as placeOverlay,
  Sv as pointToRectDistance,
  Eg as pointerAnchorRef,
  yv as pointerEventLink,
  $S as pointerEventRef,
  Dt as post,
  Gx as powerRef,
  jg as progress,
  di as propStore,
  IS as property,
  Ol as provide,
  _P as provideBoundRelative,
  cf as radioValueLink,
  CS as radioValueRef,
  y2 as reactiveInputHandleTransform,
  cd as reactiveInputPosition,
  zS as reactiveScrollbarSize,
  kE as readAsObjectURL,
  nh as readFile,
  FE as readFileAsArrayBuffer,
  DE as readFileAsDataURL,
  Mw as readFileAsText,
  EE as readFileUTF8,
  PP as readMarkdownFromUrl,
  Hk as readText,
  kv as rectArea,
  yf as rectCenter,
  gf as rectContainsPoint,
  wv as rectIntersects,
  xv as rectUnion,
  xx as refCtl,
  ax as refTrigger,
  $p as reflectControllers,
  Qd as refreshMappedStorageRoots,
  Ar as registerCloseable,
  Ti as registerColorProperty,
  Qm as registerContextMenu,
  ww as registerDirectoryRoot,
  Uf as registerLayerElement,
  RP as registerMarkdownFilePicker,
  Zm as registerModal,
  yx as registerOverlay,
  Ck as registerOverlayElement,
  rw as registerProvideBackend,
  vx as registerSidebar,
  ay as registerTask,
  Lk as registerTransientOverlay,
  Rk as registerUnderlyingElement,
  yh as relPathCandidates,
  $x as relativePosition,
  lr as reloadInto,
  _E as remove,
  It as removeChild,
  ME as removeDirectory,
  Rl as removeFile,
  Lp as removeFromBank,
  oP as removeIDBItem,
  KE as removeItem,
  nP as removeSessionItem,
  fm as replaceChildren,
  eg as requestCopy,
  Uk as requestCopyViaCRX,
  a2 as requestMicrophonePermission,
  bx as resizeTrigger,
  Hg as resolveDragging,
  AP as resolveFileUnderDirectory,
  Ay as resolveLayerZIndex,
  Ik as resolveOverlayHost,
  jt as resolvePath,
  Xg as resolvePlacement,
  fn as resolveRootHandle,
  Rx as rotate2D,
  tk as roundCell,
  Xp as runExitLayer,
  bP as sanitizeFileName,
  VE as saveFile,
  $P as saveMarkdownBlob,
  _1 as saveMarkdownDocument,
  n2 as saveUIState,
  Cx as scale2D,
  Ox as scaleRectAroundCenter,
  Hx as screenToControlValue,
  Ux as scrollBoundsWithBounce,
  hv as scrollLink,
  xs as scrollRef,
  Ov as scrollSize,
  Fx as scrollbarMetrics,
  nr as scrollbarThemes,
  pv as selectLink,
  e2 as serializeDesktopItemCompact,
  z1 as serializeLureTree,
  rx as setExitLayerDefaults,
  sP as setIDBItem,
  Ze as setIgnoreNextPopState,
  dd as setInputValue,
  GE as setItem,
  dE as setOpfsSupportEnabled,
  rP as setSessionItem,
  ZE as setString,
  Fg as setValueByPointer,
  Dg as setValueByShift,
  cP as settingsStorage,
  f2 as showAttributeRef,
  lS as signRef,
  k2 as signalStatusRef,
  Kx as sinRef,
  dv as sizeLink,
  or as sizeRef,
  Dx as sliderThumbPosition,
  Lx as smoothValueTransition,
  rk as snapToGridCell,
  sS as squareRootRef,
  wP as stopAllWatchers,
  Uw as stringToBlob,
  ah as stringToBlobOrFile,
  dP as stringToFile,
  af as stylePropLink,
  AS as stylePropRef,
  qx as subtractRef,
  Qi as subtractVector2D,
  pS as subtractVector3D,
  xS as subtractVector4D,
  Zx as tanRef,
  S2 as timeStatusRef,
  Zn as toText,
  zx as transformRect2D,
  Tx as translate2D,
  hP as tryRemoteMountedList,
  pP as tryRemoteMountedRead,
  sx as uninstallLurDOMPatch,
  yE as unmountAsRoot,
  og as unpackHrefInline,
  Xm as unregisterCloseable,
  mE as unregisterDirectoryRoot,
  pE as unregisterProvideBackend,
  ai as updateInput,
  lE as updateThemeBase,
  TE as uploadDirectory,
  CE as uploadFile,
  ff as valueAsNumberLink,
  Av as valueAsNumberRef,
  uf as valueLink,
  _v as valueRef,
  J as vector2Ref,
  kx as vector3Ref,
  Px as vector4Ref,
  _x as vectorFromArray,
  Ax as vectorToArray,
  u2 as visibleBySelectorRef,
  lv as visibleLink,
  Cv as visibleRef,
  bw as walkExactFile,
  Jd as wantsDirectoryProvide,
  xP as watchFsDirectory,
  Hp as withInsetWithPointer,
  Gv as withProperties,
  Rm as withTriggerModifiers,
  aP as workCenterStorage,
  Hr as writeFile,
  h1 as writeFileSmart,
  s1 as writeFilesToDir,
  Gy as writeHTML,
  kc as writeImage,
  ku as writeMarkdownToHandle,
  Un as writeText
};

//# sourceMappingURL=lure.js.map