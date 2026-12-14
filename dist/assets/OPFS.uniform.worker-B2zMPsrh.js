"use strict";
(function() {
	var me = Object.defineProperty, it = (e, t, n) => () => {
		if (n) throw n[0];
		try {
			return e && (t = e(e = 0)), t;
		} catch (r) {
			throw n = [r], r;
		}
	}, at = (e, t) => {
		let n = Object.setPrototypeOf({}, null);
		for (var r in e) me(n, r, {
			get: e[r],
			enumerable: !0
		});
		return t & 1 || me(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
	};
	let h = (function(e) {
		return e.GET = "get", e.SET = "set", e.CALL = "call", e.APPLY = "apply", e.CONSTRUCT = "construct", e.DELETE = "delete", e.DELETE_PROPERTY = "deleteProperty", e.HAS = "has", e.OWN_KEYS = "ownKeys", e.GET_OWN_PROPERTY_DESCRIPTOR = "getOwnPropertyDescriptor", e.GET_PROPERTY_DESCRIPTOR = "getPropertyDescriptor", e.GET_PROTOTYPE_OF = "getPrototypeOf", e.SET_PROTOTYPE_OF = "setPrototypeOf", e.IS_EXTENSIBLE = "isExtensible", e.PREVENT_EXTENSIONS = "preventExtensions", e.TRANSFER = "transfer", e.IMPORT = "import", e.DISPOSE = "dispose", e;
	})({});
	const ct = {
		ws: "websocket",
		socket: "websocket",
		socketio: "socket-io",
		service: "service-worker",
		sw: "service-worker",
		"service-worker-client": "service-worker",
		"service-worker-host": "service-worker",
		"ring-buffer": "atomics"
	};
	function lt(e) {
		const t = String(e ?? "").trim().toLowerCase();
		return t ? ct[t] ?? t : "internal";
	}
	function ut(e) {
		return typeof e == "string" ? lt(e) : typeof Worker < "u" && e instanceof Worker ? "worker" : typeof SharedWorker < "u" && e instanceof SharedWorker ? "shared-worker" : typeof MessagePort < "u" && e instanceof MessagePort ? "message-port" : typeof BroadcastChannel < "u" && e instanceof BroadcastChannel ? "broadcast" : typeof WebSocket < "u" && e instanceof WebSocket ? "websocket" : typeof RTCDataChannel < "u" && e instanceof RTCDataChannel ? "rtc-data" : typeof chrome < "u" && e && typeof e == "object" && typeof e.postMessage == "function" && e.onMessage?.addListener ? "chrome-port" : "internal";
	}
	const ht = Symbol.for("fest.diagnostics.registry"), re = globalThis[ht] ??= {
		diagnostics: /* @__PURE__ */ new Map(),
		listeners: /* @__PURE__ */ new Set(),
		events: []
	}, ft = (e) => {
		if (!e?.package || typeof e.check != "function") throw new TypeError("registerDiagnostics requires { package, check() }");
		return re.diagnostics.set(e.package, e), () => {
			re.diagnostics.get(e.package) === e && re.diagnostics.delete(e.package);
		};
	}, ge = Symbol.for("@fix"), k = (e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint" || typeof e > "u" || e == null, dt = (e, t) => k(e) ? t == "number" ? Number(e) || 0 : t == "string" ? String(e) || "" : t == "boolean" ? !!e : e : null, _ = (e, t) => e?.[ge] ?? e ?? t ?? t, pt = (e) => {
		if (typeof e == "function" || e == null) return e;
		const t = function() {};
		return t[ge] = e, t;
	}, yt = (e) => crypto?.getRandomValues ? crypto?.getRandomValues?.(e) : (() => {
		const t = new Uint8Array(e.length);
		for (let n = 0; n < e.length; n++) t[n] = Math.floor(Math.random() * 256);
		return t;
	})(), f = () => crypto?.randomUUID ? crypto?.randomUUID?.() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (e) => (+e ^ yt?.(/* @__PURE__ */ new Uint8Array(1))?.[0] & 15 >> +e / 4).toString(16)), be = (e) => Array.isArray(e) ? e?.flatMap?.((t) => Array.isArray(t) ? be(t) : t) : e, se = (e) => be(e)?.every?.(v), v = (e) => k(e) || typeof SharedArrayBuffer == "function" && e instanceof SharedArrayBuffer || _t(e) || Array.isArray(e) && se(e), _t = (e) => ArrayBuffer.isView(e) && !(e instanceof DataView), oe = (e) => k(e) || typeof ArrayBuffer == "function" && e instanceof ArrayBuffer || typeof MessagePort == "function" && e instanceof MessagePort || typeof ReadableStream == "function" && e instanceof ReadableStream || typeof WritableStream == "function" && e instanceof WritableStream || typeof TransformStream == "function" && e instanceof TransformStream || typeof ImageBitmap == "function" && e instanceof ImageBitmap || typeof VideoFrame == "function" && e instanceof VideoFrame || typeof OffscreenCanvas == "function" && e instanceof OffscreenCanvas || typeof RTCDataChannel == "function" && e instanceof RTCDataChannel || typeof AudioData == "function" && e instanceof AudioData || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream || typeof WebTransportSendStream == "function" && e instanceof WebTransportSendStream || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream, ie = Symbol.for("@promise"), mt = /* @__PURE__ */ new Set([
		Symbol.for("@extract"),
		Symbol.for("@origin"),
		Symbol.for("@registry"),
		Symbol.for("@value"),
		Symbol.for("@promise"),
		Symbol.for("@behavior"),
		Symbol.for("@trigger"),
		Symbol.for("@subscribe"),
		Symbol.for("@realProp"),
		Symbol.for("@trigger-lock"),
		Symbol.for("@trigger-less"),
		Symbol.for("@trigger-control"),
		Symbol.for("@isNotEqual"),
		Symbol.for("@fix"),
		Symbol.for("@target"),
		Symbol.for("@resolved")
	]), W = (e) => e instanceof Promise || typeof e?.then == "function", we = (e) => Promise.resolve(e).then((t) => ({
		status: "fulfilled",
		value: t
	}), (t) => ({
		status: "rejected",
		reason: t
	})), Ce = (e) => Reflect.ownKeys(e).filter((t) => {
		if (mt.has(t)) return !1;
		const n = Object.getOwnPropertyDescriptor(e, t);
		return n !== void 0 && n.enumerable;
	}), F = (e, t) => {
		if (e == null || k(e)) return !1;
		if (W(e) || W(e?.[ie])) return !0;
		if (typeof e != "object" && typeof e != "function") return !1;
		const n = t ?? /* @__PURE__ */ new WeakSet();
		return n.has(e) ? !1 : (n.add(e), Array.isArray(e) ? e.some((r) => F(r, n)) : e instanceof Map ? [...e.values()].some((r) => F(r, n)) : e instanceof Set ? [...e.values()].some((r) => F(r, n)) : Ce(e).some((r) => F(e[r], n)));
	};
	function U(e, t, n) {
		if (e == null || k(e) || typeof e == "symbol" || W(e)) return e;
		const r = e?.[ie];
		if (W(r)) return r;
		if (typeof e != "object" && typeof e != "function" || n.has(e)) return e;
		if (n.add(e), Array.isArray(e)) {
			const o = e.map((i) => U(i, t, n));
			return t == "settled" ? Promise.allSettled(o) : Promise.all(o);
		}
		if (e instanceof Set) {
			const o = [...e.values()].map((i) => U(i, t, n));
			return t == "settled" ? Promise.allSettled(o) : Promise.all(o);
		}
		const s = {};
		if (e instanceof Map) for (const [o, i] of e.entries()) s[o] = U(i, t, n);
		else for (const o of Ce(e)) s[o] = U(e[o], t, n);
		return t == "settled" ? Promise.allSettledKeyed(s) : Promise.allKeyed(s);
	}
	function x(e, t = "all") {
		if (W(e)) return t == "settled" ? we(e) : Promise.resolve(e);
		const n = e?.[ie];
		return W(n) ? t == "settled" ? we(n) : Promise.resolve(n) : Promise.resolve(U(e, t, /* @__PURE__ */ new WeakSet()));
	}
	x.all = (e) => x(e, "all"), x.allSettled = (e) => x(e, "settled"), x.allKeyed = (e) => Promise.allKeyed(e), x.allSettledKeyed = (e) => Promise.allSettledKeyed(e), x.try = (e, ...t) => Promise.try(e, ...t).then((n) => x(n, "all"));
	const Se = Symbol.for("object.boundCtx");
	globalThis[Se] ??= /* @__PURE__ */ new WeakMap();
	globalThis[Se];
	const R = (e, t, n) => {
		if (Array.isArray(e)) return e.every(v) ? e.map(t) : e.map((r, s) => R(r, t, [e, s]));
		if (e instanceof Map) {
			const r = Array.from(e.entries());
			return r.map(([s, o]) => o).every(v) ? new Map(r.map(([s, o]) => [s, t(o, s, e)])) : new Map(r.map(([s, o]) => [s, R(o, t, [e, s])]));
		}
		if (e instanceof Set) {
			const r = Array.from(e.entries()), s = r.map(([o, i]) => i);
			return r.every(v) ? new Set(s.map(t)) : new Set(s.map((o) => R(o, t, [e, o])));
		}
		if (typeof e == "object" && e?.constructor == Object && Object.prototype.toString.call(e) == "[object Object]") {
			const r = Array.from(Object.entries(e));
			return r.map(([s, o]) => o).every(v) ? Object.fromEntries(r.map(([s, o]) => [s, t(o, s, e)])) : Object.fromEntries(r.map(([s, o]) => [s, R(o, t, [e, s])]));
		}
		return t(e, n?.[1] ?? "", n?.[0] ?? null);
	}, Ee = Symbol.for("@resolved-promise"), ke = Symbol.for("@handled-promise");
	globalThis[Ee] ??= /* @__PURE__ */ new WeakMap(), globalThis[ke] ??= /* @__PURE__ */ new WeakMap();
	const P = globalThis[Ee], xe = globalThis[ke], gt = Symbol.for("@extract"), ae = (e) => e instanceof Promise || typeof e?.then == "function", w = (e, t) => ae(e) ? P?.has?.(e) ? t(P?.get?.(e)) : Promise.try?.(async () => {
		const n = await e;
		return P?.set?.(e, n), n;
	})?.then?.(t) : t(e);
	var bt = class {
		#e;
		#t;
		constructor(e, t) {
			this.#e = e, this.#t = t;
		}
		defineProperty(e, t, n) {
			return _(e) instanceof Promise ? Reflect.defineProperty(e, t, n) : w(_(e), (r) => Reflect.defineProperty(r, t, n));
		}
		deleteProperty(e, t) {
			return _(e) instanceof Promise ? Reflect.deleteProperty(e, t) : w(_(e), (n) => Reflect.deleteProperty(n, t));
		}
		getPrototypeOf(e) {
			return _(e) instanceof Promise ? Reflect.getPrototypeOf(e) : w(_(e), (t) => Reflect.getPrototypeOf(t));
		}
		setPrototypeOf(e, t) {
			return _(e) instanceof Promise ? Reflect.setPrototypeOf(e, t) : w(_(e), (n) => Reflect.setPrototypeOf(n, t));
		}
		isExtensible(e) {
			return _(e) instanceof Promise ? Reflect.isExtensible(e) : w(_(e), (t) => Reflect.isExtensible(t));
		}
		preventExtensions(e) {
			return _(e) instanceof Promise ? Reflect.ownKeys(e) : w(_(e), (t) => Reflect.preventExtensions(t));
		}
		ownKeys(e) {
			const t = _(e);
			return t instanceof Promise ? Object.keys(t) : w(t, (n) => (typeof n == "object" || typeof n == "function") && n != null ? Object.keys(n) : []) ?? [];
		}
		getOwnPropertyDescriptor(e, t) {
			return _(e) instanceof Promise ? Reflect.getOwnPropertyDescriptor(e, t) : w(_(e), (n) => Reflect.getOwnPropertyDescriptor(n, t));
		}
		construct(e, t, n) {
			return w(_(e), (r) => Reflect.construct(r, t, n));
		}
		has(e, t) {
			return _(e) instanceof Promise ? Reflect.has(e, t) : w(_(e), (n) => Reflect.has(n, t));
		}
		get(e, t, n) {
			if (e = _(e), t == "promise") return e;
			if (t == "resolve" && this.#e) return (...s) => {
				const o = this.#e?.(...s);
				return this.#e = null, o;
			};
			if (t == "reject" && this.#t) return (...s) => {
				const o = this.#t?.(...s);
				return this.#t = null, o;
			};
			if (t == "then" || t == "catch" || t == "finally") {
				if (e instanceof Promise) return e?.[t]?.bind?.(e);
				{
					const s = Promise.try(() => e);
					return s?.[t]?.bind?.(s);
				}
			}
			let r;
			return P?.has?.(e) && (r = P?.get?.(e))?.[t] != null ? r = P?.get?.(e)?.[t] : r = O(w(e, async (s) => {
				if (_(s) instanceof Promise) return Reflect.get(s, t, n);
				if (k(s)) return t == Symbol.toPrimitive || t == Symbol.toStringTag ? s : void 0;
				let o;
				try {
					o = Reflect.get(s, t, n);
				} catch {
					o = e?.[t];
				}
				return typeof o == "function" ? o?.bind?.(s) : o;
			})), t == Symbol.toStringTag ? k(r) ? String(r ?? "") || "" : r?.[Symbol.toStringTag]?.() || String(r ?? "") || "" : t == Symbol.toPrimitive ? (s) => {
				if (k(r)) return dt(r, s);
			} : r;
		}
		set(e, t, n) {
			return w(_(e), (r) => Reflect.set(r, t, n));
		}
		apply(e, t, n) {
			if (this.#e) {
				const r = this.#e?.(...n);
				return this.#e = null, r;
			}
			return w(_(e, this.#e), (r) => {
				if (typeof r == "function") return _(r) instanceof Promise, Reflect.apply(r, t, n);
			});
		}
	};
	function O(e, t, n) {
		return e != null && typeof e?.resolved == "function" && e[gt] != null && F(e) ? O(e.resolved(), t, n) : !ae(e) && F(e) ? O(x(e), t, n) : ae(e) ? P?.has?.(e) ? P?.get?.(e) : (xe?.has?.(e) || e?.then?.((r) => P?.set?.(e, r)), xe.getOrInsertComputed(e, () => new Proxy(pt(e), new bt(t, n)))) : e;
	}
	O.allKeyed = function(e, t, n) {
		return O(Promise.allKeyed(e), t, n);
	}, O.allSettledKeyed = function(e, t, n) {
		return O(Promise.allSettledKeyed(e), t, n);
	};
	const ce = Symbol.for("@subscribe"), Pe = Symbol.for("@registry"), wt = "remote", Ct = "remote-change", Te = (e) => !!e && typeof e == "object" && !Array.isArray(e) && ("affectTypes" in e || "triggers" in e || "triggerImmediately" in e), St = (e, t) => {
		if (e == null) return !0;
		if (Te(e)) {
			const n = e.affectTypes ?? e.triggers;
			return n == null ? !0 : (typeof n == "string" ? [n] : [...n]).some((r) => r === "*" || r === "all" || r === t);
		}
		return typeof e == "string" ? e === "*" || e === "all" || e === t : typeof e[Symbol.iterator] == "function" ? [...e].some((n) => n === "*" || n === "all" || n === t) : !0;
	}, Et = (e) => e == null ? !0 : Te(e) ? e.triggerImmediately !== !1 : !0, kt = (e) => {
		try {
			return typeof e?.getValue == "function" ? e.getValue() : void 0;
		} catch {
			return;
		}
	}, ve = (e, t) => {
		if (!e || typeof e.subscribe != "function") throw new TypeError("makeReactive requires an object with a subscribe() method");
		const n = (o, i, a) => {
			if (typeof o != "function") return () => {};
			const c = e.subscribe({
				next: (l) => {
					St(a, "set") && o(l, i ?? t ?? null, void 0, "set");
				},
				error: () => {}
			});
			return Et(a) && queueMicrotask(() => {
				o(kt(e), i ?? t ?? null, void 0, "initial");
			}), () => c?.unsubscribe?.();
		}, r = e;
		return r[ce] = n, Object.assign(() => {
			if (r[ce] === n) try {
				delete r[ce];
			} catch {}
		}, r);
	}, xt = Symbol.for("uniform.remoteChangeListeners"), j = globalThis[xt] ??= /* @__PURE__ */ new WeakMap(), Pt = (e, t) => {
		if (!e || typeof e != "object" || typeof t != "function") return () => {};
		let n = j.get(e);
		return n || (n = /* @__PURE__ */ new Set(), j.set(e, n)), n.add(t), () => {
			n?.delete(t), n && n.size === 0 && j.delete(e);
		};
	}, Re = (e, t, n, r, s) => {
		if (!e || typeof e != "object") return;
		const o = {
			prop: t,
			oldValue: n,
			newValue: r,
			channel: s?.channel,
			sender: s?.sender
		};
		Tt(e, o);
		const i = j.get(e);
		if (i?.size) for (const a of [...i]) try {
			a(o);
		} catch {}
	}, Tt = (e, t) => {
		try {
			const n = e?.[Pe];
			if (!n || typeof n.trigger != "function") return;
			n.trigger(t.prop, t.newValue, t.oldValue, wt);
		} catch {}
	}, vt = Symbol.for("uniform.remoteBindings"), X = globalThis[vt] ??= /* @__PURE__ */ new WeakMap(), Rt = (e, t, n) => {
		if (!e || typeof e != "object" || !t || typeof t.send != "function") return () => {};
		const r = n.props?.length ? [...n.props] : Object.keys(e).filter((p) => typeof e[p] != "function"), s = /* @__PURE__ */ new Map();
		for (const p of r) s.set(p, e[p]);
		let o = !1;
		const a = Pt(e, (p) => {
			if (r.includes(p.prop)) {
				o = !0;
				try {
					e[p.prop] = p.newValue, s.set(p.prop, p.newValue);
				} catch {} finally {
					o = !1;
				}
			}
		}), c = () => {
			if (!o) for (const p of r) {
				const g = e[p], E = s.get(p);
				if (!Object.is(g, E)) {
					s.set(p, g);
					try {
						t.send({
							prop: p,
							oldValue: E,
							newValue: g,
							channel: n.remoteChannel
						});
					} catch {}
				}
			}
		}, l = n.interval ?? 50, y = setInterval(c, l);
		y?.unref?.();
		const d = {
			transport: t,
			remoteChannel: n.remoteChannel,
			props: r,
			values: s,
			dispose: () => {
				clearInterval(y), a();
			}
		};
		let m = X.get(e);
		return m || (m = [], X.set(e, m)), m.push(d), () => {
			d.dispose();
			const p = X.get(e);
			if (p) {
				const g = p.indexOf(d);
				g >= 0 && p.splice(g, 1), p.length === 0 && X.delete(e);
			}
		};
	}, Ot = (e, t) => {
		!e || typeof e != "object" || Re(e, t.prop, t.oldValue, t.newValue, {
			channel: t.channel,
			sender: t.sender
		});
	};
	var Oe = class {
		_unsubscribe;
		_closed = !1;
		constructor(e) {
			this._unsubscribe = e;
		}
		get closed() {
			return this._closed;
		}
		unsubscribe() {
			this._closed || (this._closed = !0, this._unsubscribe());
		}
	}, At = class {
		_producer;
		constructor(e) {
			this._producer = e, ve(this, "uniform");
		}
		subscribe(e, t) {
			const n = typeof e == "function" ? { next: e } : e ?? {}, r = new AbortController();
			t?.signal?.addEventListener("abort", () => r.abort());
			let s = !0, o;
			const i = () => {
				s = !1, r.abort(), o?.();
			}, a = {
				next: (c) => s && n.next?.(c),
				error: (c) => {
					s && (n.error?.(c), i());
				},
				complete: () => {
					s && (n.complete?.(), i());
				},
				signal: r.signal,
				get active() {
					return s && !r.signal.aborted;
				}
			};
			try {
				o = this._producer(a);
			} catch (c) {
				a.error(c);
			}
			return new Oe(i);
		}
		pipe(...e) {
			return e.reduce((t, n) => n(t), this);
		}
	}, b = class {
		_subs = /* @__PURE__ */ new Set();
		_buffer = [];
		_maxBuffer;
		_replay;
		constructor(e = {}) {
			this._maxBuffer = e.bufferSize ?? 0, this._replay = e.replayOnSubscribe ?? !1, ve(this, "uniform-subject");
		}
		next(e) {
			this._maxBuffer > 0 && (this._buffer.push(e), this._buffer.length > this._maxBuffer && this._buffer.shift());
			for (const t of this._subs) try {
				t.next?.(e);
			} catch (n) {
				t.error?.(n);
			}
		}
		error(e) {
			for (const t of this._subs) t.error?.(e);
		}
		complete() {
			for (const e of this._subs) e.complete?.();
			this._subs.clear();
		}
		subscribe(e) {
			const t = typeof e == "function" ? { next: e } : e;
			if (this._subs.add(t), this._replay) for (const n of this._buffer) try {
				t.next?.(n);
			} catch (r) {
				t.error?.(r);
			}
			return new Oe(() => {
				this._subs.delete(t);
			});
		}
		getValue() {
			return this._buffer.at(-1);
		}
		getBuffer() {
			return [...this._buffer];
		}
		get subscriberCount() {
			return this._subs.size;
		}
	};
	const It = (e) => (t) => new At((n) => {
		const r = t.subscribe({
			next: (s) => e(s) && n.next(s),
			error: (s) => n.error(s),
			complete: () => n.complete()
		});
		return () => r.unsubscribe();
	});
	function Ae() {
		if (typeof globalThis.Deno < "u") return "deno";
		if (typeof globalThis.process < "u" && globalThis.process?.versions?.node) return "node";
		const e = globalThis.ServiceWorkerGlobalScope, t = globalThis.SharedWorkerGlobalScope, n = globalThis.DedicatedWorkerGlobalScope, r = globalThis.self;
		if (e && r instanceof e) return "service-worker";
		if (t && r instanceof t) return "shared-worker";
		if (n && r instanceof n) return "worker";
		if (typeof chrome < "u" && chrome.runtime?.id) {
			if (typeof chrome.runtime.getBackgroundPage == "function" || chrome.runtime.getManifest?.()?.background?.service_worker) return "chrome-background";
			if (typeof chrome.devtools < "u") return "chrome-devtools";
			if (typeof document < "u" && globalThis?.location?.protocol === "chrome-extension:" && (chrome.extension?.getViews?.({ type: "popup" }) ?? []).includes(globalThis)) return "chrome-popup";
			if (typeof document < "u" && globalThis?.location?.protocol !== "chrome-extension:") return "chrome-content";
		}
		return typeof globalThis < "u" && typeof document < "u" ? "window" : "unknown";
	}
	function Ie(e) {
		if (typeof RTCDataChannel < "u" && e instanceof RTCDataChannel) return "rtc-data";
		const t = ut(e);
		return t && t !== "internal" ? t : e === globalThis.self || e === globalThis || e === "self" ? "self" : "internal";
	}
	function Mt(e) {
		if (!e) return "unknown";
		if (e.contextType) return e.contextType;
		const t = e.sender ?? "";
		return t.includes("worker") ? "worker" : t.includes("sw") || t.includes("service") ? "service-worker" : t.includes("chrome") || t.includes("crx") ? "chrome-content" : t.includes("background") ? "chrome-background" : "unknown";
	}
	const Dt = {
		get: (e, t) => Reflect.get(e, t),
		set: (e, t, n) => Reflect.set(e, t, n),
		has: (e, t) => Reflect.has(e, t),
		apply: (e, t, n) => Reflect.apply(e, t, n),
		construct: (e, t) => Reflect.construct(e, t),
		deleteProperty: (e, t) => Reflect.deleteProperty(e, t),
		ownKeys: (e) => Reflect.ownKeys(e),
		getOwnPropertyDescriptor: (e, t) => Reflect.getOwnPropertyDescriptor(e, t),
		getPrototypeOf: (e) => Reflect.getPrototypeOf(e),
		setPrototypeOf: (e, t) => Reflect.setPrototypeOf(e, t),
		isExtensible: (e) => Reflect.isExtensible(e),
		preventExtensions: (e) => Reflect.preventExtensions(e)
	}, Nt = Symbol.for("uniform.proxy"), Lt = Symbol.for("uniform.proxy.internals");
	var Bt = class {
		_invoker;
		_config;
		_childCache = /* @__PURE__ */ new Map();
		constructor(e, t) {
			this._invoker = e, this._config = {
				channel: t.channel,
				basePath: t.basePath ?? [],
				invoker: e,
				cache: t.cache ?? !0,
				timeout: t.timeout ?? 3e4
			};
		}
		get(e, t, n) {
			const r = String(t);
			if (t === Nt) return !0;
			if (t === Lt) return this._config;
			if (t === Jt) return !0;
			if (t === H) return this._getDescriptor();
			if (t === "then" || t === "catch" || t === "finally" || typeof t == "symbol") return;
			if (t === "$path") return this._config.basePath;
			if (t === "$channel") return this._config.channel;
			if (t === "$descriptor") return this._getDescriptor();
			if (t === "$invoke") return this._invoker;
			const s = [...this._config.basePath, r];
			if (this._config.cache && this._childCache.has(r)) return this._childCache.get(r);
			const o = J(this._invoker, {
				...this._config,
				basePath: s
			});
			return this._config.cache && this._childCache.set(r, o), o;
		}
		set(e, t, n, r) {
			return typeof t == "symbol" || this._invoker(h.SET, [...this._config.basePath], [String(t), n]), !0;
		}
		apply(e, t, n) {
			return this._invoker(h.APPLY, this._config.basePath, [n]);
		}
		construct(e, t, n) {
			return this._invoker(h.CONSTRUCT, this._config.basePath, [t]);
		}
		has(e, t) {
			return typeof t == "symbol" ? !1 : this._invoker(h.HAS, this._config.basePath, [t]);
		}
		deleteProperty(e, t) {
			return typeof t == "symbol" ? !0 : this._invoker(h.DELETE_PROPERTY, [...this._config.basePath, String(t)], []);
		}
		ownKeys(e) {
			return [];
		}
		getOwnPropertyDescriptor(e, t) {
			return {
				configurable: !0,
				enumerable: !0,
				writable: !0
			};
		}
		getPrototypeOf(e) {
			return Function.prototype;
		}
		setPrototypeOf(e, t) {
			return this._invoker(h.SET_PROTOTYPE_OF, this._config.basePath, [t]);
		}
		isExtensible(e) {
			return !0;
		}
		preventExtensions(e) {
			return this._invoker(h.PREVENT_EXTENSIONS, this._config.basePath, []);
		}
		_getDescriptor() {
			return {
				path: this._config.basePath,
				channel: this._config.channel,
				primitive: !1
			};
		}
	};
	function J(e, t) {
		const n = function() {}, r = new Bt(e, t);
		return new Proxy(n, r);
	}
	function Me(e, t, n) {
		if (!e || typeof e != "object" || e.primitive) return e;
		const r = We.get(e);
		if (r) return r;
		const s = J(t, {
			channel: n ?? e.channel ?? "unknown",
			basePath: e.path ?? []
		});
		return We.set(e, s), he.set(s, e), s;
	}
	const Wt = Me;
	function Ft(e) {
		return [
			e.localChannel,
			e.remoteChannel,
			e.sender,
			e.transportType,
			e.direction
		].join("::");
	}
	function Ht(e, t = {}) {
		const n = t.includeClosed ?? !1, r = t.status ?? (n ? void 0 : "active");
		return [...e].filter((s) => !(r && s.status !== r || t.channel && s.localChannel !== t.channel && s.remoteChannel !== t.channel || t.localChannel && s.localChannel !== t.localChannel || t.remoteChannel && s.remoteChannel !== t.remoteChannel || t.sender && s.sender !== t.sender || t.transportType && s.transportType !== t.transportType || t.direction && s.direction !== t.direction)).sort((s, o) => o.updatedAt - s.updatedAt);
	}
	var De = class {
		_createId;
		_emitEvent;
		_connections = /* @__PURE__ */ new Map();
		constructor(e, t) {
			this._createId = e, this._emitEvent = t;
		}
		register(e) {
			const t = Ft(e), n = Date.now(), r = this._connections.get(t);
			if (r) return r.updatedAt = n, r.status = "active", r.metadata = {
				...r.metadata,
				...e.metadata
			}, r;
			const s = {
				id: this._createId(),
				localChannel: e.localChannel,
				remoteChannel: e.remoteChannel,
				sender: e.sender,
				transportType: e.transportType,
				direction: e.direction,
				status: "active",
				createdAt: n,
				updatedAt: n,
				metadata: e.metadata
			};
			return this._connections.set(t, s), this._emitEvent?.({
				type: "connected",
				connection: s,
				timestamp: n
			}), s;
		}
		markNotified(e, t) {
			const n = Date.now();
			e.lastNotifyAt = n, e.updatedAt = n, this._emitEvent?.({
				type: "notified",
				connection: e,
				timestamp: n,
				payload: t
			});
		}
		closeByChannel(e) {
			const t = Date.now();
			for (const n of this._connections.values()) n.localChannel !== e && n.remoteChannel !== e || n.status !== "closed" && (n.status = "closed", n.updatedAt = t, this._emitEvent?.({
				type: "disconnected",
				connection: n,
				timestamp: t
			}));
		}
		closeAll() {
			const e = Date.now();
			for (const t of this._connections.values()) t.status !== "closed" && (t.status = "closed", t.updatedAt = e, this._emitEvent?.({
				type: "disconnected",
				connection: t,
				timestamp: e
			}));
		}
		query(e = {}) {
			return Ht(this._connections.values(), e);
		}
		values() {
			return [...this._connections.values()];
		}
		clear() {
			this._connections.clear();
		}
	}, Ne = class {
		_name;
		_contextType;
		_config;
		_transports = /* @__PURE__ */ new Map();
		_defaultTransport = null;
		_connectionEvents = new b({ bufferSize: 200 });
		_connectionRegistry = new De(() => f(), (e) => this._connectionEvents.next(e));
		_pending = /* @__PURE__ */ new Map();
		_subscriptions = [];
		_inbound = new b({ bufferSize: 100 });
		_outbound = new b({ bufferSize: 100 });
		_invocations = new b({ bufferSize: 100 });
		_responses = new b({ bufferSize: 100 });
		_exposed = /* @__PURE__ */ new Map();
		_remoteBindings = /* @__PURE__ */ new WeakMap();
		_remoteBindingList = [];
		_proxyCache = /* @__PURE__ */ new WeakMap();
		__getPrivate(e) {
			return this[e];
		}
		__setPrivate(e, t) {
			this[e] = t;
		}
		constructor(e) {
			const t = typeof e == "string" ? { name: e } : e;
			this._name = t.name, this._contextType = t.autoDetect !== !1 ? Ae() : "unknown", this._config = {
				name: t.name,
				autoDetect: t.autoDetect ?? !0,
				timeout: t.timeout ?? 3e4,
				reflect: t.reflect ?? Dt,
				bufferSize: t.bufferSize ?? 100,
				autoListen: t.autoListen ?? !0
			};
			const n = globalThis.self;
			this._config.autoListen && this._isWorkerContext() && typeof n < "u" && this.listen(n);
		}
		connect(e, t = {}) {
			const n = Ie(e), r = t.targetChannel ?? this._inferTargetChannel(e, n), s = this._createTransportBinding(e, n, r, t);
			this._transports.set(r, s), this._defaultTransport || (this._defaultTransport = s);
			const o = this._registerConnection({
				localChannel: this._name,
				remoteChannel: r,
				sender: this._name,
				transportType: n,
				direction: "outgoing",
				metadata: { phase: "connect" }
			});
			return this._emitConnectionSignal(s, "connect", {
				connectionId: o.id,
				from: this._name,
				to: r
			}), this;
		}
		listen(e, t = {}) {
			const n = Ie(e), r = t.targetChannel ?? this._inferTargetChannel(e, n), s = (i) => this._handleIncoming(i), o = this._registerConnection({
				localChannel: this._name,
				remoteChannel: r,
				sender: r,
				transportType: n,
				direction: "incoming",
				metadata: { phase: "listen" }
			});
			switch (n) {
				case "worker":
				case "message-port":
				case "broadcast":
					t.autoStart !== !1 && e.start && e.start(), e.addEventListener?.("message", ((i) => s(i.data)));
					break;
				case "websocket":
					e.addEventListener?.("message", ((i) => {
						try {
							s(JSON.parse(i.data));
						} catch {}
					}));
					break;
				case "chrome-runtime":
					chrome.runtime.onMessage?.addListener?.((i, a, c) => (s(i), !0));
					break;
				case "chrome-tabs":
					chrome.runtime.onMessage?.addListener?.((i, a) => t.tabId != null && a?.tab?.id !== t.tabId ? !1 : (s(i), !0));
					break;
				case "chrome-port":
					e?.onMessage?.addListener?.((i) => {
						s(i);
					});
					break;
				case "chrome-external":
					chrome.runtime.onMessageExternal?.addListener?.((i) => (s(i), !0));
					break;
				case "self":
					addEventListener?.("message", ((i) => s(i.data)));
					break;
				default: t.onMessage && t.onMessage(s);
			}
			return this._sendSignalToTarget(e, n, {
				connectionId: o.id,
				from: this._name,
				to: r,
				tabId: t.tabId,
				externalId: t.externalId
			}, "notify"), this;
		}
		attach(e, t = {}) {
			return this.connect(e, t);
		}
		expose(e, t) {
			const n = [e];
			return ee(n, t), this._exposed.set(e, {
				name: e,
				obj: t,
				path: n
			}), this;
		}
		exposeAll(e) {
			for (const [t, n] of Object.entries(e)) this.expose(t, n);
			return this;
		}
		async import(e, t) {
			return this.invoke(t ?? this._getDefaultTarget(), h.IMPORT, [], [e]);
		}
		invoke(e, t, n, r = []) {
			const s = f(), o = Promise.withResolvers();
			this._pending.set(s, o);
			const i = setTimeout(() => {
				this._pending.has(s) && (this._pending.delete(s), o.reject(/* @__PURE__ */ new Error(`Request timeout: ${t} on ${n.join(".")}`)));
			}, this._config.timeout), a = {
				id: s,
				channel: e,
				sender: this._name,
				type: "request",
				payload: {
					channel: e,
					sender: this._name,
					action: t,
					path: n,
					args: r
				},
				timestamp: Date.now()
			};
			return this._send(e, a), this._outbound.next(a), o.promise.finally(() => clearTimeout(i));
		}
		get(e, t, n) {
			return this.invoke(e, h.GET, t, [n]);
		}
		set(e, t, n, r) {
			return this.invoke(e, h.SET, t, [n, r]);
		}
		call(e, t, n = []) {
			return this.invoke(e, h.APPLY, t, [n]);
		}
		construct(e, t, n = []) {
			return this.invoke(e, h.CONSTRUCT, t, [n]);
		}
		proxy(e, t = []) {
			const n = e ?? this._getDefaultTarget();
			return this._createProxy(n, t);
		}
		remote(e, t) {
			return this.proxy(t, [e]);
		}
		wrapDescriptor(e, t) {
			return Me(e, (r, s, o) => {
				const i = t ?? e?.channel ?? this._getDefaultTarget();
				return this.invoke(i, r, s, o);
			}, t ?? e?.channel ?? this._getDefaultTarget());
		}
		bindRemote(e, t, n = {}) {
			if (!e || typeof e != "object") return () => {};
			const r = this._remoteBindings.get(e) ?? [];
			r.push({
				remoteChannel: t,
				props: n.props ?? null
			}), this._remoteBindings.set(e, r);
			const s = {
				target: e,
				remoteChannel: t,
				props: n.props ?? null
			};
			this._remoteBindingList.push(s);
			const o = Rt(e, {
				send: (i) => {
					this.emit(t, Ct, {
						prop: i.prop,
						oldValue: i.oldValue,
						newValue: i.newValue
					});
				},
				channel: t
			}, {
				remoteChannel: t,
				props: n.props ?? null,
				interval: n.interval
			});
			return () => {
				o();
				const i = this._remoteBindings.get(e);
				if (i) {
					const c = i.findIndex((l) => l.remoteChannel === t);
					c >= 0 && i.splice(c, 1), i.length === 0 && this._remoteBindings.delete(e);
				}
				const a = this._remoteBindingList.indexOf(s);
				a >= 0 && this._remoteBindingList.splice(a, 1);
			};
		}
		subscribe(e) {
			return this._inbound.subscribe(e);
		}
		next(e) {
			this._send(e.channel, e), this._outbound.next(e);
		}
		emit(e, t, n) {
			const r = {
				id: f(),
				channel: e,
				sender: this._name,
				type: "event",
				payload: {
					type: t,
					data: n
				},
				timestamp: Date.now()
			};
			this.next(r);
		}
		notify(e, t = {}, n = "notify") {
			const r = this._transports.get(e);
			return r ? (this._emitConnectionSignal(r, n, {
				from: this._name,
				to: e,
				...t
			}), !0) : !1;
		}
		get onMessage() {
			return this._inbound;
		}
		get onOutbound() {
			return this._outbound;
		}
		get onInvocation() {
			return this._invocations;
		}
		get onResponse() {
			return this._responses;
		}
		get onConnection() {
			return this._connectionEvents;
		}
		subscribeConnections(e) {
			return this._connectionEvents.subscribe(e);
		}
		queryConnections(e = {}) {
			return this._connectionRegistry.query(e);
		}
		notifyConnections(e = {}, t = {}) {
			let n = 0;
			const r = this.queryConnections({
				...t,
				status: "active",
				includeClosed: !1
			});
			for (const s of r) {
				const o = this._transports.get(s.remoteChannel);
				o && (this._emitConnectionSignal(o, "notify", {
					connectionId: s.id,
					from: this._name,
					to: s.remoteChannel,
					...e
				}), n++);
			}
			return n;
		}
		get name() {
			return this._name;
		}
		get contextType() {
			return this._contextType;
		}
		get config() {
			return this._config;
		}
		get connectedChannels() {
			return [...this._transports.keys()];
		}
		get exposedModules() {
			return [...this._exposed.keys()];
		}
		close() {
			this._subscriptions.forEach((e) => e.unsubscribe()), this._subscriptions = [], this._pending.clear(), this._markAllConnectionsClosed();
			for (const e of this._transports.values()) {
				try {
					e.cleanup?.();
				} catch {}
				if (e.transportType === "message-port" || e.transportType === "broadcast") try {
					e.target?.close?.();
				} catch {}
			}
			this._transports.clear(), this._defaultTransport = null, this._connectionRegistry.clear(), this._inbound.complete(), this._outbound.complete(), this._invocations.complete(), this._responses.complete(), this._connectionEvents.complete();
		}
		_handleIncoming(e) {
			if (!(!e || typeof e != "object")) switch (this._inbound.next(e), e.type) {
				case "request":
					e.channel === this._name && this._handleRequest(e);
					break;
				case "response":
					this._handleResponse(e);
					break;
				case "event":
					this._handleEvent(e);
					break;
				case "signal": this._handleSignal(e);
			}
		}
		_handleEvent(e) {
			const t = e?.payload;
			if (!t || t.type !== "remote-change") return;
			const n = t.data;
			if (!n) return;
			const r = e.sender ?? n.channel;
			try {
				for (const s of this._remoteBindingList) s.remoteChannel === r && (s.props?.length && !s.props.includes(n.prop) || Ot(s.target, {
					prop: n.prop,
					oldValue: n.oldValue,
					newValue: n.newValue,
					channel: r,
					sender: e.channel
				}));
			} catch {}
		}
		_handleResponse(e) {
			const t = e.reqId ?? e.id, n = this._pending.get(t);
			if (n) {
				if (this._pending.delete(t), e.payload?.error) n.reject(new Error(e.payload.error));
				else {
					const r = e.payload?.result, s = e.payload?.descriptor;
					r != null ? n.resolve(r) : s ? n.resolve(this.wrapDescriptor(s, e.sender)) : n.resolve(void 0);
				}
				this._responses.next({
					id: t,
					channel: e.channel,
					sender: e.sender,
					result: e.payload?.result,
					descriptor: e.payload?.descriptor,
					timestamp: Date.now()
				});
			}
		}
		async _handleRequest(e) {
			const t = e.payload;
			if (!t) return;
			const { action: n, path: r, args: s, sender: o } = t, i = e.reqId ?? e.id;
			this._invocations.next({
				id: i,
				channel: this._name,
				sender: o,
				action: n,
				path: r,
				args: s ?? [],
				timestamp: Date.now(),
				contextType: Mt(e)
			});
			const { result: a, toTransfer: c, newPath: l } = await this._executeAction(n, r, s ?? [], o);
			await this._sendResponse(i, n, o, l, a, c);
		}
		async _executeAction(e, t, n, r) {
			const { result: s, toTransfer: o, path: i } = Ue(e, t, n, {
				channel: this._name,
				sender: r,
				reflect: this._config.reflect
			});
			return {
				result: await s,
				toTransfer: o,
				newPath: i
			};
		}
		async _sendResponse(e, t, n, r, s, o) {
			const { response: i, transfer: a } = await $e(e, t, this._name, n, r, s, o), c = {
				id: e,
				...i,
				timestamp: Date.now(),
				transferable: a
			};
			this._send(n, c, a);
		}
		_handleSignal(e) {
			const t = e?.payload ?? {}, n = t.from ?? e.sender ?? "unknown", r = e.transportType ?? this._transports.get(e.channel)?.transportType ?? "internal", s = this._registerConnection({
				localChannel: this._name,
				remoteChannel: n,
				sender: e.sender ?? n,
				transportType: r,
				direction: "incoming"
			});
			this._markConnectionNotified(s, t);
		}
		_registerConnection(e) {
			return this._connectionRegistry.register(e);
		}
		_markConnectionNotified(e, t) {
			this._connectionRegistry.markNotified(e, t);
		}
		_emitConnectionSignal(e, t, n = {}) {
			const r = {
				id: f(),
				type: "signal",
				channel: e.targetChannel,
				sender: this._name,
				transportType: e.transportType,
				payload: {
					type: t,
					from: this._name,
					to: e.targetChannel,
					...n
				},
				timestamp: Date.now()
			};
			(e?.sender ?? e?.postMessage)?.call(e, r);
			const s = this._registerConnection({
				localChannel: this._name,
				remoteChannel: e.targetChannel,
				sender: this._name,
				transportType: e.transportType,
				direction: "outgoing"
			});
			this._markConnectionNotified(s, r.payload);
		}
		_sendSignalToTarget(e, t, n, r) {
			const s = {
				id: f(),
				type: "signal",
				channel: n.to ?? this._name,
				sender: this._name,
				transportType: t,
				payload: {
					type: r,
					...n
				},
				timestamp: Date.now()
			};
			try {
				if (t === "websocket") {
					e?.send?.(JSON.stringify(s));
					return;
				}
				if (t === "chrome-runtime") {
					chrome.runtime?.sendMessage?.(s);
					return;
				}
				if (t === "chrome-tabs") {
					const o = n.tabId;
					o != null && chrome.tabs?.sendMessage?.(o, s);
					return;
				}
				if (t === "chrome-port") {
					e?.postMessage?.(s);
					return;
				}
				if (t === "chrome-external") {
					n.externalId && chrome.runtime?.sendMessage?.(n.externalId, s);
					return;
				}
				e?.postMessage?.(s, { transfer: [] });
			} catch {}
		}
		_markAllConnectionsClosed() {
			this._connectionRegistry.closeAll();
		}
		_createTransportBinding(e, t, n, r) {
			let s, o;
			switch (t) {
				case "worker":
				case "message-port":
				case "broadcast":
					r.autoStart !== !1 && e.start && e.start(), s = (i, a) => e.postMessage(i, { transfer: a });
					{
						const i = ((a) => this._handleIncoming(a.data));
						e.addEventListener?.("message", i), o = () => e.removeEventListener?.("message", i);
					}
					break;
				case "websocket":
					s = (i) => e.send(JSON.stringify(i));
					{
						const i = ((a) => {
							try {
								this._handleIncoming(JSON.parse(a.data));
							} catch {}
						});
						e.addEventListener?.("message", i), o = () => e.removeEventListener?.("message", i);
					}
					break;
				case "chrome-runtime":
					s = (i) => chrome.runtime.sendMessage(i);
					{
						const i = (a) => this._handleIncoming(a);
						chrome.runtime.onMessage?.addListener?.(i), o = () => chrome.runtime.onMessage?.removeListener?.(i);
					}
					break;
				case "chrome-tabs":
					s = (i) => {
						r.tabId != null && chrome.tabs?.sendMessage?.(r.tabId, i);
					};
					{
						const i = (a, c) => r.tabId != null && c?.tab?.id !== r.tabId ? !1 : (this._handleIncoming(a), !0);
						chrome.runtime.onMessage?.addListener?.(i), o = () => chrome.runtime.onMessage?.removeListener?.(i);
					}
					break;
				case "chrome-port":
					if (e?.postMessage && e?.onMessage?.addListener) {
						s = (a) => e.postMessage(a);
						const i = (a) => this._handleIncoming(a);
						e.onMessage.addListener(i), o = () => {
							try {
								e.onMessage.removeListener(i);
							} catch {}
							try {
								e.disconnect?.();
							} catch {}
						};
					} else {
						const i = r.portName ?? n, a = r.tabId != null && chrome.tabs?.connect ? chrome.tabs.connect(r.tabId, { name: i }) : chrome.runtime.connect({ name: i });
						s = (l) => a.postMessage(l);
						const c = (l) => this._handleIncoming(l);
						a.onMessage.addListener(c), o = () => {
							try {
								a.onMessage.removeListener(c);
							} catch {}
							try {
								a.disconnect();
							} catch {}
						};
					}
					break;
				case "chrome-external":
					s = (i) => {
						r.externalId && chrome.runtime.sendMessage(r.externalId, i);
					};
					{
						const i = (a) => (this._handleIncoming(a), !0);
						chrome.runtime.onMessageExternal?.addListener?.(i), o = () => chrome.runtime.onMessageExternal?.removeListener?.(i);
					}
					break;
				case "self":
					s = (i, a) => globalThis.postMessage?.(i, { transfer: a ?? [] });
					{
						const i = ((a) => this._handleIncoming(a.data));
						globalThis.addEventListener?.("message", i), o = () => globalThis.removeEventListener?.("message", i);
					}
					break;
				default: r.onMessage && (o = r.onMessage((i) => this._handleIncoming(i))), s = (i) => e?.postMessage?.(i);
			}
			return {
				target: e,
				targetChannel: n,
				transportType: t,
				sender: s,
				cleanup: o,
				postMessage: (i, a) => s?.(i, a),
				start: () => e?.start?.(),
				close: () => e?.close?.()
			};
		}
		_send(e, t, n) {
			const r = this._transports.get(e) ?? this._defaultTransport;
			(r?.sender ?? r?.postMessage)?.call(r, t, n);
		}
		_getDefaultTarget() {
			return this._defaultTransport ? this._defaultTransport.targetChannel : "worker";
		}
		_inferTargetChannel(e, t) {
			return t === "worker" ? "worker" : t === "broadcast" && e.name ? e.name : t === "self" ? "self" : `${t}-${f().slice(0, 8)}`;
		}
		_createProxy(e, t) {
			return J((r, s, o) => this.invoke(e, r, s, o), {
				channel: e,
				basePath: t,
				cache: !0,
				timeout: this._config.timeout
			});
		}
		_isWorkerContext() {
			return [
				"worker",
				"shared-worker",
				"service-worker"
			].includes(this._contextType);
		}
	};
	function le(e) {
		return new Ne(e);
	}
	let Q = null;
	function Ut() {
		if (!Q) {
			const e = Ae();
			[
				"worker",
				"shared-worker",
				"service-worker"
			].includes(e) ? Q = le({
				name: "worker",
				autoListen: !0
			}) : Q = le({
				name: "host",
				autoListen: !1
			});
		}
		return Q;
	}
	const C = {
		rjb: "rejectBy",
		rvb: "resolveBy",
		rj: "reject",
		rv: "resolve",
		cr: "create",
		cs: "createSync",
		a: "array",
		ta: "typedarray",
		udf: "undefined"
	};
	[
		typeof ArrayBuffer != C.udf ? ArrayBuffer : null,
		typeof MessagePort != C.udf ? MessagePort : null,
		typeof ReadableStream != C.udf ? ReadableStream : null,
		typeof WritableStream != C.udf ? WritableStream : null,
		typeof TransformStream != C.udf ? TransformStream : null,
		typeof WebTransportReceiveStream != C.udf ? WebTransportReceiveStream : null,
		typeof WebTransportSendStream != C.udf ? WebTransportSendStream : null,
		typeof AudioData != C.udf ? AudioData : null,
		typeof ImageBitmap != C.udf ? ImageBitmap : null,
		typeof VideoFrame != C.udf ? VideoFrame : null,
		typeof OffscreenCanvas != C.udf ? OffscreenCanvas : null,
		typeof RTCDataChannel != C.udf ? RTCDataChannel : null
	].filter((e) => e != null);
	const $t = () => {
		try {
			const e = globalThis?.ServiceWorkerGlobalScope;
			return typeof e < "u" && globalThis instanceof e;
		} catch {
			return !1;
		}
	}, Kt = () => {
		try {
			return typeof chrome < "u" && !!chrome?.runtime?.id;
		} catch {
			return !1;
		}
	}, zt = () => {
		if (Kt()) return "chrome-extension";
		if ($t()) return "service-worker";
		try {
			if (typeof document < "u") return "main";
		} catch {}
		return "unknown";
	};
	function Le() {
		try {
			const e = globalThis.location?.href;
			if (typeof e == "string" && e.length > 0) return e;
		} catch {}
		try {
			if (typeof document < "u" && typeof document.baseURI == "string" && document.baseURI.length > 0) return document.baseURI;
		} catch {}
		return "";
	}
	function Be(e) {
		const t = Le();
		if (!t.length) throw new TypeError("[uniform] No base URL for worker resolution (missing location / document.baseURI)");
		const n = e.startsWith("/") ? e.replace(/^\//, "./") : e;
		return new URL(n, t).href;
	}
	const S = {
		name: "unknown",
		instance: null
	}, ue = /* @__PURE__ */ new Map(), qe = (e) => [...Object.values(h)].includes(e);
	var Vt = class {
		channelName;
		options;
		_channel;
		constructor(e, t = {}) {
			this.channelName = e, this.options = t, this._channel = Ut();
		}
		request(e, t, n, r = {}) {
			return typeof e == "string" && (e = [e]), Array.isArray(t) && qe(e) && (r = n, n = t, t = e, e = []), this._channel.invoke(this.channelName, t, e, n);
		}
		doImportModule(e, t) {
			return this._channel.import(e, this.channelName);
		}
	}, Yt = class {
		channel;
		options;
		_unified;
		broadcasts = {};
		constructor(e, t = {}) {
			this.channel = e, this.options = t, this._unified = le({
				name: e,
				autoListen: !1
			}), S.name = e, S.instance = this;
		}
		createRemoteChannel(e, t = {}, n) {
			return n && (this._unified.attach(n, { targetChannel: e }), this.broadcasts[e] = n), Promise.resolve(new Vt(e, t));
		}
		getChannel() {
			return this.channel;
		}
		request(e, t, n, r = {}, s = "worker") {
			return typeof e == "string" && (e = [e]), Array.isArray(t) && qe(e) && (s = r, r = n, n = t, t = e, e = []), this._unified.invoke(s, t, e, n);
		}
		resolveResponse(e, t) {
			return Promise.resolve(t);
		}
		async handleAndResponse(e, t, n) {
			const r = await sn(e, t, this.channel);
			r && n?.(r.response, r.transfer);
		}
		close() {
			this._unified.close();
		}
	};
	const jt = (e = "$host$") => {
		if (S?.instance && e === "$host$") return S.instance;
		if (ue.has(e)) return ue.get(e) ?? null;
		const t = new Yt(e);
		return e === "$host$" && (S.name = e, S.instance = t), ue.set(e, t), t;
	}, Ge = /* @__PURE__ */ new WeakMap(), he = /* @__PURE__ */ new WeakMap(), We = /* @__PURE__ */ new WeakMap(), Xt = (e, t = S?.name, n) => typeof e == "object" && e != null || typeof e == "function" && e != null ? he.has(e) ? he.get(e) : Ge.has(e) ? Ge.get(e) : se(e) || n?.includes?.(e) || t == S?.name ? e : {
		$isDescriptor: !0,
		path: D.get(e) ?? (() => {
			const r = [f()];
			return ee(r, e), r;
		})(),
		owner: S?.name,
		channel: t,
		primitive: k(e),
		writable: !0,
		enumerable: !0,
		configurable: !0,
		argumentCount: e instanceof Function ? e.length : -1
	} : v(e) ? e : null, Jt = Symbol.for("@requestHandler"), H = Symbol.for("@descriptor"), fe = (e) => v(e) || e?.[H] ? e : e?.$isDescriptor ? Wt(e, async () => {}) : se(e) ? e : null, $ = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new WeakMap(), Z = (e, t) => {
		if (t != null && !Array.isArray(t) && (t = [t]), t == null || t?.length < 1) return e;
		const n = e?.[H] ?? (e?.$isDescriptor ? e : null);
		if (n && n?.owner == S?.name && (e = T(n?.path) ?? e), k(e)) return e;
		for (const r of t) if (e = e?.[r], e == null) return e;
		return e;
	}, T = (e) => {
		if (e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1) return null;
		const t = $?.get?.(e?.[0]) ?? null;
		return t != null ? Z(t, e?.slice?.(1)) : null;
	}, ee = (e, t) => {
		const n = t?.[H] ?? (t?.$isDescriptor ? t : null);
		if (n && n?.owner == S?.name && (t = T(n?.path) ?? t), e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1) return null;
		const r = $?.get?.(e?.[0]) ?? null;
		return e?.length > 1 ? Z(r, e?.slice?.(1, -1))[e?.[e?.length - 1]] = t : $?.set?.(e?.[0], t), (typeof t == "object" || typeof t == "function") && D?.set?.(t, e), t;
	}, Fe = (e) => (e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1 ? !1 : !($?.get?.(e?.[0]) ?? null) && e?.length <= 1 ? ($?.delete?.(e?.[0]), !0) : !1), Qt = (e) => {
		const t = e?.[H] ?? (e?.$isDescriptor ? e : null);
		t && t?.owner == S?.name && (e = T(t?.path) ?? e);
		const n = D?.get?.(e) ?? t?.path;
		return n == null || n?.length < 1 ? !1 : (Fe(n), (typeof e == "object" || typeof e == "function") && D?.delete?.(e), !0);
	}, Zt = (e) => {
		const t = e?.[H] ?? (e?.$isDescriptor ? e : null);
		return (D?.get?.(e) ?? t?.path) == null;
	}, en = Symbol.for("@extract"), tn = Pe, A = (e) => (typeof e == "object" || typeof e == "function") && e != null, He = {
		get: (e, t) => e?.[t],
		set: (e, t, n) => (e[t] = n, !0),
		has: (e, t) => t in e,
		apply: (e, t, n) => e.apply(t, n),
		construct: (e, t) => new e(...t),
		deleteProperty: (e, t) => delete e[t],
		ownKeys: (e) => Object.keys(e),
		getOwnPropertyDescriptor: (e, t) => Object.getOwnPropertyDescriptor(e, t),
		getPrototypeOf: (e) => Object.getPrototypeOf(e),
		setPrototypeOf: (e, t) => Object.setPrototypeOf(e, t),
		isExtensible: (e) => Object.isExtensible(e),
		preventExtensions: (e) => Object.preventExtensions(e)
	}, nn = (e, t, n, r, s) => {
		if (!(!e || typeof e != "object") && !Object.is(n, r) && !rn(e)) try {
			Re(e, t, n, r, {
				channel: s.channel,
				sender: s.sender
			});
		} catch {}
	}, rn = (e) => {
		try {
			return e?.[en] != null ? !0 : typeof e?.[tn]?.trigger == "function";
		} catch {
			return !1;
		}
	};
	function Ue(e, t, n, r = {}) {
		const { channel: s = "", sender: o = "", reflect: i = He } = r, a = r.target ?? T(t), c = [];
		let l = null, y = t;
		switch (String(e).toLowerCase()) {
			case "import":
			case h.IMPORT:
				l = import(n?.[0]);
				break;
			case "transfer":
			case h.TRANSFER:
				oe(a) && s !== o && c.push(a), l = a;
				break;
			case "get":
			case h.GET: {
				const d = n.length < 1, m = d ? String(t[t.length - 1]) : n[0], p = d ? t.slice(0, -1) : t, g = r.target ? p.length ? Z(r.target, p) : r.target : T(p), E = i.get?.(g, m) ?? g?.[m];
				l = typeof E == "function" && g != null ? E.bind(g) : E, y = [...p, String(m)];
				break;
			}
			case "set":
			case h.SET: {
				const d = n.length < 2, m = String(d ? t[t.length - 1] : n[0]), p = d ? n[0] : n[1], g = d ? t.slice(0, -1) : t, E = R(p, fe), G = r.target ? g.length ? Z(r.target, g) : r.target : T(g), vn = G?.[m];
				r.target ? l = i.set?.(G, m, E) ?? (G[m] = E, !0) : G && typeof G == "object" ? (G[m] = E, l = !0) : l = ee([...g, m], E), nn(G, m, vn, E, r);
				break;
			}
			case "apply":
			case "call":
			case h.APPLY:
			case h.CALL:
				if (typeof a == "function") {
					const d = r.context ?? (r.target ? void 0 : T(t.slice(0, -1))), m = R(n?.[0] ?? n ?? [], fe);
					l = i.apply?.(a, d, m) ?? a.apply(d, m), oe(l) && t?.at(-1) === "transfer" && s !== o && c.push(l);
				}
				break;
			case "construct":
			case h.CONSTRUCT:
				if (typeof a == "function") {
					const d = R(n?.[0] ?? n ?? [], fe);
					l = i.construct?.(a, d) ?? new a(...d);
				}
				break;
			case "delete":
			case "deleteproperty":
			case "dispose":
			case h.DELETE:
			case h.DELETE_PROPERTY:
			case h.DISPOSE:
				if (r.target) {
					const d = t[t.length - 1];
					l = i.deleteProperty?.(a, d) ?? delete a[d];
				} else l = t?.length > 0 ? Fe(t) : Qt(a), l && (y = D.get(a) ?? []);
				break;
			case "has":
			case h.HAS:
				l = i.has?.(a, n?.[0]) ?? (A(a) ? n?.[0] in a : !1);
				break;
			case "ownkeys":
			case h.OWN_KEYS:
				l = i.ownKeys?.(a) ?? (A(a) ? Object.keys(a) : []);
				break;
			case "getownpropertydescriptor":
			case "getpropertydescriptor":
			case h.GET_OWN_PROPERTY_DESCRIPTOR:
			case h.GET_PROPERTY_DESCRIPTOR:
				l = i.getOwnPropertyDescriptor?.(a, n?.[0] ?? t?.at(-1) ?? "") ?? (A(a) ? Object.getOwnPropertyDescriptor(a, n?.[0] ?? t?.at(-1) ?? "") : void 0);
				break;
			case "getprototypeof":
			case h.GET_PROTOTYPE_OF:
				l = i.getPrototypeOf?.(a) ?? (A(a) ? Object.getPrototypeOf(a) : null);
				break;
			case "setprototypeof":
			case h.SET_PROTOTYPE_OF:
				l = i.setPrototypeOf?.(a, n?.[0]) ?? (A(a) ? Object.setPrototypeOf(a, n?.[0]) : !1);
				break;
			case "isextensible":
			case h.IS_EXTENSIBLE:
				l = i.isExtensible?.(a) ?? (A(a) ? Object.isExtensible(a) : !0);
				break;
			case "preventextensions":
			case h.PREVENT_EXTENSIONS: l = i.preventExtensions?.(a) ?? (A(a) ? Object.preventExtensions(a) : !1);
		}
		return {
			result: l,
			toTransfer: c,
			path: y
		};
	}
	async function $e(e, t, n, r, s, o, i) {
		const a = await o, c = oe(a) && i.includes(a) || v(a);
		let l = s;
		!c && t !== "get" && t !== h.GET && (typeof a == "object" || typeof a == "function") && (Zt(a) ? (l = [f()], ee(l, a)) : l = D.get(a) ?? []);
		const y = T(l), d = t === "get" || t === h.GET ? l?.at(-1) : void 0, m = T(s), p = R(a, (g) => Xt(g, n, i)) ?? a;
		return {
			response: {
				channel: r,
				sender: n,
				reqId: e,
				action: t,
				type: "response",
				payload: {
					result: c ? p : null,
					type: typeof a,
					channel: r,
					sender: n,
					descriptor: {
						$isDescriptor: !0,
						path: l,
						owner: n,
						channel: n,
						primitive: k(a),
						writable: !0,
						enumerable: !0,
						configurable: !0,
						argumentCount: m instanceof Function ? m.length : -1,
						...A(y) && d != null ? Object.getOwnPropertyDescriptor(y, d) : {}
					}
				}
			},
			transfer: i
		};
	}
	async function sn(e, t, n, r) {
		const { channel: s, sender: o, path: i, action: a, args: c } = e;
		if (s !== n) return null;
		const { result: l, toTransfer: y, path: d } = Ue(a, i, c, {
			channel: s,
			sender: o,
			...r
		});
		return $e(t, a, n, o, d, l, y);
	}
	var an = class {
		_name;
		_transportType;
		_id = f();
		_state = "disconnected";
		_inbound = new b({ bufferSize: 1e3 });
		_outbound = new b({ bufferSize: 1e3 });
		_stateChanges = new b();
		_connectedPeers = /* @__PURE__ */ new Map();
		_subs = [];
		_stats = {
			messagesSent: 0,
			messagesReceived: 0,
			bytesTransferred: 0,
			latencyMs: 0,
			uptime: 0,
			reconnectCount: 0
		};
		_startTime = 0;
		_pending = /* @__PURE__ */ new Map();
		_buffer = [];
		_opts;
		constructor(e, t = "internal", n = {}) {
			this._name = e, this._transportType = t, this._opts = {
				timeout: 3e4,
				autoReconnect: !0,
				reconnectInterval: 1e3,
				maxReconnectAttempts: 5,
				bufferMessages: !0,
				bufferSize: 1e3,
				metadata: {},
				...n
			}, this._setupSubscriptions();
		}
		subscribe(e, t) {
			return (t ? It((n) => n.sender === t)(this._inbound) : this._inbound).subscribe(typeof e == "function" ? { next: e } : e);
		}
		next(e) {
			if (this._state !== "connected") {
				this._opts.bufferMessages && this._buffer.length < this._opts.bufferSize && this._buffer.push(e);
				return;
			}
			this._outbound.next(e), this._stats.messagesSent++;
		}
		async request(e, t, n = {}) {
			const r = f(), s = Promise.withResolvers();
			this._pending.set(r, s);
			const o = setTimeout(() => {
				this._pending.has(r) && (this._pending.delete(r), s.reject(/* @__PURE__ */ new Error("Request timeout")));
			}, n.timeout ?? this._opts.timeout);
			return this.next({
				id: f(),
				channel: e,
				sender: this._name,
				type: "request",
				reqId: r,
				payload: {
					...t,
					action: n.action,
					path: n.path
				},
				timestamp: Date.now()
			}), s.promise.finally(() => clearTimeout(o));
		}
		respond(e, t) {
			this.next({
				id: f(),
				channel: e.sender,
				sender: this._name,
				type: "response",
				reqId: e.reqId,
				payload: t,
				timestamp: Date.now()
			});
		}
		emit(e, t, n) {
			this.next({
				id: f(),
				channel: e,
				sender: this._name,
				type: "event",
				payload: {
					type: t,
					data: n
				},
				timestamp: Date.now()
			});
		}
		subscribeOutbound(e) {
			return this._outbound.subscribe(typeof e == "function" ? { next: e } : e);
		}
		pushInbound(e) {
			if (this._stats.messagesReceived++, e.type === "response" && e.reqId) {
				const t = this._pending.get(e.reqId);
				if (t) {
					this._pending.delete(e.reqId), t.resolve(e.payload);
					return;
				}
			}
			this._inbound.next(e);
		}
		async connect() {
			this._state !== "connected" && (this._setState("connecting"), this._startTime = Date.now(), this._setState("connected"), this._flushBuffer());
		}
		disconnect() {
			this._state === "disconnected" || this._state === "closed" || (this._setState("disconnected"), this._subs.forEach((e) => e.unsubscribe()), this._subs = []);
		}
		close() {
			this.disconnect(), this._setState("closed"), this._inbound.complete(), this._outbound.complete(), this._stateChanges.complete();
		}
		markConnected() {
			this._setState("connected"), this._flushBuffer();
		}
		markDisconnected() {
			this._setState("disconnected");
		}
		_setState(e) {
			this._state !== e && (this._state = e, this._stateChanges.next(e));
		}
		_flushBuffer() {
			for (const e of this._buffer) this._outbound.next(e);
			this._buffer = [];
		}
		_setupSubscriptions() {
			this._subs.push(this._inbound.subscribe({ next: (e) => {
				e.type === "signal" && e.payload?.type === "connect" && this._connectedPeers.set(e.sender, {
					name: e.sender,
					state: "connected",
					isHost: !1
				});
			} }));
		}
		get id() {
			return this._id;
		}
		get name() {
			return this._name;
		}
		get state() {
			return this._state;
		}
		get transportType() {
			return this._transportType;
		}
		get stats() {
			return {
				...this._stats,
				uptime: this._startTime ? Date.now() - this._startTime : 0
			};
		}
		get stateChanges() {
			return this._stateChanges;
		}
		get connectedPeers() {
			return [...this._connectedPeers.keys()];
		}
		get meta() {
			return {
				id: this._id,
				name: this._name,
				state: this._state,
				isHost: !1,
				connectedChannels: new Set(this._connectedPeers.keys())
			};
		}
	}, cn = class Y {
		_connections = /* @__PURE__ */ new Map();
		static _instance = null;
		static getInstance() {
			return Y._instance || (Y._instance = new Y()), Y._instance;
		}
		getOrCreate(t, n = "internal", r = {}) {
			return this._connections.has(t) || this._connections.set(t, new an(t, n, r)), this._connections.get(t);
		}
		get(t) {
			return this._connections.get(t);
		}
		has(t) {
			return this._connections.has(t);
		}
		delete(t) {
			return this._connections.get(t)?.close(), this._connections.delete(t);
		}
		clear() {
			this._connections.forEach((t) => t.close()), this._connections.clear();
		}
		get size() {
			return this._connections.size;
		}
		get names() {
			return [...this._connections.keys()];
		}
	};
	const Ke = () => cn.getInstance(), ln = (e, t, n) => Ke().getOrCreate(e, t, n), un = "uniform_channels", hn = 1, u = {
		MESSAGES: "messages",
		MAILBOX: "mailbox",
		PENDING: "pending",
		EXCHANGE: "exchange",
		TRANSACTIONS: "transactions"
	};
	var fn = class {
		_db = null;
		_isOpen = !1;
		_openPromise = null;
		_channelName;
		_messageUpdates = new b();
		_exchangeUpdates = new b();
		constructor(e) {
			this._channelName = e;
		}
		async open() {
			return this._db && this._isOpen ? this._db : this._openPromise ? this._openPromise : (this._openPromise = new Promise((e, t) => {
				const n = indexedDB.open(un, hn);
				n.onerror = () => {
					this._openPromise = null, t(/* @__PURE__ */ new Error("Failed to open IndexedDB"));
				}, n.onsuccess = () => {
					this._db = n.result, this._isOpen = !0, this._openPromise = null, e(this._db);
				}, n.onupgradeneeded = (r) => {
					const s = r.target.result;
					this._createStores(s);
				};
			}), this._openPromise);
		}
		close() {
			this._db && (this._db.close(), this._db = null, this._isOpen = !1);
		}
		_createStores(e) {
			if (!e.objectStoreNames.contains(u.MESSAGES)) {
				const t = e.createObjectStore(u.MESSAGES, { keyPath: "id" });
				t.createIndex("channel", "channel", { unique: !1 }), t.createIndex("status", "status", { unique: !1 }), t.createIndex("recipient", "recipient", { unique: !1 }), t.createIndex("createdAt", "createdAt", { unique: !1 }), t.createIndex("channel_status", ["channel", "status"], { unique: !1 });
			}
			if (!e.objectStoreNames.contains(u.MAILBOX)) {
				const t = e.createObjectStore(u.MAILBOX, { keyPath: "id" });
				t.createIndex("channel", "channel", { unique: !1 }), t.createIndex("priority", "priority", { unique: !1 }), t.createIndex("expiresAt", "expiresAt", { unique: !1 });
			}
			if (!e.objectStoreNames.contains(u.PENDING)) {
				const t = e.createObjectStore(u.PENDING, { keyPath: "id" });
				t.createIndex("channel", "channel", { unique: !1 }), t.createIndex("createdAt", "createdAt", { unique: !1 });
			}
			if (!e.objectStoreNames.contains(u.EXCHANGE)) {
				const t = e.createObjectStore(u.EXCHANGE, { keyPath: "id" });
				t.createIndex("key", "key", { unique: !0 }), t.createIndex("owner", "owner", { unique: !1 });
			}
			e.objectStoreNames.contains(u.TRANSACTIONS) || e.createObjectStore(u.TRANSACTIONS, { keyPath: "id" }).createIndex("createdAt", "createdAt", { unique: !1 });
		}
		async defer(e, t = {}) {
			const n = await this.open(), r = {
				id: f(),
				channel: e.channel,
				sender: e.sender ?? this._channelName,
				recipient: e.channel,
				type: e.type,
				payload: e.payload,
				status: "pending",
				priority: t.priority ?? 0,
				createdAt: Date.now(),
				updatedAt: Date.now(),
				expiresAt: t.expiresIn ? Date.now() + t.expiresIn : null,
				retryCount: 0,
				maxRetries: t.maxRetries ?? 3,
				metadata: t.metadata
			};
			return new Promise((s, o) => {
				const i = n.transaction([u.MESSAGES, u.MAILBOX], "readwrite"), a = i.objectStore(u.MESSAGES), c = i.objectStore(u.MAILBOX);
				a.add(r), c.add(r), i.oncomplete = () => {
					this._messageUpdates.next(r), s(r.id);
				}, i.onerror = () => o(/* @__PURE__ */ new Error("Failed to defer message"));
			});
		}
		async getDeferredMessages(e, t = {}) {
			const n = await this.open();
			return new Promise((r, s) => {
				const o = n.transaction(u.MESSAGES, "readonly").objectStore(u.MESSAGES), i = t.status ? o.index("channel_status") : o.index("channel"), a = t.status ? IDBKeyRange.only([e, t.status]) : IDBKeyRange.only(e), c = i.getAll(a, t.limit);
				c.onsuccess = () => {
					let l = c.result;
					t.offset && (l = l.slice(t.offset)), r(l);
				}, c.onerror = () => s(/* @__PURE__ */ new Error("Failed to get deferred messages"));
			});
		}
		async processNextPending(e) {
			const t = await this.open();
			return new Promise((n, r) => {
				const s = t.transaction(u.MESSAGES, "readwrite").objectStore(u.MESSAGES).index("channel_status").openCursor(IDBKeyRange.only([e, "pending"]));
				s.onsuccess = () => {
					const o = s.result;
					if (o) {
						const i = o.value;
						i.status = "processing", i.updatedAt = Date.now(), o.update(i), this._messageUpdates.next(i), n(i);
					} else n(null);
				}, s.onerror = () => r(/* @__PURE__ */ new Error("Failed to process pending message"));
			});
		}
		async markDelivered(e) {
			await this._updateMessageStatus(e, "delivered");
		}
		async markFailed(e) {
			const t = await this.open();
			return new Promise((n, r) => {
				const s = t.transaction(u.MESSAGES, "readwrite").objectStore(u.MESSAGES), o = s.get(e);
				o.onsuccess = () => {
					const i = o.result;
					if (!i) {
						n(!1);
						return;
					}
					i.retryCount++, i.updatedAt = Date.now(), i.retryCount < i.maxRetries ? i.status = "pending" : i.status = "failed", s.put(i), this._messageUpdates.next(i), n(i.status === "pending");
				}, o.onerror = () => r(/* @__PURE__ */ new Error("Failed to mark message as failed"));
			});
		}
		async _updateMessageStatus(e, t) {
			const n = await this.open();
			return new Promise((r, s) => {
				const o = n.transaction(u.MESSAGES, "readwrite").objectStore(u.MESSAGES), i = o.get(e);
				i.onsuccess = () => {
					const a = i.result;
					a && (a.status = t, a.updatedAt = Date.now(), o.put(a), this._messageUpdates.next(a)), r();
				}, i.onerror = () => s(/* @__PURE__ */ new Error("Failed to update message status"));
			});
		}
		async getMailbox(e, t = {}) {
			const n = await this.open();
			return new Promise((r, s) => {
				const o = n.transaction(u.MAILBOX, "readonly").objectStore(u.MAILBOX).index("channel").getAll(IDBKeyRange.only(e), t.limit);
				o.onsuccess = () => {
					let i = o.result;
					t.sortBy === "priority" ? i.sort((a, c) => c.priority - a.priority) : i.sort((a, c) => c.createdAt - a.createdAt), r(i);
				}, o.onerror = () => s(/* @__PURE__ */ new Error("Failed to get mailbox"));
			});
		}
		async getMailboxStats(e) {
			const t = await this.getDeferredMessages(e), n = {
				total: t.length,
				pending: 0,
				processing: 0,
				delivered: 0,
				failed: 0,
				expired: 0
			}, r = Date.now();
			for (const s of t) s.expiresAt && s.expiresAt < r ? n.expired++ : n[s.status]++;
			return n;
		}
		async clearMailbox(e) {
			const t = await this.open();
			return new Promise((n, r) => {
				const s = t.transaction(u.MAILBOX, "readwrite"), o = s.objectStore(u.MAILBOX).index("channel");
				let i = 0;
				const a = o.openCursor(IDBKeyRange.only(e));
				a.onsuccess = () => {
					const c = a.result;
					c && (c.delete(), i++, c.continue());
				}, s.oncomplete = () => n(i), s.onerror = () => r(/* @__PURE__ */ new Error("Failed to clear mailbox"));
			});
		}
		async registerPending(e) {
			const t = await this.open(), n = {
				id: f(),
				channel: this._channelName,
				type: e.type,
				data: e.data,
				metadata: e.metadata,
				createdAt: Date.now(),
				status: "pending"
			};
			return new Promise((r, s) => {
				const o = t.transaction(u.PENDING, "readwrite");
				o.objectStore(u.PENDING).add(n), o.oncomplete = () => r(n.id), o.onerror = () => s(/* @__PURE__ */ new Error("Failed to register pending operation"));
			});
		}
		async getPendingOperations() {
			const e = await this.open();
			return new Promise((t, n) => {
				const r = e.transaction(u.PENDING, "readonly").objectStore(u.PENDING).index("channel").getAll(IDBKeyRange.only(this._channelName));
				r.onsuccess = () => t(r.result), r.onerror = () => n(/* @__PURE__ */ new Error("Failed to get pending operations"));
			});
		}
		async completePending(e) {
			const t = await this.open();
			return new Promise((n, r) => {
				const s = t.transaction(u.PENDING, "readwrite");
				s.objectStore(u.PENDING).delete(e), s.oncomplete = () => n(), s.onerror = () => r(/* @__PURE__ */ new Error("Failed to complete pending operation"));
			});
		}
		async awaitPending(e, t = {}) {
			const n = t.timeout ?? 3e4, r = t.pollInterval ?? 100, s = Date.now();
			for (; Date.now() - s < n;) {
				const o = await this._getPendingById(e);
				if (!o) return null;
				if (o.status === "completed") return await this.completePending(e), o.result;
				await new Promise((i) => setTimeout(i, r));
			}
			throw new Error(`Pending operation ${e} timed out`);
		}
		async _getPendingById(e) {
			const t = await this.open();
			return new Promise((n, r) => {
				const s = t.transaction(u.PENDING, "readonly").objectStore(u.PENDING).get(e);
				s.onsuccess = () => n(s.result ?? null), s.onerror = () => r(/* @__PURE__ */ new Error("Failed to get pending operation"));
			});
		}
		async exchangePut(e, t, n = {}) {
			const r = await this.open(), s = {
				id: f(),
				key: e,
				value: t,
				owner: this._channelName,
				sharedWith: n.sharedWith ?? ["*"],
				version: 1,
				createdAt: Date.now(),
				updatedAt: Date.now()
			};
			return new Promise((o, i) => {
				const a = r.transaction(u.EXCHANGE, "readwrite"), c = a.objectStore(u.EXCHANGE), l = c.index("key").get(e);
				l.onsuccess = () => {
					const y = l.result;
					y && (s.id = y.id, s.version = y.version + 1, s.createdAt = y.createdAt), c.put(s);
				}, a.oncomplete = () => {
					this._exchangeUpdates.next(s), o(s.id);
				}, a.onerror = () => i(/* @__PURE__ */ new Error("Failed to put exchange data"));
			});
		}
		async exchangeGet(e) {
			const t = await this.open();
			return new Promise((n, r) => {
				const s = t.transaction(u.EXCHANGE, "readonly").objectStore(u.EXCHANGE).index("key").get(e);
				s.onsuccess = () => {
					const o = s.result;
					if (!o) {
						n(null);
						return;
					}
					if (!this._canAccessExchange(o)) {
						n(null);
						return;
					}
					n(o.value);
				}, s.onerror = () => r(/* @__PURE__ */ new Error("Failed to get exchange data"));
			});
		}
		async exchangeDelete(e) {
			const t = await this.open();
			return new Promise((n, r) => {
				const s = t.transaction(u.EXCHANGE, "readwrite"), o = s.objectStore(u.EXCHANGE), i = o.index("key").get(e);
				i.onsuccess = () => {
					const a = i.result;
					if (!a) {
						n(!1);
						return;
					}
					if (a.owner !== this._channelName) {
						n(!1);
						return;
					}
					o.delete(a.id);
				}, s.oncomplete = () => n(!0), s.onerror = () => r(/* @__PURE__ */ new Error("Failed to delete exchange data"));
			});
		}
		async exchangeLock(e, t = {}) {
			const n = await this.open(), r = t.timeout ?? 3e4;
			return new Promise((s, o) => {
				const i = n.transaction(u.EXCHANGE, "readwrite"), a = i.objectStore(u.EXCHANGE), c = a.index("key").get(e);
				c.onsuccess = () => {
					const l = c.result;
					if (!l) {
						s(!1);
						return;
					}
					if (l.lock && l.lock.holder !== this._channelName && l.lock.expiresAt > Date.now()) {
						s(!1);
						return;
					}
					l.lock = {
						holder: this._channelName,
						acquiredAt: Date.now(),
						expiresAt: Date.now() + r
					}, l.updatedAt = Date.now(), a.put(l);
				}, i.oncomplete = () => s(!0), i.onerror = () => o(/* @__PURE__ */ new Error("Failed to acquire lock"));
			});
		}
		async exchangeUnlock(e) {
			const t = await this.open();
			return new Promise((n, r) => {
				const s = t.transaction(u.EXCHANGE, "readwrite"), o = s.objectStore(u.EXCHANGE), i = o.index("key").get(e);
				i.onsuccess = () => {
					const a = i.result;
					a && a.lock?.holder === this._channelName && (delete a.lock, a.updatedAt = Date.now(), o.put(a));
				}, s.oncomplete = () => n(), s.onerror = () => r(/* @__PURE__ */ new Error("Failed to release lock"));
			});
		}
		_canAccessExchange(e) {
			return e.owner === this._channelName || e.sharedWith.includes("*") ? !0 : e.sharedWith.includes(this._channelName);
		}
		async beginTransaction() {
			return new dn(this);
		}
		async executeTransaction(e) {
			const t = await this.open(), n = new Set(e.map((r) => r.store));
			return new Promise((r, s) => {
				const o = t.transaction(Array.from(n), "readwrite");
				for (const i of e) {
					const a = o.objectStore(i.store);
					switch (i.type) {
						case "put":
							i.value !== void 0 && a.put(i.value);
							break;
						case "delete":
							i.key !== void 0 && a.delete(i.key);
							break;
						case "update": if (i.key !== void 0) {
							const c = a.get(i.key);
							c.onsuccess = () => {
								c.result && i.value && a.put({
									...c.result,
									...i.value
								});
							};
						}
					}
				}
				o.oncomplete = () => r(), o.onerror = () => s(/* @__PURE__ */ new Error("Transaction failed"));
			});
		}
		onMessageUpdate(e) {
			return this._messageUpdates.subscribe({ next: e });
		}
		onExchangeUpdate(e) {
			return this._exchangeUpdates.subscribe({ next: e });
		}
		async cleanupExpired() {
			const e = await this.open(), t = Date.now();
			return new Promise((n, r) => {
				const s = e.transaction([u.MESSAGES, u.MAILBOX], "readwrite"), o = s.objectStore(u.MESSAGES), i = s.objectStore(u.MAILBOX);
				let a = 0;
				const c = o.openCursor();
				c.onsuccess = () => {
					const y = c.result;
					if (y) {
						const d = y.value;
						d.expiresAt && d.expiresAt < t && (y.delete(), a++), y.continue();
					}
				};
				const l = i.openCursor();
				l.onsuccess = () => {
					const y = l.result;
					if (y) {
						const d = y.value;
						d.expiresAt && d.expiresAt < t && (y.delete(), a++), y.continue();
					}
				}, s.oncomplete = () => n(a), s.onerror = () => r(/* @__PURE__ */ new Error("Failed to cleanup expired"));
			});
		}
	}, dn = class {
		_storage;
		_operations = [];
		_isCommitted = !1;
		_isRolledBack = !1;
		constructor(e) {
			this._storage = e;
		}
		put(e, t) {
			return this._checkState(), this._operations.push({
				id: f(),
				type: "put",
				store: e,
				value: t,
				timestamp: Date.now()
			}), this;
		}
		delete(e, t) {
			return this._checkState(), this._operations.push({
				id: f(),
				type: "delete",
				store: e,
				key: t,
				timestamp: Date.now()
			}), this;
		}
		update(e, t, n) {
			return this._checkState(), this._operations.push({
				id: f(),
				type: "update",
				store: e,
				key: t,
				value: n,
				timestamp: Date.now()
			}), this;
		}
		async commit() {
			if (this._checkState(), this._operations.length === 0) {
				this._isCommitted = !0;
				return;
			}
			await this._storage.executeTransaction(this._operations), this._isCommitted = !0;
		}
		rollback() {
			this._operations = [], this._isRolledBack = !0;
		}
		get operationCount() {
			return this._operations.length;
		}
		_checkState() {
			if (this._isCommitted) throw new Error("Transaction already committed");
			if (this._isRolledBack) throw new Error("Transaction already rolled back");
		}
	};
	const de = /* @__PURE__ */ new Map();
	function pn(e) {
		return de.has(e) || de.set(e, new fn(e)), de.get(e);
	}
	const ze = Le(), yn = ze.length > 0 ? new URL("../transport/Worker.ts", ze) : "";
	var Ve = class {
		_channel;
		_context;
		_options;
		_connection;
		_storage;
		constructor(e, t, n = {}) {
			this._channel = e, this._context = t, this._options = n, this._connection = ln(e), this._storage = pn(e);
		}
		async request(e, t, n, r = {}) {
			let s = typeof e == "string" ? [e] : e, o = t, i = n;
			return Array.isArray(t) && Ye(e) && (r = n, i = t, o = e, s = []), this._context.getHost()?.request(s, o, i, r, this._channel);
		}
		async doImportModule(e, t = {}) {
			return this.request([], h.IMPORT, [e], t);
		}
		async deferMessage(e, t = {}) {
			return this._storage.defer({
				channel: this._channel,
				sender: this._context.hostName,
				type: "request",
				payload: e
			}, t);
		}
		async getPendingMessages() {
			return this._storage.getDeferredMessages(this._channel, { status: "pending" });
		}
		get connection() {
			return this._connection;
		}
		get channelName() {
			return this._channel;
		}
		get context() {
			return this._context;
		}
	}, I = class {
		_channel;
		_context;
		_options;
		_connection;
		_unified;
		get _forResolves() {
			return this._unified.__getPrivate("_pending");
		}
		get _subscriptions() {
			return this._unified.__getPrivate("_subscriptions");
		}
		get _broadcasts() {
			return this._unified.__getPrivate("_transports");
		}
		constructor(e, t, n = {}) {
			this._channel = e, this._context = t, this._options = n, this._connection = Ke().getOrCreate(e, "internal", n), this._unified = new Ne({
				name: e,
				autoListen: !1,
				timeout: n?.timeout
			});
		}
		createRemoteChannel(e, t = {}, n) {
			const r = mn(n ?? this._context.$createOrUseExistingRemote(e, t, n ?? null)?.messageChannel?.port1), s = Xe(r?.target ?? r);
			return this._unified.listen(r?.target, { targetChannel: e }), r && (this._broadcasts?.set?.(e, r), s === "self" && typeof postMessage > "u" || this._unified.connect(r, { targetChannel: e }), this._context.$registerConnection({
				localChannel: this._channel,
				remoteChannel: e,
				sender: this._channel,
				direction: "outgoing",
				transportType: s
			}), this.notifyChannel(e, {
				contextId: this._context.id,
				contextName: this._context.hostName
			}, "connect")), new Ve(e, this._context, t);
		}
		getChannel() {
			return this._channel;
		}
		get connection() {
			return this._connection;
		}
		request(e, t, n, r = {}, s = "worker") {
			let o = typeof e == "string" ? [e] : e, i = n;
			return Array.isArray(t) && Ye(e) && (s = r, r = n, i = t, t = e, o = []), this._unified.invoke(s, t, o ?? [], Array.isArray(i) ? i : [i]);
		}
		resolveResponse(e, t) {
			this._forResolves.get(e)?.resolve?.(t);
			const n = this._forResolves.get(e)?.promise;
			return this._forResolves.delete(e), n;
		}
		async handleAndResponse(e, t, n) {}
		notifyChannel(e, t = {}, n = "notify") {
			return this._unified.notify(e, {
				...t,
				from: this._channel,
				to: e
			}, n);
		}
		getConnectedChannels() {
			return this._unified.connectedChannels;
		}
		close() {
			this._subscriptions.forEach((e) => e.unsubscribe()), this._forResolves.clear(), this._broadcasts?.values?.()?.forEach((e) => e.close?.()), this._broadcasts?.clear?.(), this._unified.close();
		}
		get unified() {
			return this._unified;
		}
	}, _n = class {
		_options;
		_id = f();
		_hostName;
		_host = null;
		_endpoints = /* @__PURE__ */ new Map();
		_unifiedByChannel = /* @__PURE__ */ new Map();
		_unifiedConnectionSubs = /* @__PURE__ */ new Map();
		_remoteChannels = /* @__PURE__ */ new Map();
		_deferredChannels = /* @__PURE__ */ new Map();
		_connectionEvents = new b({ bufferSize: 200 });
		_connectionRegistry = new De(() => f(), (e) => this._emitConnectionEvent(e));
		_closed = !1;
		_globalSelf = null;
		constructor(e = {}) {
			this._options = e, this._hostName = e.name ?? `ctx-${this._id.slice(0, 8)}`, e.useGlobalSelf !== !1 && (this._globalSelf = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : null);
		}
		initHost(e) {
			if (this._host && !e) return this._host;
			const t = e ?? this._hostName;
			if (this._hostName = t, this._endpoints.has(t)) return this._host = this._endpoints.get(t).handler, this._host;
			this._host = new I(t, this, this._options.defaultOptions);
			const n = {
				name: t,
				handler: this._host,
				connection: this._host.connection,
				subscriptions: [],
				ready: Promise.resolve(null),
				unified: this._host.unified
			};
			return this._endpoints.set(t, n), this._registerUnifiedChannel(t, this._host.unified), this._host;
		}
		getHost() {
			return this._host ?? this.initHost();
		}
		get hostName() {
			return this._hostName;
		}
		get id() {
			return this._id;
		}
		get onConnection() {
			return this._connectionEvents;
		}
		subscribeConnections(e) {
			return this._connectionEvents.subscribe(e);
		}
		notifyConnections(e = {}, t = {}) {
			let n = 0;
			for (const r of this._endpoints.values()) {
				const s = r.handler.getConnectedChannels();
				for (const o of s) {
					if (t.localChannel && t.localChannel !== r.name || t.remoteChannel && t.remoteChannel !== o) continue;
					const i = this.queryConnections({
						localChannel: r.name,
						remoteChannel: o,
						status: "active"
					})[0];
					t.sender && i?.sender !== t.sender || t.transportType && i?.transportType !== t.transportType || t.channel && t.channel !== r.name && t.channel !== o || r.handler.notifyChannel(o, e, "notify") && n++;
				}
			}
			return n;
		}
		queryConnections(e = {}) {
			return this._connectionRegistry.query(e).map((t) => ({
				...t,
				contextId: this._id
			}));
		}
		createChannel(e, t = {}) {
			if (this._endpoints.has(e)) return this._endpoints.get(e);
			const n = new I(e, this, {
				...this._options.defaultOptions,
				...t
			}), r = {
				name: e,
				handler: n,
				connection: n.connection,
				subscriptions: [],
				ready: Promise.resolve(null),
				unified: n.unified
			};
			return this._endpoints.set(e, r), this._registerUnifiedChannel(e, n.unified), r;
		}
		createChannels(e, t = {}) {
			const n = /* @__PURE__ */ new Map();
			for (const r of e) n.set(r, this.createChannel(r, t));
			return n;
		}
		getChannel(e) {
			return this._endpoints.get(e);
		}
		getOrCreateChannel(e, t = {}) {
			return this._endpoints.get(e) ?? this.createChannel(e, t);
		}
		hasChannel(e) {
			return this._endpoints.has(e);
		}
		getChannelNames() {
			return [...this._endpoints.keys()];
		}
		get size() {
			return this._endpoints.size;
		}
		defer(e, t) {
			this._deferredChannels.set(e, t);
		}
		async initDeferred(e) {
			const t = this._deferredChannels.get(e);
			if (!t) return null;
			const n = await t();
			return this._endpoints.set(e, n), this._deferredChannels.delete(e), n;
		}
		isDeferred(e) {
			return this._deferredChannels.has(e);
		}
		async getChannelAsync(e) {
			return this._endpoints.has(e) ? this._endpoints.get(e) : this._deferredChannels.has(e) ? this.initDeferred(e) : null;
		}
		async addWorker(e, t, n = {}) {
			const r = Je(t);
			if (!r) throw new Error(`Failed to create worker for channel: ${e}`);
			const s = new I(e, this, {
				...this._options.defaultOptions,
				...n
			}), o = s.createRemoteChannel(e, n, r), i = {
				name: e,
				handler: s,
				connection: s.connection,
				subscriptions: [],
				transportType: "worker",
				ready: Promise.resolve(o),
				unified: s.unified
			};
			return this._endpoints.set(e, i), this._registerUnifiedChannel(e, s.unified), this._remoteChannels.set(e, {
				channel: e,
				context: this,
				remote: Promise.resolve(o),
				transport: r,
				transportType: "worker"
			}), i;
		}
		async addPort(e, t, n = {}) {
			const r = new I(e, this, {
				...this._options.defaultOptions,
				...n
			});
			t.start?.();
			const s = r.createRemoteChannel(e, n, t), o = {
				name: e,
				handler: r,
				connection: r.connection,
				subscriptions: [],
				transportType: "message-port",
				ready: Promise.resolve(s),
				unified: r.unified
			};
			return this._endpoints.set(e, o), this._registerUnifiedChannel(e, r.unified), this._remoteChannels.set(e, {
				channel: e,
				context: this,
				remote: Promise.resolve(s),
				transport: t,
				transportType: "message-port"
			}), o;
		}
		async addBroadcast(e, t, n = {}) {
			const r = new BroadcastChannel(t ?? e), s = new I(e, this, {
				...this._options.defaultOptions,
				...n
			}), o = s.createRemoteChannel(e, n, r), i = {
				name: e,
				handler: s,
				connection: s.connection,
				subscriptions: [],
				transportType: "broadcast",
				ready: Promise.resolve(o),
				unified: s.unified
			};
			return this._endpoints.set(e, i), this._registerUnifiedChannel(e, s.unified), this._remoteChannels.set(e, {
				channel: e,
				context: this,
				remote: Promise.resolve(o),
				transport: r,
				transportType: "broadcast"
			}), i;
		}
		addSelfChannel(e, t = {}) {
			const n = new I(e, this, {
				...this._options.defaultOptions,
				...t
			}), r = this._globalSelf ?? (typeof self < "u" ? self : null), s = {
				name: e,
				handler: n,
				connection: n.connection,
				subscriptions: [],
				transportType: "self",
				ready: Promise.resolve(r ? n.createRemoteChannel(e, t, r) : null),
				unified: n.unified
			};
			return this._endpoints.set(e, s), this._registerUnifiedChannel(e, n.unified), s;
		}
		async addTransport(e, t) {
			const n = t.options ?? {};
			switch (t.type) {
				case "worker":
					if (!t.worker) throw new Error("Worker required for worker transport");
					return this.addWorker(e, t.worker, n);
				case "message-port":
					if (!t.port) throw new Error("Port required for message-port transport");
					return this.addPort(e, t.port, n);
				case "broadcast":
					const r = typeof t.broadcast == "string" ? t.broadcast : void 0;
					return this.addBroadcast(e, r, n);
				case "self": return this.addSelfChannel(e, n);
				default: return this.createChannel(e, n);
			}
		}
		createChannelPair(e, t, n = {}) {
			const r = new MessageChannel(), s = new I(e, this, {
				...this._options.defaultOptions,
				...n
			}), o = new I(t, this, {
				...this._options.defaultOptions,
				...n
			});
			r.port1.start(), r.port2.start();
			const i = Promise.resolve(s.createRemoteChannel(t, n, r.port1)), a = Promise.resolve(o.createRemoteChannel(e, n, r.port2)), c = {
				name: e,
				handler: s,
				connection: s.connection,
				subscriptions: [],
				transportType: "message-port",
				ready: i,
				unified: s.unified
			}, l = {
				name: t,
				handler: o,
				connection: o.connection,
				subscriptions: [],
				transportType: "message-port",
				ready: a,
				unified: o.unified
			};
			return this._endpoints.set(e, c), this._endpoints.set(t, l), this._registerUnifiedChannel(e, s.unified), this._registerUnifiedChannel(t, o.unified), {
				channel1: c,
				channel2: l,
				messageChannel: r
			};
		}
		get globalSelf() {
			return this._globalSelf;
		}
		async connectRemote(e, t = {}, n) {
			return this.initHost(), this._host.createRemoteChannel(e, t, n);
		}
		async importModuleInChannel(e, t, n = {}, r) {
			return (await this.connectRemote(e, n.channelOptions, r))?.doImportModule?.(t, n.importOptions);
		}
		$createOrUseExistingRemote(e, t = {}, n) {
			if (e == null || n) return null;
			if (this._remoteChannels.has(e)) return this._remoteChannels.get(e);
			const r = new MessageChannel(), s = O(new Promise((i) => {
				const a = Je(yn);
				a?.addEventListener?.("message", (c) => {
					c.data.type === "channelCreated" && (r.port1?.start?.(), i(new Ve(c.data.channel, this, t)));
				}), a?.postMessage?.({
					type: "createChannel",
					channel: e,
					sender: this._hostName,
					options: t,
					messagePort: r.port2
				}, { transfer: [r.port2] });
			})), o = {
				channel: e,
				context: this,
				messageChannel: r,
				remote: s
			};
			return this._remoteChannels.set(e, o), o;
		}
		$registerConnection(e) {
			return {
				...this._connectionRegistry.register(e),
				contextId: this._id
			};
		}
		$markNotified(e) {
			const t = this._connectionRegistry.register({
				localChannel: e.localChannel,
				remoteChannel: e.remoteChannel,
				sender: e.sender,
				direction: e.direction,
				transportType: e.transportType
			});
			this._connectionRegistry.markNotified(t, e.payload);
		}
		$observeSignal(e) {
			const t = (e.payload?.type, "incoming");
			this.$markNotified({
				localChannel: e.localChannel,
				remoteChannel: e.remoteChannel,
				sender: e.sender,
				direction: t,
				transportType: e.transportType,
				payload: e.payload
			});
		}
		$forwardUnifiedConnectionEvent(e, t) {
			const n = t.connection.transportType ?? "internal", r = this._connectionRegistry.register({
				localChannel: t.connection.localChannel || e,
				remoteChannel: t.connection.remoteChannel,
				sender: t.connection.sender,
				direction: t.connection.direction,
				transportType: n,
				metadata: t.connection.metadata
			});
			t.type === "notified" ? this._connectionRegistry.markNotified(r, t.payload) : t.type === "disconnected" && this._connectionRegistry.closeByChannel(t.connection.localChannel);
		}
		closeChannel(e) {
			const t = this._endpoints.get(e);
			return t ? (t.subscriptions.forEach((n) => n.unsubscribe()), t.handler.close(), t.transport?.detach(), this._unifiedConnectionSubs.get(e)?.unsubscribe(), this._unifiedConnectionSubs.delete(e), this._unifiedByChannel.delete(e), this._endpoints.delete(e), e === this._hostName && (this._host = null), this._connectionRegistry.closeByChannel(e), !0) : !1;
		}
		close() {
			if (!this._closed) {
				this._closed = !0;
				for (const [e] of this._endpoints) this.closeChannel(e);
				this._remoteChannels.clear(), this._host = null, this._unifiedConnectionSubs.forEach((e) => e.unsubscribe()), this._unifiedConnectionSubs.clear(), this._unifiedByChannel.clear(), this._connectionRegistry.clear(), this._connectionEvents.complete();
			}
		}
		get closed() {
			return this._closed;
		}
		_registerUnifiedChannel(e, t) {
			this._unifiedByChannel.set(e, t), this._unifiedConnectionSubs.get(e)?.unsubscribe();
			const n = t.subscribeConnections((r) => {
				this.$forwardUnifiedConnectionEvent(e, r);
			});
			this._unifiedConnectionSubs.set(e, n);
		}
		_emitConnectionEvent(e) {
			this._connectionEvents.next({
				...e,
				connection: {
					...e.connection,
					contextId: this._id
				}
			});
		}
	};
	function Ye(e) {
		return [...Object.values(h)].includes(e);
	}
	function mn(e) {
		if (!e) return null;
		if (je(e)) return e;
		const t = e, n = Xe(t);
		return {
			target: t,
			targetChannel: "unknown",
			transportType: n === "internal" ? "self" : n,
			sender: (r, s) => {
				if (typeof WebSocket < "u" && t instanceof WebSocket) {
					t.send(JSON.stringify(r));
					return;
				}
				t.postMessage?.(r, s?.length ? { transfer: s } : void 0);
			},
			postMessage: (r, s) => {
				t.postMessage?.(r, s);
			},
			addEventListener: t.addEventListener?.bind(t),
			removeEventListener: t.removeEventListener?.bind(t),
			start: t.start?.bind(t),
			close: t.close?.bind(t)
		};
	}
	function je(e) {
		return !!e && typeof e == "object" && "target" in e && typeof e.postMessage == "function";
	}
	function Xe(e) {
		const t = je(e) ? e.target : e;
		return t ? t === "chrome-runtime" ? "chrome-runtime" : t === "chrome-tabs" ? "chrome-tabs" : t === "chrome-port" ? "chrome-port" : t === "chrome-external" ? "chrome-external" : typeof MessagePort < "u" && t instanceof MessagePort ? "message-port" : typeof BroadcastChannel < "u" && t instanceof BroadcastChannel ? "broadcast" : typeof Worker < "u" && t instanceof Worker ? "worker" : typeof WebSocket < "u" && t instanceof WebSocket ? "websocket" : typeof chrome < "u" && typeof t == "object" && t && typeof t.postMessage == "function" && t.onMessage?.addListener ? "chrome-port" : typeof self < "u" && t === self ? "self" : "internal" : "internal";
	}
	function Je(e) {
		if (e instanceof Worker) return e;
		if (e instanceof URL) return new Worker(e.href, { type: "module" });
		if (typeof e == "function") try {
			return new e({ type: "module" });
		} catch {
			return e({ type: "module" });
		}
		return typeof e == "string" ? e.startsWith("/") ? new Worker(Be(e.replace(/^\//, "./")), { type: "module" }) : URL.canParse(e) || e.startsWith("./") ? new Worker(Be(e), { type: "module" }) : new Worker(URL.createObjectURL(new Blob([e], { type: "application/javascript" })), { type: "module" }) : e instanceof Blob || e instanceof File ? new Worker(URL.createObjectURL(e), { type: "module" }) : e ?? (typeof self < "u" ? self : null);
	}
	const gn = /* @__PURE__ */ new Map();
	function bn(e = {}) {
		const t = new _n(e);
		return e.name && gn.set(e.name, t), t;
	}
	var wn = class {
		_context;
		_config;
		_subscriptions = [];
		_incomingConnections = new b({ bufferSize: 100 });
		_channelCreated = new b({ bufferSize: 100 });
		_channelClosed = new b();
		constructor(e = {}) {
			this._config = {
				name: e.name ?? "worker",
				workerName: e.workerName ?? `worker-${f().slice(0, 8)}`,
				autoAcceptChannels: e.autoAcceptChannels ?? !0,
				allowedChannels: e.allowedChannels ?? [],
				maxChannels: e.maxChannels ?? 100,
				autoConnect: e.autoConnect ?? !0,
				useGlobalSelf: !0,
				defaultOptions: e.defaultOptions ?? {},
				isolatedStorage: e.isolatedStorage ?? !1,
				...e
			}, this._context = bn({
				name: this._config.name,
				useGlobalSelf: !0,
				defaultOptions: e.defaultOptions
			}), this._setupMessageListener();
		}
		get onConnection() {
			return this._incomingConnections;
		}
		get onChannelCreated() {
			return this._channelCreated;
		}
		get onChannelClosed() {
			return this._channelClosed;
		}
		subscribeConnections(e) {
			return this._incomingConnections.subscribe(e);
		}
		subscribeChannelCreated(e) {
			return this._channelCreated.subscribe(e);
		}
		acceptConnection(e) {
			if (!this._canAcceptChannel(e.channel)) return null;
			const t = this._context.createChannel(e.channel, e.options);
			return e.port && (e.port.start?.(), t.handler.createRemoteChannel(e.sender, e.options, e.port)), this._channelCreated.next({
				channel: e.channel,
				endpoint: t,
				sender: e.sender,
				timestamp: Date.now()
			}), this._postChannelCreated(e.channel, e.sender, e.id), t;
		}
		createChannel(e, t) {
			return this._context.createChannel(e, t);
		}
		getChannel(e) {
			return this._context.getChannel(e);
		}
		hasChannel(e) {
			return this._context.hasChannel(e);
		}
		getChannelNames() {
			return this._context.getChannelNames();
		}
		queryConnections(e = {}) {
			return this._context.queryConnections(e);
		}
		notifyConnections(e = {}, t = {}) {
			return this._context.notifyConnections(e, t);
		}
		closeChannel(e) {
			const t = this._context.closeChannel(e);
			return t && this._channelClosed.next({
				channel: e,
				timestamp: Date.now()
			}), t;
		}
		get context() {
			return this._context;
		}
		get config() {
			return this._config;
		}
		_setupMessageListener() {
			const e = typeof globalThis < "u" ? globalThis : null;
			typeof e?.addEventListener == "function" && e.addEventListener("message", ((t) => {
				this._handleIncomingMessage(t);
			}));
		}
		_handleIncomingMessage(e) {
			const t = e.data;
			if (!(!t || typeof t != "object")) switch (t.type) {
				case "createChannel":
					this._handleCreateChannel(t);
					break;
				case "connectChannel":
					this._handleConnectChannel(t);
					break;
				case "addPort":
					this._handleAddPort(t);
					break;
				case "listChannels":
					this._handleListChannels(t);
					break;
				case "closeChannel":
					this._handleCloseChannel(t);
					break;
				case "ping":
					postMessage({
						type: "pong",
						id: t.id,
						timestamp: Date.now()
					});
					break;
				default: t.channel && this._context.hasChannel(t.channel) && this._context.getChannel(t.channel)?.handler?.handleAndResponse?.(t.payload, t.reqId);
			}
		}
		_handleCreateChannel(e) {
			const t = {
				id: e.reqId ?? f(),
				channel: e.channel,
				sender: e.sender ?? "unknown",
				type: "channel",
				port: e.messagePort,
				timestamp: Date.now(),
				options: e.options
			};
			this._incomingConnections.next(t), this._config.autoAcceptChannels && this.acceptConnection(t);
		}
		_handleConnectChannel(e) {
			const t = {
				id: e.reqId ?? f(),
				channel: e.channel,
				sender: e.sender ?? "unknown",
				type: e.portType ?? "channel",
				port: e.port,
				timestamp: Date.now(),
				options: e.options
			};
			if (this._incomingConnections.next(t), this._config.autoAcceptChannels && this._canAcceptChannel(e.channel)) {
				const n = this._context.getOrCreateChannel(e.channel, e.options);
				e.port && (e.port.start?.(), n.handler.createRemoteChannel(e.sender, e.options, e.port)), postMessage({
					type: "channelConnected",
					channel: e.channel,
					reqId: e.reqId
				});
			}
		}
		_handleAddPort(e) {
			if (!e.port || !e.channel) return;
			const t = {
				id: e.reqId ?? f(),
				channel: e.channel,
				sender: e.sender ?? "unknown",
				type: "port",
				port: e.port,
				timestamp: Date.now(),
				options: e.options
			};
			this._incomingConnections.next(t), this._config.autoAcceptChannels && this.acceptConnection(t);
		}
		_handleListChannels(e) {
			postMessage({
				type: "channelList",
				channels: this.getChannelNames(),
				reqId: e.reqId
			});
		}
		_handleCloseChannel(e) {
			e.channel && (this.closeChannel(e.channel), postMessage({
				type: "channelClosed",
				channel: e.channel,
				reqId: e.reqId
			}));
		}
		_canAcceptChannel(e) {
			return this._context.size >= this._config.maxChannels ? !1 : this._config.allowedChannels.length > 0 ? this._config.allowedChannels.includes(e) : !0;
		}
		_postChannelCreated(e, t, n) {
			postMessage({
				type: "channelCreated",
				channel: e,
				sender: t,
				reqId: n,
				timestamp: Date.now()
			});
		}
		close() {
			this._subscriptions.forEach((e) => e.unsubscribe()), this._subscriptions = [], this._incomingConnections.complete(), this._channelCreated.complete(), this._channelClosed.complete(), this._context.close();
		}
	};
	let pe = null;
	function Cn(e) {
		return pe || (pe = new wn(e)), pe;
	}
	let ye = null;
	const te = () => (ye || (ye = Cn({ name: "worker" })), ye);
	new Proxy({}, {
		get(e, t) {
			const n = te(), r = n?.[t];
			return typeof r == "function" ? r.bind(n) : r;
		},
		has(e, t) {
			return t in te();
		},
		ownKeys() {
			return Reflect.ownKeys(te());
		},
		getOwnPropertyDescriptor(e, t) {
			const n = Reflect.getOwnPropertyDescriptor(te(), t);
			return n ? {
				...n,
				configurable: !0
			} : void 0;
		}
	});
	var ne = class {
		_channelName;
		_config;
		_port;
		_subs = /* @__PURE__ */ new Set();
		_pending = /* @__PURE__ */ new Map();
		_listening = !1;
		_cleanup = null;
		_portId = f();
		_state = new b();
		_keepAliveTimer = null;
		constructor(e, t, n = {}) {
			this._channelName = t, this._config = n, this._port = e, this._setupPort(), n.autoStart !== !1 && this.start();
		}
		_setupPort() {
			const e = (n) => {
				const r = n.data;
				if (r.type === "response" && r.reqId) {
					const s = this._pending.get(r.reqId);
					if (s) {
						this._pending.delete(r.reqId), r.payload?.error ? s.reject(new Error(r.payload.error)) : s.resolve(r.payload?.result ?? r.payload);
						return;
					}
				}
				if (r.type === "signal" && r.payload?.action === "ping") {
					this.send({
						id: f(),
						channel: this._channelName,
						sender: this._portId,
						type: "signal",
						payload: { action: "pong" }
					});
					return;
				}
				r.portId = r.portId ?? this._portId;
				for (const s of this._subs) try {
					s.next?.(r);
				} catch (o) {
					s.error?.(o);
				}
			}, t = () => {
				this._state.next("error");
				const n = /* @__PURE__ */ new Error("Port error");
				for (const r of this._subs) r.error?.(n);
			};
			this._port.addEventListener("message", e), this._port.addEventListener("messageerror", t), this._cleanup = () => {
				this._port.removeEventListener("message", e), this._port.removeEventListener("messageerror", t);
			};
		}
		start() {
			this._listening || (this._port.start(), this._listening = !0, this._state.next("ready"), this._config.keepAlive && this._startKeepAlive());
		}
		send(e, t) {
			const { transferable: n, ...r } = e;
			this._port.postMessage({
				...r,
				portId: this._portId
			}, t ?? []);
		}
		request(e) {
			const t = e.reqId ?? f();
			return new Promise((n, r) => {
				const s = setTimeout(() => {
					this._pending.delete(t), r(/* @__PURE__ */ new Error("Request timeout"));
				}, this._config.timeout ?? 3e4);
				this._pending.set(t, {
					resolve: (o) => {
						clearTimeout(s), n(o);
					},
					reject: (o) => {
						clearTimeout(s), r(o);
					},
					timestamp: Date.now()
				}), this.send({
					...e,
					reqId: t,
					type: "request"
				});
			});
		}
		subscribe(e) {
			const t = typeof e == "function" ? { next: e } : e;
			return this._subs.add(t), {
				closed: !1,
				unsubscribe: () => {
					this._subs.delete(t);
				}
			};
		}
		_startKeepAlive() {
			this._keepAliveTimer = setInterval(() => {
				this.send({
					id: f(),
					channel: this._channelName,
					sender: this._portId,
					type: "signal",
					payload: { action: "ping" }
				});
			}, this._config.keepAliveInterval ?? 3e4);
		}
		close() {
			this._keepAliveTimer && (clearInterval(this._keepAliveTimer), this._keepAliveTimer = null), this._cleanup?.(), this._subs.forEach((e) => e.complete?.()), this._subs.clear(), this._port.close(), this._state.next("closed");
		}
		get port() {
			return this._port;
		}
		get portId() {
			return this._portId;
		}
		get isListening() {
			return this._listening;
		}
		get state() {
			return this._state;
		}
		get channelName() {
			return this._channelName;
		}
	};
	function _e(e, t) {
		const n = new MessageChannel();
		return {
			local: new ne(n.port1, e, t),
			remote: n.port2,
			transfer: () => n.port2
		};
	}
	var Qe = class {
		_target;
		_channelName;
		_config;
		_transport = null;
		_state = new b();
		_handshakeComplete = !1;
		constructor(e, t, n = {}) {
			this._target = e, this._channelName = t, this._config = n;
		}
		async connect() {
			if (this._transport && this._handshakeComplete) return this._transport;
			this._state.next("connecting");
			const { local: e, remote: t } = _e(this._channelName, this._config);
			return this._target.postMessage({
				type: "port-connect",
				channelName: this._channelName,
				portId: e.portId
			}, this._config.targetOrigin ?? "*", [t]), new Promise((n, r) => {
				const s = setTimeout(() => {
					r(/* @__PURE__ */ new Error("Handshake timeout")), this._state.next("error");
				}, this._config.handshakeTimeout ?? 1e4), o = e.subscribe({ next: (i) => {
					i.type === "signal" && i.payload?.action === "handshake-ack" && (clearTimeout(s), this._handshakeComplete = !0, this._transport = e, this._state.next("connected"), o.unsubscribe(), n(e));
				} });
			});
		}
		static listen(e, t, n) {
			const r = (s) => {
				if (s.data?.type !== "port-connect" || s.data?.channelName !== e || !s.ports[0]) return;
				const o = new ne(s.ports[0], e, n);
				o.send({
					id: f(),
					channel: e,
					sender: o.portId,
					type: "signal",
					payload: { action: "handshake-ack" }
				}), t(o);
			};
			return globalThis.addEventListener("message", r), () => globalThis.removeEventListener("message", r);
		}
		disconnect() {
			this._transport?.close(), this._transport = null, this._handshakeComplete = !1, this._state.next("disconnected");
		}
		get isConnected() {
			return this._handshakeComplete;
		}
		get state() {
			return this._state;
		}
		get transport() {
			return this._transport;
		}
	};
	Qe.listen;
	const Ze = (e, t = "worker") => {
		const n = jt(t ?? "worker");
		return Object.keys(e).forEach((r) => {
			e[r];
		}), n;
	}, et = Symbol.for("uniform.remoteBindings"), tt = Symbol.for("uniform.remoteChangeListeners"), xn = Symbol.for("uniform.workerContext"), K = (e) => globalThis[e];
	ft({
		package: "@fest-lib/uniform",
		check() {
			const e = [];
			return K(et) instanceof WeakMap && e.push({
				code: "uniform.remote-bindings-present",
				severity: "info",
				message: "Two-way remote bindings are registered. Each one polls its target — dispose it with the returned disposer when the owner unmounts."
			}), K(tt) instanceof WeakMap && e.push({
				code: "uniform.remote-listeners-present",
				severity: "info",
				message: "Remote-change listeners are registered. Drop them with the disposer returned by onRemoteChange()."
			}), e;
		},
		repair() {
			return {
				fixed: [],
				failed: []
			};
		},
		inspect() {
			let e = "unknown";
			try {
				e = String(zt?.());
			} catch {
				e = "unavailable";
			}
			return {
				executionContext: e,
				remoteBindings: K(et) instanceof WeakMap ? "present" : "missing",
				remoteChangeListeners: K(tt) instanceof WeakMap ? "present" : "missing",
				workerContext: K(xn) == null ? "not created (lazy)" : "created"
			};
		}
	});
	var Pn = at({
		getDirHandle: () => B,
		getFileSystemRoot: () => N,
		handlers: () => M,
		normalizePath: () => L,
		resolveFileSystemHandle: () => nt
	}), z, V, N, L, nt, B, M, rt, q, st = it((() => {
		z = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Map(), N = async (e = "") => e && z.has(e) ? z.get(e) : await navigator.storage.getDirectory(), L = (e) => e?.trim?.()?.replace(/\/+/g, "/") || "/", nt = async (e, t, n = !1) => {
			const r = L(t).split("/").filter((o) => o && o !== ".");
			let s = e;
			for (let o = 0; o < r.length; o++) {
				const i = r[o];
				if (o === r.length - 1) try {
					return await s.getDirectoryHandle(i, { create: n });
				} catch {
					try {
						return await s.getFileHandle(i, { create: n });
					} catch (a) {
						if (n) throw a;
						return null;
					}
				}
				else s = await s.getDirectoryHandle(i, { create: n });
			}
			return s;
		}, B = async (e, t, n) => {
			const r = L(t).split("/").filter((o) => o);
			let s = e;
			for (const o of r) s = await s.getDirectoryHandle(o, { create: n });
			return s;
		}, M = {
			mount: async ({ id: e, handle: t }) => (z.set(e, t), !0),
			unmount: async ({ id: e }) => (z.delete(e), !0),
			readDirectory: async ({ rootId: e, path: t, create: n }) => {
				try {
					const r = await N(e), s = await B(r, t, n), o = [];
					for await (const [i, a] of s.entries()) o.push([i, a]);
					return o;
				} catch (r) {
					return console.warn("Worker readDirectory error:", r), [];
				}
			},
			readFile: async ({ rootId: e, path: t, type: n }) => {
				try {
					const r = await N(e), s = L(t).split("/").filter((c) => c), o = s.pop(), i = s.join("/"), a = await (await (await B(r, i, !1)).getFileHandle(o, { create: !1 })).getFile();
					return n === "text" ? await a.text() : n === "arrayBuffer" ? await a.arrayBuffer() : a;
				} catch (r) {
					return console.warn("Worker readFile error:", r), null;
				}
			},
			writeFile: async ({ rootId: e, path: t, data: n }) => {
				try {
					const r = await N(e), s = L(t).split("/").filter((c) => c), o = s.pop(), i = s.join("/"), a = await (await (await B(r, i, !0)).getFileHandle(o, { create: !0 })).createWritable();
					return await a.write(n), await a.close(), !0;
				} catch (r) {
					return console.warn("Worker writeFile error:", r), !1;
				}
			},
			remove: async ({ rootId: e, path: t, recursive: n }) => {
				try {
					const r = await N(e), s = L(t).split("/").filter((a) => a), o = s.pop(), i = s.join("/");
					return await (await B(r, i, !1)).removeEntry(o, { recursive: n }), !0;
				} catch {
					return !1;
				}
			},
			observe: async ({ rootId: e, path: t, id: n }) => {
				try {
					if (V.has(n)) return !0;
					const r = await N(e), s = await B(r, t, !1);
					if (typeof FileSystemObserver < "u") {
						const o = new FileSystemObserver((i) => {
							const a = i.map((c) => {
								const l = c.changedHandle?.name || c.relativePathComponents?.at(-1);
								return {
									type: c.type,
									name: l,
									kind: c.changedHandle?.kind || (l?.includes(".") ? "file" : "directory"),
									handle: c.changedHandle,
									path: c.relativePathComponents.join("/")
								};
							});
							self.postMessage({
								type: "observation",
								id: n,
								changes: a
							});
						});
						return o.observe(s), V.set(n, o), !0;
					}
					return !1;
				} catch {
					return !1;
				}
			},
			unobserve: async ({ id: e }) => {
				const t = V.get(e);
				return t && (t.disconnect(), V.delete(e)), !0;
			},
			copy: async ({ from: e, to: t }) => {
				try {
					const n = async (r, s) => {
						if (r.kind === "directory") for await (const [o, i] of r.entries()) if (i.kind === "directory") {
							const a = await s.getDirectoryHandle(o, { create: !0 });
							await n(i, a);
						} else {
							const a = await i.getFile(), c = await (await s.getFileHandle(o, { create: !0 })).createWritable();
							await c.write(a), await c.close();
						}
						else {
							const o = await r.getFile(), i = await s.createWritable();
							await i.write(o), await i.close();
						}
					};
					return await n(e, t), !0;
				} catch (n) {
					return console.warn("Worker copy error:", n), !1;
				}
			}
		}, rt = "opfs-sw-bridge-v1", q = null;
		try {
			typeof BroadcastChannel < "u" && (q = new BroadcastChannel(rt), q.onmessage = async (e) => {
				const t = e?.data || {};
				if (!t || typeof t != "object" || t?.type !== "opfs-sw-request") return;
				const n = String(t?.requestId || ""), r = String(t?.action || ""), s = t?.payload;
				if (!n || !r) return;
				const o = M[r];
				if (!o) {
					q?.postMessage?.({
						type: "opfs-sw-response",
						requestId: n,
						ok: !1,
						error: `Unknown operation type: ${r}`
					});
					return;
				}
				try {
					const i = await o(s);
					q?.postMessage?.({
						type: "opfs-sw-response",
						requestId: n,
						ok: !0,
						result: i
					});
				} catch (i) {
					q?.postMessage?.({
						type: "opfs-sw-response",
						requestId: n,
						ok: !1,
						error: i?.message || String(i)
					});
				}
			});
		} catch {
			q = null;
		}
		self.addEventListener("message", async (e) => {
			if (!e.data || typeof e.data != "object") return;
			const { id: t, type: n, payload: r } = e.data;
			if (M[n]) try {
				const s = await M[n](r);
				self.postMessage({
					id: t,
					result: s
				});
			} catch (s) {
				self.postMessage({
					id: t,
					error: s?.message || String(s)
				});
			}
			else t && self.postMessage({
				id: t,
				error: `Unknown operation type: ${n}`
			});
		});
	}));
	st(), M && Ze(M);
	const Tn = async (e) => {
		try {
			if (e.type === "batch") {
				const t = [];
				for (const n of e.payload) {
					const r = await ot(n);
					t.push(r);
				}
				return t;
			} else return await ot(e);
		} catch (t) {
			throw console.error("[OPFS Worker] Message processing error:", t), t;
		}
	}, ot = async (e) => {
		const t = M[e.type];
		if (!t) throw new Error(`Unknown message type: ${e.type}`);
		return await t(e.payload);
	};
	globalThis.processMessage = Tn, (async () => {
		try {
			const e = (await Promise.resolve().then(() => (st(), Pn))).handlers;
			e && Ze(e), console.log("[OPFS Worker] Initialized with handlers:", Object.keys(e || {}));
		} catch (e) {
			console.error("[OPFS Worker] Failed to initialize:", e);
		}
	})();
})();

//# sourceMappingURL=OPFS.uniform.worker-B2zMPsrh.js.map