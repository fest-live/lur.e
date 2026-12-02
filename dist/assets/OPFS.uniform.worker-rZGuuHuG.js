"use strict";
(function() {
	var _e = Object.defineProperty, nt = (e, t, n) => () => {
		if (n) throw n[0];
		try {
			return e && (t = e(e = 0)), t;
		} catch (r) {
			throw n = [r], r;
		}
	}, rt = (e, t) => {
		let n = {};
		for (var r in e) _e(n, r, {
			get: e[r],
			enumerable: !0
		});
		return t || _e(n, Symbol.toStringTag, { value: "Module" }), n;
	};
	let h = (function(e) {
		return e.GET = "get", e.SET = "set", e.CALL = "call", e.APPLY = "apply", e.CONSTRUCT = "construct", e.DELETE = "delete", e.DELETE_PROPERTY = "deleteProperty", e.HAS = "has", e.OWN_KEYS = "ownKeys", e.GET_OWN_PROPERTY_DESCRIPTOR = "getOwnPropertyDescriptor", e.GET_PROPERTY_DESCRIPTOR = "getPropertyDescriptor", e.GET_PROTOTYPE_OF = "getPrototypeOf", e.SET_PROTOTYPE_OF = "setPrototypeOf", e.IS_EXTENSIBLE = "isExtensible", e.PREVENT_EXTENSIONS = "preventExtensions", e.TRANSFER = "transfer", e.IMPORT = "import", e.DISPOSE = "dispose", e;
	})({});
	const st = {
		ws: "websocket",
		socket: "websocket",
		socketio: "socket-io",
		service: "service-worker",
		sw: "service-worker",
		"service-worker-client": "service-worker",
		"service-worker-host": "service-worker",
		"ring-buffer": "atomics"
	};
	function ot(e) {
		const t = String(e ?? "").trim().toLowerCase();
		return t ? st[t] ?? t : "internal";
	}
	function it(e) {
		return typeof e == "string" ? ot(e) : typeof Worker < "u" && e instanceof Worker ? "worker" : typeof SharedWorker < "u" && e instanceof SharedWorker ? "shared-worker" : typeof MessagePort < "u" && e instanceof MessagePort ? "message-port" : typeof BroadcastChannel < "u" && e instanceof BroadcastChannel ? "broadcast" : typeof WebSocket < "u" && e instanceof WebSocket ? "websocket" : typeof RTCDataChannel < "u" && e instanceof RTCDataChannel ? "rtc-data" : typeof chrome < "u" && e && typeof e == "object" && typeof e.postMessage == "function" && e.onMessage?.addListener ? "chrome-port" : "internal";
	}
	const ye = Symbol.for("@fix"), x = (e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint" || typeof e > "u" || e == null, at = (e, t) => x(e) ? t == "number" ? Number(e) || 0 : t == "string" ? String(e) || "" : t == "boolean" ? !!e : e : null, y = (e, t) => e?.[ye] ?? e ?? t ?? t, ct = (e) => {
		if (typeof e == "function" || e == null) return e;
		const t = function() {};
		return t[ye] = e, t;
	}, lt = (e) => crypto?.getRandomValues ? crypto?.getRandomValues?.(e) : (() => {
		const t = new Uint8Array(e.length);
		for (let n = 0; n < e.length; n++) t[n] = Math.floor(Math.random() * 256);
		return t;
	})(), f = () => crypto?.randomUUID ? crypto?.randomUUID?.() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (e) => (+e ^ lt?.(/* @__PURE__ */ new Uint8Array(1))?.[0] & 15 >> +e / 4).toString(16)), me = (e) => Array.isArray(e) ? e?.flatMap?.((t) => Array.isArray(t) ? me(t) : t) : e, ne = (e) => me(e)?.every?.(v), v = (e) => x(e) || typeof SharedArrayBuffer == "function" && e instanceof SharedArrayBuffer || ut(e) || Array.isArray(e) && ne(e), ut = (e) => ArrayBuffer.isView(e) && !(e instanceof DataView), re = (e) => x(e) || typeof ArrayBuffer == "function" && e instanceof ArrayBuffer || typeof MessagePort == "function" && e instanceof MessagePort || typeof ReadableStream == "function" && e instanceof ReadableStream || typeof WritableStream == "function" && e instanceof WritableStream || typeof TransformStream == "function" && e instanceof TransformStream || typeof ImageBitmap == "function" && e instanceof ImageBitmap || typeof VideoFrame == "function" && e instanceof VideoFrame || typeof OffscreenCanvas == "function" && e instanceof OffscreenCanvas || typeof RTCDataChannel == "function" && e instanceof RTCDataChannel || typeof AudioData == "function" && e instanceof AudioData || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream || typeof WebTransportSendStream == "function" && e instanceof WebTransportSendStream || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream, se = Symbol.for("@promise"), ht = /* @__PURE__ */ new Set([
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
	]), F = (e) => e instanceof Promise || typeof e?.then == "function", ge = (e) => Promise.resolve(e).then((t) => ({
		status: "fulfilled",
		value: t
	}), (t) => ({
		status: "rejected",
		reason: t
	})), be = (e) => Reflect.ownKeys(e).filter((t) => {
		if (ht.has(t)) return !1;
		const n = Object.getOwnPropertyDescriptor(e, t);
		return n !== void 0 && n.enumerable;
	}), H = (e, t) => {
		if (e == null || x(e)) return !1;
		if (F(e) || F(e?.[se])) return !0;
		if (typeof e != "object" && typeof e != "function") return !1;
		const n = t ?? /* @__PURE__ */ new WeakSet();
		return n.has(e) ? !1 : (n.add(e), Array.isArray(e) ? e.some((r) => H(r, n)) : e instanceof Map ? [...e.values()].some((r) => H(r, n)) : e instanceof Set ? [...e.values()].some((r) => H(r, n)) : be(e).some((r) => H(e[r], n)));
	};
	function U(e, t, n) {
		if (e == null || x(e) || typeof e == "symbol" || F(e)) return e;
		const r = e?.[se];
		if (F(r)) return r;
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
		else for (const o of be(e)) s[o] = U(e[o], t, n);
		return t == "settled" ? Promise.allSettledKeyed(s) : Promise.allKeyed(s);
	}
	function E(e, t = "all") {
		if (F(e)) return t == "settled" ? ge(e) : Promise.resolve(e);
		const n = e?.[se];
		return F(n) ? t == "settled" ? ge(n) : Promise.resolve(n) : Promise.resolve(U(e, t, /* @__PURE__ */ new WeakSet()));
	}
	E.all = (e) => E(e, "all"), E.allSettled = (e) => E(e, "settled"), E.allKeyed = (e) => Promise.allKeyed(e), E.allSettledKeyed = (e) => Promise.allSettledKeyed(e), E.try = (e, ...t) => Promise.try(e, ...t).then((n) => E(n, "all"));
	const we = Symbol.for("object.boundCtx");
	globalThis[we] ??= /* @__PURE__ */ new WeakMap();
	globalThis[we];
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
	}, Ce = Symbol.for("@resolved-promise"), Se = Symbol.for("@handled-promise");
	globalThis[Ce] ??= /* @__PURE__ */ new WeakMap(), globalThis[Se] ??= /* @__PURE__ */ new WeakMap();
	const k = globalThis[Ce], Pe = globalThis[Se], ft = Symbol.for("@extract"), oe = (e) => e instanceof Promise || typeof e?.then == "function", w = (e, t) => oe(e) ? k?.has?.(e) ? t(k?.get?.(e)) : Promise.try?.(async () => {
		const n = await e;
		return k?.set?.(e, n), n;
	})?.then?.(t) : t(e);
	var dt = class {
		#e;
		#t;
		constructor(e, t) {
			this.#e = e, this.#t = t;
		}
		defineProperty(e, t, n) {
			return y(e) instanceof Promise ? Reflect.defineProperty(e, t, n) : w(y(e), (r) => Reflect.defineProperty(r, t, n));
		}
		deleteProperty(e, t) {
			return y(e) instanceof Promise ? Reflect.deleteProperty(e, t) : w(y(e), (n) => Reflect.deleteProperty(n, t));
		}
		getPrototypeOf(e) {
			return y(e) instanceof Promise ? Reflect.getPrototypeOf(e) : w(y(e), (t) => Reflect.getPrototypeOf(t));
		}
		setPrototypeOf(e, t) {
			return y(e) instanceof Promise ? Reflect.setPrototypeOf(e, t) : w(y(e), (n) => Reflect.setPrototypeOf(n, t));
		}
		isExtensible(e) {
			return y(e) instanceof Promise ? Reflect.isExtensible(e) : w(y(e), (t) => Reflect.isExtensible(t));
		}
		preventExtensions(e) {
			return y(e) instanceof Promise ? Reflect.ownKeys(e) : w(y(e), (t) => Reflect.preventExtensions(t));
		}
		ownKeys(e) {
			const t = y(e);
			return t instanceof Promise ? Object.keys(t) : w(t, (n) => (typeof n == "object" || typeof n == "function") && n != null ? Object.keys(n) : []) ?? [];
		}
		getOwnPropertyDescriptor(e, t) {
			return y(e) instanceof Promise ? Reflect.getOwnPropertyDescriptor(e, t) : w(y(e), (n) => Reflect.getOwnPropertyDescriptor(n, t));
		}
		construct(e, t, n) {
			return w(y(e), (r) => Reflect.construct(r, t, n));
		}
		has(e, t) {
			return y(e) instanceof Promise ? Reflect.has(e, t) : w(y(e), (n) => Reflect.has(n, t));
		}
		get(e, t, n) {
			if (e = y(e), t == "promise") return e;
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
			return k?.has?.(e) && (r = k?.get?.(e))?.[t] != null ? r = k?.get?.(e)?.[t] : r = A(w(e, async (s) => {
				if (y(s) instanceof Promise) return Reflect.get(s, t, n);
				if (x(s)) return t == Symbol.toPrimitive || t == Symbol.toStringTag ? s : void 0;
				let o;
				try {
					o = Reflect.get(s, t, n);
				} catch {
					o = e?.[t];
				}
				return typeof o == "function" ? o?.bind?.(s) : o;
			})), t == Symbol.toStringTag ? x(r) ? String(r ?? "") || "" : r?.[Symbol.toStringTag]?.() || String(r ?? "") || "" : t == Symbol.toPrimitive ? (s) => {
				if (x(r)) return at(r, s);
			} : r;
		}
		set(e, t, n) {
			return w(y(e), (r) => Reflect.set(r, t, n));
		}
		apply(e, t, n) {
			if (this.#e) {
				const r = this.#e?.(...n);
				return this.#e = null, r;
			}
			return w(y(e, this.#e), (r) => {
				if (typeof r == "function") return y(r) instanceof Promise, Reflect.apply(r, t, n);
			});
		}
	};
	function A(e, t, n) {
		return e != null && typeof e?.resolved == "function" && e[ft] != null && H(e) ? A(e.resolved(), t, n) : !oe(e) && H(e) ? A(E(e), t, n) : oe(e) ? k?.has?.(e) ? k?.get?.(e) : (Pe?.has?.(e) || e?.then?.((r) => k?.set?.(e, r)), Pe.getOrInsertComputed(e, () => new Proxy(ct(e), new dt(t, n)))) : e;
	}
	A.allKeyed = function(e, t, n) {
		return A(Promise.allKeyed(e), t, n);
	}, A.allSettledKeyed = function(e, t, n) {
		return A(Promise.allSettledKeyed(e), t, n);
	};
	const ie = Symbol.for("@subscribe"), xe = Symbol.for("@registry"), pt = "remote", _t = "remote-change", Ee = (e) => !!e && typeof e == "object" && !Array.isArray(e) && ("affectTypes" in e || "triggers" in e || "triggerImmediately" in e), yt = (e, t) => {
		if (e == null) return !0;
		if (Ee(e)) {
			const n = e.affectTypes ?? e.triggers;
			return n == null ? !0 : (typeof n == "string" ? [n] : [...n]).some((r) => r === "*" || r === "all" || r === t);
		}
		return typeof e == "string" ? e === "*" || e === "all" || e === t : typeof e[Symbol.iterator] == "function" ? [...e].some((n) => n === "*" || n === "all" || n === t) : !0;
	}, mt = (e) => e == null ? !0 : Ee(e) ? e.triggerImmediately !== !1 : !0, gt = (e) => {
		try {
			return typeof e?.getValue == "function" ? e.getValue() : void 0;
		} catch {
			return;
		}
	}, ke = (e, t) => {
		if (!e || typeof e.subscribe != "function") throw new TypeError("makeReactive requires an object with a subscribe() method");
		const n = (o, i, a) => {
			if (typeof o != "function") return () => {};
			const c = e.subscribe({
				next: (l) => {
					yt(a, "set") && o(l, i ?? t ?? null, void 0, "set");
				},
				error: () => {}
			});
			return mt(a) && queueMicrotask(() => {
				o(gt(e), i ?? t ?? null, void 0, "initial");
			}), () => c?.unsubscribe?.();
		}, r = e;
		return r[ie] = n, Object.assign(() => {
			if (r[ie] === n) try {
				delete r[ie];
			} catch {}
		}, r);
	}, bt = Symbol.for("uniform.remoteChangeListeners"), Y = globalThis[bt] ??= /* @__PURE__ */ new WeakMap(), wt = (e, t) => {
		if (!e || typeof e != "object" || typeof t != "function") return () => {};
		let n = Y.get(e);
		return n || (n = /* @__PURE__ */ new Set(), Y.set(e, n)), n.add(t), () => {
			n?.delete(t), n && n.size === 0 && Y.delete(e);
		};
	}, Te = (e, t, n, r, s) => {
		if (!e || typeof e != "object") return;
		const o = {
			prop: t,
			oldValue: n,
			newValue: r,
			channel: s?.channel,
			sender: s?.sender
		};
		Ct(e, o);
		const i = Y.get(e);
		if (i?.size) for (const a of [...i]) try {
			a(o);
		} catch {}
	}, Ct = (e, t) => {
		try {
			const n = e?.[xe];
			if (!n || typeof n.trigger != "function") return;
			n.trigger(t.prop, t.newValue, t.oldValue, pt);
		} catch {}
	}, St = Symbol.for("uniform.remoteBindings"), j = globalThis[St] ??= /* @__PURE__ */ new WeakMap(), Pt = (e, t, n) => {
		if (!e || typeof e != "object" || !t || typeof t.send != "function") return () => {};
		const r = n.props?.length ? [...n.props] : Object.keys(e).filter((p) => typeof e[p] != "function"), s = /* @__PURE__ */ new Map();
		for (const p of r) s.set(p, e[p]);
		let o = !1;
		const a = wt(e, (p) => {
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
				const g = e[p], P = s.get(p);
				if (!Object.is(g, P)) {
					s.set(p, g);
					try {
						t.send({
							prop: p,
							oldValue: P,
							newValue: g,
							channel: n.remoteChannel
						});
					} catch {}
				}
			}
		}, l = n.interval ?? 50, _ = setInterval(c, l);
		_?.unref?.();
		const d = {
			transport: t,
			remoteChannel: n.remoteChannel,
			props: r,
			values: s,
			dispose: () => {
				clearInterval(_), a();
			}
		};
		let m = j.get(e);
		return m || (m = [], j.set(e, m)), m.push(d), () => {
			d.dispose();
			const p = j.get(e);
			if (p) {
				const g = p.indexOf(d);
				g >= 0 && p.splice(g, 1), p.length === 0 && j.delete(e);
			}
		};
	}, xt = (e, t) => {
		!e || typeof e != "object" || Te(e, t.prop, t.oldValue, t.newValue, {
			channel: t.channel,
			sender: t.sender
		});
	};
	var ve = class {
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
	}, Et = class {
		_producer;
		constructor(e) {
			this._producer = e, ke(this, "uniform");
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
			return new ve(i);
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
			this._maxBuffer = e.bufferSize ?? 0, this._replay = e.replayOnSubscribe ?? !1, ke(this, "uniform-subject");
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
			return new ve(() => {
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
	const kt = (e) => (t) => new Et((n) => {
		const r = t.subscribe({
			next: (s) => e(s) && n.next(s),
			error: (s) => n.error(s),
			complete: () => n.complete()
		});
		return () => r.unsubscribe();
	});
	function Re() {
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
	function Ae(e) {
		if (typeof RTCDataChannel < "u" && e instanceof RTCDataChannel) return "rtc-data";
		const t = it(e);
		return t && t !== "internal" ? t : e === globalThis.self || e === globalThis || e === "self" ? "self" : "internal";
	}
	function Tt(e) {
		if (!e) return "unknown";
		if (e.contextType) return e.contextType;
		const t = e.sender ?? "";
		return t.includes("worker") ? "worker" : t.includes("sw") || t.includes("service") ? "service-worker" : t.includes("chrome") || t.includes("crx") ? "chrome-content" : t.includes("background") ? "chrome-background" : "unknown";
	}
	const vt = {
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
	}, Rt = Symbol.for("uniform.proxy"), At = Symbol.for("uniform.proxy.internals");
	var Ot = class {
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
			if (t === Rt) return !0;
			if (t === At) return this._config;
			if (t === Wt) return !0;
			if (t === W) return this._getDescriptor();
			if (t === "then" || t === "catch" || t === "finally" || typeof t == "symbol") return;
			if (t === "$path") return this._config.basePath;
			if (t === "$channel") return this._config.channel;
			if (t === "$descriptor") return this._getDescriptor();
			if (t === "$invoke") return this._invoker;
			const s = [...this._config.basePath, r];
			if (this._config.cache && this._childCache.has(r)) return this._childCache.get(r);
			const o = X(this._invoker, {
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
	function X(e, t) {
		const n = function() {}, r = new Ot(e, t);
		return new Proxy(n, r);
	}
	function Oe(e, t, n) {
		if (!e || typeof e != "object" || e.primitive) return e;
		const r = qe.get(e);
		if (r) return r;
		const s = X(t, {
			channel: n ?? e.channel ?? "unknown",
			basePath: e.path ?? []
		});
		return qe.set(e, s), le.set(s, e), s;
	}
	const Dt = Oe;
	function Nt(e) {
		return [
			e.localChannel,
			e.remoteChannel,
			e.sender,
			e.transportType,
			e.direction
		].join("::");
	}
	function Lt(e, t = {}) {
		const n = t.includeClosed ?? !1, r = t.status ?? (n ? void 0 : "active");
		return [...e].filter((s) => !(r && s.status !== r || t.channel && s.localChannel !== t.channel && s.remoteChannel !== t.channel || t.localChannel && s.localChannel !== t.localChannel || t.remoteChannel && s.remoteChannel !== t.remoteChannel || t.sender && s.sender !== t.sender || t.transportType && s.transportType !== t.transportType || t.direction && s.direction !== t.direction)).sort((s, o) => o.updatedAt - s.updatedAt);
	}
	var Ie = class {
		_createId;
		_emitEvent;
		_connections = /* @__PURE__ */ new Map();
		constructor(e, t) {
			this._createId = e, this._emitEvent = t;
		}
		register(e) {
			const t = Nt(e), n = Date.now(), r = this._connections.get(t);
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
			return Lt(this._connections.values(), e);
		}
		values() {
			return [...this._connections.values()];
		}
		clear() {
			this._connections.clear();
		}
	}, Me = class {
		_name;
		_contextType;
		_config;
		_transports = /* @__PURE__ */ new Map();
		_defaultTransport = null;
		_connectionEvents = new b({ bufferSize: 200 });
		_connectionRegistry = new Ie(() => f(), (e) => this._connectionEvents.next(e));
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
			this._name = t.name, this._contextType = t.autoDetect !== !1 ? Re() : "unknown", this._config = {
				name: t.name,
				autoDetect: t.autoDetect ?? !0,
				timeout: t.timeout ?? 3e4,
				reflect: t.reflect ?? vt,
				bufferSize: t.bufferSize ?? 100,
				autoListen: t.autoListen ?? !0
			};
			const n = globalThis.self;
			this._config.autoListen && this._isWorkerContext() && typeof n < "u" && this.listen(n);
		}
		connect(e, t = {}) {
			const n = Ae(e), r = t.targetChannel ?? this._inferTargetChannel(e, n), s = this._createTransportBinding(e, n, r, t);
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
			const n = Ae(e), r = t.targetChannel ?? this._inferTargetChannel(e, n), s = (i) => this._handleIncoming(i), o = this._registerConnection({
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
			return Z(n, t), this._exposed.set(e, {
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
			return Oe(e, (r, s, o) => {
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
			const o = Pt(e, {
				send: (i) => {
					this.emit(t, _t, {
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
				for (const s of this._remoteBindingList) s.remoteChannel === r && (s.props?.length && !s.props.includes(n.prop) || xt(s.target, {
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
				contextType: Tt(e)
			});
			const { result: a, toTransfer: c, newPath: l } = await this._executeAction(n, r, s ?? [], o);
			await this._sendResponse(i, n, o, l, a, c);
		}
		async _executeAction(e, t, n, r) {
			const { result: s, toTransfer: o, path: i } = He(e, t, n, {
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
			const { response: i, transfer: a } = await We(e, t, this._name, n, r, s, o), c = {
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
			return X((r, s, o) => this.invoke(e, r, s, o), {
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
	function ae(e) {
		return new Me(e);
	}
	let J = null;
	function Bt() {
		if (!J) {
			const e = Re();
			[
				"worker",
				"shared-worker",
				"service-worker"
			].includes(e) ? J = ae({
				name: "worker",
				autoListen: !0
			}) : J = ae({
				name: "host",
				autoListen: !1
			});
		}
		return J;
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
	function De() {
		try {
			const e = globalThis.location?.href;
			if (typeof e == "string" && e.length > 0) return e;
		} catch {}
		try {
			if (typeof document < "u" && typeof document.baseURI == "string" && document.baseURI.length > 0) return document.baseURI;
		} catch {}
		return "";
	}
	function Ne(e) {
		const t = De();
		if (!t.length) throw new TypeError("[uniform] No base URL for worker resolution (missing location / document.baseURI)");
		const n = e.startsWith("/") ? e.replace(/^\//, "./") : e;
		return new URL(n, t).href;
	}
	const S = {
		name: "unknown",
		instance: null
	}, ce = /* @__PURE__ */ new Map(), Le = (e) => [...Object.values(h)].includes(e);
	var qt = class {
		channelName;
		options;
		_channel;
		constructor(e, t = {}) {
			this.channelName = e, this.options = t, this._channel = Bt();
		}
		request(e, t, n, r = {}) {
			return typeof e == "string" && (e = [e]), Array.isArray(t) && Le(e) && (r = n, n = t, t = e, e = []), this._channel.invoke(this.channelName, t, e, n);
		}
		doImportModule(e, t) {
			return this._channel.import(e, this.channelName);
		}
	}, Gt = class {
		channel;
		options;
		_unified;
		broadcasts = {};
		constructor(e, t = {}) {
			this.channel = e, this.options = t, this._unified = ae({
				name: e,
				autoListen: !1
			}), S.name = e, S.instance = this;
		}
		createRemoteChannel(e, t = {}, n) {
			return n && (this._unified.attach(n, { targetChannel: e }), this.broadcasts[e] = n), Promise.resolve(new qt(e, t));
		}
		getChannel() {
			return this.channel;
		}
		request(e, t, n, r = {}, s = "worker") {
			return typeof e == "string" && (e = [e]), Array.isArray(t) && Le(e) && (s = r, r = n, n = t, t = e, e = []), this._unified.invoke(s, t, e, n);
		}
		resolveResponse(e, t) {
			return Promise.resolve(t);
		}
		async handleAndResponse(e, t, n) {
			const r = await jt(e, t, this.channel);
			r && n?.(r.response, r.transfer);
		}
		close() {
			this._unified.close();
		}
	};
	const Ft = (e = "$host$") => {
		if (S?.instance && e === "$host$") return S.instance;
		if (ce.has(e)) return ce.get(e) ?? null;
		const t = new Gt(e);
		return e === "$host$" && (S.name = e, S.instance = t), ce.set(e, t), t;
	}, Be = /* @__PURE__ */ new WeakMap(), le = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), Ht = (e, t = S?.name, n) => typeof e == "object" && e != null || typeof e == "function" && e != null ? le.has(e) ? le.get(e) : Be.has(e) ? Be.get(e) : ne(e) || n?.includes?.(e) || t == S?.name ? e : {
		$isDescriptor: !0,
		path: D.get(e) ?? (() => {
			const r = [f()];
			return Z(r, e), r;
		})(),
		owner: S?.name,
		channel: t,
		primitive: x(e),
		writable: !0,
		enumerable: !0,
		configurable: !0,
		argumentCount: e instanceof Function ? e.length : -1
	} : v(e) ? e : null, Wt = Symbol.for("@requestHandler"), W = Symbol.for("@descriptor"), ue = (e) => v(e) || e?.[W] ? e : e?.$isDescriptor ? Dt(e, async () => {}) : ne(e) ? e : null, $ = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new WeakMap(), Q = (e, t) => {
		if (t != null && !Array.isArray(t) && (t = [t]), t == null || t?.length < 1) return e;
		const n = e?.[W] ?? (e?.$isDescriptor ? e : null);
		if (n && n?.owner == S?.name && (e = T(n?.path) ?? e), x(e)) return e;
		for (const r of t) if (e = e?.[r], e == null) return e;
		return e;
	}, T = (e) => {
		if (e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1) return null;
		const t = $?.get?.(e?.[0]) ?? null;
		return t != null ? Q(t, e?.slice?.(1)) : null;
	}, Z = (e, t) => {
		const n = t?.[W] ?? (t?.$isDescriptor ? t : null);
		if (n && n?.owner == S?.name && (t = T(n?.path) ?? t), e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1) return null;
		const r = $?.get?.(e?.[0]) ?? null;
		return e?.length > 1 ? Q(r, e?.slice?.(1, -1))[e?.[e?.length - 1]] = t : $?.set?.(e?.[0], t), (typeof t == "object" || typeof t == "function") && D?.set?.(t, e), t;
	}, Ge = (e) => (e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1 ? !1 : !($?.get?.(e?.[0]) ?? null) && e?.length <= 1 ? ($?.delete?.(e?.[0]), !0) : !1), Ut = (e) => {
		const t = e?.[W] ?? (e?.$isDescriptor ? e : null);
		t && t?.owner == S?.name && (e = T(t?.path) ?? e);
		const n = D?.get?.(e) ?? t?.path;
		return n == null || n?.length < 1 ? !1 : (Ge(n), (typeof e == "object" || typeof e == "function") && D?.delete?.(e), !0);
	}, $t = (e) => {
		const t = e?.[W] ?? (e?.$isDescriptor ? e : null);
		return (D?.get?.(e) ?? t?.path) == null;
	}, Kt = Symbol.for("@extract"), zt = xe, O = (e) => (typeof e == "object" || typeof e == "function") && e != null, Fe = {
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
	}, Vt = (e, t, n, r, s) => {
		if (!(!e || typeof e != "object") && !Object.is(n, r) && !Yt(e)) try {
			Te(e, t, n, r, {
				channel: s.channel,
				sender: s.sender
			});
		} catch {}
	}, Yt = (e) => {
		try {
			return e?.[Kt] != null ? !0 : typeof e?.[zt]?.trigger == "function";
		} catch {
			return !1;
		}
	};
	function He(e, t, n, r = {}) {
		const { channel: s = "", sender: o = "", reflect: i = Fe } = r, a = r.target ?? T(t), c = [];
		let l = null, _ = t;
		switch (String(e).toLowerCase()) {
			case "import":
			case h.IMPORT:
				l = import(n?.[0]);
				break;
			case "transfer":
			case h.TRANSFER:
				re(a) && s !== o && c.push(a), l = a;
				break;
			case "get":
			case h.GET: {
				const d = n.length < 1, m = d ? String(t[t.length - 1]) : n[0], p = d ? t.slice(0, -1) : t, g = r.target ? p.length ? Q(r.target, p) : r.target : T(p), P = i.get?.(g, m) ?? g?.[m];
				l = typeof P == "function" && g != null ? P.bind(g) : P, _ = [...p, String(m)];
				break;
			}
			case "set":
			case h.SET: {
				const d = n.length < 2, m = String(d ? t[t.length - 1] : n[0]), p = d ? n[0] : n[1], g = d ? t.slice(0, -1) : t, P = R(p, ue), G = r.target ? g.length ? Q(r.target, g) : r.target : T(g), gn = G?.[m];
				r.target ? l = i.set?.(G, m, P) ?? (G[m] = P, !0) : G && typeof G == "object" ? (G[m] = P, l = !0) : l = Z([...g, m], P), Vt(G, m, gn, P, r);
				break;
			}
			case "apply":
			case "call":
			case h.APPLY:
			case h.CALL:
				if (typeof a == "function") {
					const d = r.context ?? (r.target ? void 0 : T(t.slice(0, -1))), m = R(n?.[0] ?? n ?? [], ue);
					l = i.apply?.(a, d, m) ?? a.apply(d, m), re(l) && t?.at(-1) === "transfer" && s !== o && c.push(l);
				}
				break;
			case "construct":
			case h.CONSTRUCT:
				if (typeof a == "function") {
					const d = R(n?.[0] ?? n ?? [], ue);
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
				} else l = t?.length > 0 ? Ge(t) : Ut(a), l && (_ = D.get(a) ?? []);
				break;
			case "has":
			case h.HAS:
				l = i.has?.(a, n?.[0]) ?? (O(a) ? n?.[0] in a : !1);
				break;
			case "ownkeys":
			case h.OWN_KEYS:
				l = i.ownKeys?.(a) ?? (O(a) ? Object.keys(a) : []);
				break;
			case "getownpropertydescriptor":
			case "getpropertydescriptor":
			case h.GET_OWN_PROPERTY_DESCRIPTOR:
			case h.GET_PROPERTY_DESCRIPTOR:
				l = i.getOwnPropertyDescriptor?.(a, n?.[0] ?? t?.at(-1) ?? "") ?? (O(a) ? Object.getOwnPropertyDescriptor(a, n?.[0] ?? t?.at(-1) ?? "") : void 0);
				break;
			case "getprototypeof":
			case h.GET_PROTOTYPE_OF:
				l = i.getPrototypeOf?.(a) ?? (O(a) ? Object.getPrototypeOf(a) : null);
				break;
			case "setprototypeof":
			case h.SET_PROTOTYPE_OF:
				l = i.setPrototypeOf?.(a, n?.[0]) ?? (O(a) ? Object.setPrototypeOf(a, n?.[0]) : !1);
				break;
			case "isextensible":
			case h.IS_EXTENSIBLE:
				l = i.isExtensible?.(a) ?? (O(a) ? Object.isExtensible(a) : !0);
				break;
			case "preventextensions":
			case h.PREVENT_EXTENSIONS: l = i.preventExtensions?.(a) ?? (O(a) ? Object.preventExtensions(a) : !1);
		}
		return {
			result: l,
			toTransfer: c,
			path: _
		};
	}
	async function We(e, t, n, r, s, o, i) {
		const a = await o, c = re(a) && i.includes(a) || v(a);
		let l = s;
		!c && t !== "get" && t !== h.GET && (typeof a == "object" || typeof a == "function") && ($t(a) ? (l = [f()], Z(l, a)) : l = D.get(a) ?? []);
		const _ = T(l), d = t === "get" || t === h.GET ? l?.at(-1) : void 0, m = T(s), p = R(a, (g) => Ht(g, n, i)) ?? a;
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
						primitive: x(a),
						writable: !0,
						enumerable: !0,
						configurable: !0,
						argumentCount: m instanceof Function ? m.length : -1,
						...O(_) && d != null ? Object.getOwnPropertyDescriptor(_, d) : {}
					}
				}
			},
			transfer: i
		};
	}
	async function jt(e, t, n, r) {
		const { channel: s, sender: o, path: i, action: a, args: c } = e;
		if (s !== n) return null;
		const { result: l, toTransfer: _, path: d } = He(a, i, c, {
			channel: s,
			sender: o,
			...r
		});
		return We(t, a, n, o, d, l, _);
	}
	var Jt = class {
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
			return (t ? kt((n) => n.sender === t)(this._inbound) : this._inbound).subscribe(typeof e == "function" ? { next: e } : e);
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
	}, Qt = class V {
		_connections = /* @__PURE__ */ new Map();
		static _instance = null;
		static getInstance() {
			return V._instance || (V._instance = new V()), V._instance;
		}
		getOrCreate(t, n = "internal", r = {}) {
			return this._connections.has(t) || this._connections.set(t, new Jt(t, n, r)), this._connections.get(t);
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
	const Ue = () => Qt.getInstance(), Zt = (e, t, n) => Ue().getOrCreate(e, t, n), en = "uniform_channels", tn = 1, u = {
		MESSAGES: "messages",
		MAILBOX: "mailbox",
		PENDING: "pending",
		EXCHANGE: "exchange",
		TRANSACTIONS: "transactions"
	};
	var nn = class {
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
				const n = indexedDB.open(en, tn);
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
					const _ = l.result;
					_ && (s.id = _.id, s.version = _.version + 1, s.createdAt = _.createdAt), c.put(s);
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
			return new rn(this);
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
					const _ = c.result;
					if (_) {
						const d = _.value;
						d.expiresAt && d.expiresAt < t && (_.delete(), a++), _.continue();
					}
				};
				const l = i.openCursor();
				l.onsuccess = () => {
					const _ = l.result;
					if (_) {
						const d = _.value;
						d.expiresAt && d.expiresAt < t && (_.delete(), a++), _.continue();
					}
				}, s.oncomplete = () => n(a), s.onerror = () => r(/* @__PURE__ */ new Error("Failed to cleanup expired"));
			});
		}
	}, rn = class {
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
	const he = /* @__PURE__ */ new Map();
	function sn(e) {
		return he.has(e) || he.set(e, new nn(e)), he.get(e);
	}
	const $e = De(), on = $e.length > 0 ? new URL("../transport/Worker.ts", $e) : "";
	var Ke = class {
		_channel;
		_context;
		_options;
		_connection;
		_storage;
		constructor(e, t, n = {}) {
			this._channel = e, this._context = t, this._options = n, this._connection = Zt(e), this._storage = sn(e);
		}
		async request(e, t, n, r = {}) {
			let s = typeof e == "string" ? [e] : e, o = t, i = n;
			return Array.isArray(t) && ze(e) && (r = n, i = t, o = e, s = []), this._context.getHost()?.request(s, o, i, r, this._channel);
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
			this._channel = e, this._context = t, this._options = n, this._connection = Ue().getOrCreate(e, "internal", n), this._unified = new Me({
				name: e,
				autoListen: !1,
				timeout: n?.timeout
			});
		}
		createRemoteChannel(e, t = {}, n) {
			const r = cn(n ?? this._context.$createOrUseExistingRemote(e, t, n ?? null)?.messageChannel?.port1), s = Ye(r?.target ?? r);
			return this._unified.listen(r?.target, { targetChannel: e }), r && (this._broadcasts?.set?.(e, r), s === "self" && typeof postMessage > "u" || this._unified.connect(r, { targetChannel: e }), this._context.$registerConnection({
				localChannel: this._channel,
				remoteChannel: e,
				sender: this._channel,
				direction: "outgoing",
				transportType: s
			}), this.notifyChannel(e, {
				contextId: this._context.id,
				contextName: this._context.hostName
			}, "connect")), new Ke(e, this._context, t);
		}
		getChannel() {
			return this._channel;
		}
		get connection() {
			return this._connection;
		}
		request(e, t, n, r = {}, s = "worker") {
			let o = typeof e == "string" ? [e] : e, i = n;
			return Array.isArray(t) && ze(e) && (s = r, r = n, i = t, t = e, o = []), this._unified.invoke(s, t, o ?? [], Array.isArray(i) ? i : [i]);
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
	}, an = class {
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
		_connectionRegistry = new Ie(() => f(), (e) => this._emitConnectionEvent(e));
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
			const r = je(t);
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
			const r = new MessageChannel(), s = A(new Promise((i) => {
				const a = je(on);
				a?.addEventListener?.("message", (c) => {
					c.data.type === "channelCreated" && (r.port1?.start?.(), i(new Ke(c.data.channel, this, t)));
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
	function ze(e) {
		return [...Object.values(h)].includes(e);
	}
	function cn(e) {
		if (!e) return null;
		if (Ve(e)) return e;
		const t = e, n = Ye(t);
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
	function Ve(e) {
		return !!e && typeof e == "object" && "target" in e && typeof e.postMessage == "function";
	}
	function Ye(e) {
		const t = Ve(e) ? e.target : e;
		return t ? t === "chrome-runtime" ? "chrome-runtime" : t === "chrome-tabs" ? "chrome-tabs" : t === "chrome-port" ? "chrome-port" : t === "chrome-external" ? "chrome-external" : typeof MessagePort < "u" && t instanceof MessagePort ? "message-port" : typeof BroadcastChannel < "u" && t instanceof BroadcastChannel ? "broadcast" : typeof Worker < "u" && t instanceof Worker ? "worker" : typeof WebSocket < "u" && t instanceof WebSocket ? "websocket" : typeof chrome < "u" && typeof t == "object" && t && typeof t.postMessage == "function" && t.onMessage?.addListener ? "chrome-port" : typeof self < "u" && t === self ? "self" : "internal" : "internal";
	}
	function je(e) {
		if (e instanceof Worker) return e;
		if (e instanceof URL) return new Worker(e.href, { type: "module" });
		if (typeof e == "function") try {
			return new e({ type: "module" });
		} catch {
			return e({ type: "module" });
		}
		return typeof e == "string" ? e.startsWith("/") ? new Worker(Ne(e.replace(/^\//, "./")), { type: "module" }) : URL.canParse(e) || e.startsWith("./") ? new Worker(Ne(e), { type: "module" }) : new Worker(URL.createObjectURL(new Blob([e], { type: "application/javascript" })), { type: "module" }) : e instanceof Blob || e instanceof File ? new Worker(URL.createObjectURL(e), { type: "module" }) : e ?? (typeof self < "u" ? self : null);
	}
	const ln = /* @__PURE__ */ new Map();
	function un(e = {}) {
		const t = new an(e);
		return e.name && ln.set(e.name, t), t;
	}
	var hn = class {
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
			}, this._context = un({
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
	let fe = null;
	function fn(e) {
		return fe || (fe = new hn(e)), fe;
	}
	let de = null;
	const ee = () => (de || (de = fn({ name: "worker" })), de);
	new Proxy({}, {
		get(e, t) {
			const n = ee(), r = n?.[t];
			return typeof r == "function" ? r.bind(n) : r;
		},
		has(e, t) {
			return t in ee();
		},
		ownKeys() {
			return Reflect.ownKeys(ee());
		},
		getOwnPropertyDescriptor(e, t) {
			const n = Reflect.getOwnPropertyDescriptor(ee(), t);
			return n ? {
				...n,
				configurable: !0
			} : void 0;
		}
	});
	var te = class {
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
	function pe(e, t) {
		const n = new MessageChannel();
		return {
			local: new te(n.port1, e, t),
			remote: n.port2,
			transfer: () => n.port2
		};
	}
	var Xe = class {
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
			const { local: e, remote: t } = pe(this._channelName, this._config);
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
				const o = new te(s.ports[0], e, n);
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
	Xe.listen;
	const Je = (e, t = "worker") => {
		const n = Ft(t ?? "worker");
		return Object.keys(e).forEach((r) => {
			e[r];
		}), n;
	};
	var yn = rt({
		getDirHandle: () => B,
		getFileSystemRoot: () => N,
		handlers: () => M,
		normalizePath: () => L,
		resolveFileSystemHandle: () => Qe
	}), K, z, N, L, Qe, B, M, Ze, q, et = nt((() => {
		K = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map(), N = async (e = "") => e && K.has(e) ? K.get(e) : await navigator.storage.getDirectory(), L = (e) => e?.trim?.()?.replace(/\/+/g, "/") || "/", Qe = async (e, t, n = !1) => {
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
			mount: async ({ id: e, handle: t }) => (K.set(e, t), !0),
			unmount: async ({ id: e }) => (K.delete(e), !0),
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
					if (z.has(n)) return !0;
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
						return o.observe(s), z.set(n, o), !0;
					}
					return !1;
				} catch {
					return !1;
				}
			},
			unobserve: async ({ id: e }) => {
				const t = z.get(e);
				return t && (t.disconnect(), z.delete(e)), !0;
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
		}, Ze = "opfs-sw-bridge-v1", q = null;
		try {
			typeof BroadcastChannel < "u" && (q = new BroadcastChannel(Ze), q.onmessage = async (e) => {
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
	et(), M && Je(M);
	const mn = async (e) => {
		try {
			if (e.type === "batch") {
				const t = [];
				for (const n of e.payload) {
					const r = await tt(n);
					t.push(r);
				}
				return t;
			} else return await tt(e);
		} catch (t) {
			throw console.error("[OPFS Worker] Message processing error:", t), t;
		}
	}, tt = async (e) => {
		const t = M[e.type];
		if (!t) throw new Error(`Unknown message type: ${e.type}`);
		return await t(e.payload);
	};
	globalThis.processMessage = mn, (async () => {
		try {
			const e = (await Promise.resolve().then(() => (et(), yn))).handlers;
			e && Je(e), console.log("[OPFS Worker] Initialized with handlers:", Object.keys(e || {}));
		} catch (e) {
			console.error("[OPFS Worker] Failed to initialize:", e);
		}
	})();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiYXNzZXRzL09QRlMudW5pZm9ybS53b3JrZXItIX57MDAwfX4uanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIihmdW5jdGlvbigpIHtcblxuLy8gXFwwcm9sbGRvd24vcnVudGltZS5qc1xuXHR2YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xuXHR2YXIgX19lc21NaW4gPSAoZm4sIHJlcywgZXJyKSA9PiAoKSA9PiB7XG5cdFx0aWYgKGVycikgdGhyb3cgZXJyWzBdO1xuXHRcdHRyeSB7XG5cdFx0XHRyZXR1cm4gZm4gJiYgKHJlcyA9IGZuKGZuID0gMCkpLCByZXM7XG5cdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0dGhyb3cgZXJyID0gW2VdLCBlO1xuXHRcdH1cblx0fTtcblx0dmFyIF9fZXhwb3J0QWxsID0gKGFsbCwgbm9fc3ltYm9scykgPT4ge1xuXHRcdGxldCB0YXJnZXQgPSB7fTtcblx0XHRmb3IgKHZhciBuYW1lIGluIGFsbCkge1xuXHRcdFx0X19kZWZQcm9wKHRhcmdldCwgbmFtZSwge1xuXHRcdFx0XHRnZXQ6IGFsbFtuYW1lXSxcblx0XHRcdFx0ZW51bWVyYWJsZTogdHJ1ZVxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGlmICghbm9fc3ltYm9scykge1xuXHRcdFx0X19kZWZQcm9wKHRhcmdldCwgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiBcIk1vZHVsZVwiIH0pO1xuXHRcdH1cblx0XHRyZXR1cm4gdGFyZ2V0O1xuXHR9O1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L3R5cGVzL0ludGVyZmFjZS50c1xuXHRsZXQgV1JlZmxlY3RBY3Rpb24gPSAvKiBAX19QVVJFX18gKi8gZnVuY3Rpb24oV1JlZmxlY3RBY3Rpb24pIHtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkdFVFwiXSA9IFwiZ2V0XCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJTRVRcIl0gPSBcInNldFwiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiQ0FMTFwiXSA9IFwiY2FsbFwiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiQVBQTFlcIl0gPSBcImFwcGx5XCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJDT05TVFJVQ1RcIl0gPSBcImNvbnN0cnVjdFwiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiREVMRVRFXCJdID0gXCJkZWxldGVcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkRFTEVURV9QUk9QRVJUWVwiXSA9IFwiZGVsZXRlUHJvcGVydHlcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkhBU1wiXSA9IFwiaGFzXCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJPV05fS0VZU1wiXSA9IFwib3duS2V5c1wiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiR0VUX09XTl9QUk9QRVJUWV9ERVNDUklQVE9SXCJdID0gXCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkdFVF9QUk9QRVJUWV9ERVNDUklQVE9SXCJdID0gXCJnZXRQcm9wZXJ0eURlc2NyaXB0b3JcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkdFVF9QUk9UT1RZUEVfT0ZcIl0gPSBcImdldFByb3RvdHlwZU9mXCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJTRVRfUFJPVE9UWVBFX09GXCJdID0gXCJzZXRQcm90b3R5cGVPZlwiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiSVNfRVhURU5TSUJMRVwiXSA9IFwiaXNFeHRlbnNpYmxlXCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJQUkVWRU5UX0VYVEVOU0lPTlNcIl0gPSBcInByZXZlbnRFeHRlbnNpb25zXCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJUUkFOU0ZFUlwiXSA9IFwidHJhbnNmZXJcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIklNUE9SVFwiXSA9IFwiaW1wb3J0XCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJESVNQT1NFXCJdID0gXCJkaXNwb3NlXCI7XG5cdFx0cmV0dXJuIFdSZWZsZWN0QWN0aW9uO1xuXHR9KHt9KTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvY29yZS9UcmFuc3BvcnRDb3JlLnRzXG5cdGNvbnN0IFRSQU5TUE9SVF9UWVBFX0FMSUFTRVMgPSB7XG5cdFx0XCJ3c1wiOiBcIndlYnNvY2tldFwiLFxuXHRcdFwic29ja2V0XCI6IFwid2Vic29ja2V0XCIsXG5cdFx0XCJzb2NrZXRpb1wiOiBcInNvY2tldC1pb1wiLFxuXHRcdFwic2VydmljZVwiOiBcInNlcnZpY2Utd29ya2VyXCIsXG5cdFx0XCJzd1wiOiBcInNlcnZpY2Utd29ya2VyXCIsXG5cdFx0XCJzZXJ2aWNlLXdvcmtlci1jbGllbnRcIjogXCJzZXJ2aWNlLXdvcmtlclwiLFxuXHRcdFwic2VydmljZS13b3JrZXItaG9zdFwiOiBcInNlcnZpY2Utd29ya2VyXCIsXG5cdFx0XCJyaW5nLWJ1ZmZlclwiOiBcImF0b21pY3NcIlxuXHR9O1xuXHRmdW5jdGlvbiBub3JtYWxpemVUcmFuc3BvcnRUeXBlQWxpYXModHJhbnNwb3J0KSB7XG5cdFx0Y29uc3QgcmF3ID0gU3RyaW5nKHRyYW5zcG9ydCA/PyBcIlwiKS50cmltKCkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIXJhdykgcmV0dXJuIFwiaW50ZXJuYWxcIjtcblx0XHRyZXR1cm4gVFJBTlNQT1JUX1RZUEVfQUxJQVNFU1tyYXddID8/IHJhdztcblx0fVxuXHRmdW5jdGlvbiBkZXRlY3RUcmFuc3BvcnRUeXBlJDEodHJhbnNwb3J0KSB7XG5cdFx0aWYgKHR5cGVvZiB0cmFuc3BvcnQgPT09IFwic3RyaW5nXCIpIHJldHVybiBub3JtYWxpemVUcmFuc3BvcnRUeXBlQWxpYXModHJhbnNwb3J0KTtcblx0XHRpZiAodHlwZW9mIFdvcmtlciAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0cmFuc3BvcnQgaW5zdGFuY2VvZiBXb3JrZXIpIHJldHVybiBcIndvcmtlclwiO1xuXHRcdGlmICh0eXBlb2YgU2hhcmVkV29ya2VyICE9PSBcInVuZGVmaW5lZFwiICYmIHRyYW5zcG9ydCBpbnN0YW5jZW9mIFNoYXJlZFdvcmtlcikgcmV0dXJuIFwic2hhcmVkLXdvcmtlclwiO1xuXHRcdGlmICh0eXBlb2YgTWVzc2FnZVBvcnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdHJhbnNwb3J0IGluc3RhbmNlb2YgTWVzc2FnZVBvcnQpIHJldHVybiBcIm1lc3NhZ2UtcG9ydFwiO1xuXHRcdGlmICh0eXBlb2YgQnJvYWRjYXN0Q2hhbm5lbCAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0cmFuc3BvcnQgaW5zdGFuY2VvZiBCcm9hZGNhc3RDaGFubmVsKSByZXR1cm4gXCJicm9hZGNhc3RcIjtcblx0XHRpZiAodHlwZW9mIFdlYlNvY2tldCAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0cmFuc3BvcnQgaW5zdGFuY2VvZiBXZWJTb2NrZXQpIHJldHVybiBcIndlYnNvY2tldFwiO1xuXHRcdGlmICh0eXBlb2YgUlRDRGF0YUNoYW5uZWwgIT09IFwidW5kZWZpbmVkXCIgJiYgdHJhbnNwb3J0IGluc3RhbmNlb2YgUlRDRGF0YUNoYW5uZWwpIHJldHVybiBcInJ0Yy1kYXRhXCI7XG5cdFx0aWYgKHR5cGVvZiBjaHJvbWUgIT09IFwidW5kZWZpbmVkXCIgJiYgdHJhbnNwb3J0ICYmIHR5cGVvZiB0cmFuc3BvcnQgPT09IFwib2JqZWN0XCIgJiYgdHlwZW9mIHRyYW5zcG9ydC5wb3N0TWVzc2FnZSA9PT0gXCJmdW5jdGlvblwiICYmIHRyYW5zcG9ydC5vbk1lc3NhZ2U/LmFkZExpc3RlbmVyKSByZXR1cm4gXCJjaHJvbWUtcG9ydFwiO1xuXHRcdHJldHVybiBcImludGVybmFsXCI7XG5cdH1cblxuLy8gLi4vY29yZS50cy9zcmMvdXRpbHMvUHJpbWl0aXZlLnRzXG5cdGNvbnN0ICRmeHkgPSBTeW1ib2wuZm9yKFwiQGZpeFwiKTtcblx0LyoqXG5cdCogQ2hlY2sgaWYgYSB2YWx1ZSBpcyBhIHByaW1pdGl2ZSB0eXBlIChudWxsLCBzdHJpbmcsIG51bWJlciwgYm9vbGVhbiwgYmlnaW50LCBvciB1bmRlZmluZWQpLlxuXHQqIEBwYXJhbSBvYmogLSBUaGUgdmFsdWUgdG8gY2hlY2tcblx0KiBAcmV0dXJucyBUcnVlIGlmIHRoZSB2YWx1ZSBpcyBhIHByaW1pdGl2ZSB0eXBlLCBmYWxzZSBvdGhlcndpc2Vcblx0Ki9cblx0Y29uc3QgaXNQcmltaXRpdmUgPSAob2JqKSA9PiB7XG5cdFx0cmV0dXJuIHR5cGVvZiBvYmogPT0gXCJzdHJpbmdcIiB8fCB0eXBlb2Ygb2JqID09IFwibnVtYmVyXCIgfHwgdHlwZW9mIG9iaiA9PSBcImJvb2xlYW5cIiB8fCB0eXBlb2Ygb2JqID09IFwiYmlnaW50XCIgfHwgdHlwZW9mIG9iaiA9PSBcInVuZGVmaW5lZFwiIHx8IG9iaiA9PSBudWxsO1xuXHR9O1xuXHRjb25zdCB0cnlQYXJzZUJ5SGludCA9ICh2YWx1ZSwgaGludCkgPT4ge1xuXHRcdGlmICghaXNQcmltaXRpdmUodmFsdWUpKSByZXR1cm4gbnVsbDtcblx0XHRpZiAoaGludCA9PSBcIm51bWJlclwiKSByZXR1cm4gTnVtYmVyKHZhbHVlKSB8fCAwO1xuXHRcdGlmIChoaW50ID09IFwic3RyaW5nXCIpIHJldHVybiBTdHJpbmcodmFsdWUpIHx8IFwiXCI7XG5cdFx0aWYgKGhpbnQgPT0gXCJib29sZWFuXCIpIHJldHVybiAhIXZhbHVlO1xuXHRcdHJldHVybiB2YWx1ZTtcblx0fTtcblx0Y29uc3QgdW53cmFwID0gKG9iaiwgZmFsbGJhY2spID0+IHtcblx0XHRyZXR1cm4gb2JqPy5bJGZ4eV0gPz8gKG9iaiAhPSBudWxsID8gb2JqIDogZmFsbGJhY2spID8/IGZhbGxiYWNrO1xuXHR9O1xuXHRjb25zdCBmaXhGeCA9IChvYmopID0+IHtcblx0XHRpZiAodHlwZW9mIG9iaiA9PSBcImZ1bmN0aW9uXCIgfHwgb2JqID09IG51bGwpIHJldHVybiBvYmo7XG5cdFx0Y29uc3QgZnggPSBmdW5jdGlvbigpIHt9O1xuXHRcdGZ4WyRmeHldID0gb2JqO1xuXHRcdHJldHVybiBmeDtcblx0fTtcblx0Y29uc3QgZ2V0UmFuZG9tVmFsdWVzID0gKGFycmF5KSA9PiB7XG5cdFx0cmV0dXJuIGNyeXB0bz8uZ2V0UmFuZG9tVmFsdWVzID8gY3J5cHRvPy5nZXRSYW5kb21WYWx1ZXM/LihhcnJheSkgOiAoKCkgPT4ge1xuXHRcdFx0Y29uc3QgdmFsdWVzID0gbmV3IFVpbnQ4QXJyYXkoYXJyYXkubGVuZ3RoKTtcblx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgYXJyYXkubGVuZ3RoOyBpKyspIHZhbHVlc1tpXSA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDI1Nik7XG5cdFx0XHRyZXR1cm4gdmFsdWVzO1xuXHRcdH0pKCk7XG5cdH07XG5cdGNvbnN0IFVVSUR2NCA9ICgpID0+IGNyeXB0bz8ucmFuZG9tVVVJRCA/IGNyeXB0bz8ucmFuZG9tVVVJRD8uKCkgOiBcIjEwMDAwMDAwLTEwMDAtNDAwMC04MDAwLTEwMDAwMDAwMDAwMFwiLnJlcGxhY2UoL1swMThdL2csIChjKSA9PiAoK2MgXiBnZXRSYW5kb21WYWx1ZXM/LigvKiBAX19QVVJFX18gKi8gbmV3IFVpbnQ4QXJyYXkoMSkpPy5bMF0gJiAxNSA+PiArYyAvIDQpLnRvU3RyaW5nKDE2KSk7XG5cdGNvbnN0IHVud3JhcEFycmF5ID0gKGFycikgPT4ge1xuXHRcdGlmIChBcnJheS5pc0FycmF5KGFycikpIHJldHVybiBhcnI/LmZsYXRNYXA/LigoZWwpID0+IHtcblx0XHRcdGlmIChBcnJheS5pc0FycmF5KGVsKSkgcmV0dXJuIHVud3JhcEFycmF5KGVsKTtcblx0XHRcdHJldHVybiBlbDtcblx0XHR9KTtcblx0XHRlbHNlIHJldHVybiBhcnI7XG5cdH07XG5cdGNvbnN0IGlzTm90Q29tcGxleEFycmF5ID0gKGFycikgPT4ge1xuXHRcdHJldHVybiB1bndyYXBBcnJheShhcnIpPy5ldmVyeT8uKGlzQ2FuSnVzdFJldHVybik7XG5cdH07XG5cdGNvbnN0IGlzQ2FuSnVzdFJldHVybiA9IChvYmopID0+IHtcblx0XHRyZXR1cm4gaXNQcmltaXRpdmUob2JqKSB8fCB0eXBlb2YgU2hhcmVkQXJyYXlCdWZmZXIgPT0gXCJmdW5jdGlvblwiICYmIG9iaiBpbnN0YW5jZW9mIFNoYXJlZEFycmF5QnVmZmVyIHx8IGlzVHlwZWRBcnJheShvYmopIHx8IEFycmF5LmlzQXJyYXkob2JqKSAmJiBpc05vdENvbXBsZXhBcnJheShvYmopO1xuXHR9O1xuXHRjb25zdCBpc1R5cGVkQXJyYXkgPSAodmFsdWUpID0+IHtcblx0XHRyZXR1cm4gQXJyYXlCdWZmZXIuaXNWaWV3KHZhbHVlKSAmJiAhKHZhbHVlIGluc3RhbmNlb2YgRGF0YVZpZXcpO1xuXHR9O1xuXHRjb25zdCBpc0NhblRyYW5zZmVyID0gKG9iaikgPT4ge1xuXHRcdHJldHVybiBpc1ByaW1pdGl2ZShvYmopIHx8IHR5cGVvZiBBcnJheUJ1ZmZlciA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgQXJyYXlCdWZmZXIgfHwgdHlwZW9mIE1lc3NhZ2VQb3J0ID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBNZXNzYWdlUG9ydCB8fCB0eXBlb2YgUmVhZGFibGVTdHJlYW0gPT0gXCJmdW5jdGlvblwiICYmIG9iaiBpbnN0YW5jZW9mIFJlYWRhYmxlU3RyZWFtIHx8IHR5cGVvZiBXcml0YWJsZVN0cmVhbSA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgV3JpdGFibGVTdHJlYW0gfHwgdHlwZW9mIFRyYW5zZm9ybVN0cmVhbSA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgVHJhbnNmb3JtU3RyZWFtIHx8IHR5cGVvZiBJbWFnZUJpdG1hcCA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgSW1hZ2VCaXRtYXAgfHwgdHlwZW9mIFZpZGVvRnJhbWUgPT0gXCJmdW5jdGlvblwiICYmIG9iaiBpbnN0YW5jZW9mIFZpZGVvRnJhbWUgfHwgdHlwZW9mIE9mZnNjcmVlbkNhbnZhcyA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgT2Zmc2NyZWVuQ2FudmFzIHx8IHR5cGVvZiBSVENEYXRhQ2hhbm5lbCA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgUlRDRGF0YUNoYW5uZWwgfHwgdHlwZW9mIEF1ZGlvRGF0YSA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgQXVkaW9EYXRhIHx8IHR5cGVvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtIHx8IHR5cGVvZiBXZWJUcmFuc3BvcnRTZW5kU3RyZWFtID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBXZWJUcmFuc3BvcnRTZW5kU3RyZWFtIHx8IHR5cGVvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtO1xuXHR9O1xuXG4vLyAuLi9jb3JlLnRzL3NyYy91dGlscy9SZXNvbHZlZC50c1xuXHRjb25zdCAkcHJvbWlzZSA9IFN5bWJvbC5mb3IoXCJAcHJvbWlzZVwiKTtcblx0Y29uc3QgU0tJUF9LRVlTID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcdFN5bWJvbC5mb3IoXCJAZXh0cmFjdFwiKSxcblx0XHRTeW1ib2wuZm9yKFwiQG9yaWdpblwiKSxcblx0XHRTeW1ib2wuZm9yKFwiQHJlZ2lzdHJ5XCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAdmFsdWVcIiksXG5cdFx0U3ltYm9sLmZvcihcIkBwcm9taXNlXCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAYmVoYXZpb3JcIiksXG5cdFx0U3ltYm9sLmZvcihcIkB0cmlnZ2VyXCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAc3Vic2NyaWJlXCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAcmVhbFByb3BcIiksXG5cdFx0U3ltYm9sLmZvcihcIkB0cmlnZ2VyLWxvY2tcIiksXG5cdFx0U3ltYm9sLmZvcihcIkB0cmlnZ2VyLWxlc3NcIiksXG5cdFx0U3ltYm9sLmZvcihcIkB0cmlnZ2VyLWNvbnRyb2xcIiksXG5cdFx0U3ltYm9sLmZvcihcIkBpc05vdEVxdWFsXCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAZml4XCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAdGFyZ2V0XCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAcmVzb2x2ZWRcIilcblx0XSk7XG5cdGNvbnN0IGlzVGhlbmFibGUkMSA9ICh2YWx1ZSkgPT4gdmFsdWUgaW5zdGFuY2VvZiBQcm9taXNlIHx8IHR5cGVvZiB2YWx1ZT8udGhlbiA9PSBcImZ1bmN0aW9uXCI7XG5cdGNvbnN0IHNldHRsZU9uZSA9ICh2YWx1ZSkgPT4gUHJvbWlzZS5yZXNvbHZlKHZhbHVlKS50aGVuKCh2KSA9PiAoe1xuXHRcdHN0YXR1czogXCJmdWxmaWxsZWRcIixcblx0XHR2YWx1ZTogdlxuXHR9KSwgKHJlYXNvbikgPT4gKHtcblx0XHRzdGF0dXM6IFwicmVqZWN0ZWRcIixcblx0XHRyZWFzb25cblx0fSkpO1xuXHRjb25zdCBvd25FbnVtZXJhYmxlS2V5cyA9IChvYmopID0+IFJlZmxlY3Qub3duS2V5cyhvYmopLmZpbHRlcigoa2V5KSA9PiB7XG5cdFx0aWYgKFNLSVBfS0VZUy5oYXMoa2V5KSkgcmV0dXJuIGZhbHNlO1xuXHRcdGNvbnN0IGRlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKG9iaiwga2V5KTtcblx0XHRyZXR1cm4gZGVzYyAhPT0gdm9pZCAwICYmIGRlc2MuZW51bWVyYWJsZTtcblx0fSk7XG5cdC8qKiBUcnVlIHdoZW4gYSB2YWx1ZSAob3IgYSBuZXN0ZWQgZW51bWVyYWJsZSBmaWVsZCkgc3RpbGwgbmVlZHMgYSBQcm9taXNlIGNvbWJpbmF0b3IuICovXG5cdGNvbnN0IGhhc1BlbmRpbmdQcm9taXNlcyA9ICh2YWx1ZSwgc2VlbikgPT4ge1xuXHRcdGlmICh2YWx1ZSA9PSBudWxsIHx8IGlzUHJpbWl0aXZlKHZhbHVlKSkgcmV0dXJuIGZhbHNlO1xuXHRcdGlmIChpc1RoZW5hYmxlJDEodmFsdWUpIHx8IGlzVGhlbmFibGUkMSh2YWx1ZT8uWyRwcm9taXNlXSkpIHJldHVybiB0cnVlO1xuXHRcdGlmICh0eXBlb2YgdmFsdWUgIT0gXCJvYmplY3RcIiAmJiB0eXBlb2YgdmFsdWUgIT0gXCJmdW5jdGlvblwiKSByZXR1cm4gZmFsc2U7XG5cdFx0Y29uc3Qgc2VlblNldCA9IHNlZW4gPz8gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCk7XG5cdFx0aWYgKHNlZW5TZXQuaGFzKHZhbHVlKSkgcmV0dXJuIGZhbHNlO1xuXHRcdHNlZW5TZXQuYWRkKHZhbHVlKTtcblx0XHRpZiAoQXJyYXkuaXNBcnJheSh2YWx1ZSkpIHJldHVybiB2YWx1ZS5zb21lKChpdGVtKSA9PiBoYXNQZW5kaW5nUHJvbWlzZXMoaXRlbSwgc2VlblNldCkpO1xuXHRcdGlmICh2YWx1ZSBpbnN0YW5jZW9mIE1hcCkgcmV0dXJuIFsuLi52YWx1ZS52YWx1ZXMoKV0uc29tZSgoaXRlbSkgPT4gaGFzUGVuZGluZ1Byb21pc2VzKGl0ZW0sIHNlZW5TZXQpKTtcblx0XHRpZiAodmFsdWUgaW5zdGFuY2VvZiBTZXQpIHJldHVybiBbLi4udmFsdWUudmFsdWVzKCldLnNvbWUoKGl0ZW0pID0+IGhhc1BlbmRpbmdQcm9taXNlcyhpdGVtLCBzZWVuU2V0KSk7XG5cdFx0cmV0dXJuIG93bkVudW1lcmFibGVLZXlzKHZhbHVlKS5zb21lKChrZXkpID0+IGhhc1BlbmRpbmdQcm9taXNlcyh2YWx1ZVtrZXldLCBzZWVuU2V0KSk7XG5cdH07XG5cdGZ1bmN0aW9uIHJlc29sdmVkRGVlcCh2YWx1ZSwgbW9kZSwgc2Vlbikge1xuXHRcdGlmICh2YWx1ZSA9PSBudWxsIHx8IGlzUHJpbWl0aXZlKHZhbHVlKSB8fCB0eXBlb2YgdmFsdWUgPT0gXCJzeW1ib2xcIikgcmV0dXJuIHZhbHVlO1xuXHRcdGlmIChpc1RoZW5hYmxlJDEodmFsdWUpKSByZXR1cm4gdmFsdWU7XG5cdFx0Y29uc3Qgc2xvdCA9IHZhbHVlPy5bJHByb21pc2VdO1xuXHRcdGlmIChpc1RoZW5hYmxlJDEoc2xvdCkpIHJldHVybiBzbG90O1xuXHRcdGlmICh0eXBlb2YgdmFsdWUgIT0gXCJvYmplY3RcIiAmJiB0eXBlb2YgdmFsdWUgIT0gXCJmdW5jdGlvblwiKSByZXR1cm4gdmFsdWU7XG5cdFx0aWYgKHNlZW4uaGFzKHZhbHVlKSkgcmV0dXJuIHZhbHVlO1xuXHRcdHNlZW4uYWRkKHZhbHVlKTtcblx0XHRpZiAoQXJyYXkuaXNBcnJheSh2YWx1ZSkpIHtcblx0XHRcdGNvbnN0IGl0ZW1zID0gdmFsdWUubWFwKChpdGVtKSA9PiByZXNvbHZlZERlZXAoaXRlbSwgbW9kZSwgc2VlbikpO1xuXHRcdFx0cmV0dXJuIG1vZGUgPT0gXCJzZXR0bGVkXCIgPyBQcm9taXNlLmFsbFNldHRsZWQoaXRlbXMpIDogUHJvbWlzZS5hbGwoaXRlbXMpO1xuXHRcdH1cblx0XHRpZiAodmFsdWUgaW5zdGFuY2VvZiBTZXQpIHtcblx0XHRcdGNvbnN0IGl0ZW1zID0gWy4uLnZhbHVlLnZhbHVlcygpXS5tYXAoKGl0ZW0pID0+IHJlc29sdmVkRGVlcChpdGVtLCBtb2RlLCBzZWVuKSk7XG5cdFx0XHRyZXR1cm4gbW9kZSA9PSBcInNldHRsZWRcIiA/IFByb21pc2UuYWxsU2V0dGxlZChpdGVtcykgOiBQcm9taXNlLmFsbChpdGVtcyk7XG5cdFx0fVxuXHRcdGNvbnN0IHJlY29yZCA9IHt9O1xuXHRcdGlmICh2YWx1ZSBpbnN0YW5jZW9mIE1hcCkgZm9yIChjb25zdCBba2V5LCBpdGVtXSBvZiB2YWx1ZS5lbnRyaWVzKCkpIHJlY29yZFtrZXldID0gcmVzb2x2ZWREZWVwKGl0ZW0sIG1vZGUsIHNlZW4pO1xuXHRcdGVsc2UgZm9yIChjb25zdCBrZXkgb2Ygb3duRW51bWVyYWJsZUtleXModmFsdWUpKSByZWNvcmRba2V5XSA9IHJlc29sdmVkRGVlcCh2YWx1ZVtrZXldLCBtb2RlLCBzZWVuKTtcblx0XHRyZXR1cm4gbW9kZSA9PSBcInNldHRsZWRcIiA/IFByb21pc2UuYWxsU2V0dGxlZEtleWVkKHJlY29yZCkgOiBQcm9taXNlLmFsbEtleWVkKHJlY29yZCk7XG5cdH1cblx0LyoqXG5cdCogQXdhaXQgYSB2YWx1ZSB3aXRoIHRoZSBtYXRjaGluZyBQcm9taXNlIGNvbWJpbmF0b3IgKGBhbGxgIC8gYGFsbEtleWVkYCAvIHNldHRsZWQgdmFyaWFudHMpLlxuXHQqIE5lc3RlZCByZWNvcmRzLCBhcnJheXMsIG1hcHMsIHNldHMsIGFuZCBgQHByb21pc2VgIHNsb3RzIGFyZSB3YWxrZWQgb25jZS5cblx0Ki9cblx0ZnVuY3Rpb24gcmVzb2x2ZWQodmFsdWUsIG1vZGUgPSBcImFsbFwiKSB7XG5cdFx0aWYgKGlzVGhlbmFibGUkMSh2YWx1ZSkpIHJldHVybiBtb2RlID09IFwic2V0dGxlZFwiID8gc2V0dGxlT25lKHZhbHVlKSA6IFByb21pc2UucmVzb2x2ZSh2YWx1ZSk7XG5cdFx0Y29uc3Qgc2xvdCA9IHZhbHVlPy5bJHByb21pc2VdO1xuXHRcdGlmIChpc1RoZW5hYmxlJDEoc2xvdCkpIHJldHVybiBtb2RlID09IFwic2V0dGxlZFwiID8gc2V0dGxlT25lKHNsb3QpIDogUHJvbWlzZS5yZXNvbHZlKHNsb3QpO1xuXHRcdHJldHVybiBQcm9taXNlLnJlc29sdmUocmVzb2x2ZWREZWVwKHZhbHVlLCBtb2RlLCAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtTZXQoKSkpO1xuXHR9XG5cdHJlc29sdmVkLmFsbCA9ICh2YWx1ZSkgPT4gcmVzb2x2ZWQodmFsdWUsIFwiYWxsXCIpO1xuXHRyZXNvbHZlZC5hbGxTZXR0bGVkID0gKHZhbHVlKSA9PiByZXNvbHZlZCh2YWx1ZSwgXCJzZXR0bGVkXCIpO1xuXHRyZXNvbHZlZC5hbGxLZXllZCA9ICh2YWx1ZSkgPT4gUHJvbWlzZS5hbGxLZXllZCh2YWx1ZSk7XG5cdHJlc29sdmVkLmFsbFNldHRsZWRLZXllZCA9ICh2YWx1ZSkgPT4gUHJvbWlzZS5hbGxTZXR0bGVkS2V5ZWQodmFsdWUpO1xuXHRyZXNvbHZlZC50cnkgPSAoY2FsbGJhY2tPclZhbHVlLCAuLi5hcmdzKSA9PiBQcm9taXNlLnRyeShjYWxsYmFja09yVmFsdWUsIC4uLmFyZ3MpLnRoZW4oKHZhbHVlKSA9PiByZXNvbHZlZCh2YWx1ZSwgXCJhbGxcIikpO1xuXG4vLyAuLi9jb3JlLnRzL3NyYy91dGlscy9PYmplY3QudHNcblx0Y29uc3QgYm91bmRDdHhTeW1ib2wgPSBTeW1ib2wuZm9yKFwib2JqZWN0LmJvdW5kQ3R4XCIpO1xuXHRnbG9iYWxUaGlzW2JvdW5kQ3R4U3ltYm9sXSA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGNvbnN0IGJvdW5kQ3R4ID0gZ2xvYmFsVGhpc1tib3VuZEN0eFN5bWJvbF07XG5cdGNvbnN0IGRlZXBPcGVyYXRlQW5kQ2xvbmUgPSAob2JqLCBvcGVyYXRpb24sICRwcmV2KSA9PiB7XG5cdFx0aWYgKEFycmF5LmlzQXJyYXkob2JqKSkge1xuXHRcdFx0aWYgKG9iai5ldmVyeShpc0Nhbkp1c3RSZXR1cm4pKSByZXR1cm4gb2JqLm1hcChvcGVyYXRpb24pO1xuXHRcdFx0cmV0dXJuIG9iai5tYXAoKHZhbHVlLCBpbmRleCkgPT4gZGVlcE9wZXJhdGVBbmRDbG9uZSh2YWx1ZSwgb3BlcmF0aW9uLCBbb2JqLCBpbmRleF0pKTtcblx0XHR9XG5cdFx0aWYgKG9iaiBpbnN0YW5jZW9mIE1hcCkge1xuXHRcdFx0Y29uc3QgZW50cmllcyA9IEFycmF5LmZyb20ob2JqLmVudHJpZXMoKSk7XG5cdFx0XHRpZiAoZW50cmllcy5tYXAoKFtrZXksIHZhbHVlXSkgPT4gdmFsdWUpLmV2ZXJ5KGlzQ2FuSnVzdFJldHVybikpIHJldHVybiBuZXcgTWFwKGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IFtrZXksIG9wZXJhdGlvbih2YWx1ZSwga2V5LCBvYmopXSkpO1xuXHRcdFx0cmV0dXJuIG5ldyBNYXAoZW50cmllcy5tYXAoKFtrZXksIHZhbHVlXSkgPT4gW2tleSwgZGVlcE9wZXJhdGVBbmRDbG9uZSh2YWx1ZSwgb3BlcmF0aW9uLCBbb2JqLCBrZXldKV0pKTtcblx0XHR9XG5cdFx0aWYgKG9iaiBpbnN0YW5jZW9mIFNldCkge1xuXHRcdFx0Y29uc3QgZW50cmllcyA9IEFycmF5LmZyb20ob2JqLmVudHJpZXMoKSk7XG5cdFx0XHRjb25zdCB2YWx1ZXMgPSBlbnRyaWVzLm1hcCgoW2tleSwgdmFsdWVdKSA9PiB2YWx1ZSk7XG5cdFx0XHRpZiAoZW50cmllcy5ldmVyeShpc0Nhbkp1c3RSZXR1cm4pKSByZXR1cm4gbmV3IFNldCh2YWx1ZXMubWFwKG9wZXJhdGlvbikpO1xuXHRcdFx0cmV0dXJuIG5ldyBTZXQodmFsdWVzLm1hcCgodmFsdWUpID0+IGRlZXBPcGVyYXRlQW5kQ2xvbmUodmFsdWUsIG9wZXJhdGlvbiwgW29iaiwgdmFsdWVdKSkpO1xuXHRcdH1cblx0XHRpZiAodHlwZW9mIG9iaiA9PSBcIm9iamVjdFwiICYmIG9iaj8uY29uc3RydWN0b3IgPT0gT2JqZWN0ICYmIE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChvYmopID09IFwiW29iamVjdCBPYmplY3RdXCIpIHtcblx0XHRcdGNvbnN0IGVudHJpZXMgPSBBcnJheS5mcm9tKE9iamVjdC5lbnRyaWVzKG9iaikpO1xuXHRcdFx0aWYgKGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IHZhbHVlKS5ldmVyeShpc0Nhbkp1c3RSZXR1cm4pKSByZXR1cm4gT2JqZWN0LmZyb21FbnRyaWVzKGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IFtrZXksIG9wZXJhdGlvbih2YWx1ZSwga2V5LCBvYmopXSkpO1xuXHRcdFx0cmV0dXJuIE9iamVjdC5mcm9tRW50cmllcyhlbnRyaWVzLm1hcCgoW2tleSwgdmFsdWVdKSA9PiBba2V5LCBkZWVwT3BlcmF0ZUFuZENsb25lKHZhbHVlLCBvcGVyYXRpb24sIFtvYmosIGtleV0pXSkpO1xuXHRcdH1cblx0XHRyZXR1cm4gb3BlcmF0aW9uKG9iaiwgJHByZXY/LlsxXSA/PyBcIlwiLCAkcHJldj8uWzBdID8/IG51bGwpO1xuXHR9O1xuXG4vLyAuLi9jb3JlLnRzL3NyYy91dGlscy9Qcm9taXNlZC50c1xuXHRjb25zdCByZXNvbHZlZFN5bWJvbCA9IFN5bWJvbC5mb3IoXCJAcmVzb2x2ZWQtcHJvbWlzZVwiKTtcblx0Y29uc3QgaGFuZGxlZFN5bWJvbCA9IFN5bWJvbC5mb3IoXCJAaGFuZGxlZC1wcm9taXNlXCIpO1xuXHRnbG9iYWxUaGlzW3Jlc29sdmVkU3ltYm9sXSA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGdsb2JhbFRoaXNbaGFuZGxlZFN5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCByZXNvbHZlZE1hcCA9IGdsb2JhbFRoaXNbcmVzb2x2ZWRTeW1ib2xdO1xuXHRjb25zdCBoYW5kbGVkTWFwID0gZ2xvYmFsVGhpc1toYW5kbGVkU3ltYm9sXTtcblx0Y29uc3QgJGV4dHJhY3RLZXkkID0gU3ltYm9sLmZvcihcIkBleHRyYWN0XCIpO1xuXHRjb25zdCBpc1RoZW5hYmxlID0gKHZhbHVlKSA9PiB2YWx1ZSBpbnN0YW5jZW9mIFByb21pc2UgfHwgdHlwZW9mIHZhbHVlPy50aGVuID09IFwiZnVuY3Rpb25cIjtcblx0Y29uc3QgYWN0V2l0aCA9IChwcm9taXNlT3JQbGFpbiwgY2IpID0+IHtcblx0XHRpZiAoaXNUaGVuYWJsZShwcm9taXNlT3JQbGFpbikpIHtcblx0XHRcdGlmIChyZXNvbHZlZE1hcD8uaGFzPy4ocHJvbWlzZU9yUGxhaW4pKSByZXR1cm4gY2IocmVzb2x2ZWRNYXA/LmdldD8uKHByb21pc2VPclBsYWluKSk7XG5cdFx0XHRyZXR1cm4gUHJvbWlzZS50cnk/Lihhc3luYyAoKSA9PiB7XG5cdFx0XHRcdGNvbnN0IGl0ZW0gPSBhd2FpdCBwcm9taXNlT3JQbGFpbjtcblx0XHRcdFx0cmVzb2x2ZWRNYXA/LnNldD8uKHByb21pc2VPclBsYWluLCBpdGVtKTtcblx0XHRcdFx0cmV0dXJuIGl0ZW07XG5cdFx0XHR9KT8udGhlbj8uKGNiKTtcblx0XHR9XG5cdFx0cmV0dXJuIGNiKHByb21pc2VPclBsYWluKTtcblx0fTtcblx0dmFyIFByb21pc2VIYW5kbGVyID0gY2xhc3Mge1xuXHRcdCNyZXNvbHZlO1xuXHRcdCNyZWplY3Q7XG5cdFx0Y29uc3RydWN0b3IocmVzb2x2ZSwgcmVqZWN0KSB7XG5cdFx0XHR0aGlzLiNyZXNvbHZlID0gcmVzb2x2ZTtcblx0XHRcdHRoaXMuI3JlamVjdCA9IHJlamVjdDtcblx0XHR9XG5cdFx0ZGVmaW5lUHJvcGVydHkodGFyZ2V0LCBwcm9wLCBkZXNjcmlwdG9yKSB7XG5cdFx0XHRpZiAodW53cmFwKHRhcmdldCkgaW5zdGFuY2VvZiBQcm9taXNlKSByZXR1cm4gUmVmbGVjdC5kZWZpbmVQcm9wZXJ0eSh0YXJnZXQsIHByb3AsIGRlc2NyaXB0b3IpO1xuXHRcdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuZGVmaW5lUHJvcGVydHkob2JqLCBwcm9wLCBkZXNjcmlwdG9yKSk7XG5cdFx0fVxuXHRcdGRlbGV0ZVByb3BlcnR5KHRhcmdldCwgcHJvcCkge1xuXHRcdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3QuZGVsZXRlUHJvcGVydHkodGFyZ2V0LCBwcm9wKTtcblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAob2JqKSA9PiBSZWZsZWN0LmRlbGV0ZVByb3BlcnR5KG9iaiwgcHJvcCkpO1xuXHRcdH1cblx0XHRnZXRQcm90b3R5cGVPZih0YXJnZXQpIHtcblx0XHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmdldFByb3RvdHlwZU9mKHRhcmdldCk7XG5cdFx0XHRyZXR1cm4gYWN0V2l0aCh1bndyYXAodGFyZ2V0KSwgKG9iaikgPT4gUmVmbGVjdC5nZXRQcm90b3R5cGVPZihvYmopKTtcblx0XHR9XG5cdFx0c2V0UHJvdG90eXBlT2YodGFyZ2V0LCBwcm90bykge1xuXHRcdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3Quc2V0UHJvdG90eXBlT2YodGFyZ2V0LCBwcm90byk7XG5cdFx0XHRyZXR1cm4gYWN0V2l0aCh1bndyYXAodGFyZ2V0KSwgKG9iaikgPT4gUmVmbGVjdC5zZXRQcm90b3R5cGVPZihvYmosIHByb3RvKSk7XG5cdFx0fVxuXHRcdGlzRXh0ZW5zaWJsZSh0YXJnZXQpIHtcblx0XHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmlzRXh0ZW5zaWJsZSh0YXJnZXQpO1xuXHRcdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuaXNFeHRlbnNpYmxlKG9iaikpO1xuXHRcdH1cblx0XHRwcmV2ZW50RXh0ZW5zaW9ucyh0YXJnZXQpIHtcblx0XHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0Lm93bktleXModGFyZ2V0KTtcblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAob2JqKSA9PiBSZWZsZWN0LnByZXZlbnRFeHRlbnNpb25zKG9iaikpO1xuXHRcdH1cblx0XHRvd25LZXlzKHRhcmdldCkge1xuXHRcdFx0Y29uc3QgdXdwID0gdW53cmFwKHRhcmdldCk7XG5cdFx0XHRpZiAodXdwIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIE9iamVjdC5rZXlzKHV3cCk7XG5cdFx0XHRyZXR1cm4gYWN0V2l0aCh1d3AsIChvYmopID0+IHtcblx0XHRcdFx0cmV0dXJuICh0eXBlb2Ygb2JqID09IFwib2JqZWN0XCIgfHwgdHlwZW9mIG9iaiA9PSBcImZ1bmN0aW9uXCIpICYmIG9iaiAhPSBudWxsID8gT2JqZWN0LmtleXMob2JqKSA6IFtdO1xuXHRcdFx0fSkgPz8gW107XG5cdFx0fVxuXHRcdGdldE93blByb3BlcnR5RGVzY3JpcHRvcih0YXJnZXQsIHByb3ApIHtcblx0XHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcih0YXJnZXQsIHByb3ApO1xuXHRcdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKG9iaiwgcHJvcCkpO1xuXHRcdH1cblx0XHRjb25zdHJ1Y3QodGFyZ2V0LCBhcmdzLCBuZXdUYXJnZXQpIHtcblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAoY3QpID0+IFJlZmxlY3QuY29uc3RydWN0KGN0LCBhcmdzLCBuZXdUYXJnZXQpKTtcblx0XHR9XG5cdFx0aGFzKHRhcmdldCwgcHJvcCkge1xuXHRcdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3QuaGFzKHRhcmdldCwgcHJvcCk7XG5cdFx0XHRyZXR1cm4gYWN0V2l0aCh1bndyYXAodGFyZ2V0KSwgKG9iaikgPT4gUmVmbGVjdC5oYXMob2JqLCBwcm9wKSk7XG5cdFx0fVxuXHRcdGdldCh0YXJnZXQsIHByb3AsIHJlY2VpdmVyKSB7XG5cdFx0XHR0YXJnZXQgPSB1bndyYXAodGFyZ2V0KTtcblx0XHRcdGlmIChwcm9wID09IFwicHJvbWlzZVwiKSByZXR1cm4gdGFyZ2V0O1xuXHRcdFx0aWYgKHByb3AgPT0gXCJyZXNvbHZlXCIgJiYgdGhpcy4jcmVzb2x2ZSkgcmV0dXJuICguLi5hcmdzKSA9PiB7XG5cdFx0XHRcdGNvbnN0IHJlc3VsdCA9IHRoaXMuI3Jlc29sdmU/LiguLi5hcmdzKTtcblx0XHRcdFx0dGhpcy4jcmVzb2x2ZSA9IG51bGw7XG5cdFx0XHRcdHJldHVybiByZXN1bHQ7XG5cdFx0XHR9O1xuXHRcdFx0aWYgKHByb3AgPT0gXCJyZWplY3RcIiAmJiB0aGlzLiNyZWplY3QpIHJldHVybiAoLi4uYXJncykgPT4ge1xuXHRcdFx0XHRjb25zdCByZXN1bHQgPSB0aGlzLiNyZWplY3Q/LiguLi5hcmdzKTtcblx0XHRcdFx0dGhpcy4jcmVqZWN0ID0gbnVsbDtcblx0XHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHRcdH07XG5cdFx0XHRpZiAocHJvcCA9PSBcInRoZW5cIiB8fCBwcm9wID09IFwiY2F0Y2hcIiB8fCBwcm9wID09IFwiZmluYWxseVwiKSB7XG5cdFx0XHRcdGlmICh0YXJnZXQgaW5zdGFuY2VvZiBQcm9taXNlKSByZXR1cm4gdGFyZ2V0Py5bcHJvcF0/LmJpbmQ/Lih0YXJnZXQpO1xuXHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRjb25zdCAkdG1wID0gUHJvbWlzZS50cnkoKCkgPT4gdGFyZ2V0KTtcblx0XHRcdFx0XHRyZXR1cm4gJHRtcD8uW3Byb3BdPy5iaW5kPy4oJHRtcCk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGxldCByZXN1bHQgPSB2b2lkIDA7XG5cdFx0XHRpZiAocmVzb2x2ZWRNYXA/Lmhhcz8uKHRhcmdldCkgJiYgKHJlc3VsdCA9IHJlc29sdmVkTWFwPy5nZXQ/Lih0YXJnZXQpKT8uW3Byb3BdICE9IG51bGwpIHJlc3VsdCA9IHJlc29sdmVkTWFwPy5nZXQ/Lih0YXJnZXQpPy5bcHJvcF07XG5cdFx0XHRlbHNlIHJlc3VsdCA9IFByb21pc2VkKGFjdFdpdGgodGFyZ2V0LCBhc3luYyAob2JqKSA9PiB7XG5cdFx0XHRcdGlmICh1bndyYXAob2JqKSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmdldChvYmosIHByb3AsIHJlY2VpdmVyKTtcblx0XHRcdFx0aWYgKGlzUHJpbWl0aXZlKG9iaikpIHJldHVybiBwcm9wID09IFN5bWJvbC50b1ByaW1pdGl2ZSB8fCBwcm9wID09IFN5bWJvbC50b1N0cmluZ1RhZyA/IG9iaiA6IHZvaWQgMDtcblx0XHRcdFx0bGV0IHZhbHVlID0gdm9pZCAwO1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdHZhbHVlID0gUmVmbGVjdC5nZXQob2JqLCBwcm9wLCByZWNlaXZlcik7XG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHR2YWx1ZSA9IHRhcmdldD8uW3Byb3BdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmICh0eXBlb2YgdmFsdWUgPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gdmFsdWU/LmJpbmQ/LihvYmopO1xuXHRcdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0XHR9KSk7XG5cdFx0XHRpZiAocHJvcCA9PSBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRcdFx0aWYgKGlzUHJpbWl0aXZlKHJlc3VsdCkpIHJldHVybiBTdHJpbmcocmVzdWx0ID8/IFwiXCIpIHx8IFwiXCI7XG5cdFx0XHRcdHJldHVybiByZXN1bHQ/LltTeW1ib2wudG9TdHJpbmdUYWddPy4oKSB8fCBTdHJpbmcocmVzdWx0ID8/IFwiXCIpIHx8IFwiXCI7XG5cdFx0XHR9XG5cdFx0XHRpZiAocHJvcCA9PSBTeW1ib2wudG9QcmltaXRpdmUpIHJldHVybiAoaGludCkgPT4ge1xuXHRcdFx0XHRpZiAoaXNQcmltaXRpdmUocmVzdWx0KSkgcmV0dXJuIHRyeVBhcnNlQnlIaW50KHJlc3VsdCwgaGludCk7XG5cdFx0XHR9O1xuXHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHR9XG5cdFx0c2V0KHRhcmdldCwgcHJvcCwgdmFsdWUpIHtcblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAob2JqKSA9PiBSZWZsZWN0LnNldChvYmosIHByb3AsIHZhbHVlKSk7XG5cdFx0fVxuXHRcdGFwcGx5KHRhcmdldCwgdGhpc0FyZywgYXJncykge1xuXHRcdFx0aWYgKHRoaXMuI3Jlc29sdmUpIHtcblx0XHRcdFx0Y29uc3QgcmVzdWx0ID0gdGhpcy4jcmVzb2x2ZT8uKC4uLmFyZ3MpO1xuXHRcdFx0XHR0aGlzLiNyZXNvbHZlID0gbnVsbDtcblx0XHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQsIHRoaXMuI3Jlc29sdmUpLCAob2JqKSA9PiB7XG5cdFx0XHRcdGlmICh0eXBlb2Ygb2JqID09IFwiZnVuY3Rpb25cIikge1xuXHRcdFx0XHRcdGlmICh1bndyYXAob2JqKSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmFwcGx5KG9iaiwgdGhpc0FyZywgYXJncyk7XG5cdFx0XHRcdFx0cmV0dXJuIFJlZmxlY3QuYXBwbHkob2JqLCB0aGlzQXJnLCBhcmdzKTtcblx0XHRcdFx0fVxuXHRcdFx0fSk7XG5cdFx0fVxuXHR9O1xuXHRmdW5jdGlvbiBQcm9taXNlZChwcm9taXNlLCByZXNvbHZlLCByZWplY3QpIHtcblx0XHRpZiAocHJvbWlzZSAhPSBudWxsICYmIHR5cGVvZiBwcm9taXNlPy5yZXNvbHZlZCA9PSBcImZ1bmN0aW9uXCIgJiYgcHJvbWlzZVskZXh0cmFjdEtleSRdICE9IG51bGwgJiYgaGFzUGVuZGluZ1Byb21pc2VzKHByb21pc2UpKSByZXR1cm4gUHJvbWlzZWQocHJvbWlzZS5yZXNvbHZlZCgpLCByZXNvbHZlLCByZWplY3QpO1xuXHRcdGlmICghaXNUaGVuYWJsZShwcm9taXNlKSAmJiBoYXNQZW5kaW5nUHJvbWlzZXMocHJvbWlzZSkpIHJldHVybiBQcm9taXNlZChyZXNvbHZlZChwcm9taXNlKSwgcmVzb2x2ZSwgcmVqZWN0KTtcblx0XHRpZiAoIWlzVGhlbmFibGUocHJvbWlzZSkpIHJldHVybiBwcm9taXNlO1xuXHRcdGlmIChyZXNvbHZlZE1hcD8uaGFzPy4ocHJvbWlzZSkpIHJldHVybiByZXNvbHZlZE1hcD8uZ2V0Py4ocHJvbWlzZSk7XG5cdFx0aWYgKCFoYW5kbGVkTWFwPy5oYXM/Lihwcm9taXNlKSkgcHJvbWlzZT8udGhlbj8uKChpdGVtKSA9PiByZXNvbHZlZE1hcD8uc2V0Py4ocHJvbWlzZSwgaXRlbSkpO1xuXHRcdHJldHVybiBoYW5kbGVkTWFwLmdldE9ySW5zZXJ0Q29tcHV0ZWQocHJvbWlzZSwgKCkgPT4gbmV3IFByb3h5KGZpeEZ4KHByb21pc2UpLCBuZXcgUHJvbWlzZUhhbmRsZXIocmVzb2x2ZSwgcmVqZWN0KSkpO1xuXHR9XG5cdFByb21pc2VkLmFsbEtleWVkID0gZnVuY3Rpb24ocHJvbWlzZXMsIHJlc29sdmUsIHJlamVjdCkge1xuXHRcdHJldHVybiBQcm9taXNlZChQcm9taXNlLmFsbEtleWVkKHByb21pc2VzKSwgcmVzb2x2ZSwgcmVqZWN0KTtcblx0fTtcblx0UHJvbWlzZWQuYWxsU2V0dGxlZEtleWVkID0gZnVuY3Rpb24ocHJvbWlzZXMsIHJlc29sdmUsIHJlamVjdCkge1xuXHRcdHJldHVybiBQcm9taXNlZChQcm9taXNlLmFsbFNldHRsZWRLZXllZChwcm9taXNlcyksIHJlc29sdmUsIHJlamVjdCk7XG5cdH07XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL25leHQvb2JzZXJ2YWJsZS9SZWFjdGl2ZS50c1xuLyoqIFRoZSByZWFjdGl2ZSBob29rIGtleSBvYmplY3QudHMgcHJvYmVzIGZvciAoYCRhZmZlY3RlZGAgaW4gb2JqZWN0LnRzKS4gKi9cblx0Y29uc3QgUkVBQ1RJVkVfSE9PSyA9IFN5bWJvbC5mb3IoXCJAc3Vic2NyaWJlXCIpO1xuXHQvKiogVGhlIHBlci10YXJnZXQgcmVnaXN0cnkga2V5IG9iamVjdC50cyBzdG9yZXMgaXRzIGBTdWJzY3JpcHRgIHVuZGVyLiAqL1xuXHRjb25zdCBSRUdJU1RSWV9IT09LID0gU3ltYm9sLmZvcihcIkByZWdpc3RyeVwiKTtcblx0LyoqIFRyaWdnZXIgbmFtZSB1c2VkIGZvciBjaGFuZ2VzIHRoYXQgYXJyaXZlZCBmcm9tIGEgcmVtb3RlIGNvbnRleHQuICovXG5cdGNvbnN0IFJFTU9URV9UUklHR0VSID0gXCJyZW1vdGVcIjtcblx0LyoqIEV2ZW50IHR5cGUgdXNlZCB0byBjYXJyeSBhIHJlbW90ZSBjaGFuZ2Ugb3ZlciBhIGNoYW5uZWwuICovXG5cdGNvbnN0IFJFTU9URV9DSEFOR0VfRVZFTlQgPSBcInJlbW90ZS1jaGFuZ2VcIjtcblx0Y29uc3QgaXNPcHRpb25zT2JqZWN0ID0gKG9wdGlvbnMpID0+ICEhb3B0aW9ucyAmJiB0eXBlb2Ygb3B0aW9ucyA9PT0gXCJvYmplY3RcIiAmJiAhQXJyYXkuaXNBcnJheShvcHRpb25zKSAmJiAoXCJhZmZlY3RUeXBlc1wiIGluIG9wdGlvbnMgfHwgXCJ0cmlnZ2Vyc1wiIGluIG9wdGlvbnMgfHwgXCJ0cmlnZ2VySW1tZWRpYXRlbHlcIiBpbiBvcHRpb25zKTtcblx0LyoqXG5cdCogVHJpZ2dlciBmaWx0ZXIsIG1hdGNoaW5nIG9iamVjdC50cyBgbm9ybWFsaXplVHJpZ2dlckZpbHRlcmAgLyBgdHJpZ2dlckZpbHRlckFsbG93c2AuXG5cdCpcblx0KiBDT01QQVQ6IG9iamVjdC50cyBgYWZmZWN0ZWQob2JqLCBjYilgICh0aGUgY2FsbGJhY2stc2hvcnRoYW5kKSBwYXNzZXMgdGhlXG5cdCogZGVmYXVsdCBgKCkgPT4ge31gIGZ1bmN0aW9uIGFzIGBvcHRpb25zYCDigJQgYSBmdW5jdGlvbiBpcyBuZWl0aGVyIGFuIG9wdGlvbnNcblx0KiBvYmplY3Qgbm9yIGFuIGl0ZXJhYmxlLiBvYmplY3QudHMgcmVzb2x2ZXMgdGhhdCB0byB0aGUgd2lsZGNhcmQgZmlsdGVyLCBzb1xuXHQqIHRoZSBicmlkZ2UgbXVzdCBhbGxvdyBldmVyeSB0cmlnZ2VyIGluc3RlYWQgb2YgdGhyb3dpbmcuXG5cdCovXG5cdGNvbnN0IHRyaWdnZXJGaWx0ZXJBbGxvd3MgPSAob3B0aW9ucywgdHJpZ2dlcikgPT4ge1xuXHRcdGlmIChvcHRpb25zID09IG51bGwpIHJldHVybiB0cnVlO1xuXHRcdGlmIChpc09wdGlvbnNPYmplY3Qob3B0aW9ucykpIHtcblx0XHRcdGNvbnN0IHJhdyA9IG9wdGlvbnMuYWZmZWN0VHlwZXMgPz8gb3B0aW9ucy50cmlnZ2Vycztcblx0XHRcdGlmIChyYXcgPT0gbnVsbCkgcmV0dXJuIHRydWU7XG5cdFx0XHRyZXR1cm4gKHR5cGVvZiByYXcgPT09IFwic3RyaW5nXCIgPyBbcmF3XSA6IFsuLi5yYXddKS5zb21lKChuYW1lKSA9PiBuYW1lID09PSBcIipcIiB8fCBuYW1lID09PSBcImFsbFwiIHx8IG5hbWUgPT09IHRyaWdnZXIpO1xuXHRcdH1cblx0XHRpZiAodHlwZW9mIG9wdGlvbnMgPT09IFwic3RyaW5nXCIpIHJldHVybiBvcHRpb25zID09PSBcIipcIiB8fCBvcHRpb25zID09PSBcImFsbFwiIHx8IG9wdGlvbnMgPT09IHRyaWdnZXI7XG5cdFx0aWYgKHR5cGVvZiBvcHRpb25zW1N5bWJvbC5pdGVyYXRvcl0gPT09IFwiZnVuY3Rpb25cIikgcmV0dXJuIFsuLi5vcHRpb25zXS5zb21lKChuYW1lKSA9PiBuYW1lID09PSBcIipcIiB8fCBuYW1lID09PSBcImFsbFwiIHx8IG5hbWUgPT09IHRyaWdnZXIpO1xuXHRcdHJldHVybiB0cnVlO1xuXHR9O1xuXHQvKipcblx0KiBJbml0aWFsLWV2ZW50IHBvbGljeSwgbWF0Y2hpbmcgb2JqZWN0LnRzIGBub3JtYWxpemVBZmZlY3RlZE9wdGlvbnNgLlxuXHQqIENPTVBBVDogYGFmZmVjdGVkKClgIGRlZmF1bHRzIGB0cmlnZ2VySW1tZWRpYXRlbHlgIHRvIHRydWU7IGBlZmZlY3QoKWAgdXNlc1xuXHQqIGZhbHNlLiBUaGUgYnJpZGdlIGZvbGxvd3MgYGFmZmVjdGVkKClgIOKAlCB0aGUgc3Vic2NyaXB0aW9uIGVudHJ5IHBvaW50LlxuXHQqL1xuXHRjb25zdCBzaG91bGRGaXJlSW1tZWRpYXRlbHkgPSAob3B0aW9ucykgPT4ge1xuXHRcdGlmIChvcHRpb25zID09IG51bGwpIHJldHVybiB0cnVlO1xuXHRcdGlmIChpc09wdGlvbnNPYmplY3Qob3B0aW9ucykpIHJldHVybiBvcHRpb25zLnRyaWdnZXJJbW1lZGlhdGVseSAhPT0gZmFsc2U7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH07XG5cdC8qKiBDdXJyZW50IHZhbHVlIG9mIGEgdW5pZm9ybSBzb3VyY2UsIHdoZW4gaXQgZXhwb3NlcyBvbmUuICovXG5cdGNvbnN0IGN1cnJlbnRWYWx1ZU9mID0gKG9ic2VydmFibGUpID0+IHtcblx0XHR0cnkge1xuXHRcdFx0cmV0dXJuIHR5cGVvZiBvYnNlcnZhYmxlPy5nZXRWYWx1ZSA9PT0gXCJmdW5jdGlvblwiID8gb2JzZXJ2YWJsZS5nZXRWYWx1ZSgpIDogdm9pZCAwO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0cmV0dXJuO1xuXHRcdH1cblx0fTtcblx0LyoqXG5cdCogQXR0YWNoIHRoZSBvYmplY3QudHMgcmVhY3RpdmUgaG9vayB0byBhIHVuaWZvcm0gb2JzZXJ2YWJsZS5cblx0KlxuXHQqIFRoZSByZXR1cm5lZCBkaXNwb3NlciByZW1vdmVzIHRoZSBob29rIOKAlCB0aGUgb2JzZXJ2YWJsZSBpdHNlbGYgc3RheXMgdXNhYmxlLlxuXHQqXG5cdCogQHBhcmFtIG9ic2VydmFibGUgLSB1bmlmb3JtIGBPYnNlcnZhYmxlYCAvIGBDaGFubmVsU3ViamVjdGAgLyBgQ2hhbm5lbE9ic2VydmFibGVgXG5cdCogQHBhcmFtIHNvdXJjZSAgICAgLSBvcHRpb25hbCBsYWJlbCByZXBvcnRlZCBhcyB0aGUgYG5hbWVgIG9mIGV2ZXJ5IGV2ZW50XG5cdCovXG5cdGNvbnN0IG1ha2VSZWFjdGl2ZSA9IChvYnNlcnZhYmxlLCBzb3VyY2UpID0+IHtcblx0XHRpZiAoIW9ic2VydmFibGUgfHwgdHlwZW9mIG9ic2VydmFibGUuc3Vic2NyaWJlICE9PSBcImZ1bmN0aW9uXCIpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJtYWtlUmVhY3RpdmUgcmVxdWlyZXMgYW4gb2JqZWN0IHdpdGggYSBzdWJzY3JpYmUoKSBtZXRob2RcIik7XG5cdFx0Y29uc3QgaG9vayA9IChjYiwgcHJvcCwgb3B0aW9ucykgPT4ge1xuXHRcdFx0aWYgKHR5cGVvZiBjYiAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gKCkgPT4ge307XG5cdFx0XHRjb25zdCBzdWJzY3JpcHRpb24gPSBvYnNlcnZhYmxlLnN1YnNjcmliZSh7XG5cdFx0XHRcdG5leHQ6ICh2YWx1ZSkgPT4ge1xuXHRcdFx0XHRcdGlmICghdHJpZ2dlckZpbHRlckFsbG93cyhvcHRpb25zLCBcInNldFwiKSkgcmV0dXJuO1xuXHRcdFx0XHRcdGNiKHZhbHVlLCBwcm9wID8/IHNvdXJjZSA/PyBudWxsLCB2b2lkIDAsIFwic2V0XCIpO1xuXHRcdFx0XHR9LFxuXHRcdFx0XHRlcnJvcjogKCkgPT4ge31cblx0XHRcdH0pO1xuXHRcdFx0aWYgKHNob3VsZEZpcmVJbW1lZGlhdGVseShvcHRpb25zKSkgcXVldWVNaWNyb3Rhc2soKCkgPT4ge1xuXHRcdFx0XHRjYihjdXJyZW50VmFsdWVPZihvYnNlcnZhYmxlKSwgcHJvcCA/PyBzb3VyY2UgPz8gbnVsbCwgdm9pZCAwLCBcImluaXRpYWxcIik7XG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiAoKSA9PiBzdWJzY3JpcHRpb24/LnVuc3Vic2NyaWJlPy4oKTtcblx0XHR9O1xuXHRcdGNvbnN0IGhvc3QgPSBvYnNlcnZhYmxlO1xuXHRcdGhvc3RbUkVBQ1RJVkVfSE9PS10gPSBob29rO1xuXHRcdGNvbnN0IGRpc3Bvc2UgPSAoKSA9PiB7XG5cdFx0XHRpZiAoaG9zdFtSRUFDVElWRV9IT09LXSA9PT0gaG9vaykgdHJ5IHtcblx0XHRcdFx0ZGVsZXRlIGhvc3RbUkVBQ1RJVkVfSE9PS107XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0fTtcblx0XHRyZXR1cm4gT2JqZWN0LmFzc2lnbihkaXNwb3NlLCBob3N0KTtcblx0fTtcblx0LyoqIFJlZ2lzdHJ5IG9mIHJlbW90ZS1jaGFuZ2UgbGlzdGVuZXJzLCBrZXllZCBieSB0aGUgb2JzZXJ2ZWQgdGFyZ2V0LiAqL1xuXHRjb25zdCByZW1vdGVDaGFuZ2VMaXN0ZW5lcnNTeW1ib2wgPSBTeW1ib2wuZm9yKFwidW5pZm9ybS5yZW1vdGVDaGFuZ2VMaXN0ZW5lcnNcIik7XG5cdGNvbnN0IHJlbW90ZUNoYW5nZUxpc3RlbmVycyA9IGdsb2JhbFRoaXNbcmVtb3RlQ2hhbmdlTGlzdGVuZXJzU3ltYm9sXSA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdC8qKlxuXHQqIFN1YnNjcmliZSB0byByZW1vdGUgY2hhbmdlcyBvZiBhbiBvYnNlcnZlZCB0YXJnZXQuXG5cdCpcblx0KiBXSFk6IGEgcmVtb3RlIHdyaXRlIG11c3Qgd2FrZSB0aGUgbG9jYWwgcmVhY3Rpdml0eS4gVGhpcyBpcyB0aGUgZXhwbGljaXRcblx0KiBjb3VudGVycGFydCBvZiB7QGxpbmsgbm90aWZ5UmVtb3RlQ2hhbmdlfSDigJQgdGhlIGxvY2FsIHNpZGUgbGlzdGVucywgdGhlXG5cdCogcmVtb3RlIHNpZGUgbm90aWZpZXMuXG5cdCpcblx0KiBAcGFyYW0gdGFyZ2V0IC0gdGhlIGV4cG9zZWQgb2JqZWN0ICh0aGUgc2FtZSBvbmUgdGhlIHJlbW90ZSB3cml0ZXMgaW50bylcblx0KiBAcGFyYW0gbGlzdGVuZXIgLSBjYWxsZWQgd2l0aCB0aGUgY2hhbmdlXG5cdCogQHJldHVybnMgYSBkaXNwb3NlclxuXHQqL1xuXHRjb25zdCBvblJlbW90ZUNoYW5nZSA9ICh0YXJnZXQsIGxpc3RlbmVyKSA9PiB7XG5cdFx0aWYgKCF0YXJnZXQgfHwgdHlwZW9mIHRhcmdldCAhPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgbGlzdGVuZXIgIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuICgpID0+IHt9O1xuXHRcdGxldCBsaXN0ZW5lcnMgPSByZW1vdGVDaGFuZ2VMaXN0ZW5lcnMuZ2V0KHRhcmdldCk7XG5cdFx0aWYgKCFsaXN0ZW5lcnMpIHtcblx0XHRcdGxpc3RlbmVycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7XG5cdFx0XHRyZW1vdGVDaGFuZ2VMaXN0ZW5lcnMuc2V0KHRhcmdldCwgbGlzdGVuZXJzKTtcblx0XHR9XG5cdFx0bGlzdGVuZXJzLmFkZChsaXN0ZW5lcik7XG5cdFx0cmV0dXJuICgpID0+IHtcblx0XHRcdGxpc3RlbmVycz8uZGVsZXRlKGxpc3RlbmVyKTtcblx0XHRcdGlmIChsaXN0ZW5lcnMgJiYgbGlzdGVuZXJzLnNpemUgPT09IDApIHJlbW90ZUNoYW5nZUxpc3RlbmVycy5kZWxldGUodGFyZ2V0KTtcblx0XHR9O1xuXHR9O1xuXHQvKipcblx0KiBFbWl0IGEgcmVtb3RlIGNoYW5nZSBvbiBhbiBvYnNlcnZlZCB0YXJnZXQuXG5cdCpcblx0KiBXSFk6IGEgcmVtb3RlIHdyaXRlIG11c3Qgd2FrZSB0aGUgbG9jYWwgcmVhY3Rpdml0eS4gVGhpcyBpcyB0aGUgZXhwbGljaXRcblx0KiBjb3VudGVycGFydCBvZiB7QGxpbmsgbm90aWZ5UmVtb3RlQ2hhbmdlfSDigJQgdGhlIGxvY2FsIHNpZGUgbGlzdGVucywgdGhlXG5cdCogcmVtb3RlIHNpZGUgbm90aWZpZXMuXG5cdCpcblx0KiBUd28gY2hhbm5lbHMgYXJlIHdva2VuOlxuXHQqIC0gdGhlIGV4cGxpY2l0IGBvblJlbW90ZUNoYW5nZWAgbGlzdGVuZXJzLCBhbmRcblx0KiAtIHRoZSBgQGZlc3QtbGliL29iamVjdGAgcmVhY3Rpdml0eSBvZiB0aGUgdGFyZ2V0LCB3aGVuIGl0IGlzIGFuXG5cdCogICBvYnNlcnZhYmxlLiBUaGUgdHJpZ2dlciBpcyBlbWl0dGVkIHRocm91Z2ggdGhlIHRhcmdldCdzIG93biByZWdpc3RyeVxuXHQqICAgKGBTeW1ib2wuZm9yKFwiQHJlZ2lzdHJ5XCIpYCkgd2l0aCB0aGUgYHJlbW90ZWAgdHJpZ2dlciBuYW1lLCBzb1xuXHQqICAgYGFmZmVjdGVkKHRhcmdldCwgY2IpYCBpbiBvYmplY3QudHMgc2VlcyB0aGUgY2hhbmdlLlxuXHQqXG5cdCogSU5WQVJJQU5UOiBuZXZlciB0aHJvd3Mg4oCUIGEgZmFpbGVkIG5vdGlmaWNhdGlvbiBtdXN0IG5vdCBicmVhayB0aGUgcmVtb3RlXG5cdCogY2FsbCB0aGF0IHByb2R1Y2VkIGl0LlxuXHQqL1xuXHRjb25zdCBub3RpZnlSZW1vdGVDaGFuZ2UgPSAodGFyZ2V0LCBwcm9wLCBvbGRWYWx1ZSwgbmV3VmFsdWUsIG1ldGEpID0+IHtcblx0XHRpZiAoIXRhcmdldCB8fCB0eXBlb2YgdGFyZ2V0ICE9PSBcIm9iamVjdFwiKSByZXR1cm47XG5cdFx0Y29uc3QgY2hhbmdlID0ge1xuXHRcdFx0cHJvcCxcblx0XHRcdG9sZFZhbHVlLFxuXHRcdFx0bmV3VmFsdWUsXG5cdFx0XHRjaGFubmVsOiBtZXRhPy5jaGFubmVsLFxuXHRcdFx0c2VuZGVyOiBtZXRhPy5zZW5kZXJcblx0XHR9O1xuXHRcdHRyaWdnZXJSZWFjdGl2ZSh0YXJnZXQsIGNoYW5nZSk7XG5cdFx0Y29uc3QgbGlzdGVuZXJzID0gcmVtb3RlQ2hhbmdlTGlzdGVuZXJzLmdldCh0YXJnZXQpO1xuXHRcdGlmICghbGlzdGVuZXJzPy5zaXplKSByZXR1cm47XG5cdFx0Zm9yIChjb25zdCBsaXN0ZW5lciBvZiBbLi4ubGlzdGVuZXJzXSkgdHJ5IHtcblx0XHRcdGxpc3RlbmVyKGNoYW5nZSk7XG5cdFx0fSBjYXRjaCB7fVxuXHR9O1xuXHQvKipcblx0KiBXYWtlIHRoZSBgQGZlc3QtbGliL29iamVjdGAgcmVhY3Rpdml0eSBvZiBhIHRhcmdldCBhZnRlciBhIHJlbW90ZSB3cml0ZS5cblx0KlxuXHQqIFdIWTogb2JqZWN0LnRzIGtlZXBzIGl0cyBwZXItdGFyZ2V0IHJlZ2lzdHJ5IHVuZGVyIGBTeW1ib2wuZm9yKFwiQHJlZ2lzdHJ5XCIpYFxuXHQqIGFuZCB0aGUgdHJpZ2dlciBtZXRob2QgYHRyaWdnZXIobmFtZSwgdmFsdWUsIG9sZFZhbHVlLCBvcClgIG9uIGl0LiBUaGVcblx0KiByZWdpc3RyeSBpcyByZWFjaGVkIFdJVEhPVVQgaW1wb3J0aW5nIG9iamVjdC50cyDigJQgdGhlIHN5bWJvbCBpcyB0aGVcblx0KiBwcm90b2NvbC5cblx0KiBJTlZBUklBTlQ6IHRoZSBgcmVtb3RlYCB0cmlnZ2VyIG5hbWUgaXMgdXNlZCBzbyBhIHN1YnNjcmliZXIgY2FuIGZpbHRlclxuXHQqIHJlbW90ZSB3cml0ZXMgZnJvbSBsb2NhbCBvbmVzLlxuXHQqL1xuXHRjb25zdCB0cmlnZ2VyUmVhY3RpdmUgPSAodGFyZ2V0LCBjaGFuZ2UpID0+IHtcblx0XHR0cnkge1xuXHRcdFx0Y29uc3QgcmVnaXN0cnkgPSB0YXJnZXQ/LltSRUdJU1RSWV9IT09LXTtcblx0XHRcdGlmICghcmVnaXN0cnkgfHwgdHlwZW9mIHJlZ2lzdHJ5LnRyaWdnZXIgIT09IFwiZnVuY3Rpb25cIikgcmV0dXJuO1xuXHRcdFx0cmVnaXN0cnkudHJpZ2dlcihjaGFuZ2UucHJvcCwgY2hhbmdlLm5ld1ZhbHVlLCBjaGFuZ2Uub2xkVmFsdWUsIFJFTU9URV9UUklHR0VSKTtcblx0XHR9IGNhdGNoIHt9XG5cdH07XG5cdGNvbnN0IHJlbW90ZUJpbmRpbmdzU3ltYm9sID0gU3ltYm9sLmZvcihcInVuaWZvcm0ucmVtb3RlQmluZGluZ3NcIik7XG5cdGNvbnN0IHJlbW90ZUJpbmRpbmdzID0gZ2xvYmFsVGhpc1tyZW1vdGVCaW5kaW5nc1N5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHQvKipcblx0KiBCaW5kIGEgbG9jYWwgb2JqZWN0J3MgcHJvcGVydGllcyB0byBhIHJlbW90ZSBjb250ZXh0IOKAlCB0d28td2F5LlxuXHQqXG5cdCogV0hZOiBhIHJlbW90ZSBgc2V0YCB3YWtlcyB0aGUgbG9jYWwgcmVhY3Rpdml0eSAoc2VlXG5cdCoge0BsaW5rIG5vdGlmeVJlbW90ZUNoYW5nZX0pLiBUaGUgb3Bwb3NpdGUgZGlyZWN0aW9uIOKAlCBhIExPQ0FMIGNoYW5nZSBtdXN0XG5cdCogcmVhY2ggdGhlIHJlbW90ZSDigJQgbmVlZHMgYSB0cmFuc3BvcnQuIFRoaXMgYmluZGluZyBwcm92aWRlcyBpdDogbG9jYWxcblx0KiBjaGFuZ2VzIGFyZSBzZW50IHRvIHRoZSByZW1vdGUsIGFuZCB0aGUgcmVtb3RlJ3MgY2hhbmdlcyBhcmUgYXBwbGllZCBoZXJlLlxuXHQqXG5cdCogSU5WQVJJQU5UOlxuXHQqIC0gdGhlIGxvY2FsIHZhbHVlIGlzIHRoZSBzb3VyY2Ugb2YgdHJ1dGggZm9yIExPQ0FMIGNoYW5nZXMgKHRoZSByZW1vdGUgaXNcblx0KiAgIHRvbGQsIG5vdCBhc2tlZCksXG5cdCogLSBhIGNoYW5nZSB0aGF0IEFSUklWRUQgZnJvbSB0aGUgcmVtb3RlIGlzIG5vdCBzZW50IGJhY2sgKG5vIGVjaG8gbG9vcCksXG5cdCogLSB0aGUgcG9sbGluZyBpbnRlcnZhbCBpcyBhIGZhbGxiYWNrIOKAlCBhbiBvYnNlcnZhYmxlIHRhcmdldCBpcyB3YXRjaGVkXG5cdCogICB0aHJvdWdoIGl0cyBvd24gdHJpZ2dlciBpbnN0ZWFkLlxuXHQqXG5cdCogQHBhcmFtIHRhcmdldCAtIHRoZSBsb2NhbCBvYmplY3QgdG8gbWlycm9yXG5cdCogQHBhcmFtIHRyYW5zcG9ydCAtIGhvdyB0byByZWFjaCB0aGUgcmVtb3RlIGNvbnRleHRcblx0KiBAcGFyYW0gb3B0aW9ucyAtIHJlbW90ZSBjaGFubmVsICsgdGhlIHByb3BlcnRpZXMgdG8gbWlycm9yXG5cdCovXG5cdGNvbnN0IGJpbmRSZW1vdGVDaGFuZ2VzID0gKHRhcmdldCwgdHJhbnNwb3J0LCBvcHRpb25zKSA9PiB7XG5cdFx0aWYgKCF0YXJnZXQgfHwgdHlwZW9mIHRhcmdldCAhPT0gXCJvYmplY3RcIiB8fCAhdHJhbnNwb3J0IHx8IHR5cGVvZiB0cmFuc3BvcnQuc2VuZCAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gKCkgPT4ge307XG5cdFx0Y29uc3QgcHJvcHMgPSBvcHRpb25zLnByb3BzPy5sZW5ndGggPyBbLi4ub3B0aW9ucy5wcm9wc10gOiBPYmplY3Qua2V5cyh0YXJnZXQpLmZpbHRlcigoa2V5KSA9PiB0eXBlb2YgdGFyZ2V0W2tleV0gIT09IFwiZnVuY3Rpb25cIik7XG5cdFx0Y29uc3QgdmFsdWVzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRmb3IgKGNvbnN0IHByb3Agb2YgcHJvcHMpIHZhbHVlcy5zZXQocHJvcCwgdGFyZ2V0W3Byb3BdKTtcblx0XHRsZXQgYXBwbHlpbmdSZW1vdGUgPSBmYWxzZTtcblx0XHRjb25zdCBhcHBseVJlbW90ZSA9IChjaGFuZ2UpID0+IHtcblx0XHRcdGlmICghcHJvcHMuaW5jbHVkZXMoY2hhbmdlLnByb3ApKSByZXR1cm47XG5cdFx0XHRhcHBseWluZ1JlbW90ZSA9IHRydWU7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHR0YXJnZXRbY2hhbmdlLnByb3BdID0gY2hhbmdlLm5ld1ZhbHVlO1xuXHRcdFx0XHR2YWx1ZXMuc2V0KGNoYW5nZS5wcm9wLCBjaGFuZ2UubmV3VmFsdWUpO1xuXHRcdFx0fSBjYXRjaCB7fSBmaW5hbGx5IHtcblx0XHRcdFx0YXBwbHlpbmdSZW1vdGUgPSBmYWxzZTtcblx0XHRcdH1cblx0XHR9O1xuXHRcdGNvbnN0IG9mZlJlbW90ZSA9IG9uUmVtb3RlQ2hhbmdlKHRhcmdldCwgYXBwbHlSZW1vdGUpO1xuXHRcdGNvbnN0IHB1c2hMb2NhbCA9ICgpID0+IHtcblx0XHRcdGlmIChhcHBseWluZ1JlbW90ZSkgcmV0dXJuO1xuXHRcdFx0Zm9yIChjb25zdCBwcm9wIG9mIHByb3BzKSB7XG5cdFx0XHRcdGNvbnN0IG5leHQgPSB0YXJnZXRbcHJvcF07XG5cdFx0XHRcdGNvbnN0IHByZXZpb3VzID0gdmFsdWVzLmdldChwcm9wKTtcblx0XHRcdFx0aWYgKE9iamVjdC5pcyhuZXh0LCBwcmV2aW91cykpIGNvbnRpbnVlO1xuXHRcdFx0XHR2YWx1ZXMuc2V0KHByb3AsIG5leHQpO1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdHRyYW5zcG9ydC5zZW5kKHtcblx0XHRcdFx0XHRcdHByb3AsXG5cdFx0XHRcdFx0XHRvbGRWYWx1ZTogcHJldmlvdXMsXG5cdFx0XHRcdFx0XHRuZXdWYWx1ZTogbmV4dCxcblx0XHRcdFx0XHRcdGNoYW5uZWw6IG9wdGlvbnMucmVtb3RlQ2hhbm5lbFxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHR9XG5cdFx0fTtcblx0XHRjb25zdCBpbnRlcnZhbE1zID0gb3B0aW9ucy5pbnRlcnZhbCA/PyA1MDtcblx0XHRjb25zdCB0aW1lciA9IHNldEludGVydmFsKHB1c2hMb2NhbCwgaW50ZXJ2YWxNcyk7XG5cdFx0dGltZXI/LnVucmVmPy4oKTtcblx0XHRjb25zdCBiaW5kaW5nID0ge1xuXHRcdFx0dHJhbnNwb3J0LFxuXHRcdFx0cmVtb3RlQ2hhbm5lbDogb3B0aW9ucy5yZW1vdGVDaGFubmVsLFxuXHRcdFx0cHJvcHMsXG5cdFx0XHR2YWx1ZXMsXG5cdFx0XHRkaXNwb3NlOiAoKSA9PiB7XG5cdFx0XHRcdGNsZWFySW50ZXJ2YWwodGltZXIpO1xuXHRcdFx0XHRvZmZSZW1vdGUoKTtcblx0XHRcdH1cblx0XHR9O1xuXHRcdGxldCBiaW5kaW5ncyA9IHJlbW90ZUJpbmRpbmdzLmdldCh0YXJnZXQpO1xuXHRcdGlmICghYmluZGluZ3MpIHtcblx0XHRcdGJpbmRpbmdzID0gW107XG5cdFx0XHRyZW1vdGVCaW5kaW5ncy5zZXQodGFyZ2V0LCBiaW5kaW5ncyk7XG5cdFx0fVxuXHRcdGJpbmRpbmdzLnB1c2goYmluZGluZyk7XG5cdFx0cmV0dXJuICgpID0+IHtcblx0XHRcdGJpbmRpbmcuZGlzcG9zZSgpO1xuXHRcdFx0Y29uc3QgbGlzdCA9IHJlbW90ZUJpbmRpbmdzLmdldCh0YXJnZXQpO1xuXHRcdFx0aWYgKGxpc3QpIHtcblx0XHRcdFx0Y29uc3QgaW5kZXggPSBsaXN0LmluZGV4T2YoYmluZGluZyk7XG5cdFx0XHRcdGlmIChpbmRleCA+PSAwKSBsaXN0LnNwbGljZShpbmRleCwgMSk7XG5cdFx0XHRcdGlmIChsaXN0Lmxlbmd0aCA9PT0gMCkgcmVtb3RlQmluZGluZ3MuZGVsZXRlKHRhcmdldCk7XG5cdFx0XHR9XG5cdFx0fTtcblx0fTtcblx0LyoqXG5cdCogQXBwbHkgYSBjaGFuZ2UgdGhhdCBhcnJpdmVkIGZyb20gYSByZW1vdGUgY29udGV4dCB0byBhIGJvdW5kIGxvY2FsIHRhcmdldC5cblx0KlxuXHQqIFdIWTogdGhlIHJlbW90ZSBzaWRlIHNlbmRzIHRoZSBjaGFuZ2UgYXMgYW4gYGV2ZW50YCBtZXNzYWdlLiBUaGUgcmVjZWl2aW5nXG5cdCogY29udGV4dCBhcHBsaWVzIGl0IGxvY2FsbHkgKHRocm91Z2ggdGhlIHJlYWN0aXZlIHN1cmZhY2UpIGFuZCBkb2VzIE5PVCBzZW5kXG5cdCogaXQgYmFjayDigJQgdGhlIGJpbmRpbmcncyBlY2hvIGd1YXJkIGhhbmRsZXMgdGhhdC5cblx0Ki9cblx0Y29uc3QgYXBwbHlSZW1vdGVDaGFuZ2UgPSAodGFyZ2V0LCBjaGFuZ2UpID0+IHtcblx0XHRpZiAoIXRhcmdldCB8fCB0eXBlb2YgdGFyZ2V0ICE9PSBcIm9iamVjdFwiKSByZXR1cm47XG5cdFx0bm90aWZ5UmVtb3RlQ2hhbmdlKHRhcmdldCwgY2hhbmdlLnByb3AsIGNoYW5nZS5vbGRWYWx1ZSwgY2hhbmdlLm5ld1ZhbHVlLCB7XG5cdFx0XHRjaGFubmVsOiBjaGFuZ2UuY2hhbm5lbCxcblx0XHRcdHNlbmRlcjogY2hhbmdlLnNlbmRlclxuXHRcdH0pO1xuXHR9O1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L29ic2VydmFibGUvT2JzZXJ2YWJsZS50c1xuXHR2YXIgQmFzZVN1YnNjcmlwdGlvbiA9IGNsYXNzIHtcblx0XHRfdW5zdWJzY3JpYmU7XG5cdFx0X2Nsb3NlZCA9IGZhbHNlO1xuXHRcdGNvbnN0cnVjdG9yKF91bnN1YnNjcmliZSkge1xuXHRcdFx0dGhpcy5fdW5zdWJzY3JpYmUgPSBfdW5zdWJzY3JpYmU7XG5cdFx0fVxuXHRcdGdldCBjbG9zZWQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2xvc2VkO1xuXHRcdH1cblx0XHR1bnN1YnNjcmliZSgpIHtcblx0XHRcdGlmICghdGhpcy5fY2xvc2VkKSB7XG5cdFx0XHRcdHRoaXMuX2Nsb3NlZCA9IHRydWU7XG5cdFx0XHRcdHRoaXMuX3Vuc3Vic2NyaWJlKCk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBDb3JlIE9ic2VydmFibGUgd2l0aCBwcm9kdWNlciBmdW5jdGlvblxuXHQqL1xuXHR2YXIgT2JzZXJ2YWJsZSA9IGNsYXNzIHtcblx0XHRfcHJvZHVjZXI7XG5cdFx0Y29uc3RydWN0b3IoX3Byb2R1Y2VyKSB7XG5cdFx0XHR0aGlzLl9wcm9kdWNlciA9IF9wcm9kdWNlcjtcblx0XHRcdG1ha2VSZWFjdGl2ZSh0aGlzLCBcInVuaWZvcm1cIik7XG5cdFx0fVxuXHRcdHN1YnNjcmliZShvYnNlcnZlck9yTmV4dCwgb3B0cykge1xuXHRcdFx0Y29uc3Qgb2JzZXJ2ZXIgPSB0eXBlb2Ygb2JzZXJ2ZXJPck5leHQgPT09IFwiZnVuY3Rpb25cIiA/IHsgbmV4dDogb2JzZXJ2ZXJPck5leHQgfSA6IG9ic2VydmVyT3JOZXh0ID8/IHt9O1xuXHRcdFx0Y29uc3QgY3RybCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcblx0XHRcdG9wdHM/LnNpZ25hbD8uYWRkRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsICgpID0+IGN0cmwuYWJvcnQoKSk7XG5cdFx0XHRsZXQgYWN0aXZlID0gdHJ1ZTtcblx0XHRcdGxldCBjbGVhbnVwO1xuXHRcdFx0Y29uc3QgZG9DbGVhbnVwID0gKCkgPT4ge1xuXHRcdFx0XHRhY3RpdmUgPSBmYWxzZTtcblx0XHRcdFx0Y3RybC5hYm9ydCgpO1xuXHRcdFx0XHRjbGVhbnVwPy4oKTtcblx0XHRcdH07XG5cdFx0XHRjb25zdCBzdWJzY3JpYmVyID0ge1xuXHRcdFx0XHRuZXh0OiAodikgPT4gYWN0aXZlICYmIG9ic2VydmVyLm5leHQ/Lih2KSxcblx0XHRcdFx0ZXJyb3I6IChlKSA9PiB7XG5cdFx0XHRcdFx0aWYgKGFjdGl2ZSkge1xuXHRcdFx0XHRcdFx0b2JzZXJ2ZXIuZXJyb3I/LihlKTtcblx0XHRcdFx0XHRcdGRvQ2xlYW51cCgpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSxcblx0XHRcdFx0Y29tcGxldGU6ICgpID0+IHtcblx0XHRcdFx0XHRpZiAoYWN0aXZlKSB7XG5cdFx0XHRcdFx0XHRvYnNlcnZlci5jb21wbGV0ZT8uKCk7XG5cdFx0XHRcdFx0XHRkb0NsZWFudXAoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0sXG5cdFx0XHRcdHNpZ25hbDogY3RybC5zaWduYWwsXG5cdFx0XHRcdGdldCBhY3RpdmUoKSB7XG5cdFx0XHRcdFx0cmV0dXJuIGFjdGl2ZSAmJiAhY3RybC5zaWduYWwuYWJvcnRlZDtcblx0XHRcdFx0fVxuXHRcdFx0fTtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGNsZWFudXAgPSB0aGlzLl9wcm9kdWNlcihzdWJzY3JpYmVyKTtcblx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0c3Vic2NyaWJlci5lcnJvcihlKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBuZXcgQmFzZVN1YnNjcmlwdGlvbihkb0NsZWFudXApO1xuXHRcdH1cblx0XHRwaXBlKC4uLm9wcykge1xuXHRcdFx0cmV0dXJuIG9wcy5yZWR1Y2UoKHMsIG9wKSA9PiBvcChzKSwgdGhpcyk7XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBTdWJqZWN0IC0gT2JzZXJ2YWJsZSB0aGF0IGNhbiBiZSBwdXNoZWQgdG9cblx0Ki9cblx0dmFyIENoYW5uZWxTdWJqZWN0ID0gY2xhc3Mge1xuXHRcdF9zdWJzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKTtcblx0XHRfYnVmZmVyID0gW107XG5cdFx0X21heEJ1ZmZlcjtcblx0XHRfcmVwbGF5O1xuXHRcdGNvbnN0cnVjdG9yKG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0dGhpcy5fbWF4QnVmZmVyID0gb3B0aW9ucy5idWZmZXJTaXplID8/IDA7XG5cdFx0XHR0aGlzLl9yZXBsYXkgPSBvcHRpb25zLnJlcGxheU9uU3Vic2NyaWJlID8/IGZhbHNlO1xuXHRcdFx0bWFrZVJlYWN0aXZlKHRoaXMsIFwidW5pZm9ybS1zdWJqZWN0XCIpO1xuXHRcdH1cblx0XHRuZXh0KHZhbHVlKSB7XG5cdFx0XHRpZiAodGhpcy5fbWF4QnVmZmVyID4gMCkge1xuXHRcdFx0XHR0aGlzLl9idWZmZXIucHVzaCh2YWx1ZSk7XG5cdFx0XHRcdGlmICh0aGlzLl9idWZmZXIubGVuZ3RoID4gdGhpcy5fbWF4QnVmZmVyKSB0aGlzLl9idWZmZXIuc2hpZnQoKTtcblx0XHRcdH1cblx0XHRcdGZvciAoY29uc3QgcyBvZiB0aGlzLl9zdWJzKSB0cnkge1xuXHRcdFx0XHRzLm5leHQ/Lih2YWx1ZSk7XG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdHMuZXJyb3I/LihlKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0ZXJyb3IoZXJyKSB7XG5cdFx0XHRmb3IgKGNvbnN0IHMgb2YgdGhpcy5fc3Vicykgcy5lcnJvcj8uKGVycik7XG5cdFx0fVxuXHRcdGNvbXBsZXRlKCkge1xuXHRcdFx0Zm9yIChjb25zdCBzIG9mIHRoaXMuX3N1YnMpIHMuY29tcGxldGU/LigpO1xuXHRcdFx0dGhpcy5fc3Vicy5jbGVhcigpO1xuXHRcdH1cblx0XHRzdWJzY3JpYmUob2JzZXJ2ZXJPck5leHQpIHtcblx0XHRcdGNvbnN0IG9icyA9IHR5cGVvZiBvYnNlcnZlck9yTmV4dCA9PT0gXCJmdW5jdGlvblwiID8geyBuZXh0OiBvYnNlcnZlck9yTmV4dCB9IDogb2JzZXJ2ZXJPck5leHQ7XG5cdFx0XHR0aGlzLl9zdWJzLmFkZChvYnMpO1xuXHRcdFx0aWYgKHRoaXMuX3JlcGxheSkgZm9yIChjb25zdCB2IG9mIHRoaXMuX2J1ZmZlcikgdHJ5IHtcblx0XHRcdFx0b2JzLm5leHQ/Lih2KTtcblx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0b2JzLmVycm9yPy4oZSk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbmV3IEJhc2VTdWJzY3JpcHRpb24oKCkgPT4ge1xuXHRcdFx0XHR0aGlzLl9zdWJzLmRlbGV0ZShvYnMpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGdldFZhbHVlKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2J1ZmZlci5hdCgtMSk7XG5cdFx0fVxuXHRcdGdldEJ1ZmZlcigpIHtcblx0XHRcdHJldHVybiBbLi4udGhpcy5fYnVmZmVyXTtcblx0XHR9XG5cdFx0Z2V0IHN1YnNjcmliZXJDb3VudCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9zdWJzLnNpemU7XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBmaWx0ZXIgPSAocHJlZCkgPT4gKHNyYykgPT4gbmV3IE9ic2VydmFibGUoKHN1YikgPT4ge1xuXHRcdGNvbnN0IHMgPSBzcmMuc3Vic2NyaWJlKHtcblx0XHRcdG5leHQ6ICh2KSA9PiBwcmVkKHYpICYmIHN1Yi5uZXh0KHYpLFxuXHRcdFx0ZXJyb3I6IChlKSA9PiBzdWIuZXJyb3IoZSksXG5cdFx0XHRjb21wbGV0ZTogKCkgPT4gc3ViLmNvbXBsZXRlKClcblx0XHR9KTtcblx0XHRyZXR1cm4gKCkgPT4gcy51bnN1YnNjcmliZSgpO1xuXHR9KTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9wcm94eS9JbnZva2VyLnRzXG5cdGZ1bmN0aW9uIGRldGVjdENvbnRleHRUeXBlKCkge1xuXHRcdGlmICh0eXBlb2YgZ2xvYmFsVGhpcy5EZW5vICE9PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gXCJkZW5vXCI7XG5cdFx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzLnByb2Nlc3MgIT09IFwidW5kZWZpbmVkXCIgJiYgZ2xvYmFsVGhpcy5wcm9jZXNzPy52ZXJzaW9ucz8ubm9kZSkgcmV0dXJuIFwibm9kZVwiO1xuXHRcdGNvbnN0IHNlcnZpY2VXb3JrZXJTY29wZSA9IGdsb2JhbFRoaXMuU2VydmljZVdvcmtlckdsb2JhbFNjb3BlO1xuXHRcdGNvbnN0IHNoYXJlZFdvcmtlclNjb3BlID0gZ2xvYmFsVGhpcy5TaGFyZWRXb3JrZXJHbG9iYWxTY29wZTtcblx0XHRjb25zdCBkZWRpY2F0ZWRXb3JrZXJTY29wZSA9IGdsb2JhbFRoaXMuRGVkaWNhdGVkV29ya2VyR2xvYmFsU2NvcGU7XG5cdFx0Y29uc3Qgc2VsZkdsb2JhbCA9IGdsb2JhbFRoaXMuc2VsZjtcblx0XHRpZiAoc2VydmljZVdvcmtlclNjb3BlICYmIHNlbGZHbG9iYWwgaW5zdGFuY2VvZiBzZXJ2aWNlV29ya2VyU2NvcGUpIHJldHVybiBcInNlcnZpY2Utd29ya2VyXCI7XG5cdFx0aWYgKHNoYXJlZFdvcmtlclNjb3BlICYmIHNlbGZHbG9iYWwgaW5zdGFuY2VvZiBzaGFyZWRXb3JrZXJTY29wZSkgcmV0dXJuIFwic2hhcmVkLXdvcmtlclwiO1xuXHRcdGlmIChkZWRpY2F0ZWRXb3JrZXJTY29wZSAmJiBzZWxmR2xvYmFsIGluc3RhbmNlb2YgZGVkaWNhdGVkV29ya2VyU2NvcGUpIHJldHVybiBcIndvcmtlclwiO1xuXHRcdGlmICh0eXBlb2YgY2hyb21lICE9PSBcInVuZGVmaW5lZFwiICYmIGNocm9tZS5ydW50aW1lPy5pZCkge1xuXHRcdFx0aWYgKHR5cGVvZiBjaHJvbWUucnVudGltZS5nZXRCYWNrZ3JvdW5kUGFnZSA9PT0gXCJmdW5jdGlvblwiIHx8IChjaHJvbWUucnVudGltZS5nZXRNYW5pZmVzdD8uKCk/LmJhY2tncm91bmQpPy5zZXJ2aWNlX3dvcmtlcikgcmV0dXJuIFwiY2hyb21lLWJhY2tncm91bmRcIjtcblx0XHRcdGlmICh0eXBlb2YgY2hyb21lLmRldnRvb2xzICE9PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gXCJjaHJvbWUtZGV2dG9vbHNcIjtcblx0XHRcdGlmICh0eXBlb2YgZG9jdW1lbnQgIT09IFwidW5kZWZpbmVkXCIgJiYgZ2xvYmFsVGhpcz8ubG9jYXRpb24/LnByb3RvY29sID09PSBcImNocm9tZS1leHRlbnNpb246XCIpIHtcblx0XHRcdFx0aWYgKChjaHJvbWUuZXh0ZW5zaW9uPy5nZXRWaWV3cz8uKHsgdHlwZTogXCJwb3B1cFwiIH0pID8/IFtdKS5pbmNsdWRlcyhnbG9iYWxUaGlzKSkgcmV0dXJuIFwiY2hyb21lLXBvcHVwXCI7XG5cdFx0XHR9XG5cdFx0XHRpZiAodHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiICYmIGdsb2JhbFRoaXM/LmxvY2F0aW9uPy5wcm90b2NvbCAhPT0gXCJjaHJvbWUtZXh0ZW5zaW9uOlwiKSByZXR1cm4gXCJjaHJvbWUtY29udGVudFwiO1xuXHRcdH1cblx0XHRpZiAodHlwZW9mIGdsb2JhbFRoaXMgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gXCJ3aW5kb3dcIjtcblx0XHRyZXR1cm4gXCJ1bmtub3duXCI7XG5cdH1cblx0ZnVuY3Rpb24gZGV0ZWN0VHJhbnNwb3J0VHlwZShzb3VyY2UpIHtcblx0XHRpZiAodHlwZW9mIFJUQ0RhdGFDaGFubmVsICE9PSBcInVuZGVmaW5lZFwiICYmIHNvdXJjZSBpbnN0YW5jZW9mIFJUQ0RhdGFDaGFubmVsKSByZXR1cm4gXCJydGMtZGF0YVwiO1xuXHRcdGNvbnN0IGRldGVjdGVkID0gZGV0ZWN0VHJhbnNwb3J0VHlwZSQxKHNvdXJjZSk7XG5cdFx0aWYgKGRldGVjdGVkICYmIGRldGVjdGVkICE9PSBcImludGVybmFsXCIpIHJldHVybiBkZXRlY3RlZDtcblx0XHRpZiAoc291cmNlID09PSBnbG9iYWxUaGlzLnNlbGYgfHwgc291cmNlID09PSBnbG9iYWxUaGlzIHx8IHNvdXJjZSA9PT0gXCJzZWxmXCIpIHJldHVybiBcInNlbGZcIjtcblx0XHRyZXR1cm4gXCJpbnRlcm5hbFwiO1xuXHR9XG5cdGZ1bmN0aW9uIGRldGVjdEluY29taW5nQ29udGV4dFR5cGUoZGF0YSkge1xuXHRcdGlmICghZGF0YSkgcmV0dXJuIFwidW5rbm93blwiO1xuXHRcdGlmIChkYXRhLmNvbnRleHRUeXBlKSByZXR1cm4gZGF0YS5jb250ZXh0VHlwZTtcblx0XHRjb25zdCBzZW5kZXIgPSBkYXRhLnNlbmRlciA/PyBcIlwiO1xuXHRcdGlmIChzZW5kZXIuaW5jbHVkZXMoXCJ3b3JrZXJcIikpIHJldHVybiBcIndvcmtlclwiO1xuXHRcdGlmIChzZW5kZXIuaW5jbHVkZXMoXCJzd1wiKSB8fCBzZW5kZXIuaW5jbHVkZXMoXCJzZXJ2aWNlXCIpKSByZXR1cm4gXCJzZXJ2aWNlLXdvcmtlclwiO1xuXHRcdGlmIChzZW5kZXIuaW5jbHVkZXMoXCJjaHJvbWVcIikgfHwgc2VuZGVyLmluY2x1ZGVzKFwiY3J4XCIpKSByZXR1cm4gXCJjaHJvbWUtY29udGVudFwiO1xuXHRcdGlmIChzZW5kZXIuaW5jbHVkZXMoXCJiYWNrZ3JvdW5kXCIpKSByZXR1cm4gXCJjaHJvbWUtYmFja2dyb3VuZFwiO1xuXHRcdHJldHVybiBcInVua25vd25cIjtcblx0fVxuXHRjb25zdCBEZWZhdWx0UmVmbGVjdCA9IHtcblx0XHRnZXQ6ICh0YXJnZXQsIHByb3ApID0+IFJlZmxlY3QuZ2V0KHRhcmdldCwgcHJvcCksXG5cdFx0c2V0OiAodGFyZ2V0LCBwcm9wLCB2YWx1ZSkgPT4gUmVmbGVjdC5zZXQodGFyZ2V0LCBwcm9wLCB2YWx1ZSksXG5cdFx0aGFzOiAodGFyZ2V0LCBwcm9wKSA9PiBSZWZsZWN0Lmhhcyh0YXJnZXQsIHByb3ApLFxuXHRcdGFwcGx5OiAodGFyZ2V0LCB0aGlzQXJnLCBhcmdzKSA9PiBSZWZsZWN0LmFwcGx5KHRhcmdldCwgdGhpc0FyZywgYXJncyksXG5cdFx0Y29uc3RydWN0OiAodGFyZ2V0LCBhcmdzKSA9PiBSZWZsZWN0LmNvbnN0cnVjdCh0YXJnZXQsIGFyZ3MpLFxuXHRcdGRlbGV0ZVByb3BlcnR5OiAodGFyZ2V0LCBwcm9wKSA9PiBSZWZsZWN0LmRlbGV0ZVByb3BlcnR5KHRhcmdldCwgcHJvcCksXG5cdFx0b3duS2V5czogKHRhcmdldCkgPT4gUmVmbGVjdC5vd25LZXlzKHRhcmdldCksXG5cdFx0Z2V0T3duUHJvcGVydHlEZXNjcmlwdG9yOiAodGFyZ2V0LCBwcm9wKSA9PiBSZWZsZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcih0YXJnZXQsIHByb3ApLFxuXHRcdGdldFByb3RvdHlwZU9mOiAodGFyZ2V0KSA9PiBSZWZsZWN0LmdldFByb3RvdHlwZU9mKHRhcmdldCksXG5cdFx0c2V0UHJvdG90eXBlT2Y6ICh0YXJnZXQsIHByb3RvKSA9PiBSZWZsZWN0LnNldFByb3RvdHlwZU9mKHRhcmdldCwgcHJvdG8pLFxuXHRcdGlzRXh0ZW5zaWJsZTogKHRhcmdldCkgPT4gUmVmbGVjdC5pc0V4dGVuc2libGUodGFyZ2V0KSxcblx0XHRwcmV2ZW50RXh0ZW5zaW9uczogKHRhcmdldCkgPT4gUmVmbGVjdC5wcmV2ZW50RXh0ZW5zaW9ucyh0YXJnZXQpXG5cdH07XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL25leHQvcHJveHkvUHJveHkudHNcbi8qKlxuXHQqIFByb3h5IC0gVW5pZmllZCBSZW1vdGUgUHJveHkgQ3JlYXRpb25cblx0KlxuXHQqIFNpbmdsZSBzb3VyY2Ugb2YgdHJ1dGggZm9yIGFsbCBwcm94eS1yZWxhdGVkIGZ1bmN0aW9uYWxpdHk6XG5cdCogLSBSZW1vdGUgb2JqZWN0IHByb3hpZXMgKHRyYW5zcGFyZW50IFJQQylcblx0KiAtIERlc2NyaXB0b3ItYmFzZWQgcHJveGllc1xuXHQqIC0gVHlwZS1zYWZlIHByb3h5IGNyZWF0aW9uXG5cdCogLSBFeHBvc2UvbGlzdGVuIHBhdHRlcm5zXG5cdCovXG5cdC8qKiBTeW1ib2wgdG8gaWRlbnRpZnkgcHJveHkgb2JqZWN0cyAqL1xuXHRjb25zdCBQUk9YWV9NQVJLRVIgPSBTeW1ib2wuZm9yKFwidW5pZm9ybS5wcm94eVwiKTtcblx0LyoqIFN5bWJvbCB0byBhY2Nlc3MgcHJveHkgaW50ZXJuYWxzICovXG5cdGNvbnN0IFBST1hZX0lOVEVSTkFMUyA9IFN5bWJvbC5mb3IoXCJ1bmlmb3JtLnByb3h5LmludGVybmFsc1wiKTtcblx0LyoqXG5cdCogUmVtb3RlUHJveHlIYW5kbGVyIC0gVW5pZmllZCBwcm94eSBoYW5kbGVyIGZvciByZW1vdGUgaW52b2NhdGlvblxuXHQqXG5cdCogSGFuZGxlcyBhbGwgUmVmbGVjdCBvcGVyYXRpb25zIGFuZCBmb3J3YXJkcyB0aGVtIHRvIHRoZSBpbnZva2VyLlxuXHQqL1xuXHR2YXIgUmVtb3RlUHJveHlIYW5kbGVyID0gY2xhc3Mge1xuXHRcdF9pbnZva2VyO1xuXHRcdF9jb25maWc7XG5cdFx0X2NoaWxkQ2FjaGUgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdGNvbnN0cnVjdG9yKF9pbnZva2VyLCBjb25maWcpIHtcblx0XHRcdHRoaXMuX2ludm9rZXIgPSBfaW52b2tlcjtcblx0XHRcdHRoaXMuX2NvbmZpZyA9IHtcblx0XHRcdFx0Y2hhbm5lbDogY29uZmlnLmNoYW5uZWwsXG5cdFx0XHRcdGJhc2VQYXRoOiBjb25maWcuYmFzZVBhdGggPz8gW10sXG5cdFx0XHRcdGludm9rZXI6IF9pbnZva2VyLFxuXHRcdFx0XHRjYWNoZTogY29uZmlnLmNhY2hlID8/IHRydWUsXG5cdFx0XHRcdHRpbWVvdXQ6IGNvbmZpZy50aW1lb3V0ID8/IDNlNFxuXHRcdFx0fTtcblx0XHR9XG5cdFx0LyoqIEdldCBwcm9wZXJ0eSAtIHJldHVybnMgbmVzdGVkIHByb3h5IG9yIGludm9rZXMgR0VUICovXG5cdFx0Z2V0KHRhcmdldCwgcHJvcCwgcmVjZWl2ZXIpIHtcblx0XHRcdGNvbnN0IHByb3BTdHIgPSBTdHJpbmcocHJvcCk7XG5cdFx0XHRpZiAocHJvcCA9PT0gUFJPWFlfTUFSS0VSKSByZXR1cm4gdHJ1ZTtcblx0XHRcdGlmIChwcm9wID09PSBQUk9YWV9JTlRFUk5BTFMpIHJldHVybiB0aGlzLl9jb25maWc7XG5cdFx0XHRpZiAocHJvcCA9PT0gJHJlcXVlc3RIYW5kbGVyKSByZXR1cm4gdHJ1ZTtcblx0XHRcdGlmIChwcm9wID09PSAkZGVzY3JpcHRvcikgcmV0dXJuIHRoaXMuX2dldERlc2NyaXB0b3IoKTtcblx0XHRcdGlmIChwcm9wID09PSBcInRoZW5cIiB8fCBwcm9wID09PSBcImNhdGNoXCIgfHwgcHJvcCA9PT0gXCJmaW5hbGx5XCIpIHJldHVybiB2b2lkIDA7XG5cdFx0XHRpZiAodHlwZW9mIHByb3AgPT09IFwic3ltYm9sXCIpIHJldHVybiB2b2lkIDA7XG5cdFx0XHRpZiAocHJvcCA9PT0gXCIkcGF0aFwiKSByZXR1cm4gdGhpcy5fY29uZmlnLmJhc2VQYXRoO1xuXHRcdFx0aWYgKHByb3AgPT09IFwiJGNoYW5uZWxcIikgcmV0dXJuIHRoaXMuX2NvbmZpZy5jaGFubmVsO1xuXHRcdFx0aWYgKHByb3AgPT09IFwiJGRlc2NyaXB0b3JcIikgcmV0dXJuIHRoaXMuX2dldERlc2NyaXB0b3IoKTtcblx0XHRcdGlmIChwcm9wID09PSBcIiRpbnZva2VcIikgcmV0dXJuIHRoaXMuX2ludm9rZXI7XG5cdFx0XHRjb25zdCBjaGlsZFBhdGggPSBbLi4udGhpcy5fY29uZmlnLmJhc2VQYXRoLCBwcm9wU3RyXTtcblx0XHRcdGlmICh0aGlzLl9jb25maWcuY2FjaGUgJiYgdGhpcy5fY2hpbGRDYWNoZS5oYXMocHJvcFN0cikpIHJldHVybiB0aGlzLl9jaGlsZENhY2hlLmdldChwcm9wU3RyKTtcblx0XHRcdGNvbnN0IGNoaWxkUHJveHkgPSBjcmVhdGVSZW1vdGVQcm94eSh0aGlzLl9pbnZva2VyLCB7XG5cdFx0XHRcdC4uLnRoaXMuX2NvbmZpZyxcblx0XHRcdFx0YmFzZVBhdGg6IGNoaWxkUGF0aFxuXHRcdFx0fSk7XG5cdFx0XHRpZiAodGhpcy5fY29uZmlnLmNhY2hlKSB0aGlzLl9jaGlsZENhY2hlLnNldChwcm9wU3RyLCBjaGlsZFByb3h5KTtcblx0XHRcdHJldHVybiBjaGlsZFByb3h5O1xuXHRcdH1cblx0XHQvKiogU2V0IHByb3BlcnR5ICovXG5cdFx0c2V0KHRhcmdldCwgcHJvcCwgdmFsdWUsIHJlY2VpdmVyKSB7XG5cdFx0XHRpZiAodHlwZW9mIHByb3AgPT09IFwic3ltYm9sXCIpIHJldHVybiB0cnVlO1xuXHRcdFx0dGhpcy5faW52b2tlcihXUmVmbGVjdEFjdGlvbi5TRVQsIFsuLi50aGlzLl9jb25maWcuYmFzZVBhdGhdLCBbU3RyaW5nKHByb3ApLCB2YWx1ZV0pO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHRcdC8qKiBBcHBseSBmdW5jdGlvbiAqL1xuXHRcdGFwcGx5KHRhcmdldCwgdGhpc0FyZywgYXJncykge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2ludm9rZXIoV1JlZmxlY3RBY3Rpb24uQVBQTFksIHRoaXMuX2NvbmZpZy5iYXNlUGF0aCwgW2FyZ3NdKTtcblx0XHR9XG5cdFx0LyoqIENvbnN0cnVjdCBuZXcgaW5zdGFuY2UgKi9cblx0XHRjb25zdHJ1Y3QodGFyZ2V0LCBhcmdzLCBuZXdUYXJnZXQpIHtcblx0XHRcdHJldHVybiB0aGlzLl9pbnZva2VyKFdSZWZsZWN0QWN0aW9uLkNPTlNUUlVDVCwgdGhpcy5fY29uZmlnLmJhc2VQYXRoLCBbYXJnc10pO1xuXHRcdH1cblx0XHQvKiogQ2hlY2sgaWYgcHJvcGVydHkgZXhpc3RzICovXG5cdFx0aGFzKHRhcmdldCwgcHJvcCkge1xuXHRcdFx0aWYgKHR5cGVvZiBwcm9wID09PSBcInN5bWJvbFwiKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW52b2tlcihXUmVmbGVjdEFjdGlvbi5IQVMsIHRoaXMuX2NvbmZpZy5iYXNlUGF0aCwgW3Byb3BdKTtcblx0XHR9XG5cdFx0LyoqIERlbGV0ZSBwcm9wZXJ0eSAqL1xuXHRcdGRlbGV0ZVByb3BlcnR5KHRhcmdldCwgcHJvcCkge1xuXHRcdFx0aWYgKHR5cGVvZiBwcm9wID09PSBcInN5bWJvbFwiKSByZXR1cm4gdHJ1ZTtcblx0XHRcdHJldHVybiB0aGlzLl9pbnZva2VyKFdSZWZsZWN0QWN0aW9uLkRFTEVURV9QUk9QRVJUWSwgWy4uLnRoaXMuX2NvbmZpZy5iYXNlUGF0aCwgU3RyaW5nKHByb3ApXSwgW10pO1xuXHRcdH1cblx0XHQvKiogR2V0IG93biBrZXlzICovXG5cdFx0b3duS2V5cyh0YXJnZXQpIHtcblx0XHRcdHJldHVybiBbXTtcblx0XHR9XG5cdFx0LyoqIEdldCBwcm9wZXJ0eSBkZXNjcmlwdG9yICovXG5cdFx0Z2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHRhcmdldCwgcHJvcCkge1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0Y29uZmlndXJhYmxlOiB0cnVlLFxuXHRcdFx0XHRlbnVtZXJhYmxlOiB0cnVlLFxuXHRcdFx0XHR3cml0YWJsZTogdHJ1ZVxuXHRcdFx0fTtcblx0XHR9XG5cdFx0LyoqIEdldCBwcm90b3R5cGUgKi9cblx0XHRnZXRQcm90b3R5cGVPZih0YXJnZXQpIHtcblx0XHRcdHJldHVybiBGdW5jdGlvbi5wcm90b3R5cGU7XG5cdFx0fVxuXHRcdC8qKiBTZXQgcHJvdG90eXBlICovXG5cdFx0c2V0UHJvdG90eXBlT2YodGFyZ2V0LCBwcm90bykge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2ludm9rZXIoV1JlZmxlY3RBY3Rpb24uU0VUX1BST1RPVFlQRV9PRiwgdGhpcy5fY29uZmlnLmJhc2VQYXRoLCBbcHJvdG9dKTtcblx0XHR9XG5cdFx0LyoqIENoZWNrIGlmIGV4dGVuc2libGUgKi9cblx0XHRpc0V4dGVuc2libGUodGFyZ2V0KSB7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdFx0LyoqIFByZXZlbnQgZXh0ZW5zaW9ucyAqL1xuXHRcdHByZXZlbnRFeHRlbnNpb25zKHRhcmdldCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2ludm9rZXIoV1JlZmxlY3RBY3Rpb24uUFJFVkVOVF9FWFRFTlNJT05TLCB0aGlzLl9jb25maWcuYmFzZVBhdGgsIFtdKTtcblx0XHR9XG5cdFx0LyoqIEdldCBkZXNjcmlwdG9yIGZvciB0aGlzIHByb3h5ICovXG5cdFx0X2dldERlc2NyaXB0b3IoKSB7XG5cdFx0XHRyZXR1cm4ge1xuXHRcdFx0XHRwYXRoOiB0aGlzLl9jb25maWcuYmFzZVBhdGgsXG5cdFx0XHRcdGNoYW5uZWw6IHRoaXMuX2NvbmZpZy5jaGFubmVsLFxuXHRcdFx0XHRwcmltaXRpdmU6IGZhbHNlXG5cdFx0XHR9O1xuXHRcdH1cblx0fTtcblx0LyoqXG5cdCogQ3JlYXRlIGEgcmVtb3RlIHByb3h5IGZvciB0cmFuc3BhcmVudCBSUENcblx0KlxuXHQqIEBwYXJhbSBpbnZva2VyIC0gRnVuY3Rpb24gdG8gaW52b2tlIHJlbW90ZSBvcGVyYXRpb25zXG5cdCogQHBhcmFtIGNvbmZpZyAtIFByb3h5IGNvbmZpZ3VyYXRpb25cblx0KiBAcmV0dXJucyBQcm94eSBvYmplY3QgdGhhdCBmb3J3YXJkcyBhbGwgb3BlcmF0aW9ucyB0byByZW1vdGVcblx0KlxuXHQqIEBleGFtcGxlXG5cdCogY29uc3QgcHJveHkgPSBjcmVhdGVSZW1vdGVQcm94eShcblx0KiAgICAgKGFjdGlvbiwgcGF0aCwgYXJncykgPT4gY2hhbm5lbC5pbnZva2UodGFyZ2V0Q2hhbm5lbCwgYWN0aW9uLCBwYXRoLCBhcmdzKSxcblx0KiAgICAgeyBjaGFubmVsOiBcIndvcmtlclwiIH1cblx0KiApO1xuXHQqXG5cdCogLy8gQWxsIG9wZXJhdGlvbnMgYXJlIGZvcndhcmRlZFxuXHQqIGF3YWl0IHByb3h5Lm1hdGguYWRkKDEsIDIpO1xuXHQqIGF3YWl0IHByb3h5LnVzZXIubmFtZTtcblx0KiBwcm94eS5jb25maWcuZGVidWcgPSB0cnVlO1xuXHQqL1xuXHRmdW5jdGlvbiBjcmVhdGVSZW1vdGVQcm94eShpbnZva2VyLCBjb25maWcpIHtcblx0XHRjb25zdCBmbiA9IGZ1bmN0aW9uKCkge307XG5cdFx0Y29uc3QgaGFuZGxlciA9IG5ldyBSZW1vdGVQcm94eUhhbmRsZXIoaW52b2tlciwgY29uZmlnKTtcblx0XHRyZXR1cm4gbmV3IFByb3h5KGZuLCBoYW5kbGVyKTtcblx0fVxuXHQvKipcblx0KiBDcmVhdGUgcHJveHkgZnJvbSBkZXNjcmlwdG9yXG5cdCpcblx0KiBXcmFwcyBhIFdSZWZsZWN0RGVzY3JpcHRvciBpbnRvIGEgdXNhYmxlIHByb3h5IG9iamVjdC5cblx0KlxuXHQqIEBwYXJhbSBkZXNjcmlwdG9yIC0gUmVtb3RlIG9iamVjdCBkZXNjcmlwdG9yXG5cdCogQHBhcmFtIGludm9rZXIgLSBGdW5jdGlvbiB0byBpbnZva2UgcmVtb3RlIG9wZXJhdGlvbnNcblx0KiBAcGFyYW0gdGFyZ2V0Q2hhbm5lbCAtIE92ZXJyaWRlIGNoYW5uZWwgZnJvbSBkZXNjcmlwdG9yXG5cdCovXG5cdGZ1bmN0aW9uIHdyYXBEZXNjcmlwdG9yKGRlc2NyaXB0b3IsIGludm9rZXIsIHRhcmdldENoYW5uZWwpIHtcblx0XHRpZiAoIWRlc2NyaXB0b3IgfHwgdHlwZW9mIGRlc2NyaXB0b3IgIT09IFwib2JqZWN0XCIpIHJldHVybiBkZXNjcmlwdG9yO1xuXHRcdGlmIChkZXNjcmlwdG9yLnByaW1pdGl2ZSkgcmV0dXJuIGRlc2NyaXB0b3I7XG5cdFx0Y29uc3QgY2FjaGVkID0gZGVzY01hcC5nZXQoZGVzY3JpcHRvcik7XG5cdFx0aWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcblx0XHRjb25zdCBwcm94eSA9IGNyZWF0ZVJlbW90ZVByb3h5KGludm9rZXIsIHtcblx0XHRcdGNoYW5uZWw6IHRhcmdldENoYW5uZWwgPz8gZGVzY3JpcHRvci5jaGFubmVsID8/IFwidW5rbm93blwiLFxuXHRcdFx0YmFzZVBhdGg6IGRlc2NyaXB0b3IucGF0aCA/PyBbXVxuXHRcdH0pO1xuXHRcdGRlc2NNYXAuc2V0KGRlc2NyaXB0b3IsIHByb3h5KTtcblx0XHR3cmFwTWFwLnNldChwcm94eSwgZGVzY3JpcHRvcik7XG5cdFx0cmV0dXJuIHByb3h5O1xuXHR9XG5cdC8qKlxuXHQqIENyZWF0ZSBhbiBleHBvc2UgaGFuZGxlciBmb3IgYW4gb2JqZWN0XG5cdCpcblx0KiBVc2VzIHRoZSB1bmlmaWVkIFJlcXVlc3RIYW5kbGVyIGZvciBjb25zaXN0ZW50IGJlaGF2aW9yLlxuXHQqXG5cdCogQHBhcmFtIHRhcmdldCAtIE9iamVjdCB0byBleHBvc2Vcblx0KiBAcGFyYW0gcmVmbGVjdCAtIE9wdGlvbmFsIGN1c3RvbSBSZWZsZWN0IGltcGxlbWVudGF0aW9uXG5cdCogQHJldHVybnMgSGFuZGxlciBmdW5jdGlvbiBmb3IgaW5jb21pbmcgcmVxdWVzdHNcblx0Ki9cblx0ZnVuY3Rpb24gY3JlYXRlRXhwb3NlSGFuZGxlcih0YXJnZXQsIHJlZmxlY3QpIHtcblx0XHRyZXR1cm4gY3JlYXRlT2JqZWN0SGFuZGxlcih0YXJnZXQsIHJlZmxlY3QpO1xuXHR9XG5cdC8qKlxuXHQqIENyZWF0ZSBhIHByb3h5IGZvciByZW1vdGUgb2JqZWN0IG92ZXIgYSBzZW5kZXIgKE1lc3NhZ2VQb3J0LCBldGMuKVxuXHQqXG5cdCogQHBhcmFtIHNlbmRlciAtIE9iamVjdCB3aXRoIHJlcXVlc3QoKSBtZXRob2Rcblx0KiBAcGFyYW0gYmFzZVBhdGggLSBCYXNlIHBhdGggZm9yIHByb3BlcnR5IGFjY2Vzc1xuXHQqL1xuXHRmdW5jdGlvbiBjcmVhdGVTZW5kZXJQcm94eShzZW5kZXIsIGJhc2VQYXRoID0gW10pIHtcblx0XHRjb25zdCBpbnZva2VyID0gKGFjdGlvbiwgcGF0aCwgYXJncykgPT4ge1xuXHRcdFx0cmV0dXJuIHNlbmRlci5yZXF1ZXN0KHtcblx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHRjaGFubmVsOiBzZW5kZXIuY2hhbm5lbE5hbWUsXG5cdFx0XHRcdHNlbmRlcjogc2VuZGVyLnNlbmRlcklkID8/IFwicHJveHlcIixcblx0XHRcdFx0dHlwZTogXCJyZXF1ZXN0XCIsXG5cdFx0XHRcdHBheWxvYWQ6IHtcblx0XHRcdFx0XHRhY3Rpb24sXG5cdFx0XHRcdFx0cGF0aCxcblx0XHRcdFx0XHRhcmdzXG5cdFx0XHRcdH1cblx0XHRcdH0pO1xuXHRcdH07XG5cdFx0cmV0dXJuIGNyZWF0ZVJlbW90ZVByb3h5KGludm9rZXIsIHtcblx0XHRcdGNoYW5uZWw6IHNlbmRlci5jaGFubmVsTmFtZSxcblx0XHRcdGJhc2VQYXRoXG5cdFx0fSk7XG5cdH1cblx0LyoqIEBkZXByZWNhdGVkIFVzZSB3cmFwRGVzY3JpcHRvciAqL1xuXHRjb25zdCBtYWtlUmVxdWVzdFByb3h5ID0gd3JhcERlc2NyaXB0b3I7XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL25leHQvY2hhbm5lbC9pbnRlcm5hbC9Db25uZWN0aW9uTW9kZWwudHNcblx0ZnVuY3Rpb24gY3JlYXRlQ29ubmVjdGlvbktleShwYXJhbXMpIHtcblx0XHRyZXR1cm4gW1xuXHRcdFx0cGFyYW1zLmxvY2FsQ2hhbm5lbCxcblx0XHRcdHBhcmFtcy5yZW1vdGVDaGFubmVsLFxuXHRcdFx0cGFyYW1zLnNlbmRlcixcblx0XHRcdHBhcmFtcy50cmFuc3BvcnRUeXBlLFxuXHRcdFx0cGFyYW1zLmRpcmVjdGlvblxuXHRcdF0uam9pbihcIjo6XCIpO1xuXHR9XG5cdGZ1bmN0aW9uIHF1ZXJ5Q29ubmVjdGlvbnMoY29ubmVjdGlvbnMsIHF1ZXJ5ID0ge30pIHtcblx0XHRjb25zdCBpbmNsdWRlQ2xvc2VkID0gcXVlcnkuaW5jbHVkZUNsb3NlZCA/PyBmYWxzZTtcblx0XHRjb25zdCBkZXNpcmVkU3RhdHVzID0gcXVlcnkuc3RhdHVzID8/IChpbmNsdWRlQ2xvc2VkID8gdm9pZCAwIDogXCJhY3RpdmVcIik7XG5cdFx0cmV0dXJuIFsuLi5jb25uZWN0aW9uc10uZmlsdGVyKChjb25uZWN0aW9uKSA9PiB7XG5cdFx0XHRpZiAoZGVzaXJlZFN0YXR1cyAmJiBjb25uZWN0aW9uLnN0YXR1cyAhPT0gZGVzaXJlZFN0YXR1cykgcmV0dXJuIGZhbHNlO1xuXHRcdFx0aWYgKHF1ZXJ5LmNoYW5uZWwgJiYgY29ubmVjdGlvbi5sb2NhbENoYW5uZWwgIT09IHF1ZXJ5LmNoYW5uZWwgJiYgY29ubmVjdGlvbi5yZW1vdGVDaGFubmVsICE9PSBxdWVyeS5jaGFubmVsKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRpZiAocXVlcnkubG9jYWxDaGFubmVsICYmIGNvbm5lY3Rpb24ubG9jYWxDaGFubmVsICE9PSBxdWVyeS5sb2NhbENoYW5uZWwpIHJldHVybiBmYWxzZTtcblx0XHRcdGlmIChxdWVyeS5yZW1vdGVDaGFubmVsICYmIGNvbm5lY3Rpb24ucmVtb3RlQ2hhbm5lbCAhPT0gcXVlcnkucmVtb3RlQ2hhbm5lbCkgcmV0dXJuIGZhbHNlO1xuXHRcdFx0aWYgKHF1ZXJ5LnNlbmRlciAmJiBjb25uZWN0aW9uLnNlbmRlciAhPT0gcXVlcnkuc2VuZGVyKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRpZiAocXVlcnkudHJhbnNwb3J0VHlwZSAmJiBjb25uZWN0aW9uLnRyYW5zcG9ydFR5cGUgIT09IHF1ZXJ5LnRyYW5zcG9ydFR5cGUpIHJldHVybiBmYWxzZTtcblx0XHRcdGlmIChxdWVyeS5kaXJlY3Rpb24gJiYgY29ubmVjdGlvbi5kaXJlY3Rpb24gIT09IHF1ZXJ5LmRpcmVjdGlvbikgcmV0dXJuIGZhbHNlO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fSkuc29ydCgoYSwgYikgPT4gYi51cGRhdGVkQXQgLSBhLnVwZGF0ZWRBdCk7XG5cdH1cblx0dmFyIENvbm5lY3Rpb25SZWdpc3RyeSA9IGNsYXNzIHtcblx0XHRfY3JlYXRlSWQ7XG5cdFx0X2VtaXRFdmVudDtcblx0XHRfY29ubmVjdGlvbnMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdGNvbnN0cnVjdG9yKF9jcmVhdGVJZCwgX2VtaXRFdmVudCkge1xuXHRcdFx0dGhpcy5fY3JlYXRlSWQgPSBfY3JlYXRlSWQ7XG5cdFx0XHR0aGlzLl9lbWl0RXZlbnQgPSBfZW1pdEV2ZW50O1xuXHRcdH1cblx0XHRyZWdpc3RlcihwYXJhbXMpIHtcblx0XHRcdGNvbnN0IGtleSA9IGNyZWF0ZUNvbm5lY3Rpb25LZXkocGFyYW1zKTtcblx0XHRcdGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG5cdFx0XHRjb25zdCBleGlzdGluZyA9IHRoaXMuX2Nvbm5lY3Rpb25zLmdldChrZXkpO1xuXHRcdFx0aWYgKGV4aXN0aW5nKSB7XG5cdFx0XHRcdGV4aXN0aW5nLnVwZGF0ZWRBdCA9IG5vdztcblx0XHRcdFx0ZXhpc3Rpbmcuc3RhdHVzID0gXCJhY3RpdmVcIjtcblx0XHRcdFx0ZXhpc3RpbmcubWV0YWRhdGEgPSB7XG5cdFx0XHRcdFx0Li4uZXhpc3RpbmcubWV0YWRhdGEsXG5cdFx0XHRcdFx0Li4ucGFyYW1zLm1ldGFkYXRhXG5cdFx0XHRcdH07XG5cdFx0XHRcdHJldHVybiBleGlzdGluZztcblx0XHRcdH1cblx0XHRcdGNvbnN0IGNvbm5lY3Rpb24gPSB7XG5cdFx0XHRcdGlkOiB0aGlzLl9jcmVhdGVJZCgpLFxuXHRcdFx0XHRsb2NhbENoYW5uZWw6IHBhcmFtcy5sb2NhbENoYW5uZWwsXG5cdFx0XHRcdHJlbW90ZUNoYW5uZWw6IHBhcmFtcy5yZW1vdGVDaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHBhcmFtcy5zZW5kZXIsXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGU6IHBhcmFtcy50cmFuc3BvcnRUeXBlLFxuXHRcdFx0XHRkaXJlY3Rpb246IHBhcmFtcy5kaXJlY3Rpb24sXG5cdFx0XHRcdHN0YXR1czogXCJhY3RpdmVcIixcblx0XHRcdFx0Y3JlYXRlZEF0OiBub3csXG5cdFx0XHRcdHVwZGF0ZWRBdDogbm93LFxuXHRcdFx0XHRtZXRhZGF0YTogcGFyYW1zLm1ldGFkYXRhXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvbnMuc2V0KGtleSwgY29ubmVjdGlvbik7XG5cdFx0XHR0aGlzLl9lbWl0RXZlbnQ/Lih7XG5cdFx0XHRcdHR5cGU6IFwiY29ubmVjdGVkXCIsXG5cdFx0XHRcdGNvbm5lY3Rpb24sXG5cdFx0XHRcdHRpbWVzdGFtcDogbm93XG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiBjb25uZWN0aW9uO1xuXHRcdH1cblx0XHRtYXJrTm90aWZpZWQoY29ubmVjdGlvbiwgcGF5bG9hZCkge1xuXHRcdFx0Y29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcblx0XHRcdGNvbm5lY3Rpb24ubGFzdE5vdGlmeUF0ID0gbm93O1xuXHRcdFx0Y29ubmVjdGlvbi51cGRhdGVkQXQgPSBub3c7XG5cdFx0XHR0aGlzLl9lbWl0RXZlbnQ/Lih7XG5cdFx0XHRcdHR5cGU6IFwibm90aWZpZWRcIixcblx0XHRcdFx0Y29ubmVjdGlvbixcblx0XHRcdFx0dGltZXN0YW1wOiBub3csXG5cdFx0XHRcdHBheWxvYWRcblx0XHRcdH0pO1xuXHRcdH1cblx0XHRjbG9zZUJ5Q2hhbm5lbChjaGFubmVsKSB7XG5cdFx0XHRjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuXHRcdFx0Zm9yIChjb25zdCBjb25uZWN0aW9uIG9mIHRoaXMuX2Nvbm5lY3Rpb25zLnZhbHVlcygpKSB7XG5cdFx0XHRcdGlmIChjb25uZWN0aW9uLmxvY2FsQ2hhbm5lbCAhPT0gY2hhbm5lbCAmJiBjb25uZWN0aW9uLnJlbW90ZUNoYW5uZWwgIT09IGNoYW5uZWwpIGNvbnRpbnVlO1xuXHRcdFx0XHRpZiAoY29ubmVjdGlvbi5zdGF0dXMgPT09IFwiY2xvc2VkXCIpIGNvbnRpbnVlO1xuXHRcdFx0XHRjb25uZWN0aW9uLnN0YXR1cyA9IFwiY2xvc2VkXCI7XG5cdFx0XHRcdGNvbm5lY3Rpb24udXBkYXRlZEF0ID0gbm93O1xuXHRcdFx0XHR0aGlzLl9lbWl0RXZlbnQ/Lih7XG5cdFx0XHRcdFx0dHlwZTogXCJkaXNjb25uZWN0ZWRcIixcblx0XHRcdFx0XHRjb25uZWN0aW9uLFxuXHRcdFx0XHRcdHRpbWVzdGFtcDogbm93XG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRjbG9zZUFsbCgpIHtcblx0XHRcdGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG5cdFx0XHRmb3IgKGNvbnN0IGNvbm5lY3Rpb24gb2YgdGhpcy5fY29ubmVjdGlvbnMudmFsdWVzKCkpIHtcblx0XHRcdFx0aWYgKGNvbm5lY3Rpb24uc3RhdHVzID09PSBcImNsb3NlZFwiKSBjb250aW51ZTtcblx0XHRcdFx0Y29ubmVjdGlvbi5zdGF0dXMgPSBcImNsb3NlZFwiO1xuXHRcdFx0XHRjb25uZWN0aW9uLnVwZGF0ZWRBdCA9IG5vdztcblx0XHRcdFx0dGhpcy5fZW1pdEV2ZW50Py4oe1xuXHRcdFx0XHRcdHR5cGU6IFwiZGlzY29ubmVjdGVkXCIsXG5cdFx0XHRcdFx0Y29ubmVjdGlvbixcblx0XHRcdFx0XHR0aW1lc3RhbXA6IG5vd1xuXHRcdFx0XHR9KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0cXVlcnkocXVlcnkgPSB7fSkge1xuXHRcdFx0cmV0dXJuIHF1ZXJ5Q29ubmVjdGlvbnModGhpcy5fY29ubmVjdGlvbnMudmFsdWVzKCksIHF1ZXJ5KTtcblx0XHR9XG5cdFx0dmFsdWVzKCkge1xuXHRcdFx0cmV0dXJuIFsuLi50aGlzLl9jb25uZWN0aW9ucy52YWx1ZXMoKV07XG5cdFx0fVxuXHRcdGNsZWFyKCkge1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvbnMuY2xlYXIoKTtcblx0XHR9XG5cdH07XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL25leHQvY2hhbm5lbC9VbmlmaWVkQ2hhbm5lbC50c1xuLyoqXG5cdCogVW5pZmllZCBDaGFubmVsIFN5c3RlbVxuXHQqXG5cdCogTWVyZ2VzIGFuZCB1bmlmaWVzOlxuXHQqIC0gUmVxdWVzdFByb3h5IChwcm94eSBjcmVhdGlvbiBhbmQgZGlzcGF0Y2gpXG5cdCogLSBJbnZva2VyIChSZXF1ZXN0b3IvUmVzcG9uZGVyIGFic3RyYWN0aW9uKVxuXHQqIC0gQ2hhbm5lbENvbnRleHQgKG11bHRpLWNoYW5uZWwgbWFuYWdlbWVudClcblx0KiAtIE9ic2VydmFibGVDaGFubmVscyAoT2JzZXJ2YWJsZS1iYXNlZCBtZXNzYWdpbmcpXG5cdCpcblx0KiBTaW5nbGUgZW50cnkgcG9pbnQgZm9yIGFsbCBjaGFubmVsIGNvbW11bmljYXRpb24gcGF0dGVybnM6XG5cdCogLSBgY3JlYXRlQ2hhbm5lbCgpYCAtIENyZWF0ZSBhIHVuaWZpZWQgY2hhbm5lbFxuXHQqIC0gYGNoYW5uZWwuZXhwb3NlKClgIC0gRXhwb3NlIG9iamVjdHMgZm9yIHJlbW90ZSBpbnZvY2F0aW9uXG5cdCogLSBgY2hhbm5lbC5pbXBvcnQoKWAgLSBJbXBvcnQgcmVtb3RlIG1vZHVsZXNcblx0KiAtIGBjaGFubmVsLnByb3h5KClgIC0gQ3JlYXRlIHRyYW5zcGFyZW50IHByb3h5IHRvIHJlbW90ZVxuXHQqIC0gYGNoYW5uZWwuY29ubmVjdCgpYCAtIENvbm5lY3QgdG8gdHJhbnNwb3J0XG5cdCovXG5cdC8qKlxuXHQqIFVuaWZpZWRDaGFubmVsIC0gU2luZ2xlIGVudHJ5IHBvaW50IGZvciBhbGwgY2hhbm5lbCBjb21tdW5pY2F0aW9uXG5cdCpcblx0KiBDb21iaW5lczpcblx0KiAtIFJlcXVlc3RvciBmdW5jdGlvbmFsaXR5IChpbnZva2UgcmVtb3RlIG1ldGhvZHMpXG5cdCogLSBSZXNwb25kZXIgZnVuY3Rpb25hbGl0eSAoaGFuZGxlIGluY29taW5nIHJlcXVlc3RzKVxuXHQqIC0gUHJveHkgY3JlYXRpb24gKHRyYW5zcGFyZW50IHJlbW90ZSBhY2Nlc3MpXG5cdCogLSBPYnNlcnZhYmxlIG1lc3NhZ2luZyAoc3Vic2NyaWJlL25leHQgcGF0dGVybilcblx0KiAtIE11bHRpLXRyYW5zcG9ydCBzdXBwb3J0IChXb3JrZXIsIFBvcnQsIEJyb2FkY2FzdCwgV2ViU29ja2V0LCBDaHJvbWUpXG5cdCovXG5cdHZhciBVbmlmaWVkQ2hhbm5lbCA9IGNsYXNzIHtcblx0XHRfbmFtZTtcblx0XHRfY29udGV4dFR5cGU7XG5cdFx0X2NvbmZpZztcblx0XHRfdHJhbnNwb3J0cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X2RlZmF1bHRUcmFuc3BvcnQgPSBudWxsO1xuXHRcdF9jb25uZWN0aW9uRXZlbnRzID0gbmV3IENoYW5uZWxTdWJqZWN0KHsgYnVmZmVyU2l6ZTogMjAwIH0pO1xuXHRcdF9jb25uZWN0aW9uUmVnaXN0cnkgPSBuZXcgQ29ubmVjdGlvblJlZ2lzdHJ5KCgpID0+IFVVSUR2NCgpLCAoZXZlbnQpID0+IHRoaXMuX2Nvbm5lY3Rpb25FdmVudHMubmV4dChldmVudCkpO1xuXHRcdF9wZW5kaW5nID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRfc3Vic2NyaXB0aW9ucyA9IFtdO1xuXHRcdF9pbmJvdW5kID0gbmV3IENoYW5uZWxTdWJqZWN0KHsgYnVmZmVyU2l6ZTogMTAwIH0pO1xuXHRcdF9vdXRib3VuZCA9IG5ldyBDaGFubmVsU3ViamVjdCh7IGJ1ZmZlclNpemU6IDEwMCB9KTtcblx0XHRfaW52b2NhdGlvbnMgPSBuZXcgQ2hhbm5lbFN1YmplY3QoeyBidWZmZXJTaXplOiAxMDAgfSk7XG5cdFx0X3Jlc3BvbnNlcyA9IG5ldyBDaGFubmVsU3ViamVjdCh7IGJ1ZmZlclNpemU6IDEwMCB9KTtcblx0XHRfZXhwb3NlZCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X3JlbW90ZUJpbmRpbmdzID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdFx0LyoqIFN0cm9uZyByZWZzIGZvciB0aGUgc2FtZSBiaW5kaW5ncyDigJQgYSBXZWFrTWFwIGNhbm5vdCBiZSBpdGVyYXRlZC4gKi9cblx0XHRfcmVtb3RlQmluZGluZ0xpc3QgPSBbXTtcblx0XHRfcHJveHlDYWNoZSA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRcdF9fZ2V0UHJpdmF0ZShrZXkpIHtcblx0XHRcdHJldHVybiB0aGlzW2tleV07XG5cdFx0fVxuXHRcdF9fc2V0UHJpdmF0ZShrZXksIHZhbHVlKSB7XG5cdFx0XHR0aGlzW2tleV0gPSB2YWx1ZTtcblx0XHR9XG5cdFx0Y29uc3RydWN0b3IoY29uZmlnKSB7XG5cdFx0XHRjb25zdCBjZmcgPSB0eXBlb2YgY29uZmlnID09PSBcInN0cmluZ1wiID8geyBuYW1lOiBjb25maWcgfSA6IGNvbmZpZztcblx0XHRcdHRoaXMuX25hbWUgPSBjZmcubmFtZTtcblx0XHRcdHRoaXMuX2NvbnRleHRUeXBlID0gY2ZnLmF1dG9EZXRlY3QgIT09IGZhbHNlID8gZGV0ZWN0Q29udGV4dFR5cGUoKSA6IFwidW5rbm93blwiO1xuXHRcdFx0dGhpcy5fY29uZmlnID0ge1xuXHRcdFx0XHRuYW1lOiBjZmcubmFtZSxcblx0XHRcdFx0YXV0b0RldGVjdDogY2ZnLmF1dG9EZXRlY3QgPz8gdHJ1ZSxcblx0XHRcdFx0dGltZW91dDogY2ZnLnRpbWVvdXQgPz8gM2U0LFxuXHRcdFx0XHRyZWZsZWN0OiBjZmcucmVmbGVjdCA/PyBEZWZhdWx0UmVmbGVjdCxcblx0XHRcdFx0YnVmZmVyU2l6ZTogY2ZnLmJ1ZmZlclNpemUgPz8gMTAwLFxuXHRcdFx0XHRhdXRvTGlzdGVuOiBjZmcuYXV0b0xpc3RlbiA/PyB0cnVlXG5cdFx0XHR9O1xuXHRcdFx0Y29uc3Qgc2VsZkdsb2JhbCA9IGdsb2JhbFRoaXMuc2VsZjtcblx0XHRcdGlmICh0aGlzLl9jb25maWcuYXV0b0xpc3RlbiAmJiB0aGlzLl9pc1dvcmtlckNvbnRleHQoKSAmJiB0eXBlb2Ygc2VsZkdsb2JhbCAhPT0gXCJ1bmRlZmluZWRcIikgdGhpcy5saXN0ZW4oc2VsZkdsb2JhbCk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ29ubmVjdCB0byBhIHRyYW5zcG9ydCBmb3Igc2VuZGluZyByZXF1ZXN0c1xuXHRcdCpcblx0XHQqIEBwYXJhbSB0YXJnZXQgLSBXb3JrZXIsIE1lc3NhZ2VQb3J0LCBCcm9hZGNhc3RDaGFubmVsLCBXZWJTb2NrZXQsIG9yIHN0cmluZyBpZGVudGlmaWVyXG5cdFx0KiBAcGFyYW0gb3B0aW9ucyAtIENvbm5lY3Rpb24gb3B0aW9uc1xuXHRcdCovXG5cdFx0Y29ubmVjdCh0YXJnZXQsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0Y29uc3QgdHJhbnNwb3J0VHlwZSA9IGRldGVjdFRyYW5zcG9ydFR5cGUodGFyZ2V0KTtcblx0XHRcdGNvbnN0IHRhcmdldENoYW5uZWwgPSBvcHRpb25zLnRhcmdldENoYW5uZWwgPz8gdGhpcy5faW5mZXJUYXJnZXRDaGFubmVsKHRhcmdldCwgdHJhbnNwb3J0VHlwZSk7XG5cdFx0XHRjb25zdCBiaW5kaW5nID0gdGhpcy5fY3JlYXRlVHJhbnNwb3J0QmluZGluZyh0YXJnZXQsIHRyYW5zcG9ydFR5cGUsIHRhcmdldENoYW5uZWwsIG9wdGlvbnMpO1xuXHRcdFx0dGhpcy5fdHJhbnNwb3J0cy5zZXQodGFyZ2V0Q2hhbm5lbCwgYmluZGluZyk7XG5cdFx0XHRpZiAoIXRoaXMuX2RlZmF1bHRUcmFuc3BvcnQpIHRoaXMuX2RlZmF1bHRUcmFuc3BvcnQgPSBiaW5kaW5nO1xuXHRcdFx0Y29uc3QgY29ubmVjdGlvbiA9IHRoaXMuX3JlZ2lzdGVyQ29ubmVjdGlvbih7XG5cdFx0XHRcdGxvY2FsQ2hhbm5lbDogdGhpcy5fbmFtZSxcblx0XHRcdFx0cmVtb3RlQ2hhbm5lbDogdGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlLFxuXHRcdFx0XHRkaXJlY3Rpb246IFwib3V0Z29pbmdcIixcblx0XHRcdFx0bWV0YWRhdGE6IHsgcGhhc2U6IFwiY29ubmVjdFwiIH1cblx0XHRcdH0pO1xuXHRcdFx0dGhpcy5fZW1pdENvbm5lY3Rpb25TaWduYWwoYmluZGluZywgXCJjb25uZWN0XCIsIHtcblx0XHRcdFx0Y29ubmVjdGlvbklkOiBjb25uZWN0aW9uLmlkLFxuXHRcdFx0XHRmcm9tOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHR0bzogdGFyZ2V0Q2hhbm5lbFxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gdGhpcztcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBMaXN0ZW4gb24gYSB0cmFuc3BvcnQgZm9yIGluY29taW5nIHJlcXVlc3RzXG5cdFx0KlxuXHRcdCogQHBhcmFtIHNvdXJjZSAtIFRyYW5zcG9ydCBzb3VyY2UgdG8gbGlzdGVuIG9uXG5cdFx0KiBAcGFyYW0gb3B0aW9ucyAtIENvbm5lY3Rpb24gb3B0aW9uc1xuXHRcdCovXG5cdFx0bGlzdGVuKHNvdXJjZSwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCB0cmFuc3BvcnRUeXBlID0gZGV0ZWN0VHJhbnNwb3J0VHlwZShzb3VyY2UpO1xuXHRcdFx0Y29uc3Qgc291cmNlQ2hhbm5lbCA9IG9wdGlvbnMudGFyZ2V0Q2hhbm5lbCA/PyB0aGlzLl9pbmZlclRhcmdldENoYW5uZWwoc291cmNlLCB0cmFuc3BvcnRUeXBlKTtcblx0XHRcdGNvbnN0IGhhbmRsZXIgPSAoZGF0YSkgPT4gdGhpcy5faGFuZGxlSW5jb21pbmcoZGF0YSk7XG5cdFx0XHRjb25zdCBjb25uZWN0aW9uID0gdGhpcy5fcmVnaXN0ZXJDb25uZWN0aW9uKHtcblx0XHRcdFx0bG9jYWxDaGFubmVsOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHRyZW1vdGVDaGFubmVsOiBzb3VyY2VDaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHNvdXJjZUNoYW5uZWwsXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGUsXG5cdFx0XHRcdGRpcmVjdGlvbjogXCJpbmNvbWluZ1wiLFxuXHRcdFx0XHRtZXRhZGF0YTogeyBwaGFzZTogXCJsaXN0ZW5cIiB9XG5cdFx0XHR9KTtcblx0XHRcdHN3aXRjaCAodHJhbnNwb3J0VHlwZSkge1xuXHRcdFx0XHRjYXNlIFwid29ya2VyXCI6XG5cdFx0XHRcdGNhc2UgXCJtZXNzYWdlLXBvcnRcIjpcblx0XHRcdFx0Y2FzZSBcImJyb2FkY2FzdFwiOlxuXHRcdFx0XHRcdGlmIChvcHRpb25zLmF1dG9TdGFydCAhPT0gZmFsc2UgJiYgc291cmNlLnN0YXJ0KSBzb3VyY2Uuc3RhcnQoKTtcblx0XHRcdFx0XHRzb3VyY2UuYWRkRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCAoKGUpID0+IGhhbmRsZXIoZS5kYXRhKSkpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwid2Vic29ja2V0XCI6XG5cdFx0XHRcdFx0c291cmNlLmFkZEV2ZW50TGlzdGVuZXI/LihcIm1lc3NhZ2VcIiwgKChlKSA9PiB7XG5cdFx0XHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdFx0XHRoYW5kbGVyKEpTT04ucGFyc2UoZS5kYXRhKSk7XG5cdFx0XHRcdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRcdFx0fSkpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiY2hyb21lLXJ1bnRpbWVcIjpcblx0XHRcdFx0XHRjaHJvbWUucnVudGltZS5vbk1lc3NhZ2U/LmFkZExpc3RlbmVyPy4oKG1zZywgc2VuZGVyLCBzZW5kUmVzcG9uc2UpID0+IHtcblx0XHRcdFx0XHRcdGhhbmRsZXIobXNnKTtcblx0XHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiY2hyb21lLXRhYnNcIjpcblx0XHRcdFx0XHRjaHJvbWUucnVudGltZS5vbk1lc3NhZ2U/LmFkZExpc3RlbmVyPy4oKG1zZywgc2VuZGVyKSA9PiB7XG5cdFx0XHRcdFx0XHRpZiAob3B0aW9ucy50YWJJZCAhPSBudWxsICYmIHNlbmRlcj8udGFiPy5pZCAhPT0gb3B0aW9ucy50YWJJZCkgcmV0dXJuIGZhbHNlO1xuXHRcdFx0XHRcdFx0aGFuZGxlcihtc2cpO1xuXHRcdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJjaHJvbWUtcG9ydFwiOlxuXHRcdFx0XHRcdHNvdXJjZT8ub25NZXNzYWdlPy5hZGRMaXN0ZW5lcj8uKChtc2cpID0+IHtcblx0XHRcdFx0XHRcdGhhbmRsZXIobXNnKTtcblx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSBcImNocm9tZS1leHRlcm5hbFwiOlxuXHRcdFx0XHRcdGNocm9tZS5ydW50aW1lLm9uTWVzc2FnZUV4dGVybmFsPy5hZGRMaXN0ZW5lcj8uKChtc2cpID0+IHtcblx0XHRcdFx0XHRcdGhhbmRsZXIobXNnKTtcblx0XHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwic2VsZlwiOlxuXHRcdFx0XHRcdGFkZEV2ZW50TGlzdGVuZXI/LihcIm1lc3NhZ2VcIiwgKChlKSA9PiBoYW5kbGVyKGUuZGF0YSkpKTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0ZGVmYXVsdDogaWYgKG9wdGlvbnMub25NZXNzYWdlKSBvcHRpb25zLm9uTWVzc2FnZShoYW5kbGVyKTtcblx0XHRcdH1cblx0XHRcdHRoaXMuX3NlbmRTaWduYWxUb1RhcmdldChzb3VyY2UsIHRyYW5zcG9ydFR5cGUsIHtcblx0XHRcdFx0Y29ubmVjdGlvbklkOiBjb25uZWN0aW9uLmlkLFxuXHRcdFx0XHRmcm9tOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHR0bzogc291cmNlQ2hhbm5lbCxcblx0XHRcdFx0dGFiSWQ6IG9wdGlvbnMudGFiSWQsXG5cdFx0XHRcdGV4dGVybmFsSWQ6IG9wdGlvbnMuZXh0ZXJuYWxJZFxuXHRcdFx0fSwgXCJub3RpZnlcIik7XG5cdFx0XHRyZXR1cm4gdGhpcztcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDb25uZWN0IGFuZCBsaXN0ZW4gb24gdGhlIHNhbWUgdHJhbnNwb3J0IChiaWRpcmVjdGlvbmFsKVxuXHRcdCovXG5cdFx0YXR0YWNoKHRhcmdldCwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5jb25uZWN0KHRhcmdldCwgb3B0aW9ucyk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogRXhwb3NlIGFuIG9iamVjdCBmb3IgcmVtb3RlIGludm9jYXRpb25cblx0XHQqXG5cdFx0KiBAcGFyYW0gbmFtZSAtIFBhdGggbmFtZSBmb3IgdGhlIGV4cG9zZWQgb2JqZWN0XG5cdFx0KiBAcGFyYW0gb2JqIC0gT2JqZWN0IHRvIGV4cG9zZVxuXHRcdCovXG5cdFx0ZXhwb3NlKG5hbWUsIG9iaikge1xuXHRcdFx0Y29uc3QgcGF0aCA9IFtuYW1lXTtcblx0XHRcdHdyaXRlQnlQYXRoKHBhdGgsIG9iaik7XG5cdFx0XHR0aGlzLl9leHBvc2VkLnNldChuYW1lLCB7XG5cdFx0XHRcdG5hbWUsXG5cdFx0XHRcdG9iaixcblx0XHRcdFx0cGF0aFxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gdGhpcztcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBFeHBvc2UgbXVsdGlwbGUgb2JqZWN0cyBhdCBvbmNlXG5cdFx0Ki9cblx0XHRleHBvc2VBbGwoZW50cmllcykge1xuXHRcdFx0Zm9yIChjb25zdCBbbmFtZSwgb2JqXSBvZiBPYmplY3QuZW50cmllcyhlbnRyaWVzKSkgdGhpcy5leHBvc2UobmFtZSwgb2JqKTtcblx0XHRcdHJldHVybiB0aGlzO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEltcG9ydCBhIG1vZHVsZSBmcm9tIGEgcmVtb3RlIGNoYW5uZWxcblx0XHQqXG5cdFx0KiBAcGFyYW0gdXJsIC0gTW9kdWxlIFVSTCB0byBpbXBvcnRcblx0XHQqIEBwYXJhbSB0YXJnZXRDaGFubmVsIC0gVGFyZ2V0IGNoYW5uZWwgKGRlZmF1bHRzIHRvIGZpcnN0IGNvbm5lY3RlZClcblx0XHQqL1xuXHRcdGFzeW5jIGltcG9ydCh1cmwsIHRhcmdldENoYW5uZWwpIHtcblx0XHRcdHJldHVybiB0aGlzLmludm9rZSh0YXJnZXRDaGFubmVsID8/IHRoaXMuX2dldERlZmF1bHRUYXJnZXQoKSwgV1JlZmxlY3RBY3Rpb24uSU1QT1JULCBbXSwgW3VybF0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEludm9rZSBhIG1ldGhvZCBvbiBhIHJlbW90ZSBvYmplY3Rcblx0XHQqXG5cdFx0KiBAcGFyYW0gdGFyZ2V0Q2hhbm5lbCAtIFRhcmdldCBjaGFubmVsIG5hbWVcblx0XHQqIEBwYXJhbSBhY3Rpb24gLSBSZWZsZWN0IGFjdGlvblxuXHRcdCogQHBhcmFtIHBhdGggLSBPYmplY3QgcGF0aFxuXHRcdCogQHBhcmFtIGFyZ3MgLSBBcmd1bWVudHNcblx0XHQqL1xuXHRcdGludm9rZSh0YXJnZXRDaGFubmVsLCBhY3Rpb24sIHBhdGgsIGFyZ3MgPSBbXSkge1xuXHRcdFx0Y29uc3QgaWQgPSBVVUlEdjQoKTtcblx0XHRcdGNvbnN0IHJlc29sdmVycyA9IFByb21pc2Uud2l0aFJlc29sdmVycygpO1xuXHRcdFx0dGhpcy5fcGVuZGluZy5zZXQoaWQsIHJlc29sdmVycyk7XG5cdFx0XHRjb25zdCB0aW1lb3V0ID0gc2V0VGltZW91dCgoKSA9PiB7XG5cdFx0XHRcdGlmICh0aGlzLl9wZW5kaW5nLmhhcyhpZCkpIHtcblx0XHRcdFx0XHR0aGlzLl9wZW5kaW5nLmRlbGV0ZShpZCk7XG5cdFx0XHRcdFx0cmVzb2x2ZXJzLnJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKGBSZXF1ZXN0IHRpbWVvdXQ6ICR7YWN0aW9ufSBvbiAke3BhdGguam9pbihcIi5cIil9YCkpO1xuXHRcdFx0XHR9XG5cdFx0XHR9LCB0aGlzLl9jb25maWcudGltZW91dCk7XG5cdFx0XHRjb25zdCBtZXNzYWdlID0ge1xuXHRcdFx0XHRpZCxcblx0XHRcdFx0Y2hhbm5lbDogdGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHR0eXBlOiBcInJlcXVlc3RcIixcblx0XHRcdFx0cGF5bG9hZDoge1xuXHRcdFx0XHRcdGNoYW5uZWw6IHRhcmdldENoYW5uZWwsXG5cdFx0XHRcdFx0c2VuZGVyOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHRcdGFjdGlvbixcblx0XHRcdFx0XHRwYXRoLFxuXHRcdFx0XHRcdGFyZ3Ncblx0XHRcdFx0fSxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fc2VuZCh0YXJnZXRDaGFubmVsLCBtZXNzYWdlKTtcblx0XHRcdHRoaXMuX291dGJvdW5kLm5leHQobWVzc2FnZSk7XG5cdFx0XHRyZXR1cm4gcmVzb2x2ZXJzLnByb21pc2UuZmluYWxseSgoKSA9PiBjbGVhclRpbWVvdXQodGltZW91dCkpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCBwcm9wZXJ0eSBmcm9tIHJlbW90ZSBvYmplY3Rcblx0XHQqL1xuXHRcdGdldCh0YXJnZXRDaGFubmVsLCBwYXRoLCBwcm9wKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5pbnZva2UodGFyZ2V0Q2hhbm5lbCwgV1JlZmxlY3RBY3Rpb24uR0VULCBwYXRoLCBbcHJvcF0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFNldCBwcm9wZXJ0eSBvbiByZW1vdGUgb2JqZWN0XG5cdFx0Ki9cblx0XHRzZXQodGFyZ2V0Q2hhbm5lbCwgcGF0aCwgcHJvcCwgdmFsdWUpIHtcblx0XHRcdHJldHVybiB0aGlzLmludm9rZSh0YXJnZXRDaGFubmVsLCBXUmVmbGVjdEFjdGlvbi5TRVQsIHBhdGgsIFtwcm9wLCB2YWx1ZV0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENhbGwgbWV0aG9kIG9uIHJlbW90ZSBvYmplY3Rcblx0XHQqL1xuXHRcdGNhbGwodGFyZ2V0Q2hhbm5lbCwgcGF0aCwgYXJncyA9IFtdKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5pbnZva2UodGFyZ2V0Q2hhbm5lbCwgV1JlZmxlY3RBY3Rpb24uQVBQTFksIHBhdGgsIFthcmdzXSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ29uc3RydWN0IG5ldyBpbnN0YW5jZSBvbiByZW1vdGVcblx0XHQqL1xuXHRcdGNvbnN0cnVjdCh0YXJnZXRDaGFubmVsLCBwYXRoLCBhcmdzID0gW10pIHtcblx0XHRcdHJldHVybiB0aGlzLmludm9rZSh0YXJnZXRDaGFubmVsLCBXUmVmbGVjdEFjdGlvbi5DT05TVFJVQ1QsIHBhdGgsIFthcmdzXSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ3JlYXRlIGEgdHJhbnNwYXJlbnQgcHJveHkgdG8gYSByZW1vdGUgY2hhbm5lbFxuXHRcdCpcblx0XHQqIEFsbCBvcGVyYXRpb25zIG9uIHRoZSBwcm94eSBhcmUgZm9yd2FyZGVkIHRvIHRoZSByZW1vdGUuXG5cdFx0KlxuXHRcdCogQHBhcmFtIHRhcmdldENoYW5uZWwgLSBUYXJnZXQgY2hhbm5lbCBuYW1lXG5cdFx0KiBAcGFyYW0gYmFzZVBhdGggLSBCYXNlIHBhdGggZm9yIHRoZSBwcm94eVxuXHRcdCovXG5cdFx0cHJveHkodGFyZ2V0Q2hhbm5lbCwgYmFzZVBhdGggPSBbXSkge1xuXHRcdFx0Y29uc3QgdGFyZ2V0ID0gdGFyZ2V0Q2hhbm5lbCA/PyB0aGlzLl9nZXREZWZhdWx0VGFyZ2V0KCk7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY3JlYXRlUHJveHkodGFyZ2V0LCBiYXNlUGF0aCk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ3JlYXRlIHByb3h5IGZvciBhIHNwZWNpZmljIGV4cG9zZWQgbW9kdWxlIG9uIHJlbW90ZVxuXHRcdCpcblx0XHQqIEBwYXJhbSBtb2R1bGVOYW1lIC0gTmFtZSBvZiB0aGUgZXhwb3NlZCBtb2R1bGVcblx0XHQqIEBwYXJhbSB0YXJnZXRDaGFubmVsIC0gVGFyZ2V0IGNoYW5uZWxcblx0XHQqL1xuXHRcdHJlbW90ZShtb2R1bGVOYW1lLCB0YXJnZXRDaGFubmVsKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5wcm94eSh0YXJnZXRDaGFubmVsLCBbbW9kdWxlTmFtZV0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFdyYXAgYSBkZXNjcmlwdG9yIGFzIGEgcHJveHlcblx0XHQqL1xuXHRcdHdyYXBEZXNjcmlwdG9yKGRlc2NyaXB0b3IsIHRhcmdldENoYW5uZWwpIHtcblx0XHRcdGNvbnN0IGludm9rZXIgPSAoYWN0aW9uLCBwYXRoLCBhcmdzKSA9PiB7XG5cdFx0XHRcdGNvbnN0IGNoYW5uZWwgPSB0YXJnZXRDaGFubmVsID8/IGRlc2NyaXB0b3I/LmNoYW5uZWwgPz8gdGhpcy5fZ2V0RGVmYXVsdFRhcmdldCgpO1xuXHRcdFx0XHRyZXR1cm4gdGhpcy5pbnZva2UoY2hhbm5lbCwgYWN0aW9uLCBwYXRoLCBhcmdzKTtcblx0XHRcdH07XG5cdFx0XHRyZXR1cm4gd3JhcERlc2NyaXB0b3IoZGVzY3JpcHRvciwgaW52b2tlciwgdGFyZ2V0Q2hhbm5lbCA/PyBkZXNjcmlwdG9yPy5jaGFubmVsID8/IHRoaXMuX2dldERlZmF1bHRUYXJnZXQoKSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogTWlycm9yIGEgbG9jYWwgb2JqZWN0J3MgcHJvcGVydGllcyB0byBhIHJlbW90ZSBjb250ZXh0IOKAlCB0d28td2F5LlxuXHRcdCpcblx0XHQqIFdIWTogYSByZW1vdGUgYHNldGAgYWxyZWFkeSB3YWtlcyB0aGUgbG9jYWwgcmVhY3Rpdml0eS4gVGhpcyBjbG9zZXMgdGhlXG5cdFx0KiBsb29wOiBhIExPQ0FMIGNoYW5nZSBpcyBzZW50IHRvIHRoZSByZW1vdGUgY29udGV4dCwgYW5kIHRoZSByZW1vdGUnc1xuXHRcdCogY2hhbmdlcyBhcmUgYXBwbGllZCBoZXJlICh0aHJvdWdoIHRoZSByZWFjdGl2ZSBzdXJmYWNlKS5cblx0XHQqXG5cdFx0KiBJTlZBUklBTlQ6IHRoZSBiaW5kaW5nIGlzIHJlZ2lzdGVyZWQgcGVyIHRhcmdldCDigJQgYW4gaW5jb21pbmdcblx0XHQqIGByZW1vdGUtY2hhbmdlYCBldmVudCBpcyBkaXNwYXRjaGVkIHRvIHRoZSB0YXJnZXQgaXQgd2FzIGJvdW5kIHRvLlxuXHRcdCpcblx0XHQqIEBwYXJhbSB0YXJnZXQgLSB0aGUgbG9jYWwgb2JqZWN0IHRvIG1pcnJvclxuXHRcdCogQHBhcmFtIHJlbW90ZUNoYW5uZWwgLSB0aGUgY29udGV4dCB0aGF0IG1pcnJvcnMgdGhlIHNhbWUgb2JqZWN0XG5cdFx0KiBAcGFyYW0gb3B0aW9ucyAtIHdoaWNoIHByb3BlcnRpZXMgdG8gbWlycm9yXG5cdFx0KiBAcmV0dXJucyBhIGRpc3Bvc2VyIHRoYXQgc3RvcHMgdGhlIGJpbmRpbmdcblx0XHQqL1xuXHRcdGJpbmRSZW1vdGUodGFyZ2V0LCByZW1vdGVDaGFubmVsLCBvcHRpb25zID0ge30pIHtcblx0XHRcdGlmICghdGFyZ2V0IHx8IHR5cGVvZiB0YXJnZXQgIT09IFwib2JqZWN0XCIpIHJldHVybiAoKSA9PiB7fTtcblx0XHRcdGNvbnN0IGJpbmRpbmdzID0gdGhpcy5fcmVtb3RlQmluZGluZ3MuZ2V0KHRhcmdldCkgPz8gW107XG5cdFx0XHRiaW5kaW5ncy5wdXNoKHtcblx0XHRcdFx0cmVtb3RlQ2hhbm5lbCxcblx0XHRcdFx0cHJvcHM6IG9wdGlvbnMucHJvcHMgPz8gbnVsbFxuXHRcdFx0fSk7XG5cdFx0XHR0aGlzLl9yZW1vdGVCaW5kaW5ncy5zZXQodGFyZ2V0LCBiaW5kaW5ncyk7XG5cdFx0XHRjb25zdCBlbnRyeSA9IHtcblx0XHRcdFx0dGFyZ2V0LFxuXHRcdFx0XHRyZW1vdGVDaGFubmVsLFxuXHRcdFx0XHRwcm9wczogb3B0aW9ucy5wcm9wcyA/PyBudWxsXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fcmVtb3RlQmluZGluZ0xpc3QucHVzaChlbnRyeSk7XG5cdFx0XHRjb25zdCBkaXNwb3NlID0gYmluZFJlbW90ZUNoYW5nZXModGFyZ2V0LCB7XG5cdFx0XHRcdHNlbmQ6IChjaGFuZ2UpID0+IHtcblx0XHRcdFx0XHR0aGlzLmVtaXQocmVtb3RlQ2hhbm5lbCwgUkVNT1RFX0NIQU5HRV9FVkVOVCwge1xuXHRcdFx0XHRcdFx0cHJvcDogY2hhbmdlLnByb3AsXG5cdFx0XHRcdFx0XHRvbGRWYWx1ZTogY2hhbmdlLm9sZFZhbHVlLFxuXHRcdFx0XHRcdFx0bmV3VmFsdWU6IGNoYW5nZS5uZXdWYWx1ZVxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHR9LFxuXHRcdFx0XHRjaGFubmVsOiByZW1vdGVDaGFubmVsXG5cdFx0XHR9LCB7XG5cdFx0XHRcdHJlbW90ZUNoYW5uZWwsXG5cdFx0XHRcdHByb3BzOiBvcHRpb25zLnByb3BzID8/IG51bGwsXG5cdFx0XHRcdGludGVydmFsOiBvcHRpb25zLmludGVydmFsXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiAoKSA9PiB7XG5cdFx0XHRcdGRpc3Bvc2UoKTtcblx0XHRcdFx0Y29uc3QgbGlzdCA9IHRoaXMuX3JlbW90ZUJpbmRpbmdzLmdldCh0YXJnZXQpO1xuXHRcdFx0XHRpZiAobGlzdCkge1xuXHRcdFx0XHRcdGNvbnN0IGluZGV4ID0gbGlzdC5maW5kSW5kZXgoKGIpID0+IGIucmVtb3RlQ2hhbm5lbCA9PT0gcmVtb3RlQ2hhbm5lbCk7XG5cdFx0XHRcdFx0aWYgKGluZGV4ID49IDApIGxpc3Quc3BsaWNlKGluZGV4LCAxKTtcblx0XHRcdFx0XHRpZiAobGlzdC5sZW5ndGggPT09IDApIHRoaXMuX3JlbW90ZUJpbmRpbmdzLmRlbGV0ZSh0YXJnZXQpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGNvbnN0IGxpc3RJbmRleCA9IHRoaXMuX3JlbW90ZUJpbmRpbmdMaXN0LmluZGV4T2YoZW50cnkpO1xuXHRcdFx0XHRpZiAobGlzdEluZGV4ID49IDApIHRoaXMuX3JlbW90ZUJpbmRpbmdMaXN0LnNwbGljZShsaXN0SW5kZXgsIDEpO1xuXHRcdFx0fTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBTdWJzY3JpYmUgdG8gaW5jb21pbmcgbWVzc2FnZXNcblx0XHQqL1xuXHRcdHN1YnNjcmliZShoYW5kbGVyKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW5ib3VuZC5zdWJzY3JpYmUoaGFuZGxlcik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogU2VuZCBhIG1lc3NhZ2UgKGZpcmUtYW5kLWZvcmdldClcblx0XHQqL1xuXHRcdG5leHQobWVzc2FnZSkge1xuXHRcdFx0dGhpcy5fc2VuZChtZXNzYWdlLmNoYW5uZWwsIG1lc3NhZ2UpO1xuXHRcdFx0dGhpcy5fb3V0Ym91bmQubmV4dChtZXNzYWdlKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBFbWl0IGFuIGV2ZW50IHRvIGEgY2hhbm5lbFxuXHRcdCovXG5cdFx0ZW1pdCh0YXJnZXRDaGFubmVsLCBldmVudFR5cGUsIGRhdGEpIHtcblx0XHRcdGNvbnN0IG1lc3NhZ2UgPSB7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0Y2hhbm5lbDogdGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHR0eXBlOiBcImV2ZW50XCIsXG5cdFx0XHRcdHBheWxvYWQ6IHtcblx0XHRcdFx0XHR0eXBlOiBldmVudFR5cGUsXG5cdFx0XHRcdFx0ZGF0YVxuXHRcdFx0XHR9LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH07XG5cdFx0XHR0aGlzLm5leHQobWVzc2FnZSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogRW1pdCBjb25uZWN0aW9uLWxldmVsIHNpZ25hbCB0byBhIHNwZWNpZmljIGNvbm5lY3RlZCBjaGFubmVsLlxuXHRcdCogVGhpcyBpcyB0aGUgY2Fub25pY2FsIG5vdGlmeS9jb25uZWN0IEFQSSBmb3IgZmFjYWRlIGxheWVycy5cblx0XHQqL1xuXHRcdG5vdGlmeSh0YXJnZXRDaGFubmVsLCBwYXlsb2FkID0ge30sIHR5cGUgPSBcIm5vdGlmeVwiKSB7XG5cdFx0XHRjb25zdCBiaW5kaW5nID0gdGhpcy5fdHJhbnNwb3J0cy5nZXQodGFyZ2V0Q2hhbm5lbCk7XG5cdFx0XHRpZiAoIWJpbmRpbmcpIHJldHVybiBmYWxzZTtcblx0XHRcdHRoaXMuX2VtaXRDb25uZWN0aW9uU2lnbmFsKGJpbmRpbmcsIHR5cGUsIHtcblx0XHRcdFx0ZnJvbTogdGhpcy5fbmFtZSxcblx0XHRcdFx0dG86IHRhcmdldENoYW5uZWwsXG5cdFx0XHRcdC4uLnBheWxvYWRcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHRcdC8qKiBPYnNlcnZhYmxlOiBJbmNvbWluZyBtZXNzYWdlcyAqL1xuXHRcdGdldCBvbk1lc3NhZ2UoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW5ib3VuZDtcblx0XHR9XG5cdFx0LyoqIE9ic2VydmFibGU6IE91dGdvaW5nIG1lc3NhZ2VzICovXG5cdFx0Z2V0IG9uT3V0Ym91bmQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fb3V0Ym91bmQ7XG5cdFx0fVxuXHRcdC8qKiBPYnNlcnZhYmxlOiBJbmNvbWluZyBpbnZvY2F0aW9ucyAqL1xuXHRcdGdldCBvbkludm9jYXRpb24oKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW52b2NhdGlvbnM7XG5cdFx0fVxuXHRcdC8qKiBPYnNlcnZhYmxlOiBPdXRnb2luZyByZXNwb25zZXMgKi9cblx0XHRnZXQgb25SZXNwb25zZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9yZXNwb25zZXM7XG5cdFx0fVxuXHRcdC8qKiBPYnNlcnZhYmxlOiBDb25uZWN0aW9uIGV2ZW50cyAoY29ubmVjdGVkL25vdGlmaWVkL2Rpc2Nvbm5lY3RlZCkgKi9cblx0XHRnZXQgb25Db25uZWN0aW9uKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2Nvbm5lY3Rpb25FdmVudHM7XG5cdFx0fVxuXHRcdHN1YnNjcmliZUNvbm5lY3Rpb25zKGhhbmRsZXIpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb25uZWN0aW9uRXZlbnRzLnN1YnNjcmliZShoYW5kbGVyKTtcblx0XHR9XG5cdFx0cXVlcnlDb25uZWN0aW9ucyhxdWVyeSA9IHt9KSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LnF1ZXJ5KHF1ZXJ5KTtcblx0XHR9XG5cdFx0bm90aWZ5Q29ubmVjdGlvbnMocGF5bG9hZCA9IHt9LCBxdWVyeSA9IHt9KSB7XG5cdFx0XHRsZXQgc2VudCA9IDA7XG5cdFx0XHRjb25zdCB0YXJnZXRzID0gdGhpcy5xdWVyeUNvbm5lY3Rpb25zKHtcblx0XHRcdFx0Li4ucXVlcnksXG5cdFx0XHRcdHN0YXR1czogXCJhY3RpdmVcIixcblx0XHRcdFx0aW5jbHVkZUNsb3NlZDogZmFsc2Vcblx0XHRcdH0pO1xuXHRcdFx0Zm9yIChjb25zdCBjb25uZWN0aW9uIG9mIHRhcmdldHMpIHtcblx0XHRcdFx0Y29uc3QgYmluZGluZyA9IHRoaXMuX3RyYW5zcG9ydHMuZ2V0KGNvbm5lY3Rpb24ucmVtb3RlQ2hhbm5lbCk7XG5cdFx0XHRcdGlmICghYmluZGluZykgY29udGludWU7XG5cdFx0XHRcdHRoaXMuX2VtaXRDb25uZWN0aW9uU2lnbmFsKGJpbmRpbmcsIFwibm90aWZ5XCIsIHtcblx0XHRcdFx0XHRjb25uZWN0aW9uSWQ6IGNvbm5lY3Rpb24uaWQsXG5cdFx0XHRcdFx0ZnJvbTogdGhpcy5fbmFtZSxcblx0XHRcdFx0XHR0bzogY29ubmVjdGlvbi5yZW1vdGVDaGFubmVsLFxuXHRcdFx0XHRcdC4uLnBheWxvYWRcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHNlbnQrKztcblx0XHRcdH1cblx0XHRcdHJldHVybiBzZW50O1xuXHRcdH1cblx0XHQvKiogQ2hhbm5lbCBuYW1lICovXG5cdFx0Z2V0IG5hbWUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fbmFtZTtcblx0XHR9XG5cdFx0LyoqIERldGVjdGVkIGNvbnRleHQgdHlwZSAqL1xuXHRcdGdldCBjb250ZXh0VHlwZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb250ZXh0VHlwZTtcblx0XHR9XG5cdFx0LyoqIENvbmZpZ3VyYXRpb24gKi9cblx0XHRnZXQgY29uZmlnKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NvbmZpZztcblx0XHR9XG5cdFx0LyoqIENvbm5lY3RlZCB0cmFuc3BvcnQgbmFtZXMgKi9cblx0XHRnZXQgY29ubmVjdGVkQ2hhbm5lbHMoKSB7XG5cdFx0XHRyZXR1cm4gWy4uLnRoaXMuX3RyYW5zcG9ydHMua2V5cygpXTtcblx0XHR9XG5cdFx0LyoqIEV4cG9zZWQgbW9kdWxlIG5hbWVzICovXG5cdFx0Z2V0IGV4cG9zZWRNb2R1bGVzKCkge1xuXHRcdFx0cmV0dXJuIFsuLi50aGlzLl9leHBvc2VkLmtleXMoKV07XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2xvc2UgYWxsIGNvbm5lY3Rpb25zIGFuZCBjbGVhbnVwXG5cdFx0Ki9cblx0XHRjbG9zZSgpIHtcblx0XHRcdHRoaXMuX3N1YnNjcmlwdGlvbnMuZm9yRWFjaCgocykgPT4gcy51bnN1YnNjcmliZSgpKTtcblx0XHRcdHRoaXMuX3N1YnNjcmlwdGlvbnMgPSBbXTtcblx0XHRcdHRoaXMuX3BlbmRpbmcuY2xlYXIoKTtcblx0XHRcdHRoaXMuX21hcmtBbGxDb25uZWN0aW9uc0Nsb3NlZCgpO1xuXHRcdFx0Zm9yIChjb25zdCBiaW5kaW5nIG9mIHRoaXMuX3RyYW5zcG9ydHMudmFsdWVzKCkpIHtcblx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRiaW5kaW5nLmNsZWFudXA/LigpO1xuXHRcdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRcdGlmIChiaW5kaW5nLnRyYW5zcG9ydFR5cGUgPT09IFwibWVzc2FnZS1wb3J0XCIgfHwgYmluZGluZy50cmFuc3BvcnRUeXBlID09PSBcImJyb2FkY2FzdFwiKSB0cnkge1xuXHRcdFx0XHRcdGJpbmRpbmcudGFyZ2V0Py5jbG9zZT8uKCk7XG5cdFx0XHRcdH0gY2F0Y2gge31cblx0XHRcdH1cblx0XHRcdHRoaXMuX3RyYW5zcG9ydHMuY2xlYXIoKTtcblx0XHRcdHRoaXMuX2RlZmF1bHRUcmFuc3BvcnQgPSBudWxsO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LmNsZWFyKCk7XG5cdFx0XHR0aGlzLl9pbmJvdW5kLmNvbXBsZXRlKCk7XG5cdFx0XHR0aGlzLl9vdXRib3VuZC5jb21wbGV0ZSgpO1xuXHRcdFx0dGhpcy5faW52b2NhdGlvbnMuY29tcGxldGUoKTtcblx0XHRcdHRoaXMuX3Jlc3BvbnNlcy5jb21wbGV0ZSgpO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvbkV2ZW50cy5jb21wbGV0ZSgpO1xuXHRcdH1cblx0XHRfaGFuZGxlSW5jb21pbmcoZGF0YSkge1xuXHRcdFx0aWYgKCFkYXRhIHx8IHR5cGVvZiBkYXRhICE9PSBcIm9iamVjdFwiKSByZXR1cm47XG5cdFx0XHR0aGlzLl9pbmJvdW5kLm5leHQoZGF0YSk7XG5cdFx0XHRzd2l0Y2ggKGRhdGEudHlwZSkge1xuXHRcdFx0XHRjYXNlIFwicmVxdWVzdFwiOlxuXHRcdFx0XHRcdGlmIChkYXRhLmNoYW5uZWwgPT09IHRoaXMuX25hbWUpIHRoaXMuX2hhbmRsZVJlcXVlc3QoZGF0YSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJyZXNwb25zZVwiOlxuXHRcdFx0XHRcdHRoaXMuX2hhbmRsZVJlc3BvbnNlKGRhdGEpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiZXZlbnRcIjpcblx0XHRcdFx0XHR0aGlzLl9oYW5kbGVFdmVudChkYXRhKTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSBcInNpZ25hbFwiOiB0aGlzLl9oYW5kbGVTaWduYWwoZGF0YSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogSGFuZGxlIGFuIGluY29taW5nIGBldmVudGAgbWVzc2FnZS5cblx0XHQqXG5cdFx0KiBXSFk6IGEgcmVtb3RlIGNvbnRleHQgdGhhdCBtaXJyb3JzIGEgbG9jYWwgb2JqZWN0IHNlbmRzIGl0cyBjaGFuZ2VzIGFzXG5cdFx0KiBgZXZlbnRgIG1lc3NhZ2VzIHdpdGggdGhlIGByZW1vdGUtY2hhbmdlYCB0eXBlLiBUaGUgZXZlbnQgaXMgYXBwbGllZCB0b1xuXHRcdCogdGhlIGJvdW5kIGxvY2FsIHRhcmdldCwgd2hpY2ggd2FrZXMgdGhlIGxvY2FsIHJlYWN0aXZpdHkgKG9iamVjdC50c1xuXHRcdCogc3Vic2NyaWJlcnMgaW5jbHVkZWQpLlxuXHRcdCovXG5cdFx0X2hhbmRsZUV2ZW50KGRhdGEpIHtcblx0XHRcdGNvbnN0IHBheWxvYWQgPSBkYXRhPy5wYXlsb2FkO1xuXHRcdFx0aWYgKCFwYXlsb2FkIHx8IHBheWxvYWQudHlwZSAhPT0gXCJyZW1vdGUtY2hhbmdlXCIpIHJldHVybjtcblx0XHRcdGNvbnN0IGNoYW5nZSA9IHBheWxvYWQuZGF0YTtcblx0XHRcdGlmICghY2hhbmdlKSByZXR1cm47XG5cdFx0XHRjb25zdCBzZW5kZXIgPSBkYXRhLnNlbmRlciA/PyBjaGFuZ2UuY2hhbm5lbDtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGZvciAoY29uc3QgYmluZGluZyBvZiB0aGlzLl9yZW1vdGVCaW5kaW5nTGlzdCkge1xuXHRcdFx0XHRcdGlmIChiaW5kaW5nLnJlbW90ZUNoYW5uZWwgIT09IHNlbmRlcikgY29udGludWU7XG5cdFx0XHRcdFx0aWYgKGJpbmRpbmcucHJvcHM/Lmxlbmd0aCAmJiAhYmluZGluZy5wcm9wcy5pbmNsdWRlcyhjaGFuZ2UucHJvcCkpIGNvbnRpbnVlO1xuXHRcdFx0XHRcdGFwcGx5UmVtb3RlQ2hhbmdlKGJpbmRpbmcudGFyZ2V0LCB7XG5cdFx0XHRcdFx0XHRwcm9wOiBjaGFuZ2UucHJvcCxcblx0XHRcdFx0XHRcdG9sZFZhbHVlOiBjaGFuZ2Uub2xkVmFsdWUsXG5cdFx0XHRcdFx0XHRuZXdWYWx1ZTogY2hhbmdlLm5ld1ZhbHVlLFxuXHRcdFx0XHRcdFx0Y2hhbm5lbDogc2VuZGVyLFxuXHRcdFx0XHRcdFx0c2VuZGVyOiBkYXRhLmNoYW5uZWxcblx0XHRcdFx0XHR9KTtcblx0XHRcdFx0fVxuXHRcdFx0fSBjYXRjaCB7fVxuXHRcdH1cblx0XHRfaGFuZGxlUmVzcG9uc2UoZGF0YSkge1xuXHRcdFx0Y29uc3QgaWQgPSBkYXRhLnJlcUlkID8/IGRhdGEuaWQ7XG5cdFx0XHRjb25zdCByZXNvbHZlcnMgPSB0aGlzLl9wZW5kaW5nLmdldChpZCk7XG5cdFx0XHRpZiAocmVzb2x2ZXJzKSB7XG5cdFx0XHRcdHRoaXMuX3BlbmRpbmcuZGVsZXRlKGlkKTtcblx0XHRcdFx0aWYgKGRhdGEucGF5bG9hZD8uZXJyb3IpIHJlc29sdmVycy5yZWplY3QobmV3IEVycm9yKGRhdGEucGF5bG9hZC5lcnJvcikpO1xuXHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRjb25zdCByZXN1bHQgPSBkYXRhLnBheWxvYWQ/LnJlc3VsdDtcblx0XHRcdFx0XHRjb25zdCBkZXNjcmlwdG9yID0gZGF0YS5wYXlsb2FkPy5kZXNjcmlwdG9yO1xuXHRcdFx0XHRcdGlmIChyZXN1bHQgIT09IG51bGwgJiYgcmVzdWx0ICE9PSB2b2lkIDApIHJlc29sdmVycy5yZXNvbHZlKHJlc3VsdCk7XG5cdFx0XHRcdFx0ZWxzZSBpZiAoZGVzY3JpcHRvcikgcmVzb2x2ZXJzLnJlc29sdmUodGhpcy53cmFwRGVzY3JpcHRvcihkZXNjcmlwdG9yLCBkYXRhLnNlbmRlcikpO1xuXHRcdFx0XHRcdGVsc2UgcmVzb2x2ZXJzLnJlc29sdmUodm9pZCAwKTtcblx0XHRcdFx0fVxuXHRcdFx0XHR0aGlzLl9yZXNwb25zZXMubmV4dCh7XG5cdFx0XHRcdFx0aWQsXG5cdFx0XHRcdFx0Y2hhbm5lbDogZGF0YS5jaGFubmVsLFxuXHRcdFx0XHRcdHNlbmRlcjogZGF0YS5zZW5kZXIsXG5cdFx0XHRcdFx0cmVzdWx0OiBkYXRhLnBheWxvYWQ/LnJlc3VsdCxcblx0XHRcdFx0XHRkZXNjcmlwdG9yOiBkYXRhLnBheWxvYWQ/LmRlc2NyaXB0b3IsXG5cdFx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpXG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRhc3luYyBfaGFuZGxlUmVxdWVzdChkYXRhKSB7XG5cdFx0XHRjb25zdCBwYXlsb2FkID0gZGF0YS5wYXlsb2FkO1xuXHRcdFx0aWYgKCFwYXlsb2FkKSByZXR1cm47XG5cdFx0XHRjb25zdCB7IGFjdGlvbiwgcGF0aCwgYXJncywgc2VuZGVyIH0gPSBwYXlsb2FkO1xuXHRcdFx0Y29uc3QgcmVxSWQgPSBkYXRhLnJlcUlkID8/IGRhdGEuaWQ7XG5cdFx0XHR0aGlzLl9pbnZvY2F0aW9ucy5uZXh0KHtcblx0XHRcdFx0aWQ6IHJlcUlkLFxuXHRcdFx0XHRjaGFubmVsOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHRzZW5kZXIsXG5cdFx0XHRcdGFjdGlvbixcblx0XHRcdFx0cGF0aCxcblx0XHRcdFx0YXJnczogYXJncyA/PyBbXSxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpLFxuXHRcdFx0XHRjb250ZXh0VHlwZTogZGV0ZWN0SW5jb21pbmdDb250ZXh0VHlwZShkYXRhKVxuXHRcdFx0fSk7XG5cdFx0XHRjb25zdCB7IHJlc3VsdCwgdG9UcmFuc2ZlciwgbmV3UGF0aCB9ID0gYXdhaXQgdGhpcy5fZXhlY3V0ZUFjdGlvbihhY3Rpb24sIHBhdGgsIGFyZ3MgPz8gW10sIHNlbmRlcik7XG5cdFx0XHRhd2FpdCB0aGlzLl9zZW5kUmVzcG9uc2UocmVxSWQsIGFjdGlvbiwgc2VuZGVyLCBuZXdQYXRoLCByZXN1bHQsIHRvVHJhbnNmZXIpO1xuXHRcdH1cblx0XHRhc3luYyBfZXhlY3V0ZUFjdGlvbihhY3Rpb24sIHBhdGgsIGFyZ3MsIHNlbmRlcikge1xuXHRcdFx0Y29uc3QgeyByZXN1bHQsIHRvVHJhbnNmZXIsIHBhdGg6IG5ld1BhdGggfSA9IGV4ZWN1dGVBY3Rpb24oYWN0aW9uLCBwYXRoLCBhcmdzLCB7XG5cdFx0XHRcdGNoYW5uZWw6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHNlbmRlcixcblx0XHRcdFx0cmVmbGVjdDogdGhpcy5fY29uZmlnLnJlZmxlY3Rcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0cmVzdWx0OiBhd2FpdCByZXN1bHQsXG5cdFx0XHRcdHRvVHJhbnNmZXIsXG5cdFx0XHRcdG5ld1BhdGhcblx0XHRcdH07XG5cdFx0fVxuXHRcdGFzeW5jIF9zZW5kUmVzcG9uc2UocmVxSWQsIGFjdGlvbiwgc2VuZGVyLCBwYXRoLCByYXdSZXN1bHQsIHRvVHJhbnNmZXIpIHtcblx0XHRcdGNvbnN0IHsgcmVzcG9uc2U6IGNvcmVSZXNwb25zZSwgdHJhbnNmZXIgfSA9IGF3YWl0IGJ1aWxkUmVzcG9uc2UocmVxSWQsIGFjdGlvbiwgdGhpcy5fbmFtZSwgc2VuZGVyLCBwYXRoLCByYXdSZXN1bHQsIHRvVHJhbnNmZXIpO1xuXHRcdFx0Y29uc3QgcmVzcG9uc2UgPSB7XG5cdFx0XHRcdGlkOiByZXFJZCxcblx0XHRcdFx0Li4uY29yZVJlc3BvbnNlLFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KCksXG5cdFx0XHRcdHRyYW5zZmVyYWJsZTogdHJhbnNmZXJcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9zZW5kKHNlbmRlciwgcmVzcG9uc2UsIHRyYW5zZmVyKTtcblx0XHR9XG5cdFx0X2hhbmRsZVNpZ25hbChkYXRhKSB7XG5cdFx0XHRjb25zdCBwYXlsb2FkID0gZGF0YT8ucGF5bG9hZCA/PyB7fTtcblx0XHRcdGNvbnN0IHJlbW90ZUNoYW5uZWwgPSBwYXlsb2FkLmZyb20gPz8gZGF0YS5zZW5kZXIgPz8gXCJ1bmtub3duXCI7XG5cdFx0XHRjb25zdCB0cmFuc3BvcnRUeXBlID0gZGF0YS50cmFuc3BvcnRUeXBlID8/IHRoaXMuX3RyYW5zcG9ydHMuZ2V0KGRhdGEuY2hhbm5lbCk/LnRyYW5zcG9ydFR5cGUgPz8gXCJpbnRlcm5hbFwiO1xuXHRcdFx0Y29uc3QgY29ubmVjdGlvbiA9IHRoaXMuX3JlZ2lzdGVyQ29ubmVjdGlvbih7XG5cdFx0XHRcdGxvY2FsQ2hhbm5lbDogdGhpcy5fbmFtZSxcblx0XHRcdFx0cmVtb3RlQ2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiBkYXRhLnNlbmRlciA/PyByZW1vdGVDaGFubmVsLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlLFxuXHRcdFx0XHRkaXJlY3Rpb246IFwiaW5jb21pbmdcIlxuXHRcdFx0fSk7XG5cdFx0XHR0aGlzLl9tYXJrQ29ubmVjdGlvbk5vdGlmaWVkKGNvbm5lY3Rpb24sIHBheWxvYWQpO1xuXHRcdH1cblx0XHRfcmVnaXN0ZXJDb25uZWN0aW9uKHBhcmFtcykge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2Nvbm5lY3Rpb25SZWdpc3RyeS5yZWdpc3RlcihwYXJhbXMpO1xuXHRcdH1cblx0XHRfbWFya0Nvbm5lY3Rpb25Ob3RpZmllZChjb25uZWN0aW9uLCBwYXlsb2FkKSB7XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9uUmVnaXN0cnkubWFya05vdGlmaWVkKGNvbm5lY3Rpb24sIHBheWxvYWQpO1xuXHRcdH1cblx0XHRfZW1pdENvbm5lY3Rpb25TaWduYWwoYmluZGluZywgc2lnbmFsVHlwZSwgcGF5bG9hZCA9IHt9KSB7XG5cdFx0XHRjb25zdCBtZXNzYWdlID0ge1xuXHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdHR5cGU6IFwic2lnbmFsXCIsXG5cdFx0XHRcdGNoYW5uZWw6IGJpbmRpbmcudGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBiaW5kaW5nLnRyYW5zcG9ydFR5cGUsXG5cdFx0XHRcdHBheWxvYWQ6IHtcblx0XHRcdFx0XHR0eXBlOiBzaWduYWxUeXBlLFxuXHRcdFx0XHRcdGZyb206IHRoaXMuX25hbWUsXG5cdFx0XHRcdFx0dG86IGJpbmRpbmcudGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0XHQuLi5wYXlsb2FkXG5cdFx0XHRcdH0sXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fTtcblx0XHRcdChiaW5kaW5nPy5zZW5kZXIgPz8gYmluZGluZz8ucG9zdE1lc3NhZ2UpPy5jYWxsKGJpbmRpbmcsIG1lc3NhZ2UpO1xuXHRcdFx0Y29uc3QgY29ubmVjdGlvbiA9IHRoaXMuX3JlZ2lzdGVyQ29ubmVjdGlvbih7XG5cdFx0XHRcdGxvY2FsQ2hhbm5lbDogdGhpcy5fbmFtZSxcblx0XHRcdFx0cmVtb3RlQ2hhbm5lbDogYmluZGluZy50YXJnZXRDaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGU6IGJpbmRpbmcudHJhbnNwb3J0VHlwZSxcblx0XHRcdFx0ZGlyZWN0aW9uOiBcIm91dGdvaW5nXCJcblx0XHRcdH0pO1xuXHRcdFx0dGhpcy5fbWFya0Nvbm5lY3Rpb25Ob3RpZmllZChjb25uZWN0aW9uLCBtZXNzYWdlLnBheWxvYWQpO1xuXHRcdH1cblx0XHRfc2VuZFNpZ25hbFRvVGFyZ2V0KHRhcmdldCwgdHJhbnNwb3J0VHlwZSwgcGF5bG9hZCwgc2lnbmFsVHlwZSkge1xuXHRcdFx0Y29uc3QgbWVzc2FnZSA9IHtcblx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHR0eXBlOiBcInNpZ25hbFwiLFxuXHRcdFx0XHRjaGFubmVsOiBwYXlsb2FkLnRvID8/IHRoaXMuX25hbWUsXG5cdFx0XHRcdHNlbmRlcjogdGhpcy5fbmFtZSxcblx0XHRcdFx0dHJhbnNwb3J0VHlwZSxcblx0XHRcdFx0cGF5bG9hZDoge1xuXHRcdFx0XHRcdHR5cGU6IHNpZ25hbFR5cGUsXG5cdFx0XHRcdFx0Li4ucGF5bG9hZFxuXHRcdFx0XHR9LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH07XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRpZiAodHJhbnNwb3J0VHlwZSA9PT0gXCJ3ZWJzb2NrZXRcIikge1xuXHRcdFx0XHRcdHRhcmdldD8uc2VuZD8uKEpTT04uc3RyaW5naWZ5KG1lc3NhZ2UpKTtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKHRyYW5zcG9ydFR5cGUgPT09IFwiY2hyb21lLXJ1bnRpbWVcIikge1xuXHRcdFx0XHRcdGNocm9tZS5ydW50aW1lPy5zZW5kTWVzc2FnZT8uKG1lc3NhZ2UpO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAodHJhbnNwb3J0VHlwZSA9PT0gXCJjaHJvbWUtdGFic1wiKSB7XG5cdFx0XHRcdFx0Y29uc3QgdGFiSWQgPSBwYXlsb2FkLnRhYklkO1xuXHRcdFx0XHRcdGlmICh0YWJJZCAhPSBudWxsKSBjaHJvbWUudGFicz8uc2VuZE1lc3NhZ2U/Lih0YWJJZCwgbWVzc2FnZSk7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmICh0cmFuc3BvcnRUeXBlID09PSBcImNocm9tZS1wb3J0XCIpIHtcblx0XHRcdFx0XHR0YXJnZXQ/LnBvc3RNZXNzYWdlPy4obWVzc2FnZSk7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmICh0cmFuc3BvcnRUeXBlID09PSBcImNocm9tZS1leHRlcm5hbFwiKSB7XG5cdFx0XHRcdFx0aWYgKHBheWxvYWQuZXh0ZXJuYWxJZCkgY2hyb21lLnJ1bnRpbWU/LnNlbmRNZXNzYWdlPy4ocGF5bG9hZC5leHRlcm5hbElkLCBtZXNzYWdlKTtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0dGFyZ2V0Py5wb3N0TWVzc2FnZT8uKG1lc3NhZ2UsIHsgdHJhbnNmZXI6IFtdIH0pO1xuXHRcdFx0fSBjYXRjaCB7fVxuXHRcdH1cblx0XHRfbWFya0FsbENvbm5lY3Rpb25zQ2xvc2VkKCkge1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LmNsb3NlQWxsKCk7XG5cdFx0fVxuXHRcdF9jcmVhdGVUcmFuc3BvcnRCaW5kaW5nKHRhcmdldCwgdHJhbnNwb3J0VHlwZSwgdGFyZ2V0Q2hhbm5lbCwgb3B0aW9ucykge1xuXHRcdFx0bGV0IHNlbmRlcjtcblx0XHRcdGxldCBjbGVhbnVwO1xuXHRcdFx0c3dpdGNoICh0cmFuc3BvcnRUeXBlKSB7XG5cdFx0XHRcdGNhc2UgXCJ3b3JrZXJcIjpcblx0XHRcdFx0Y2FzZSBcIm1lc3NhZ2UtcG9ydFwiOlxuXHRcdFx0XHRjYXNlIFwiYnJvYWRjYXN0XCI6XG5cdFx0XHRcdFx0aWYgKG9wdGlvbnMuYXV0b1N0YXJ0ICE9PSBmYWxzZSAmJiB0YXJnZXQuc3RhcnQpIHRhcmdldC5zdGFydCgpO1xuXHRcdFx0XHRcdHNlbmRlciA9IChtc2csIHRyYW5zZmVyKSA9PiB0YXJnZXQucG9zdE1lc3NhZ2UobXNnLCB7IHRyYW5zZmVyIH0pO1xuXHRcdFx0XHRcdHtcblx0XHRcdFx0XHRcdGNvbnN0IGxpc3RlbmVyID0gKChlKSA9PiB0aGlzLl9oYW5kbGVJbmNvbWluZyhlLmRhdGEpKTtcblx0XHRcdFx0XHRcdHRhcmdldC5hZGRFdmVudExpc3RlbmVyPy4oXCJtZXNzYWdlXCIsIGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiB0YXJnZXQucmVtb3ZlRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCBsaXN0ZW5lcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwid2Vic29ja2V0XCI6XG5cdFx0XHRcdFx0c2VuZGVyID0gKG1zZykgPT4gdGFyZ2V0LnNlbmQoSlNPTi5zdHJpbmdpZnkobXNnKSk7XG5cdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0Y29uc3QgbGlzdGVuZXIgPSAoKGUpID0+IHtcblx0XHRcdFx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRcdFx0XHR0aGlzLl9oYW5kbGVJbmNvbWluZyhKU09OLnBhcnNlKGUuZGF0YSkpO1xuXHRcdFx0XHRcdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRcdHRhcmdldC5hZGRFdmVudExpc3RlbmVyPy4oXCJtZXNzYWdlXCIsIGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiB0YXJnZXQucmVtb3ZlRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCBsaXN0ZW5lcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiY2hyb21lLXJ1bnRpbWVcIjpcblx0XHRcdFx0XHRzZW5kZXIgPSAobXNnKSA9PiBjaHJvbWUucnVudGltZS5zZW5kTWVzc2FnZShtc2cpO1xuXHRcdFx0XHRcdHtcblx0XHRcdFx0XHRcdGNvbnN0IGxpc3RlbmVyID0gKG1zZykgPT4gdGhpcy5faGFuZGxlSW5jb21pbmcobXNnKTtcblx0XHRcdFx0XHRcdGNocm9tZS5ydW50aW1lLm9uTWVzc2FnZT8uYWRkTGlzdGVuZXI/LihsaXN0ZW5lcik7XG5cdFx0XHRcdFx0XHRjbGVhbnVwID0gKCkgPT4gY2hyb21lLnJ1bnRpbWUub25NZXNzYWdlPy5yZW1vdmVMaXN0ZW5lcj8uKGxpc3RlbmVyKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJjaHJvbWUtdGFic1wiOlxuXHRcdFx0XHRcdHNlbmRlciA9IChtc2cpID0+IHtcblx0XHRcdFx0XHRcdGlmIChvcHRpb25zLnRhYklkICE9IG51bGwpIGNocm9tZS50YWJzPy5zZW5kTWVzc2FnZT8uKG9wdGlvbnMudGFiSWQsIG1zZyk7XG5cdFx0XHRcdFx0fTtcblx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRjb25zdCBsaXN0ZW5lciA9IChtc2csIHNlbmRlck1ldGEpID0+IHtcblx0XHRcdFx0XHRcdFx0aWYgKG9wdGlvbnMudGFiSWQgIT0gbnVsbCAmJiBzZW5kZXJNZXRhPy50YWI/LmlkICE9PSBvcHRpb25zLnRhYklkKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0XHRcdHRoaXMuX2hhbmRsZUluY29taW5nKG1zZyk7XG5cdFx0XHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRcdGNocm9tZS5ydW50aW1lLm9uTWVzc2FnZT8uYWRkTGlzdGVuZXI/LihsaXN0ZW5lcik7XG5cdFx0XHRcdFx0XHRjbGVhbnVwID0gKCkgPT4gY2hyb21lLnJ1bnRpbWUub25NZXNzYWdlPy5yZW1vdmVMaXN0ZW5lcj8uKGxpc3RlbmVyKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJjaHJvbWUtcG9ydFwiOlxuXHRcdFx0XHRcdGlmICh0YXJnZXQ/LnBvc3RNZXNzYWdlICYmIHRhcmdldD8ub25NZXNzYWdlPy5hZGRMaXN0ZW5lcikge1xuXHRcdFx0XHRcdFx0c2VuZGVyID0gKG1zZykgPT4gdGFyZ2V0LnBvc3RNZXNzYWdlKG1zZyk7XG5cdFx0XHRcdFx0XHRjb25zdCBsaXN0ZW5lciA9IChtc2cpID0+IHRoaXMuX2hhbmRsZUluY29taW5nKG1zZyk7XG5cdFx0XHRcdFx0XHR0YXJnZXQub25NZXNzYWdlLmFkZExpc3RlbmVyKGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0XHRcdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0XHRcdFx0dGFyZ2V0Lm9uTWVzc2FnZS5yZW1vdmVMaXN0ZW5lcihsaXN0ZW5lcik7XG5cdFx0XHRcdFx0XHRcdH0gY2F0Y2gge31cblx0XHRcdFx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRcdFx0XHR0YXJnZXQuZGlzY29ubmVjdD8uKCk7XG5cdFx0XHRcdFx0XHRcdH0gY2F0Y2gge31cblx0XHRcdFx0XHRcdH07XG5cdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdGNvbnN0IHBvcnROYW1lID0gb3B0aW9ucy5wb3J0TmFtZSA/PyB0YXJnZXRDaGFubmVsO1xuXHRcdFx0XHRcdFx0Y29uc3QgcG9ydCA9IG9wdGlvbnMudGFiSWQgIT0gbnVsbCAmJiBjaHJvbWUudGFicz8uY29ubmVjdCA/IGNocm9tZS50YWJzLmNvbm5lY3Qob3B0aW9ucy50YWJJZCwgeyBuYW1lOiBwb3J0TmFtZSB9KSA6IGNocm9tZS5ydW50aW1lLmNvbm5lY3QoeyBuYW1lOiBwb3J0TmFtZSB9KTtcblx0XHRcdFx0XHRcdHNlbmRlciA9IChtc2cpID0+IHBvcnQucG9zdE1lc3NhZ2UobXNnKTtcblx0XHRcdFx0XHRcdGNvbnN0IGxpc3RlbmVyID0gKG1zZykgPT4gdGhpcy5faGFuZGxlSW5jb21pbmcobXNnKTtcblx0XHRcdFx0XHRcdHBvcnQub25NZXNzYWdlLmFkZExpc3RlbmVyKGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0XHRcdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0XHRcdFx0cG9ydC5vbk1lc3NhZ2UucmVtb3ZlTGlzdGVuZXIobGlzdGVuZXIpO1xuXHRcdFx0XHRcdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRcdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0XHRcdFx0cG9ydC5kaXNjb25uZWN0KCk7XG5cdFx0XHRcdFx0XHRcdH0gY2F0Y2gge31cblx0XHRcdFx0XHRcdH07XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiY2hyb21lLWV4dGVybmFsXCI6XG5cdFx0XHRcdFx0c2VuZGVyID0gKG1zZykgPT4ge1xuXHRcdFx0XHRcdFx0aWYgKG9wdGlvbnMuZXh0ZXJuYWxJZCkgY2hyb21lLnJ1bnRpbWUuc2VuZE1lc3NhZ2Uob3B0aW9ucy5leHRlcm5hbElkLCBtc2cpO1xuXHRcdFx0XHRcdH07XG5cdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0Y29uc3QgbGlzdGVuZXIgPSAobXNnKSA9PiB7XG5cdFx0XHRcdFx0XHRcdHRoaXMuX2hhbmRsZUluY29taW5nKG1zZyk7XG5cdFx0XHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRcdGNocm9tZS5ydW50aW1lLm9uTWVzc2FnZUV4dGVybmFsPy5hZGRMaXN0ZW5lcj8uKGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiBjaHJvbWUucnVudGltZS5vbk1lc3NhZ2VFeHRlcm5hbD8ucmVtb3ZlTGlzdGVuZXI/LihsaXN0ZW5lcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwic2VsZlwiOlxuXHRcdFx0XHRcdHNlbmRlciA9IChtc2csIHRyYW5zZmVyKSA9PiBnbG9iYWxUaGlzLnBvc3RNZXNzYWdlPy4obXNnLCB7IHRyYW5zZmVyOiB0cmFuc2ZlciA/PyBbXSB9KTtcblx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRjb25zdCBsaXN0ZW5lciA9ICgoZSkgPT4gdGhpcy5faGFuZGxlSW5jb21pbmcoZS5kYXRhKSk7XG5cdFx0XHRcdFx0XHRnbG9iYWxUaGlzLmFkZEV2ZW50TGlzdGVuZXI/LihcIm1lc3NhZ2VcIiwgbGlzdGVuZXIpO1xuXHRcdFx0XHRcdFx0Y2xlYW51cCA9ICgpID0+IGdsb2JhbFRoaXMucmVtb3ZlRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCBsaXN0ZW5lcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRcdGlmIChvcHRpb25zLm9uTWVzc2FnZSkgY2xlYW51cCA9IG9wdGlvbnMub25NZXNzYWdlKChtc2cpID0+IHRoaXMuX2hhbmRsZUluY29taW5nKG1zZykpO1xuXHRcdFx0XHRcdHNlbmRlciA9IChtc2cpID0+IHRhcmdldD8ucG9zdE1lc3NhZ2U/Lihtc2cpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0dGFyZ2V0LFxuXHRcdFx0XHR0YXJnZXRDaGFubmVsLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlLFxuXHRcdFx0XHRzZW5kZXIsXG5cdFx0XHRcdGNsZWFudXAsXG5cdFx0XHRcdHBvc3RNZXNzYWdlOiAobWVzc2FnZSwgb3B0aW9ucykgPT4gc2VuZGVyPy4obWVzc2FnZSwgb3B0aW9ucyksXG5cdFx0XHRcdHN0YXJ0OiAoKSA9PiB0YXJnZXQ/LnN0YXJ0Py4oKSxcblx0XHRcdFx0Y2xvc2U6ICgpID0+IHRhcmdldD8uY2xvc2U/LigpXG5cdFx0XHR9O1xuXHRcdH1cblx0XHRfc2VuZCh0YXJnZXRDaGFubmVsLCBtZXNzYWdlLCB0cmFuc2Zlcikge1xuXHRcdFx0Y29uc3QgYmluZGluZyA9IHRoaXMuX3RyYW5zcG9ydHMuZ2V0KHRhcmdldENoYW5uZWwpID8/IHRoaXMuX2RlZmF1bHRUcmFuc3BvcnQ7XG5cdFx0XHQoYmluZGluZz8uc2VuZGVyID8/IGJpbmRpbmc/LnBvc3RNZXNzYWdlKT8uY2FsbChiaW5kaW5nLCBtZXNzYWdlLCB0cmFuc2Zlcik7XG5cdFx0fVxuXHRcdF9nZXREZWZhdWx0VGFyZ2V0KCkge1xuXHRcdFx0aWYgKHRoaXMuX2RlZmF1bHRUcmFuc3BvcnQpIHJldHVybiB0aGlzLl9kZWZhdWx0VHJhbnNwb3J0LnRhcmdldENoYW5uZWw7XG5cdFx0XHRyZXR1cm4gXCJ3b3JrZXJcIjtcblx0XHR9XG5cdFx0X2luZmVyVGFyZ2V0Q2hhbm5lbCh0YXJnZXQsIHRyYW5zcG9ydFR5cGUpIHtcblx0XHRcdGlmICh0cmFuc3BvcnRUeXBlID09PSBcIndvcmtlclwiKSByZXR1cm4gXCJ3b3JrZXJcIjtcblx0XHRcdGlmICh0cmFuc3BvcnRUeXBlID09PSBcImJyb2FkY2FzdFwiICYmIHRhcmdldC5uYW1lKSByZXR1cm4gdGFyZ2V0Lm5hbWU7XG5cdFx0XHRpZiAodHJhbnNwb3J0VHlwZSA9PT0gXCJzZWxmXCIpIHJldHVybiBcInNlbGZcIjtcblx0XHRcdHJldHVybiBgJHt0cmFuc3BvcnRUeXBlfS0ke1VVSUR2NCgpLnNsaWNlKDAsIDgpfWA7XG5cdFx0fVxuXHRcdF9jcmVhdGVQcm94eSh0YXJnZXRDaGFubmVsLCBiYXNlUGF0aCkge1xuXHRcdFx0Y29uc3QgaW52b2tlciA9IChhY3Rpb24sIHBhdGgsIGFyZ3MpID0+IHtcblx0XHRcdFx0cmV0dXJuIHRoaXMuaW52b2tlKHRhcmdldENoYW5uZWwsIGFjdGlvbiwgcGF0aCwgYXJncyk7XG5cdFx0XHR9O1xuXHRcdFx0cmV0dXJuIGNyZWF0ZVJlbW90ZVByb3h5KGludm9rZXIsIHtcblx0XHRcdFx0Y2hhbm5lbDogdGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0YmFzZVBhdGgsXG5cdFx0XHRcdGNhY2hlOiB0cnVlLFxuXHRcdFx0XHR0aW1lb3V0OiB0aGlzLl9jb25maWcudGltZW91dFxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdF9pc1dvcmtlckNvbnRleHQoKSB7XG5cdFx0XHRyZXR1cm4gW1xuXHRcdFx0XHRcIndvcmtlclwiLFxuXHRcdFx0XHRcInNoYXJlZC13b3JrZXJcIixcblx0XHRcdFx0XCJzZXJ2aWNlLXdvcmtlclwiXG5cdFx0XHRdLmluY2x1ZGVzKHRoaXMuX2NvbnRleHRUeXBlKTtcblx0XHR9XG5cdH07XG5cdC8qKlxuXHQqIENyZWF0ZSBhIHVuaWZpZWQgY2hhbm5lbFxuXHQqXG5cdCogQGV4YW1wbGVcblx0KiAvLyBJbiB3b3JrZXJcblx0KiBjb25zdCBjaGFubmVsID0gY3JlYXRlVW5pZmllZENoYW5uZWwoXCJ3b3JrZXJcIik7XG5cdCogY2hhbm5lbC5leHBvc2UoXCJjYWxjXCIsIHsgYWRkOiAoYSwgYikgPT4gYSArIGIgfSk7XG5cdCpcblx0KiAvLyBJbiBob3N0XG5cdCogY29uc3QgY2hhbm5lbCA9IGNyZWF0ZVVuaWZpZWRDaGFubmVsKFwiaG9zdFwiKTtcblx0KiBjaGFubmVsLmNvbm5lY3Qod29ya2VyKTtcblx0KiBjb25zdCBjYWxjID0gY2hhbm5lbC5wcm94eShcIndvcmtlclwiLCBbXCJjYWxjXCJdKTtcblx0KiBhd2FpdCBjYWxjLmFkZCgyLCAzKTsgLy8gNVxuXHQqL1xuXHRmdW5jdGlvbiBjcmVhdGVVbmlmaWVkQ2hhbm5lbChjb25maWcpIHtcblx0XHRyZXR1cm4gbmV3IFVuaWZpZWRDaGFubmVsKGNvbmZpZyk7XG5cdH1cblx0bGV0IFdPUktFUl9DSEFOTkVMID0gbnVsbDtcblx0LyoqXG5cdCogR2V0IHRoZSB3b3JrZXIncyB1bmlmaWVkIGNoYW5uZWwgKGF1dG8tY3JlYXRlZCBpbiB3b3JrZXIgY29udGV4dClcblx0Ki9cblx0ZnVuY3Rpb24gZ2V0V29ya2VyQ2hhbm5lbCgpIHtcblx0XHRpZiAoIVdPUktFUl9DSEFOTkVMKSB7XG5cdFx0XHRjb25zdCBjb250ZXh0VHlwZSA9IGRldGVjdENvbnRleHRUeXBlKCk7XG5cdFx0XHRpZiAoW1xuXHRcdFx0XHRcIndvcmtlclwiLFxuXHRcdFx0XHRcInNoYXJlZC13b3JrZXJcIixcblx0XHRcdFx0XCJzZXJ2aWNlLXdvcmtlclwiXG5cdFx0XHRdLmluY2x1ZGVzKGNvbnRleHRUeXBlKSkgV09SS0VSX0NIQU5ORUwgPSBjcmVhdGVVbmlmaWVkQ2hhbm5lbCh7XG5cdFx0XHRcdG5hbWU6IFwid29ya2VyXCIsXG5cdFx0XHRcdGF1dG9MaXN0ZW46IHRydWVcblx0XHRcdH0pO1xuXHRcdFx0ZWxzZSBXT1JLRVJfQ0hBTk5FTCA9IGNyZWF0ZVVuaWZpZWRDaGFubmVsKHtcblx0XHRcdFx0bmFtZTogXCJob3N0XCIsXG5cdFx0XHRcdGF1dG9MaXN0ZW46IGZhbHNlXG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0cmV0dXJuIFdPUktFUl9DSEFOTkVMO1xuXHR9XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL2NvcmUvQWxpYXMudHNcblx0Y29uc3QgVFMgPSB7XG5cdFx0cmpiOiBcInJlamVjdEJ5XCIsXG5cdFx0cnZiOiBcInJlc29sdmVCeVwiLFxuXHRcdHJqOiBcInJlamVjdFwiLFxuXHRcdHJ2OiBcInJlc29sdmVcIixcblx0XHRjcjogXCJjcmVhdGVcIixcblx0XHRjczogXCJjcmVhdGVTeW5jXCIsXG5cdFx0YTogXCJhcnJheVwiLFxuXHRcdHRhOiBcInR5cGVkYXJyYXlcIixcblx0XHR1ZGY6IFwidW5kZWZpbmVkXCJcblx0fTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvY29yZS9Vc2VmdWwudHNcblx0Y29uc3QgVHJhbnNmZXJhYmxlID0gW1xuXHRcdHR5cGVvZiBBcnJheUJ1ZmZlciAhPSBUUy51ZGYgPyBBcnJheUJ1ZmZlciA6IG51bGwsXG5cdFx0dHlwZW9mIE1lc3NhZ2VQb3J0ICE9IFRTLnVkZiA/IE1lc3NhZ2VQb3J0IDogbnVsbCxcblx0XHR0eXBlb2YgUmVhZGFibGVTdHJlYW0gIT0gVFMudWRmID8gUmVhZGFibGVTdHJlYW0gOiBudWxsLFxuXHRcdHR5cGVvZiBXcml0YWJsZVN0cmVhbSAhPSBUUy51ZGYgPyBXcml0YWJsZVN0cmVhbSA6IG51bGwsXG5cdFx0dHlwZW9mIFRyYW5zZm9ybVN0cmVhbSAhPSBUUy51ZGYgPyBUcmFuc2Zvcm1TdHJlYW0gOiBudWxsLFxuXHRcdHR5cGVvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtICE9IFRTLnVkZiA/IFdlYlRyYW5zcG9ydFJlY2VpdmVTdHJlYW0gOiBudWxsLFxuXHRcdHR5cGVvZiBXZWJUcmFuc3BvcnRTZW5kU3RyZWFtICE9IFRTLnVkZiA/IFdlYlRyYW5zcG9ydFNlbmRTdHJlYW0gOiBudWxsLFxuXHRcdHR5cGVvZiBBdWRpb0RhdGEgIT0gVFMudWRmID8gQXVkaW9EYXRhIDogbnVsbCxcblx0XHR0eXBlb2YgSW1hZ2VCaXRtYXAgIT0gVFMudWRmID8gSW1hZ2VCaXRtYXAgOiBudWxsLFxuXHRcdHR5cGVvZiBWaWRlb0ZyYW1lICE9IFRTLnVkZiA/IFZpZGVvRnJhbWUgOiBudWxsLFxuXHRcdHR5cGVvZiBPZmZzY3JlZW5DYW52YXMgIT0gVFMudWRmID8gT2Zmc2NyZWVuQ2FudmFzIDogbnVsbCxcblx0XHR0eXBlb2YgUlRDRGF0YUNoYW5uZWwgIT0gVFMudWRmID8gUlRDRGF0YUNoYW5uZWwgOiBudWxsXG5cdF0uZmlsdGVyKChFKSA9PiBFICE9IG51bGwpO1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L3V0aWxzL0Vudi50c1xuLyoqXG5cdCogQmFzZSBVUkwgZm9yIGBuZXcgVVJMKHdvcmtlclBhdGgsIGJhc2UpYCB3aGVuIHNwYXduaW5nIHdvcmtlcnMgZnJvbSBhIHN0cmluZyBzcGVjaWZpZXIuXG5cdCpcblx0KiBQcmVmZXIgYFdvcmtlckdsb2JhbFNjb3BlYCAvIGB3aW5kb3dgIFVSTHMgc28gdGhpcyBtb2R1bGUgc3RheXMgKipgaW1wb3J0Lm1ldGFgLWZyZWUqKi5cblx0KiBJbmNsdWRpbmcgYGltcG9ydC5tZXRhLnVybGAgYW55d2hlcmUgaW4gdGhlIHVuaWZvcm0gZ3JhcGggdHJpcHMgUm9sbGRvd24ncyBgRU1QVFlfSU1QT1JUX01FVEFgXG5cdCogd2hlbiB0aGUgUFdBIHNlcnZpY2Ugd29ya2VyIGlzIGJ1aWx0IGFzIElJRkUgKGB2aXRlLXBsdWdpbi1wd2FgIGluamVjdE1hbmlmZXN0KS5cblx0KlxuXHQqIERlZGljYXRlZCB3b3JrZXIgdGhyZWFkcyBleHBvc2UgYGdsb2JhbFRoaXMubG9jYXRpb25gIGF0IHRoZSB3b3JrZXIgc2NyaXB0IFVSTDsgTVYzIFNXIGV4cG9zZXMgdGhlXG5cdCovXG5cdGZ1bmN0aW9uIGdldFdvcmtlclJlc29sdmVCYXNlVXJsKCkge1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBocmVmID0gZ2xvYmFsVGhpcy5sb2NhdGlvbj8uaHJlZjtcblx0XHRcdGlmICh0eXBlb2YgaHJlZiA9PT0gXCJzdHJpbmdcIiAmJiBocmVmLmxlbmd0aCA+IDApIHJldHVybiBocmVmO1xuXHRcdH0gY2F0Y2gge31cblx0XHR0cnkge1xuXHRcdFx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgZG9jdW1lbnQuYmFzZVVSSSA9PT0gXCJzdHJpbmdcIiAmJiBkb2N1bWVudC5iYXNlVVJJLmxlbmd0aCA+IDApIHJldHVybiBkb2N1bWVudC5iYXNlVVJJO1xuXHRcdH0gY2F0Y2gge31cblx0XHRyZXR1cm4gXCJcIjtcblx0fVxuXHQvKiogUmVzb2x2ZWQgYWJzb2x1dGUgaHJlZiBmb3IgYC4veGAvYC94YC9hYnNvbHV0ZSB3b3JrZXIgc3BlY2lmaWVycyAoZGVsZWdhdGVzIHRyYWlsaW5nIGAvYCBub3JtYWxpemF0aW9uIHRvIGNhbGxlcnMpLiAqL1xuXHRmdW5jdGlvbiByZXNvbHZlV29ya2VyU3BlY2lmaWVySHJlZihzcGVjKSB7XG5cdFx0Y29uc3QgYmFzZSA9IGdldFdvcmtlclJlc29sdmVCYXNlVXJsKCk7XG5cdFx0aWYgKCFiYXNlLmxlbmd0aCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlt1bmlmb3JtXSBObyBiYXNlIFVSTCBmb3Igd29ya2VyIHJlc29sdXRpb24gKG1pc3NpbmcgbG9jYXRpb24gLyBkb2N1bWVudC5iYXNlVVJJKVwiKTtcblx0XHRjb25zdCBub3JtYWxpemVkID0gc3BlYy5zdGFydHNXaXRoKFwiL1wiKSA/IHNwZWMucmVwbGFjZSgvXlxcLy8sIFwiLi9cIikgOiBzcGVjO1xuXHRcdHJldHVybiBuZXcgVVJMKG5vcm1hbGl6ZWQsIGJhc2UpLmhyZWY7XG5cdH1cblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9jaGFubmVsL0NoYW5uZWxzLnRzXG5cdGNvbnN0IFNFTEZfQ0hBTk5FTCA9IHtcblx0XHRuYW1lOiBcInVua25vd25cIixcblx0XHRpbnN0YW5jZTogbnVsbFxuXHR9O1xuXHRjb25zdCBDSEFOTkVMX01BUCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGNvbnN0IGlzUmVmbGVjdEFjdGlvbiQxID0gKGFjdGlvbikgPT4gWy4uLk9iamVjdC52YWx1ZXMoV1JlZmxlY3RBY3Rpb24pXS5pbmNsdWRlcyhhY3Rpb24pO1xuXHQvKiogQGRlcHJlY2F0ZWQgVXNlIFVuaWZpZWRDaGFubmVsLnJlbW90ZSgpIGluc3RlYWQgKi9cblx0dmFyIFJlbW90ZUNoYW5uZWxIZWxwZXIkMSA9IGNsYXNzIHtcblx0XHRjaGFubmVsTmFtZTtcblx0XHRvcHRpb25zO1xuXHRcdF9jaGFubmVsO1xuXHRcdGNvbnN0cnVjdG9yKGNoYW5uZWxOYW1lLCBvcHRpb25zID0ge30pIHtcblx0XHRcdHRoaXMuY2hhbm5lbE5hbWUgPSBjaGFubmVsTmFtZTtcblx0XHRcdHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG5cdFx0XHR0aGlzLl9jaGFubmVsID0gZ2V0V29ya2VyQ2hhbm5lbCgpO1xuXHRcdH1cblx0XHRyZXF1ZXN0KHBhdGgsIGFjdGlvbiwgYXJncywgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRpZiAodHlwZW9mIHBhdGggPT09IFwic3RyaW5nXCIpIHBhdGggPSBbcGF0aF07XG5cdFx0XHRpZiAoQXJyYXkuaXNBcnJheShhY3Rpb24pICYmIGlzUmVmbGVjdEFjdGlvbiQxKHBhdGgpKSB7XG5cdFx0XHRcdG9wdGlvbnMgPSBhcmdzO1xuXHRcdFx0XHRhcmdzID0gYWN0aW9uO1xuXHRcdFx0XHRhY3Rpb24gPSBwYXRoO1xuXHRcdFx0XHRwYXRoID0gW107XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbC5pbnZva2UodGhpcy5jaGFubmVsTmFtZSwgYWN0aW9uLCBwYXRoLCBhcmdzKTtcblx0XHR9XG5cdFx0ZG9JbXBvcnRNb2R1bGUodXJsLCBvcHRpb25zKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbC5pbXBvcnQodXJsLCB0aGlzLmNoYW5uZWxOYW1lKTtcblx0XHR9XG5cdH07XG5cdC8qKiBAZGVwcmVjYXRlZCBVc2UgVW5pZmllZENoYW5uZWwgaW5zdGVhZCAqL1xuXHR2YXIgQ2hhbm5lbEhhbmRsZXIkMSA9IGNsYXNzIHtcblx0XHRjaGFubmVsO1xuXHRcdG9wdGlvbnM7XG5cdFx0X3VuaWZpZWQ7XG5cdFx0YnJvYWRjYXN0cyA9IHt9O1xuXHRcdGNvbnN0cnVjdG9yKGNoYW5uZWwsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0dGhpcy5jaGFubmVsID0gY2hhbm5lbDtcblx0XHRcdHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG5cdFx0XHR0aGlzLl91bmlmaWVkID0gY3JlYXRlVW5pZmllZENoYW5uZWwoe1xuXHRcdFx0XHRuYW1lOiBjaGFubmVsLFxuXHRcdFx0XHRhdXRvTGlzdGVuOiBmYWxzZVxuXHRcdFx0fSk7XG5cdFx0XHRTRUxGX0NIQU5ORUwubmFtZSA9IGNoYW5uZWw7XG5cdFx0XHRTRUxGX0NIQU5ORUwuaW5zdGFuY2UgPSB0aGlzO1xuXHRcdH1cblx0XHRjcmVhdGVSZW1vdGVDaGFubmVsKGNoYW5uZWwsIG9wdGlvbnMgPSB7fSwgYnJvYWRjYXN0KSB7XG5cdFx0XHRpZiAoYnJvYWRjYXN0KSB7XG5cdFx0XHRcdHRoaXMuX3VuaWZpZWQuYXR0YWNoKGJyb2FkY2FzdCwgeyB0YXJnZXRDaGFubmVsOiBjaGFubmVsIH0pO1xuXHRcdFx0XHR0aGlzLmJyb2FkY2FzdHNbY2hhbm5lbF0gPSBicm9hZGNhc3Q7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gUHJvbWlzZS5yZXNvbHZlKG5ldyBSZW1vdGVDaGFubmVsSGVscGVyJDEoY2hhbm5lbCwgb3B0aW9ucykpO1xuXHRcdH1cblx0XHRnZXRDaGFubmVsKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuY2hhbm5lbDtcblx0XHR9XG5cdFx0cmVxdWVzdChwYXRoLCBhY3Rpb24sIGFyZ3MsIG9wdGlvbnMgPSB7fSwgdG9DaGFubmVsID0gXCJ3b3JrZXJcIikge1xuXHRcdFx0aWYgKHR5cGVvZiBwYXRoID09PSBcInN0cmluZ1wiKSBwYXRoID0gW3BhdGhdO1xuXHRcdFx0aWYgKEFycmF5LmlzQXJyYXkoYWN0aW9uKSAmJiBpc1JlZmxlY3RBY3Rpb24kMShwYXRoKSkge1xuXHRcdFx0XHR0b0NoYW5uZWwgPSBvcHRpb25zO1xuXHRcdFx0XHRvcHRpb25zID0gYXJncztcblx0XHRcdFx0YXJncyA9IGFjdGlvbjtcblx0XHRcdFx0YWN0aW9uID0gcGF0aDtcblx0XHRcdFx0cGF0aCA9IFtdO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHRoaXMuX3VuaWZpZWQuaW52b2tlKHRvQ2hhbm5lbCwgYWN0aW9uLCBwYXRoLCBhcmdzKTtcblx0XHR9XG5cdFx0cmVzb2x2ZVJlc3BvbnNlKHJlcUlkLCByZXN1bHQpIHtcblx0XHRcdHJldHVybiBQcm9taXNlLnJlc29sdmUocmVzdWx0KTtcblx0XHR9XG5cdFx0YXN5bmMgaGFuZGxlQW5kUmVzcG9uc2UocmVxdWVzdCwgcmVxSWQsIHJlc3BvbnNlRm4pIHtcblx0XHRcdGNvbnN0IHJlc3VsdCA9IGF3YWl0IGhhbmRsZVJlcXVlc3QocmVxdWVzdCwgcmVxSWQsIHRoaXMuY2hhbm5lbCk7XG5cdFx0XHRpZiAoIXJlc3VsdCkgcmV0dXJuO1xuXHRcdFx0cmVzcG9uc2VGbj8uKHJlc3VsdC5yZXNwb25zZSwgcmVzdWx0LnRyYW5zZmVyKTtcblx0XHR9XG5cdFx0Y2xvc2UoKSB7XG5cdFx0XHR0aGlzLl91bmlmaWVkLmNsb3NlKCk7XG5cdFx0fVxuXHR9O1xuXHQvKiogQGRlcHJlY2F0ZWQgVXNlIGNyZWF0ZVVuaWZpZWRDaGFubmVsIGluc3RlYWQgKi9cblx0Y29uc3QgaW5pdENoYW5uZWxIYW5kbGVyID0gKGNoYW5uZWwgPSBcIiRob3N0JFwiKSA9PiB7XG5cdFx0aWYgKFNFTEZfQ0hBTk5FTD8uaW5zdGFuY2UgJiYgY2hhbm5lbCA9PT0gXCIkaG9zdCRcIikgcmV0dXJuIFNFTEZfQ0hBTk5FTC5pbnN0YW5jZTtcblx0XHRpZiAoQ0hBTk5FTF9NQVAuaGFzKGNoYW5uZWwpKSByZXR1cm4gQ0hBTk5FTF9NQVAuZ2V0KGNoYW5uZWwpID8/IG51bGw7XG5cdFx0Y29uc3QgJGNoYW5uZWwgPSBuZXcgQ2hhbm5lbEhhbmRsZXIkMShjaGFubmVsKTtcblx0XHRpZiAoY2hhbm5lbCA9PT0gXCIkaG9zdCRcIikge1xuXHRcdFx0U0VMRl9DSEFOTkVMLm5hbWUgPSBjaGFubmVsO1xuXHRcdFx0U0VMRl9DSEFOTkVMLmluc3RhbmNlID0gJGNoYW5uZWw7XG5cdFx0fVxuXHRcdENIQU5ORUxfTUFQLnNldChjaGFubmVsLCAkY2hhbm5lbCk7XG5cdFx0cmV0dXJuICRjaGFubmVsO1xuXHR9O1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L3N0b3JhZ2UvRGF0YUJhc2UudHNcblx0Y29uc3QgaGFuZE1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCB3cmFwTWFwID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGNvbnN0IGRlc2NNYXAgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcblx0Y29uc3Qgb2JqZWN0VG9SZWYgPSAob2JqLCBjaGFubmVsID0gU0VMRl9DSEFOTkVMPy5uYW1lLCB0b1RyYW5zZmVyKSA9PiB7XG5cdFx0aWYgKHR5cGVvZiBvYmogPT0gXCJvYmplY3RcIiAmJiBvYmogIT0gbnVsbCB8fCB0eXBlb2Ygb2JqID09IFwiZnVuY3Rpb25cIiAmJiBvYmogIT0gbnVsbCkge1xuXHRcdFx0aWYgKHdyYXBNYXAuaGFzKG9iaikpIHJldHVybiB3cmFwTWFwLmdldChvYmopO1xuXHRcdFx0aWYgKGhhbmRNYXAuaGFzKG9iaikpIHJldHVybiBoYW5kTWFwLmdldChvYmopO1xuXHRcdFx0aWYgKGlzTm90Q29tcGxleEFycmF5KG9iaikpIHJldHVybiBvYmo7XG5cdFx0XHRpZiAodG9UcmFuc2Zlcj8uaW5jbHVkZXM/LihvYmopKSByZXR1cm4gb2JqO1xuXHRcdFx0aWYgKGNoYW5uZWwgPT0gU0VMRl9DSEFOTkVMPy5uYW1lKSByZXR1cm4gb2JqO1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0JGlzRGVzY3JpcHRvcjogdHJ1ZSxcblx0XHRcdFx0cGF0aDogcmVnaXN0ZXJlZEluUGF0aC5nZXQob2JqKSA/PyAoKCkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IHBhdGggPSBbVVVJRHY0KCldO1xuXHRcdFx0XHRcdHdyaXRlQnlQYXRoKHBhdGgsIG9iaik7XG5cdFx0XHRcdFx0cmV0dXJuIHBhdGg7XG5cdFx0XHRcdH0pKCksXG5cdFx0XHRcdG93bmVyOiBTRUxGX0NIQU5ORUw/Lm5hbWUsXG5cdFx0XHRcdGNoYW5uZWwsXG5cdFx0XHRcdHByaW1pdGl2ZTogaXNQcmltaXRpdmUob2JqKSxcblx0XHRcdFx0d3JpdGFibGU6IHRydWUsXG5cdFx0XHRcdGVudW1lcmFibGU6IHRydWUsXG5cdFx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZSxcblx0XHRcdFx0YXJndW1lbnRDb3VudDogb2JqIGluc3RhbmNlb2YgRnVuY3Rpb24gPyBvYmoubGVuZ3RoIDogLTFcblx0XHRcdH07XG5cdFx0fVxuXHRcdHJldHVybiBpc0Nhbkp1c3RSZXR1cm4ob2JqKSA/IG9iaiA6IG51bGw7XG5cdH07XG5cdGNvbnN0ICRyZXF1ZXN0SGFuZGxlciA9IFN5bWJvbC5mb3IoXCJAcmVxdWVzdEhhbmRsZXJcIik7XG5cdGNvbnN0ICRkZXNjcmlwdG9yID0gU3ltYm9sLmZvcihcIkBkZXNjcmlwdG9yXCIpO1xuXHRjb25zdCBub3JtYWxpemVSZWYgPSAodikgPT4ge1xuXHRcdGlmIChpc0Nhbkp1c3RSZXR1cm4odikpIHJldHVybiB2O1xuXHRcdGlmICh2Py5bJGRlc2NyaXB0b3JdKSByZXR1cm4gdjtcblx0XHRpZiAodj8uJGlzRGVzY3JpcHRvcikgcmV0dXJuIG1ha2VSZXF1ZXN0UHJveHkodiwgYXN5bmMgKCkgPT4gdm9pZCAwKTtcblx0XHRpZiAoaXNOb3RDb21wbGV4QXJyYXkodikpIHJldHVybiB2O1xuXHRcdHJldHVybiBudWxsO1xuXHR9O1xuXHRjb25zdCBzdG9yZWREYXRhID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Y29uc3QgcmVnaXN0ZXJlZEluUGF0aCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCB0cmF2ZXJzZUJ5UGF0aCA9IChvYmosIHBhdGgpID0+IHtcblx0XHRpZiAocGF0aCAhPSBudWxsICYmICFBcnJheS5pc0FycmF5KHBhdGgpKSBwYXRoID0gW3BhdGhdO1xuXHRcdGlmIChwYXRoID09IG51bGwgfHwgcGF0aD8ubGVuZ3RoIDwgMSkgcmV0dXJuIG9iajtcblx0XHRjb25zdCAkZGVzYyA9IG9iaj8uWyRkZXNjcmlwdG9yXSA/PyAob2JqPy4kaXNEZXNjcmlwdG9yID8gb2JqIDogbnVsbCk7XG5cdFx0aWYgKCRkZXNjICYmICRkZXNjPy5vd25lciA9PSBTRUxGX0NIQU5ORUw/Lm5hbWUpIG9iaiA9IHJlYWRCeVBhdGgoJGRlc2M/LnBhdGgpID8/IG9iajtcblx0XHRpZiAoaXNQcmltaXRpdmUob2JqKSkgcmV0dXJuIG9iajtcblx0XHRmb3IgKGNvbnN0IGtleSBvZiBwYXRoKSB7XG5cdFx0XHRvYmogPSBvYmo/LltrZXldO1xuXHRcdFx0aWYgKG9iaiA9PSBudWxsKSByZXR1cm4gb2JqO1xuXHRcdH1cblx0XHRyZXR1cm4gb2JqO1xuXHR9O1xuXHRjb25zdCByZWFkQnlQYXRoID0gKHBhdGgpID0+IHtcblx0XHRpZiAocGF0aCAhPSBudWxsICYmICFBcnJheS5pc0FycmF5KHBhdGgpKSBwYXRoID0gW3BhdGhdO1xuXHRcdGlmIChwYXRoID09IG51bGwgfHwgcGF0aD8ubGVuZ3RoIDwgMSkgcmV0dXJuIG51bGw7XG5cdFx0Y29uc3Qgcm9vdCA9IHN0b3JlZERhdGE/LmdldD8uKHBhdGg/LlswXSkgPz8gbnVsbDtcblx0XHRyZXR1cm4gcm9vdCAhPSBudWxsID8gdHJhdmVyc2VCeVBhdGgocm9vdCwgcGF0aD8uc2xpY2U/LigxKSkgOiBudWxsO1xuXHR9O1xuXHRjb25zdCB3cml0ZUJ5UGF0aCA9IChwYXRoLCBkYXRhKSA9PiB7XG5cdFx0Y29uc3QgJGRlc2MgPSBkYXRhPy5bJGRlc2NyaXB0b3JdID8/IChkYXRhPy4kaXNEZXNjcmlwdG9yID8gZGF0YSA6IG51bGwpO1xuXHRcdGlmICgkZGVzYyAmJiAkZGVzYz8ub3duZXIgPT0gU0VMRl9DSEFOTkVMPy5uYW1lKSBkYXRhID0gcmVhZEJ5UGF0aCgkZGVzYz8ucGF0aCkgPz8gZGF0YTtcblx0XHRpZiAocGF0aCAhPSBudWxsICYmICFBcnJheS5pc0FycmF5KHBhdGgpKSBwYXRoID0gW3BhdGhdO1xuXHRcdGlmIChwYXRoID09IG51bGwgfHwgcGF0aD8ubGVuZ3RoIDwgMSkgcmV0dXJuIG51bGw7XG5cdFx0Y29uc3Qgcm9vdCA9IHN0b3JlZERhdGE/LmdldD8uKHBhdGg/LlswXSkgPz8gbnVsbDtcblx0XHRpZiAocGF0aD8ubGVuZ3RoID4gMSkgdHJhdmVyc2VCeVBhdGgocm9vdCwgcGF0aD8uc2xpY2U/LigxLCAtMSkpW3BhdGg/LltwYXRoPy5sZW5ndGggLSAxXV0gPSBkYXRhO1xuXHRcdGVsc2Ugc3RvcmVkRGF0YT8uc2V0Py4ocGF0aD8uWzBdLCBkYXRhKTtcblx0XHRpZiAodHlwZW9mIGRhdGEgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZGF0YSA9PSBcImZ1bmN0aW9uXCIpIHJlZ2lzdGVyZWRJblBhdGg/LnNldD8uKGRhdGEsIHBhdGgpO1xuXHRcdHJldHVybiBkYXRhO1xuXHR9O1xuXHRjb25zdCByZW1vdmVCeVBhdGggPSAocGF0aCkgPT4ge1xuXHRcdGlmIChwYXRoICE9IG51bGwgJiYgIUFycmF5LmlzQXJyYXkocGF0aCkpIHBhdGggPSBbcGF0aF07XG5cdFx0aWYgKHBhdGggPT0gbnVsbCB8fCBwYXRoPy5sZW5ndGggPCAxKSByZXR1cm4gZmFsc2U7XG5cdFx0aWYgKCEoc3RvcmVkRGF0YT8uZ2V0Py4ocGF0aD8uWzBdKSA/PyBudWxsKSAmJiBwYXRoPy5sZW5ndGggPD0gMSkge1xuXHRcdFx0c3RvcmVkRGF0YT8uZGVsZXRlPy4ocGF0aD8uWzBdKTtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH0gZWxzZSByZXR1cm4gZmFsc2U7XG5cdH07XG5cdGNvbnN0IHJlbW92ZUJ5RGF0YSA9IChkYXRhKSA9PiB7XG5cdFx0Y29uc3QgJGRlc2MgPSBkYXRhPy5bJGRlc2NyaXB0b3JdID8/IChkYXRhPy4kaXNEZXNjcmlwdG9yID8gZGF0YSA6IG51bGwpO1xuXHRcdGlmICgkZGVzYyAmJiAkZGVzYz8ub3duZXIgPT0gU0VMRl9DSEFOTkVMPy5uYW1lKSBkYXRhID0gcmVhZEJ5UGF0aCgkZGVzYz8ucGF0aCkgPz8gZGF0YTtcblx0XHRjb25zdCBwYXRoID0gcmVnaXN0ZXJlZEluUGF0aD8uZ2V0Py4oZGF0YSkgPz8gJGRlc2M/LnBhdGg7XG5cdFx0aWYgKHBhdGggPT0gbnVsbCB8fCBwYXRoPy5sZW5ndGggPCAxKSByZXR1cm4gZmFsc2U7XG5cdFx0cmVtb3ZlQnlQYXRoKHBhdGgpO1xuXHRcdGlmICh0eXBlb2YgZGF0YSA9PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBkYXRhID09IFwiZnVuY3Rpb25cIikgcmVnaXN0ZXJlZEluUGF0aD8uZGVsZXRlPy4oZGF0YSk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH07XG5cdGNvbnN0IGhhc05vUGF0aCA9IChkYXRhKSA9PiB7XG5cdFx0Y29uc3QgJGRlc2MgPSBkYXRhPy5bJGRlc2NyaXB0b3JdID8/IChkYXRhPy4kaXNEZXNjcmlwdG9yID8gZGF0YSA6IG51bGwpO1xuXHRcdHJldHVybiAocmVnaXN0ZXJlZEluUGF0aD8uZ2V0Py4oZGF0YSkgPz8gJGRlc2M/LnBhdGgpID09IG51bGw7XG5cdH07XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL2NvcmUvUmVxdWVzdEhhbmRsZXIudHNcbi8qKlxuXHQqIFJlcXVlc3QgSGFuZGxlciBDb3JlIC0gVW5pZmllZCBSZWZsZWN0IEFjdGlvbiBIYW5kbGluZ1xuXHQqXG5cdCogU2luZ2xlIHNvdXJjZSBvZiB0cnV0aCBmb3IgYWxsIGFjdGlvbiBleGVjdXRpb246XG5cdCogLSBVbmlmaWVkQ2hhbm5lbCwgQ2hhbm5lbENvbnRleHQsIFByb3h5IG1vZHVsZVxuXHQqIC0gU3VwcG9ydHMgYm90aCBEYXRhQmFzZS1iYWNrZWQgYW5kIGRpcmVjdCBvYmplY3QgdGFyZ2V0c1xuXHQqIC0gU3VwcG9ydHMgY3VzdG9tIFJlZmxlY3QgaW1wbGVtZW50YXRpb25zXG5cdCovXG5cdC8qKiBvYmplY3QudHMgbWFya3MgaXRzIG9ic2VydmFibGVzIHdpdGggdGhpcyBzeW1ib2wgKGAkZXh0cmFjdEtleSRgKS4gKi9cblx0Y29uc3QgRVhUUkFDVF9LRVkgPSBTeW1ib2wuZm9yKFwiQGV4dHJhY3RcIik7XG5cdC8qKiBvYmplY3QudHMga2VlcHMgdGhlIHBlci10YXJnZXQgcmVnaXN0cnkgdW5kZXIgdGhpcyBzeW1ib2wgKGAkcmVnaXN0cnlLZXkkYCkuICovXG5cdGNvbnN0IFJFR0lTVFJZX0tFWSA9IFJFR0lTVFJZX0hPT0s7XG5cdGNvbnN0IGlzT2JqZWN0ID0gKG9iaikgPT4gKHR5cGVvZiBvYmogPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIG9iaiA9PT0gXCJmdW5jdGlvblwiKSAmJiBvYmogIT0gbnVsbDtcblx0Y29uc3QgZGVmYXVsdFJlZmxlY3QgPSB7XG5cdFx0Z2V0OiAodCwgcCkgPT4gdD8uW3BdLFxuXHRcdHNldDogKHQsIHAsIHYpID0+IHtcblx0XHRcdHRbcF0gPSB2O1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fSxcblx0XHRoYXM6ICh0LCBwKSA9PiBwIGluIHQsXG5cdFx0YXBwbHk6ICh0LCBjdHgsIGFyZ3MpID0+IHQuYXBwbHkoY3R4LCBhcmdzKSxcblx0XHRjb25zdHJ1Y3Q6ICh0LCBhcmdzKSA9PiBuZXcgdCguLi5hcmdzKSxcblx0XHRkZWxldGVQcm9wZXJ0eTogKHQsIHApID0+IGRlbGV0ZSB0W3BdLFxuXHRcdG93bktleXM6ICh0KSA9PiBPYmplY3Qua2V5cyh0KSxcblx0XHRnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I6ICh0LCBwKSA9PiBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHQsIHApLFxuXHRcdGdldFByb3RvdHlwZU9mOiAodCkgPT4gT2JqZWN0LmdldFByb3RvdHlwZU9mKHQpLFxuXHRcdHNldFByb3RvdHlwZU9mOiAodCwgcCkgPT4gT2JqZWN0LnNldFByb3RvdHlwZU9mKHQsIHApLFxuXHRcdGlzRXh0ZW5zaWJsZTogKHQpID0+IE9iamVjdC5pc0V4dGVuc2libGUodCksXG5cdFx0cHJldmVudEV4dGVuc2lvbnM6ICh0KSA9PiBPYmplY3QucHJldmVudEV4dGVuc2lvbnModClcblx0fTtcblx0LyoqXG5cdCogUmUtZW1pdCBhIHJlbW90ZSB3cml0ZSBvbiB0aGUgb3duZXIncyByZWFjdGl2ZSBzdXJmYWNlLlxuXHQqXG5cdCogV0hZOiBhIHJlbW90ZSBgc2V0YCB3cml0ZXMgaW50byB0aGUgZXhwb3NlZCBvYmplY3QuIFdoZW4gdGhhdCBvYmplY3QgaXMgYW5cblx0KiBgQGZlc3QtbGliL29iamVjdGAgb2JzZXJ2YWJsZSwgdGhlIHdyaXRlIGdvZXMgVEhST1VHSCBpdHMgcHJveHkgYW5kIHRoZVxuXHQqIHByb3h5IGZpcmVzIHRoZSBgc2V0YCB0cmlnZ2VyIGJ5IGl0c2VsZiDigJQgYSBzZWNvbmQgbm90aWZpY2F0aW9uIHdvdWxkXG5cdCogZG91YmxlLWZpcmUgZXZlcnkgc3Vic2NyaWJlci5cblx0KlxuXHQqIEEgcGxhaW4gKG5vbi1vYnNlcnZhYmxlKSBvYmplY3QgaGFzIG5vIHRyaWdnZXIgbWVjaGFuaXNtIGF0IGFsbCwgc28gdGhlXG5cdCogcmVtb3RlIHdyaXRlIG11c3QgYmUgc3VyZmFjZWQgZXhwbGljaXRseS5cblx0KlxuXHQqIElOVkFSSUFOVDpcblx0KiAtIHRoZSBub3RpZmljYXRpb24gaXMgZW1pdHRlZCBPTkxZIHdoZW4gdGhlIHZhbHVlIGFjdHVhbGx5IGNoYW5nZWQsXG5cdCogLSBpdCBuZXZlciB0aHJvd3Mg4oCUIGEgZmFpbGVkIG5vdGlmaWNhdGlvbiBtdXN0IG5vdCBicmVhayB0aGUgcmVtb3RlIGNhbGwuXG5cdCovXG5cdGNvbnN0IG5vdGlmeVJlbW90ZVNldCA9IChvd25lciwgcHJvcCwgb2xkVmFsdWUsIG5ld1ZhbHVlLCBvcHRpb25zKSA9PiB7XG5cdFx0aWYgKCFvd25lciB8fCB0eXBlb2Ygb3duZXIgIT09IFwib2JqZWN0XCIpIHJldHVybjtcblx0XHRpZiAoT2JqZWN0LmlzKG9sZFZhbHVlLCBuZXdWYWx1ZSkpIHJldHVybjtcblx0XHRpZiAoaXNSZWFjdGl2ZVRhcmdldChvd25lcikpIHJldHVybjtcblx0XHR0cnkge1xuXHRcdFx0bm90aWZ5UmVtb3RlQ2hhbmdlKG93bmVyLCBwcm9wLCBvbGRWYWx1ZSwgbmV3VmFsdWUsIHtcblx0XHRcdFx0Y2hhbm5lbDogb3B0aW9ucy5jaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IG9wdGlvbnMuc2VuZGVyXG5cdFx0XHR9KTtcblx0XHR9IGNhdGNoIHt9XG5cdH07XG5cdC8qKlxuXHQqIFdoZXRoZXIgdGhlIHRhcmdldCBpcyBhbiBgQGZlc3QtbGliL29iamVjdGAgb2JzZXJ2YWJsZS5cblx0KlxuXHQqIFdIWTogb2JqZWN0LnRzIG1hcmtzIGl0cyBvYnNlcnZhYmxlcyB3aXRoIHRoZSBgJGV4dHJhY3RLZXkkYCBzeW1ib2wgYW5kXG5cdCoga2VlcHMgdGhlaXIgcmVnaXN0cnkgdW5kZXIgYCRyZWdpc3RyeUtleSRgLiBCb3RoIGFyZSBgU3ltYm9sLmZvcmAga2V5cywgc29cblx0KiB0aGUgY2hlY2sgd29ya3Mgd2l0aG91dCBpbXBvcnRpbmcgb2JqZWN0LnRzLlxuXHQqL1xuXHRjb25zdCBpc1JlYWN0aXZlVGFyZ2V0ID0gKHRhcmdldCkgPT4ge1xuXHRcdHRyeSB7XG5cdFx0XHRpZiAodGFyZ2V0Py5bRVhUUkFDVF9LRVldICE9IG51bGwpIHJldHVybiB0cnVlO1xuXHRcdFx0cmV0dXJuIHR5cGVvZiB0YXJnZXQ/LltSRUdJU1RSWV9LRVldPy50cmlnZ2VyID09PSBcImZ1bmN0aW9uXCI7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBFeGVjdXRlIGEgcmVmbGVjdCBhY3Rpb25cblx0KlxuXHQqIFVuaWZpZWQgaW1wbGVtZW50YXRpb24gdXNlZCBieSBhbGwgY2hhbm5lbC9wcm94eSBoYW5kbGVycy5cblx0KiBTdXBwb3J0cyBib3RoIERhdGFCYXNlLWJhY2tlZCBwYXRocyBhbmQgZGlyZWN0IG9iamVjdCB0YXJnZXRzLlxuXHQqXG5cdCogQHBhcmFtIGFjdGlvbiAtIEFjdGlvbiB0byBleGVjdXRlIChXUmVmbGVjdEFjdGlvbiBvciBzdHJpbmcpXG5cdCogQHBhcmFtIHBhdGggLSBPYmplY3QgcGF0aFxuXHQqIEBwYXJhbSBhcmdzIC0gQWN0aW9uIGFyZ3VtZW50c1xuXHQqIEBwYXJhbSBvcHRpb25zIC0gRXhlY3V0aW9uIG9wdGlvbnNcblx0Ki9cblx0ZnVuY3Rpb24gZXhlY3V0ZUFjdGlvbihhY3Rpb24sIHBhdGgsIGFyZ3MsIG9wdGlvbnMgPSB7fSkge1xuXHRcdGNvbnN0IHsgY2hhbm5lbCA9IFwiXCIsIHNlbmRlciA9IFwiXCIsIHJlZmxlY3QgPSBkZWZhdWx0UmVmbGVjdCB9ID0gb3B0aW9ucztcblx0XHRjb25zdCBvYmogPSBvcHRpb25zLnRhcmdldCA/PyByZWFkQnlQYXRoKHBhdGgpO1xuXHRcdGNvbnN0IHRvVHJhbnNmZXIgPSBbXTtcblx0XHRsZXQgcmVzdWx0ID0gbnVsbDtcblx0XHRsZXQgbmV3UGF0aCA9IHBhdGg7XG5cdFx0c3dpdGNoIChTdHJpbmcoYWN0aW9uKS50b0xvd2VyQ2FzZSgpKSB7XG5cdFx0XHRjYXNlIFwiaW1wb3J0XCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLklNUE9SVDpcblx0XHRcdFx0cmVzdWx0ID0gaW1wb3J0KFxuXHRcdFx0XHRcdC8qIEB2aXRlLWlnbm9yZSAqL1xuXHRcdFx0XHRcdGFyZ3M/LlswXVxuKTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlIFwidHJhbnNmZXJcIjpcblx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uVFJBTlNGRVI6XG5cdFx0XHRcdGlmIChpc0NhblRyYW5zZmVyKG9iaikgJiYgY2hhbm5lbCAhPT0gc2VuZGVyKSB0b1RyYW5zZmVyLnB1c2gob2JqKTtcblx0XHRcdFx0cmVzdWx0ID0gb2JqO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgXCJnZXRcIjpcblx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uR0VUOiB7XG5cdFx0XHRcdGNvbnN0IGxlZ2FjeVNoYXBlID0gYXJncy5sZW5ndGggPCAxO1xuXHRcdFx0XHRjb25zdCBwcm9wID0gbGVnYWN5U2hhcGUgPyBTdHJpbmcocGF0aFtwYXRoLmxlbmd0aCAtIDFdKSA6IGFyZ3NbMF07XG5cdFx0XHRcdGNvbnN0IHBhcmVudFBhdGggPSBsZWdhY3lTaGFwZSA/IHBhdGguc2xpY2UoMCwgLTEpIDogcGF0aDtcblx0XHRcdFx0Y29uc3QgcGFyZW50ID0gb3B0aW9ucy50YXJnZXQgPyBwYXJlbnRQYXRoLmxlbmd0aCA/IHRyYXZlcnNlQnlQYXRoKG9wdGlvbnMudGFyZ2V0LCBwYXJlbnRQYXRoKSA6IG9wdGlvbnMudGFyZ2V0IDogcmVhZEJ5UGF0aChwYXJlbnRQYXRoKTtcblx0XHRcdFx0Y29uc3QgZ290ID0gcmVmbGVjdC5nZXQ/LihwYXJlbnQsIHByb3ApID8/IHBhcmVudD8uW3Byb3BdO1xuXHRcdFx0XHRyZXN1bHQgPSB0eXBlb2YgZ290ID09PSBcImZ1bmN0aW9uXCIgJiYgcGFyZW50ICE9IG51bGwgPyBnb3QuYmluZChwYXJlbnQpIDogZ290O1xuXHRcdFx0XHRuZXdQYXRoID0gWy4uLnBhcmVudFBhdGgsIFN0cmluZyhwcm9wKV07XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0fVxuXHRcdFx0Y2FzZSBcInNldFwiOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5TRVQ6IHtcblx0XHRcdFx0Y29uc3QgbGVnYWN5U2hhcGUgPSBhcmdzLmxlbmd0aCA8IDI7XG5cdFx0XHRcdGNvbnN0IHByb3AgPSBsZWdhY3lTaGFwZSA/IFN0cmluZyhwYXRoW3BhdGgubGVuZ3RoIC0gMV0pIDogU3RyaW5nKGFyZ3NbMF0pO1xuXHRcdFx0XHRjb25zdCB2YWx1ZSA9IGxlZ2FjeVNoYXBlID8gYXJnc1swXSA6IGFyZ3NbMV07XG5cdFx0XHRcdGNvbnN0IHBhcmVudFBhdGggPSBsZWdhY3lTaGFwZSA/IHBhdGguc2xpY2UoMCwgLTEpIDogcGF0aDtcblx0XHRcdFx0Y29uc3Qgbm9ybWFsaXplZFZhbHVlID0gZGVlcE9wZXJhdGVBbmRDbG9uZSh2YWx1ZSwgbm9ybWFsaXplUmVmKTtcblx0XHRcdFx0Y29uc3Qgb3duZXIgPSBvcHRpb25zLnRhcmdldCA/IHBhcmVudFBhdGgubGVuZ3RoID8gdHJhdmVyc2VCeVBhdGgob3B0aW9ucy50YXJnZXQsIHBhcmVudFBhdGgpIDogb3B0aW9ucy50YXJnZXQgOiByZWFkQnlQYXRoKHBhcmVudFBhdGgpO1xuXHRcdFx0XHRjb25zdCBvbGRWYWx1ZSA9IG93bmVyPy5bcHJvcF07XG5cdFx0XHRcdGlmIChvcHRpb25zLnRhcmdldCkgcmVzdWx0ID0gcmVmbGVjdC5zZXQ/Lihvd25lciwgcHJvcCwgbm9ybWFsaXplZFZhbHVlKSA/PyAob3duZXJbcHJvcF0gPSBub3JtYWxpemVkVmFsdWUsIHRydWUpO1xuXHRcdFx0XHRlbHNlIGlmIChvd25lciAmJiB0eXBlb2Ygb3duZXIgPT09IFwib2JqZWN0XCIpIHtcblx0XHRcdFx0XHRvd25lcltwcm9wXSA9IG5vcm1hbGl6ZWRWYWx1ZTtcblx0XHRcdFx0XHRyZXN1bHQgPSB0cnVlO1xuXHRcdFx0XHR9IGVsc2UgcmVzdWx0ID0gd3JpdGVCeVBhdGgoWy4uLnBhcmVudFBhdGgsIHByb3BdLCBub3JtYWxpemVkVmFsdWUpO1xuXHRcdFx0XHRub3RpZnlSZW1vdGVTZXQob3duZXIsIHByb3AsIG9sZFZhbHVlLCBub3JtYWxpemVkVmFsdWUsIG9wdGlvbnMpO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdH1cblx0XHRcdGNhc2UgXCJhcHBseVwiOlxuXHRcdFx0Y2FzZSBcImNhbGxcIjpcblx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uQVBQTFk6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkNBTEw6XG5cdFx0XHRcdGlmICh0eXBlb2Ygb2JqID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRcdFx0XHRjb25zdCBjdHggPSBvcHRpb25zLmNvbnRleHQgPz8gKG9wdGlvbnMudGFyZ2V0ID8gdm9pZCAwIDogcmVhZEJ5UGF0aChwYXRoLnNsaWNlKDAsIC0xKSkpO1xuXHRcdFx0XHRcdGNvbnN0IG5vcm1hbGl6ZWRBcmdzID0gZGVlcE9wZXJhdGVBbmRDbG9uZShhcmdzPy5bMF0gPz8gYXJncyA/PyBbXSwgbm9ybWFsaXplUmVmKTtcblx0XHRcdFx0XHRyZXN1bHQgPSByZWZsZWN0LmFwcGx5Py4ob2JqLCBjdHgsIG5vcm1hbGl6ZWRBcmdzKSA/PyBvYmouYXBwbHkoY3R4LCBub3JtYWxpemVkQXJncyk7XG5cdFx0XHRcdFx0aWYgKGlzQ2FuVHJhbnNmZXIocmVzdWx0KSAmJiBwYXRoPy5hdCgtMSkgPT09IFwidHJhbnNmZXJcIiAmJiBjaGFubmVsICE9PSBzZW5kZXIpIHRvVHJhbnNmZXIucHVzaChyZXN1bHQpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSBcImNvbnN0cnVjdFwiOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5DT05TVFJVQ1Q6XG5cdFx0XHRcdGlmICh0eXBlb2Ygb2JqID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRcdFx0XHRjb25zdCBub3JtYWxpemVkQXJncyA9IGRlZXBPcGVyYXRlQW5kQ2xvbmUoYXJncz8uWzBdID8/IGFyZ3MgPz8gW10sIG5vcm1hbGl6ZVJlZik7XG5cdFx0XHRcdFx0cmVzdWx0ID0gcmVmbGVjdC5jb25zdHJ1Y3Q/LihvYmosIG5vcm1hbGl6ZWRBcmdzKSA/PyBuZXcgb2JqKC4uLm5vcm1hbGl6ZWRBcmdzKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgXCJkZWxldGVcIjpcblx0XHRcdGNhc2UgXCJkZWxldGVwcm9wZXJ0eVwiOlxuXHRcdFx0Y2FzZSBcImRpc3Bvc2VcIjpcblx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uREVMRVRFOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5ERUxFVEVfUFJPUEVSVFk6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkRJU1BPU0U6XG5cdFx0XHRcdGlmIChvcHRpb25zLnRhcmdldCkge1xuXHRcdFx0XHRcdGNvbnN0IHByb3AgPSBwYXRoW3BhdGgubGVuZ3RoIC0gMV07XG5cdFx0XHRcdFx0cmVzdWx0ID0gcmVmbGVjdC5kZWxldGVQcm9wZXJ0eT8uKG9iaiwgcHJvcCkgPz8gZGVsZXRlIG9ialtwcm9wXTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRyZXN1bHQgPSBwYXRoPy5sZW5ndGggPiAwID8gcmVtb3ZlQnlQYXRoKHBhdGgpIDogcmVtb3ZlQnlEYXRhKG9iaik7XG5cdFx0XHRcdFx0aWYgKHJlc3VsdCkgbmV3UGF0aCA9IHJlZ2lzdGVyZWRJblBhdGguZ2V0KG9iaikgPz8gW107XG5cdFx0XHRcdH1cblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlIFwiaGFzXCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkhBUzpcblx0XHRcdFx0cmVzdWx0ID0gcmVmbGVjdC5oYXM/LihvYmosIGFyZ3M/LlswXSkgPz8gKGlzT2JqZWN0KG9iaikgPyBhcmdzPy5bMF0gaW4gb2JqIDogZmFsc2UpO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgXCJvd25rZXlzXCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLk9XTl9LRVlTOlxuXHRcdFx0XHRyZXN1bHQgPSByZWZsZWN0Lm93bktleXM/LihvYmopID8/IChpc09iamVjdChvYmopID8gT2JqZWN0LmtleXMob2JqKSA6IFtdKTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlIFwiZ2V0b3ducHJvcGVydHlkZXNjcmlwdG9yXCI6XG5cdFx0XHRjYXNlIFwiZ2V0cHJvcGVydHlkZXNjcmlwdG9yXCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkdFVF9PV05fUFJPUEVSVFlfREVTQ1JJUFRPUjpcblx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uR0VUX1BST1BFUlRZX0RFU0NSSVBUT1I6XG5cdFx0XHRcdHJlc3VsdCA9IHJlZmxlY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yPy4ob2JqLCBhcmdzPy5bMF0gPz8gcGF0aD8uYXQoLTEpID8/IFwiXCIpID8/IChpc09iamVjdChvYmopID8gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihvYmosIGFyZ3M/LlswXSA/PyBwYXRoPy5hdCgtMSkgPz8gXCJcIikgOiB2b2lkIDApO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgXCJnZXRwcm90b3R5cGVvZlwiOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5HRVRfUFJPVE9UWVBFX09GOlxuXHRcdFx0XHRyZXN1bHQgPSByZWZsZWN0LmdldFByb3RvdHlwZU9mPy4ob2JqKSA/PyAoaXNPYmplY3Qob2JqKSA/IE9iamVjdC5nZXRQcm90b3R5cGVPZihvYmopIDogbnVsbCk7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSBcInNldHByb3RvdHlwZW9mXCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLlNFVF9QUk9UT1RZUEVfT0Y6XG5cdFx0XHRcdHJlc3VsdCA9IHJlZmxlY3Quc2V0UHJvdG90eXBlT2Y/LihvYmosIGFyZ3M/LlswXSkgPz8gKGlzT2JqZWN0KG9iaikgPyBPYmplY3Quc2V0UHJvdG90eXBlT2Yob2JqLCBhcmdzPy5bMF0pIDogZmFsc2UpO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgXCJpc2V4dGVuc2libGVcIjpcblx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uSVNfRVhURU5TSUJMRTpcblx0XHRcdFx0cmVzdWx0ID0gcmVmbGVjdC5pc0V4dGVuc2libGU/LihvYmopID8/IChpc09iamVjdChvYmopID8gT2JqZWN0LmlzRXh0ZW5zaWJsZShvYmopIDogdHJ1ZSk7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSBcInByZXZlbnRleHRlbnNpb25zXCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLlBSRVZFTlRfRVhURU5TSU9OUzogcmVzdWx0ID0gcmVmbGVjdC5wcmV2ZW50RXh0ZW5zaW9ucz8uKG9iaikgPz8gKGlzT2JqZWN0KG9iaikgPyBPYmplY3QucHJldmVudEV4dGVuc2lvbnMob2JqKSA6IGZhbHNlKTtcblx0XHR9XG5cdFx0cmV0dXJuIHtcblx0XHRcdHJlc3VsdCxcblx0XHRcdHRvVHJhbnNmZXIsXG5cdFx0XHRwYXRoOiBuZXdQYXRoXG5cdFx0fTtcblx0fVxuXHQvKipcblx0KiBCdWlsZCByZXNwb25zZSBvYmplY3Qgd2l0aCBkZXNjcmlwdG9yXG5cdCovXG5cdGFzeW5jIGZ1bmN0aW9uIGJ1aWxkUmVzcG9uc2UocmVxSWQsIGFjdGlvbiwgY2hhbm5lbCwgc2VuZGVyLCBwYXRoLCByYXdSZXN1bHQsIHRvVHJhbnNmZXIpIHtcblx0XHRjb25zdCByZXN1bHQgPSBhd2FpdCByYXdSZXN1bHQ7XG5cdFx0Y29uc3QgY2FuQmVSZXR1cm4gPSBpc0NhblRyYW5zZmVyKHJlc3VsdCkgJiYgdG9UcmFuc2Zlci5pbmNsdWRlcyhyZXN1bHQpIHx8IGlzQ2FuSnVzdFJldHVybihyZXN1bHQpO1xuXHRcdGxldCBmaW5hbFBhdGggPSBwYXRoO1xuXHRcdGlmICghY2FuQmVSZXR1cm4gJiYgYWN0aW9uICE9PSBcImdldFwiICYmIGFjdGlvbiAhPT0gV1JlZmxlY3RBY3Rpb24uR0VUICYmICh0eXBlb2YgcmVzdWx0ID09PSBcIm9iamVjdFwiIHx8IHR5cGVvZiByZXN1bHQgPT09IFwiZnVuY3Rpb25cIikpIHtcblx0XHRcdGlmIChoYXNOb1BhdGgocmVzdWx0KSkge1xuXHRcdFx0XHRmaW5hbFBhdGggPSBbVVVJRHY0KCldO1xuXHRcdFx0XHR3cml0ZUJ5UGF0aChmaW5hbFBhdGgsIHJlc3VsdCk7XG5cdFx0XHR9IGVsc2UgZmluYWxQYXRoID0gcmVnaXN0ZXJlZEluUGF0aC5nZXQocmVzdWx0KSA/PyBbXTtcblx0XHR9XG5cdFx0Y29uc3QgY3R4ID0gcmVhZEJ5UGF0aChmaW5hbFBhdGgpO1xuXHRcdGNvbnN0IGN0eEtleSA9IGFjdGlvbiA9PT0gXCJnZXRcIiB8fCBhY3Rpb24gPT09IFdSZWZsZWN0QWN0aW9uLkdFVCA/IGZpbmFsUGF0aD8uYXQoLTEpIDogdm9pZCAwO1xuXHRcdGNvbnN0IG9iaiA9IHJlYWRCeVBhdGgocGF0aCk7XG5cdFx0Y29uc3QgcGF5bG9hZCA9IGRlZXBPcGVyYXRlQW5kQ2xvbmUocmVzdWx0LCAoZWwpID0+IG9iamVjdFRvUmVmKGVsLCBjaGFubmVsLCB0b1RyYW5zZmVyKSkgPz8gcmVzdWx0O1xuXHRcdHJldHVybiB7XG5cdFx0XHRyZXNwb25zZToge1xuXHRcdFx0XHRjaGFubmVsOiBzZW5kZXIsXG5cdFx0XHRcdHNlbmRlcjogY2hhbm5lbCxcblx0XHRcdFx0cmVxSWQsXG5cdFx0XHRcdGFjdGlvbixcblx0XHRcdFx0dHlwZTogXCJyZXNwb25zZVwiLFxuXHRcdFx0XHRwYXlsb2FkOiB7XG5cdFx0XHRcdFx0cmVzdWx0OiBjYW5CZVJldHVybiA/IHBheWxvYWQgOiBudWxsLFxuXHRcdFx0XHRcdHR5cGU6IHR5cGVvZiByZXN1bHQsXG5cdFx0XHRcdFx0Y2hhbm5lbDogc2VuZGVyLFxuXHRcdFx0XHRcdHNlbmRlcjogY2hhbm5lbCxcblx0XHRcdFx0XHRkZXNjcmlwdG9yOiB7XG5cdFx0XHRcdFx0XHQkaXNEZXNjcmlwdG9yOiB0cnVlLFxuXHRcdFx0XHRcdFx0cGF0aDogZmluYWxQYXRoLFxuXHRcdFx0XHRcdFx0b3duZXI6IGNoYW5uZWwsXG5cdFx0XHRcdFx0XHRjaGFubmVsLFxuXHRcdFx0XHRcdFx0cHJpbWl0aXZlOiBpc1ByaW1pdGl2ZShyZXN1bHQpLFxuXHRcdFx0XHRcdFx0d3JpdGFibGU6IHRydWUsXG5cdFx0XHRcdFx0XHRlbnVtZXJhYmxlOiB0cnVlLFxuXHRcdFx0XHRcdFx0Y29uZmlndXJhYmxlOiB0cnVlLFxuXHRcdFx0XHRcdFx0YXJndW1lbnRDb3VudDogb2JqIGluc3RhbmNlb2YgRnVuY3Rpb24gPyBvYmoubGVuZ3RoIDogLTEsXG5cdFx0XHRcdFx0XHQuLi5pc09iamVjdChjdHgpICYmIGN0eEtleSAhPSBudWxsID8gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihjdHgsIGN0eEtleSkgOiB7fVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0fSxcblx0XHRcdHRyYW5zZmVyOiB0b1RyYW5zZmVyXG5cdFx0fTtcblx0fVxuXHQvKipcblx0KiBIYW5kbGUgcmVxdWVzdCBhbmQgcmV0dXJuIHJlc3BvbnNlICh1bmlmaWVkIGhhbmRsZXIpXG5cdCovXG5cdGFzeW5jIGZ1bmN0aW9uIGhhbmRsZVJlcXVlc3QocmVxdWVzdCwgcmVxSWQsIGNoYW5uZWxOYW1lLCBvcHRpb25zKSB7XG5cdFx0Y29uc3QgeyBjaGFubmVsLCBzZW5kZXIsIHBhdGgsIGFjdGlvbiwgYXJncyB9ID0gcmVxdWVzdDtcblx0XHRpZiAoY2hhbm5lbCAhPT0gY2hhbm5lbE5hbWUpIHJldHVybiBudWxsO1xuXHRcdGNvbnN0IHsgcmVzdWx0LCB0b1RyYW5zZmVyLCBwYXRoOiBuZXdQYXRoIH0gPSBleGVjdXRlQWN0aW9uKGFjdGlvbiwgcGF0aCwgYXJncywge1xuXHRcdFx0Y2hhbm5lbCxcblx0XHRcdHNlbmRlcixcblx0XHRcdC4uLm9wdGlvbnNcblx0XHR9KTtcblx0XHRyZXR1cm4gYnVpbGRSZXNwb25zZShyZXFJZCwgYWN0aW9uLCBjaGFubmVsTmFtZSwgc2VuZGVyLCBuZXdQYXRoLCByZXN1bHQsIHRvVHJhbnNmZXIpO1xuXHR9XG5cdC8qKlxuXHQqIENyZWF0ZSBhIHNpbXBsZSBleHBvc2UgaGFuZGxlciBmb3IgYW4gb2JqZWN0XG5cdCpcblx0KiBVbmxpa2UgdGhlIGZ1bGwgZXhlY3V0ZUFjdGlvbiwgdGhpcyB3b3JrcyBkaXJlY3RseSBvbiB0aGUgdGFyZ2V0XG5cdCogd2l0aG91dCBEYXRhQmFzZSBpbnRlZ3JhdGlvbi4gVXNlZCBieSBQcm94eS50cyBjcmVhdGVFeHBvc2VIYW5kbGVyLlxuXHQqXG5cdCogQHBhcmFtIHRhcmdldCAtIE9iamVjdCB0byBleHBvc2Vcblx0KiBAcGFyYW0gcmVmbGVjdCAtIE9wdGlvbmFsIGN1c3RvbSBSZWZsZWN0IGltcGxlbWVudGF0aW9uXG5cdCovXG5cdGZ1bmN0aW9uIGNyZWF0ZU9iamVjdEhhbmRsZXIodGFyZ2V0LCByZWZsZWN0ID0gZGVmYXVsdFJlZmxlY3QpIHtcblx0XHRyZXR1cm4gYXN5bmMgKGFjdGlvbiwgcGF0aCwgYXJncykgPT4ge1xuXHRcdFx0bGV0IHBhcmVudCA9IHRhcmdldDtcblx0XHRcdGxldCBjdXJyZW50ID0gdGFyZ2V0O1xuXHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBwYXRoLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRcdHBhcmVudCA9IGN1cnJlbnQ7XG5cdFx0XHRcdGN1cnJlbnQgPSBjdXJyZW50Py5bcGF0aFtpXV07XG5cdFx0XHRcdGlmIChjdXJyZW50ID09PSB2b2lkIDAgJiYgaSA8IHBhdGgubGVuZ3RoIC0gMSkgdGhyb3cgbmV3IEVycm9yKGBQYXRoIHNlZ21lbnQgJyR7cGF0aFtpXX0nIG5vdCBmb3VuZGApO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgcHJvcCA9IHBhdGhbcGF0aC5sZW5ndGggLSAxXTtcblx0XHRcdHN3aXRjaCAoU3RyaW5nKGFjdGlvbikudG9Mb3dlckNhc2UoKSkge1xuXHRcdFx0XHRjYXNlIFwiZ2V0XCI6XG5cdFx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uR0VUOiByZXR1cm4gY3VycmVudDtcblx0XHRcdFx0Y2FzZSBcInNldFwiOlxuXHRcdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLlNFVDpcblx0XHRcdFx0XHRpZiAoYXJncy5sZW5ndGggPj0gMikgcGFyZW50W2FyZ3NbMF1dID0gYXJnc1sxXTtcblx0XHRcdFx0XHRlbHNlIHBhcmVudFtwcm9wXSA9IGFyZ3NbMF07XG5cdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdGNhc2UgXCJjYWxsXCI6XG5cdFx0XHRcdGNhc2UgXCJhcHBseVwiOlxuXHRcdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkFQUExZOlxuXHRcdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkNBTEw6XG5cdFx0XHRcdFx0aWYgKHR5cGVvZiBjdXJyZW50ID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRcdFx0XHRcdGNvbnN0IGNhbGxBcmdzID0gQXJyYXkuaXNBcnJheShhcmdzWzBdKSA/IGFyZ3NbMF0gOiBhcmdzO1xuXHRcdFx0XHRcdFx0cmV0dXJuIGF3YWl0IGN1cnJlbnQuYXBwbHkocGFyZW50LCBjYWxsQXJncyk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHRocm93IG5ldyBFcnJvcihgJyR7cHJvcH0nIGlzIG5vdCBhIGZ1bmN0aW9uYCk7XG5cdFx0XHRcdGNhc2UgXCJjb25zdHJ1Y3RcIjpcblx0XHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5DT05TVFJVQ1Q6XG5cdFx0XHRcdFx0aWYgKHR5cGVvZiBjdXJyZW50ID09PSBcImZ1bmN0aW9uXCIpIHtcblx0XHRcdFx0XHRcdGNvbnN0IGN0b3JBcmdzID0gQXJyYXkuaXNBcnJheShhcmdzWzBdKSA/IGFyZ3NbMF0gOiBhcmdzO1xuXHRcdFx0XHRcdFx0cmV0dXJuIG5ldyBjdXJyZW50KC4uLmN0b3JBcmdzKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0dGhyb3cgbmV3IEVycm9yKGAnJHtwcm9wfScgaXMgbm90IGEgY29uc3RydWN0b3JgKTtcblx0XHRcdFx0Y2FzZSBcImhhc1wiOlxuXHRcdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkhBUzogcmV0dXJuIHByb3AgaW4gcGFyZW50O1xuXHRcdFx0XHRjYXNlIFwiZGVsZXRlXCI6XG5cdFx0XHRcdGNhc2UgXCJkZWxldGVwcm9wZXJ0eVwiOlxuXHRcdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkRFTEVURV9QUk9QRVJUWTogcmV0dXJuIGRlbGV0ZSBwYXJlbnRbcHJvcF07XG5cdFx0XHRcdGNhc2UgXCJvd25rZXlzXCI6XG5cdFx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uT1dOX0tFWVM6IHJldHVybiBPYmplY3Qua2V5cyhjdXJyZW50ID8/IHBhcmVudCk7XG5cdFx0XHRcdGRlZmF1bHQ6IHJldHVybiBjdXJyZW50O1xuXHRcdFx0fVxuXHRcdH07XG5cdH1cblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9jaGFubmVsL0Nvbm5lY3Rpb24udHNcbi8qKlxuXHQqIENoYW5uZWwgQ29ubmVjdGlvbiAtIENvbm5lY3Rpb24gYWJzdHJhY3Rpb24gbGF5ZXJcblx0KlxuXHQqIFByb3ZpZGVzIGNvbm5lY3Rpb24gcG9vbGluZywgc3RhdGUgbWFuYWdlbWVudCwgYW5kIG1lc3NhZ2Ugcm91dGluZy5cblx0Ki9cblx0dmFyIENoYW5uZWxDb25uZWN0aW9uID0gY2xhc3Mge1xuXHRcdF9uYW1lO1xuXHRcdF90cmFuc3BvcnRUeXBlO1xuXHRcdF9pZCA9IFVVSUR2NCgpO1xuXHRcdF9zdGF0ZSA9IFwiZGlzY29ubmVjdGVkXCI7XG5cdFx0X2luYm91bmQgPSBuZXcgQ2hhbm5lbFN1YmplY3QoeyBidWZmZXJTaXplOiAxZTMgfSk7XG5cdFx0X291dGJvdW5kID0gbmV3IENoYW5uZWxTdWJqZWN0KHsgYnVmZmVyU2l6ZTogMWUzIH0pO1xuXHRcdF9zdGF0ZUNoYW5nZXMgPSBuZXcgQ2hhbm5lbFN1YmplY3QoKTtcblx0XHRfY29ubmVjdGVkUGVlcnMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdF9zdWJzID0gW107XG5cdFx0X3N0YXRzID0ge1xuXHRcdFx0bWVzc2FnZXNTZW50OiAwLFxuXHRcdFx0bWVzc2FnZXNSZWNlaXZlZDogMCxcblx0XHRcdGJ5dGVzVHJhbnNmZXJyZWQ6IDAsXG5cdFx0XHRsYXRlbmN5TXM6IDAsXG5cdFx0XHR1cHRpbWU6IDAsXG5cdFx0XHRyZWNvbm5lY3RDb3VudDogMFxuXHRcdH07XG5cdFx0X3N0YXJ0VGltZSA9IDA7XG5cdFx0X3BlbmRpbmcgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdF9idWZmZXIgPSBbXTtcblx0XHRfb3B0cztcblx0XHRjb25zdHJ1Y3RvcihfbmFtZSwgX3RyYW5zcG9ydFR5cGUgPSBcImludGVybmFsXCIsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0dGhpcy5fbmFtZSA9IF9uYW1lO1xuXHRcdFx0dGhpcy5fdHJhbnNwb3J0VHlwZSA9IF90cmFuc3BvcnRUeXBlO1xuXHRcdFx0dGhpcy5fb3B0cyA9IHtcblx0XHRcdFx0dGltZW91dDogM2U0LFxuXHRcdFx0XHRhdXRvUmVjb25uZWN0OiB0cnVlLFxuXHRcdFx0XHRyZWNvbm5lY3RJbnRlcnZhbDogMWUzLFxuXHRcdFx0XHRtYXhSZWNvbm5lY3RBdHRlbXB0czogNSxcblx0XHRcdFx0YnVmZmVyTWVzc2FnZXM6IHRydWUsXG5cdFx0XHRcdGJ1ZmZlclNpemU6IDFlMyxcblx0XHRcdFx0bWV0YWRhdGE6IHt9LFxuXHRcdFx0XHQuLi5vcHRpb25zXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fc2V0dXBTdWJzY3JpcHRpb25zKCk7XG5cdFx0fVxuXHRcdHN1YnNjcmliZShvYnNlcnZlciwgZnJvbUNoYW5uZWwpIHtcblx0XHRcdHJldHVybiAoZnJvbUNoYW5uZWwgPyBmaWx0ZXIoKG0pID0+IG0uc2VuZGVyID09PSBmcm9tQ2hhbm5lbCkodGhpcy5faW5ib3VuZCkgOiB0aGlzLl9pbmJvdW5kKS5zdWJzY3JpYmUodHlwZW9mIG9ic2VydmVyID09PSBcImZ1bmN0aW9uXCIgPyB7IG5leHQ6IG9ic2VydmVyIH0gOiBvYnNlcnZlcik7XG5cdFx0fVxuXHRcdG5leHQobWVzc2FnZSkge1xuXHRcdFx0aWYgKHRoaXMuX3N0YXRlICE9PSBcImNvbm5lY3RlZFwiKSB7XG5cdFx0XHRcdGlmICh0aGlzLl9vcHRzLmJ1ZmZlck1lc3NhZ2VzICYmIHRoaXMuX2J1ZmZlci5sZW5ndGggPCB0aGlzLl9vcHRzLmJ1ZmZlclNpemUpIHRoaXMuX2J1ZmZlci5wdXNoKG1lc3NhZ2UpO1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHR0aGlzLl9vdXRib3VuZC5uZXh0KG1lc3NhZ2UpO1xuXHRcdFx0dGhpcy5fc3RhdHMubWVzc2FnZXNTZW50Kys7XG5cdFx0fVxuXHRcdGFzeW5jIHJlcXVlc3QodG9DaGFubmVsLCBwYXlsb2FkLCBvcHRzID0ge30pIHtcblx0XHRcdGNvbnN0IHJlcUlkID0gVVVJRHY0KCk7XG5cdFx0XHRjb25zdCByZXNvbHZlcnMgPSBQcm9taXNlLndpdGhSZXNvbHZlcnMoKTtcblx0XHRcdHRoaXMuX3BlbmRpbmcuc2V0KHJlcUlkLCByZXNvbHZlcnMpO1xuXHRcdFx0Y29uc3QgdGltZW91dCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuXHRcdFx0XHRpZiAodGhpcy5fcGVuZGluZy5oYXMocmVxSWQpKSB7XG5cdFx0XHRcdFx0dGhpcy5fcGVuZGluZy5kZWxldGUocmVxSWQpO1xuXHRcdFx0XHRcdHJlc29sdmVycy5yZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihgUmVxdWVzdCB0aW1lb3V0YCkpO1xuXHRcdFx0XHR9XG5cdFx0XHR9LCBvcHRzLnRpbWVvdXQgPz8gdGhpcy5fb3B0cy50aW1lb3V0KTtcblx0XHRcdHRoaXMubmV4dCh7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0Y2hhbm5lbDogdG9DaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHR5cGU6IFwicmVxdWVzdFwiLFxuXHRcdFx0XHRyZXFJZCxcblx0XHRcdFx0cGF5bG9hZDoge1xuXHRcdFx0XHRcdC4uLnBheWxvYWQsXG5cdFx0XHRcdFx0YWN0aW9uOiBvcHRzLmFjdGlvbixcblx0XHRcdFx0XHRwYXRoOiBvcHRzLnBhdGhcblx0XHRcdFx0fSxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiByZXNvbHZlcnMucHJvbWlzZS5maW5hbGx5KCgpID0+IGNsZWFyVGltZW91dCh0aW1lb3V0KSk7XG5cdFx0fVxuXHRcdHJlc3BvbmQob3JpZ2luYWwsIHBheWxvYWQpIHtcblx0XHRcdHRoaXMubmV4dCh7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0Y2hhbm5lbDogb3JpZ2luYWwuc2VuZGVyLFxuXHRcdFx0XHRzZW5kZXI6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHR5cGU6IFwicmVzcG9uc2VcIixcblx0XHRcdFx0cmVxSWQ6IG9yaWdpbmFsLnJlcUlkLFxuXHRcdFx0XHRwYXlsb2FkLFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH0pO1xuXHRcdH1cblx0XHRlbWl0KHRvQ2hhbm5lbCwgZXZlbnRUeXBlLCBkYXRhKSB7XG5cdFx0XHR0aGlzLm5leHQoe1xuXHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdGNoYW5uZWw6IHRvQ2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHR0eXBlOiBcImV2ZW50XCIsXG5cdFx0XHRcdHBheWxvYWQ6IHtcblx0XHRcdFx0XHR0eXBlOiBldmVudFR5cGUsXG5cdFx0XHRcdFx0ZGF0YVxuXHRcdFx0XHR9LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH0pO1xuXHRcdH1cblx0XHRzdWJzY3JpYmVPdXRib3VuZChvYnNlcnZlcikge1xuXHRcdFx0cmV0dXJuIHRoaXMuX291dGJvdW5kLnN1YnNjcmliZSh0eXBlb2Ygb2JzZXJ2ZXIgPT09IFwiZnVuY3Rpb25cIiA/IHsgbmV4dDogb2JzZXJ2ZXIgfSA6IG9ic2VydmVyKTtcblx0XHR9XG5cdFx0cHVzaEluYm91bmQobWVzc2FnZSkge1xuXHRcdFx0dGhpcy5fc3RhdHMubWVzc2FnZXNSZWNlaXZlZCsrO1xuXHRcdFx0aWYgKG1lc3NhZ2UudHlwZSA9PT0gXCJyZXNwb25zZVwiICYmIG1lc3NhZ2UucmVxSWQpIHtcblx0XHRcdFx0Y29uc3QgciA9IHRoaXMuX3BlbmRpbmcuZ2V0KG1lc3NhZ2UucmVxSWQpO1xuXHRcdFx0XHRpZiAocikge1xuXHRcdFx0XHRcdHRoaXMuX3BlbmRpbmcuZGVsZXRlKG1lc3NhZ2UucmVxSWQpO1xuXHRcdFx0XHRcdHIucmVzb2x2ZShtZXNzYWdlLnBheWxvYWQpO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0dGhpcy5faW5ib3VuZC5uZXh0KG1lc3NhZ2UpO1xuXHRcdH1cblx0XHRhc3luYyBjb25uZWN0KCkge1xuXHRcdFx0aWYgKHRoaXMuX3N0YXRlID09PSBcImNvbm5lY3RlZFwiKSByZXR1cm47XG5cdFx0XHR0aGlzLl9zZXRTdGF0ZShcImNvbm5lY3RpbmdcIik7XG5cdFx0XHR0aGlzLl9zdGFydFRpbWUgPSBEYXRlLm5vdygpO1xuXHRcdFx0dGhpcy5fc2V0U3RhdGUoXCJjb25uZWN0ZWRcIik7XG5cdFx0XHR0aGlzLl9mbHVzaEJ1ZmZlcigpO1xuXHRcdH1cblx0XHRkaXNjb25uZWN0KCkge1xuXHRcdFx0aWYgKHRoaXMuX3N0YXRlID09PSBcImRpc2Nvbm5lY3RlZFwiIHx8IHRoaXMuX3N0YXRlID09PSBcImNsb3NlZFwiKSByZXR1cm47XG5cdFx0XHR0aGlzLl9zZXRTdGF0ZShcImRpc2Nvbm5lY3RlZFwiKTtcblx0XHRcdHRoaXMuX3N1YnMuZm9yRWFjaCgocykgPT4gcy51bnN1YnNjcmliZSgpKTtcblx0XHRcdHRoaXMuX3N1YnMgPSBbXTtcblx0XHR9XG5cdFx0Y2xvc2UoKSB7XG5cdFx0XHR0aGlzLmRpc2Nvbm5lY3QoKTtcblx0XHRcdHRoaXMuX3NldFN0YXRlKFwiY2xvc2VkXCIpO1xuXHRcdFx0dGhpcy5faW5ib3VuZC5jb21wbGV0ZSgpO1xuXHRcdFx0dGhpcy5fb3V0Ym91bmQuY29tcGxldGUoKTtcblx0XHRcdHRoaXMuX3N0YXRlQ2hhbmdlcy5jb21wbGV0ZSgpO1xuXHRcdH1cblx0XHRtYXJrQ29ubmVjdGVkKCkge1xuXHRcdFx0dGhpcy5fc2V0U3RhdGUoXCJjb25uZWN0ZWRcIik7XG5cdFx0XHR0aGlzLl9mbHVzaEJ1ZmZlcigpO1xuXHRcdH1cblx0XHRtYXJrRGlzY29ubmVjdGVkKCkge1xuXHRcdFx0dGhpcy5fc2V0U3RhdGUoXCJkaXNjb25uZWN0ZWRcIik7XG5cdFx0fVxuXHRcdF9zZXRTdGF0ZShzdGF0ZSkge1xuXHRcdFx0aWYgKHRoaXMuX3N0YXRlICE9PSBzdGF0ZSkge1xuXHRcdFx0XHR0aGlzLl9zdGF0ZSA9IHN0YXRlO1xuXHRcdFx0XHR0aGlzLl9zdGF0ZUNoYW5nZXMubmV4dChzdGF0ZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdF9mbHVzaEJ1ZmZlcigpIHtcblx0XHRcdGZvciAoY29uc3QgbXNnIG9mIHRoaXMuX2J1ZmZlcikgdGhpcy5fb3V0Ym91bmQubmV4dChtc2cpO1xuXHRcdFx0dGhpcy5fYnVmZmVyID0gW107XG5cdFx0fVxuXHRcdF9zZXR1cFN1YnNjcmlwdGlvbnMoKSB7XG5cdFx0XHR0aGlzLl9zdWJzLnB1c2godGhpcy5faW5ib3VuZC5zdWJzY3JpYmUoeyBuZXh0OiAobXNnKSA9PiB7XG5cdFx0XHRcdGlmIChtc2cudHlwZSA9PT0gXCJzaWduYWxcIiAmJiBtc2cucGF5bG9hZD8udHlwZSA9PT0gXCJjb25uZWN0XCIpIHRoaXMuX2Nvbm5lY3RlZFBlZXJzLnNldChtc2cuc2VuZGVyLCB7XG5cdFx0XHRcdFx0bmFtZTogbXNnLnNlbmRlcixcblx0XHRcdFx0XHRzdGF0ZTogXCJjb25uZWN0ZWRcIixcblx0XHRcdFx0XHRpc0hvc3Q6IGZhbHNlXG5cdFx0XHRcdH0pO1xuXHRcdFx0fSB9KSk7XG5cdFx0fVxuXHRcdGdldCBpZCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9pZDtcblx0XHR9XG5cdFx0Z2V0IG5hbWUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fbmFtZTtcblx0XHR9XG5cdFx0Z2V0IHN0YXRlKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3N0YXRlO1xuXHRcdH1cblx0XHRnZXQgdHJhbnNwb3J0VHlwZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl90cmFuc3BvcnRUeXBlO1xuXHRcdH1cblx0XHRnZXQgc3RhdHMoKSB7XG5cdFx0XHRyZXR1cm4ge1xuXHRcdFx0XHQuLi50aGlzLl9zdGF0cyxcblx0XHRcdFx0dXB0aW1lOiB0aGlzLl9zdGFydFRpbWUgPyBEYXRlLm5vdygpIC0gdGhpcy5fc3RhcnRUaW1lIDogMFxuXHRcdFx0fTtcblx0XHR9XG5cdFx0Z2V0IHN0YXRlQ2hhbmdlcygpIHtcblx0XHRcdHJldHVybiB0aGlzLl9zdGF0ZUNoYW5nZXM7XG5cdFx0fVxuXHRcdGdldCBjb25uZWN0ZWRQZWVycygpIHtcblx0XHRcdHJldHVybiBbLi4udGhpcy5fY29ubmVjdGVkUGVlcnMua2V5cygpXTtcblx0XHR9XG5cdFx0Z2V0IG1ldGEoKSB7XG5cdFx0XHRyZXR1cm4ge1xuXHRcdFx0XHRpZDogdGhpcy5faWQsXG5cdFx0XHRcdG5hbWU6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHN0YXRlOiB0aGlzLl9zdGF0ZSxcblx0XHRcdFx0aXNIb3N0OiBmYWxzZSxcblx0XHRcdFx0Y29ubmVjdGVkQ2hhbm5lbHM6IG5ldyBTZXQodGhpcy5fY29ubmVjdGVkUGVlcnMua2V5cygpKVxuXHRcdFx0fTtcblx0XHR9XG5cdH07XG5cdHZhciBDb25uZWN0aW9uUG9vbCA9IGNsYXNzIENvbm5lY3Rpb25Qb29sIHtcblx0XHRfY29ubmVjdGlvbnMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdHN0YXRpYyBfaW5zdGFuY2UgPSBudWxsO1xuXHRcdHN0YXRpYyBnZXRJbnN0YW5jZSgpIHtcblx0XHRcdGlmICghQ29ubmVjdGlvblBvb2wuX2luc3RhbmNlKSBDb25uZWN0aW9uUG9vbC5faW5zdGFuY2UgPSBuZXcgQ29ubmVjdGlvblBvb2woKTtcblx0XHRcdHJldHVybiBDb25uZWN0aW9uUG9vbC5faW5zdGFuY2U7XG5cdFx0fVxuXHRcdGdldE9yQ3JlYXRlKG5hbWUsIHRyYW5zcG9ydFR5cGUgPSBcImludGVybmFsXCIsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0aWYgKCF0aGlzLl9jb25uZWN0aW9ucy5oYXMobmFtZSkpIHRoaXMuX2Nvbm5lY3Rpb25zLnNldChuYW1lLCBuZXcgQ2hhbm5lbENvbm5lY3Rpb24obmFtZSwgdHJhbnNwb3J0VHlwZSwgb3B0aW9ucykpO1xuXHRcdFx0cmV0dXJuIHRoaXMuX2Nvbm5lY3Rpb25zLmdldChuYW1lKTtcblx0XHR9XG5cdFx0Z2V0KG5hbWUpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb25uZWN0aW9ucy5nZXQobmFtZSk7XG5cdFx0fVxuXHRcdGhhcyhuYW1lKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvbnMuaGFzKG5hbWUpO1xuXHRcdH1cblx0XHRkZWxldGUobmFtZSkge1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvbnMuZ2V0KG5hbWUpPy5jbG9zZSgpO1xuXHRcdFx0cmV0dXJuIHRoaXMuX2Nvbm5lY3Rpb25zLmRlbGV0ZShuYW1lKTtcblx0XHR9XG5cdFx0Y2xlYXIoKSB7XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9ucy5mb3JFYWNoKChjKSA9PiBjLmNsb3NlKCkpO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvbnMuY2xlYXIoKTtcblx0XHR9XG5cdFx0Z2V0IHNpemUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvbnMuc2l6ZTtcblx0XHR9XG5cdFx0Z2V0IG5hbWVzKCkge1xuXHRcdFx0cmV0dXJuIFsuLi50aGlzLl9jb25uZWN0aW9ucy5rZXlzKCldO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgZ2V0Q29ubmVjdGlvblBvb2wgPSAoKSA9PiBDb25uZWN0aW9uUG9vbC5nZXRJbnN0YW5jZSgpO1xuXHRjb25zdCBnZXRDb25uZWN0aW9uID0gKG5hbWUsIHRyYW5zcG9ydFR5cGUsIG9wdGlvbnMpID0+IGdldENvbm5lY3Rpb25Qb29sKCkuZ2V0T3JDcmVhdGUobmFtZSwgdHJhbnNwb3J0VHlwZSwgb3B0aW9ucyk7XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL25leHQvc3RvcmFnZS9TdG9yYWdlLnRzXG4vKipcblx0KiBJbmRleGVkREIgSW50ZWdyYXRpb24gZm9yIENoYW5uZWwgU3lzdGVtXG5cdCpcblx0KiBQcm92aWRlcyBwZXJzaXN0ZW50IHN0b3JhZ2UgY2FwYWJpbGl0aWVzIGZvciBjaGFubmVsIGNvbW11bmljYXRpb246XG5cdCogLSBEZWZlcjogUXVldWUgbWVzc2FnZXMgZm9yIGxhdGVyIGRlbGl2ZXJ5XG5cdCogLSBQZW5kaW5nOiBUcmFjayBwZW5kaW5nIG9wZXJhdGlvbnNcblx0KiAtIE1haWxib3gvSW5ib3g6IFN0b3JlIG1lc3NhZ2VzIHBlciBjaGFubmVsXG5cdCogLSBUcmFuc2FjdGlvbnM6IEJhdGNoIG9wZXJhdGlvbnMgd2l0aCByb2xsYmFja1xuXHQqIC0gRXhjaGFuZ2U6IENvb3JkaW5hdGUgZGF0YSBiZXR3ZWVuIGNvbnRleHRzXG5cdCovXG5cdGNvbnN0IERCX05BTUUgPSBcInVuaWZvcm1fY2hhbm5lbHNcIjtcblx0Y29uc3QgREJfVkVSU0lPTiA9IDE7XG5cdGNvbnN0IFNUT1JFUyA9IHtcblx0XHRNRVNTQUdFUzogXCJtZXNzYWdlc1wiLFxuXHRcdE1BSUxCT1g6IFwibWFpbGJveFwiLFxuXHRcdFBFTkRJTkc6IFwicGVuZGluZ1wiLFxuXHRcdEVYQ0hBTkdFOiBcImV4Y2hhbmdlXCIsXG5cdFx0VFJBTlNBQ1RJT05TOiBcInRyYW5zYWN0aW9uc1wiXG5cdH07XG5cdC8qKlxuXHQqIEluZGV4ZWREQiBtYW5hZ2VyIGZvciBjaGFubmVsIHN0b3JhZ2Vcblx0Ki9cblx0dmFyIENoYW5uZWxTdG9yYWdlID0gY2xhc3Mge1xuXHRcdF9kYiA9IG51bGw7XG5cdFx0X2lzT3BlbiA9IGZhbHNlO1xuXHRcdF9vcGVuUHJvbWlzZSA9IG51bGw7XG5cdFx0X2NoYW5uZWxOYW1lO1xuXHRcdF9tZXNzYWdlVXBkYXRlcyA9IG5ldyBDaGFubmVsU3ViamVjdCgpO1xuXHRcdF9leGNoYW5nZVVwZGF0ZXMgPSBuZXcgQ2hhbm5lbFN1YmplY3QoKTtcblx0XHRjb25zdHJ1Y3RvcihjaGFubmVsTmFtZSkge1xuXHRcdFx0dGhpcy5fY2hhbm5lbE5hbWUgPSBjaGFubmVsTmFtZTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBPcGVuIGRhdGFiYXNlIGNvbm5lY3Rpb25cblx0XHQqL1xuXHRcdGFzeW5jIG9wZW4oKSB7XG5cdFx0XHRpZiAodGhpcy5fZGIgJiYgdGhpcy5faXNPcGVuKSByZXR1cm4gdGhpcy5fZGI7XG5cdFx0XHRpZiAodGhpcy5fb3BlblByb21pc2UpIHJldHVybiB0aGlzLl9vcGVuUHJvbWlzZTtcblx0XHRcdHRoaXMuX29wZW5Qcm9taXNlID0gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCByZXF1ZXN0ID0gaW5kZXhlZERCLm9wZW4oREJfTkFNRSwgREJfVkVSU0lPTik7XG5cdFx0XHRcdHJlcXVlc3Qub25lcnJvciA9ICgpID0+IHtcblx0XHRcdFx0XHR0aGlzLl9vcGVuUHJvbWlzZSA9IG51bGw7XG5cdFx0XHRcdFx0cmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gb3BlbiBJbmRleGVkREJcIikpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHRyZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHR0aGlzLl9kYiA9IHJlcXVlc3QucmVzdWx0O1xuXHRcdFx0XHRcdHRoaXMuX2lzT3BlbiA9IHRydWU7XG5cdFx0XHRcdFx0dGhpcy5fb3BlblByb21pc2UgPSBudWxsO1xuXHRcdFx0XHRcdHJlc29sdmUodGhpcy5fZGIpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHRyZXF1ZXN0Lm9udXBncmFkZW5lZWRlZCA9IChldmVudCkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IGRiID0gZXZlbnQudGFyZ2V0LnJlc3VsdDtcblx0XHRcdFx0XHR0aGlzLl9jcmVhdGVTdG9yZXMoZGIpO1xuXHRcdFx0XHR9O1xuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gdGhpcy5fb3BlblByb21pc2U7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2xvc2UgZGF0YWJhc2UgY29ubmVjdGlvblxuXHRcdCovXG5cdFx0Y2xvc2UoKSB7XG5cdFx0XHRpZiAodGhpcy5fZGIpIHtcblx0XHRcdFx0dGhpcy5fZGIuY2xvc2UoKTtcblx0XHRcdFx0dGhpcy5fZGIgPSBudWxsO1xuXHRcdFx0XHR0aGlzLl9pc09wZW4gPSBmYWxzZTtcblx0XHRcdH1cblx0XHR9XG5cdFx0X2NyZWF0ZVN0b3JlcyhkYikge1xuXHRcdFx0aWYgKCFkYi5vYmplY3RTdG9yZU5hbWVzLmNvbnRhaW5zKFNUT1JFUy5NRVNTQUdFUykpIHtcblx0XHRcdFx0Y29uc3QgbWVzc2FnZXNTdG9yZSA9IGRiLmNyZWF0ZU9iamVjdFN0b3JlKFNUT1JFUy5NRVNTQUdFUywgeyBrZXlQYXRoOiBcImlkXCIgfSk7XG5cdFx0XHRcdG1lc3NhZ2VzU3RvcmUuY3JlYXRlSW5kZXgoXCJjaGFubmVsXCIsIFwiY2hhbm5lbFwiLCB7IHVuaXF1ZTogZmFsc2UgfSk7XG5cdFx0XHRcdG1lc3NhZ2VzU3RvcmUuY3JlYXRlSW5kZXgoXCJzdGF0dXNcIiwgXCJzdGF0dXNcIiwgeyB1bmlxdWU6IGZhbHNlIH0pO1xuXHRcdFx0XHRtZXNzYWdlc1N0b3JlLmNyZWF0ZUluZGV4KFwicmVjaXBpZW50XCIsIFwicmVjaXBpZW50XCIsIHsgdW5pcXVlOiBmYWxzZSB9KTtcblx0XHRcdFx0bWVzc2FnZXNTdG9yZS5jcmVhdGVJbmRleChcImNyZWF0ZWRBdFwiLCBcImNyZWF0ZWRBdFwiLCB7IHVuaXF1ZTogZmFsc2UgfSk7XG5cdFx0XHRcdG1lc3NhZ2VzU3RvcmUuY3JlYXRlSW5kZXgoXCJjaGFubmVsX3N0YXR1c1wiLCBbXCJjaGFubmVsXCIsIFwic3RhdHVzXCJdLCB7IHVuaXF1ZTogZmFsc2UgfSk7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIWRiLm9iamVjdFN0b3JlTmFtZXMuY29udGFpbnMoU1RPUkVTLk1BSUxCT1gpKSB7XG5cdFx0XHRcdGNvbnN0IG1haWxib3hTdG9yZSA9IGRiLmNyZWF0ZU9iamVjdFN0b3JlKFNUT1JFUy5NQUlMQk9YLCB7IGtleVBhdGg6IFwiaWRcIiB9KTtcblx0XHRcdFx0bWFpbGJveFN0b3JlLmNyZWF0ZUluZGV4KFwiY2hhbm5lbFwiLCBcImNoYW5uZWxcIiwgeyB1bmlxdWU6IGZhbHNlIH0pO1xuXHRcdFx0XHRtYWlsYm94U3RvcmUuY3JlYXRlSW5kZXgoXCJwcmlvcml0eVwiLCBcInByaW9yaXR5XCIsIHsgdW5pcXVlOiBmYWxzZSB9KTtcblx0XHRcdFx0bWFpbGJveFN0b3JlLmNyZWF0ZUluZGV4KFwiZXhwaXJlc0F0XCIsIFwiZXhwaXJlc0F0XCIsIHsgdW5pcXVlOiBmYWxzZSB9KTtcblx0XHRcdH1cblx0XHRcdGlmICghZGIub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucyhTVE9SRVMuUEVORElORykpIHtcblx0XHRcdFx0Y29uc3QgcGVuZGluZ1N0b3JlID0gZGIuY3JlYXRlT2JqZWN0U3RvcmUoU1RPUkVTLlBFTkRJTkcsIHsga2V5UGF0aDogXCJpZFwiIH0pO1xuXHRcdFx0XHRwZW5kaW5nU3RvcmUuY3JlYXRlSW5kZXgoXCJjaGFubmVsXCIsIFwiY2hhbm5lbFwiLCB7IHVuaXF1ZTogZmFsc2UgfSk7XG5cdFx0XHRcdHBlbmRpbmdTdG9yZS5jcmVhdGVJbmRleChcImNyZWF0ZWRBdFwiLCBcImNyZWF0ZWRBdFwiLCB7IHVuaXF1ZTogZmFsc2UgfSk7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIWRiLm9iamVjdFN0b3JlTmFtZXMuY29udGFpbnMoU1RPUkVTLkVYQ0hBTkdFKSkge1xuXHRcdFx0XHRjb25zdCBleGNoYW5nZVN0b3JlID0gZGIuY3JlYXRlT2JqZWN0U3RvcmUoU1RPUkVTLkVYQ0hBTkdFLCB7IGtleVBhdGg6IFwiaWRcIiB9KTtcblx0XHRcdFx0ZXhjaGFuZ2VTdG9yZS5jcmVhdGVJbmRleChcImtleVwiLCBcImtleVwiLCB7IHVuaXF1ZTogdHJ1ZSB9KTtcblx0XHRcdFx0ZXhjaGFuZ2VTdG9yZS5jcmVhdGVJbmRleChcIm93bmVyXCIsIFwib3duZXJcIiwgeyB1bmlxdWU6IGZhbHNlIH0pO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCFkYi5vYmplY3RTdG9yZU5hbWVzLmNvbnRhaW5zKFNUT1JFUy5UUkFOU0FDVElPTlMpKSBkYi5jcmVhdGVPYmplY3RTdG9yZShTVE9SRVMuVFJBTlNBQ1RJT05TLCB7IGtleVBhdGg6IFwiaWRcIiB9KS5jcmVhdGVJbmRleChcImNyZWF0ZWRBdFwiLCBcImNyZWF0ZWRBdFwiLCB7IHVuaXF1ZTogZmFsc2UgfSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogRGVmZXIgYSBtZXNzYWdlIGZvciBsYXRlciBkZWxpdmVyeVxuXHRcdCovXG5cdFx0YXN5bmMgZGVmZXIobWVzc2FnZSwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0Y29uc3Qgc3RvcmVkTWVzc2FnZSA9IHtcblx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHRjaGFubmVsOiBtZXNzYWdlLmNoYW5uZWwsXG5cdFx0XHRcdHNlbmRlcjogbWVzc2FnZS5zZW5kZXIgPz8gdGhpcy5fY2hhbm5lbE5hbWUsXG5cdFx0XHRcdHJlY2lwaWVudDogbWVzc2FnZS5jaGFubmVsLFxuXHRcdFx0XHR0eXBlOiBtZXNzYWdlLnR5cGUsXG5cdFx0XHRcdHBheWxvYWQ6IG1lc3NhZ2UucGF5bG9hZCxcblx0XHRcdFx0c3RhdHVzOiBcInBlbmRpbmdcIixcblx0XHRcdFx0cHJpb3JpdHk6IG9wdGlvbnMucHJpb3JpdHkgPz8gMCxcblx0XHRcdFx0Y3JlYXRlZEF0OiBEYXRlLm5vdygpLFxuXHRcdFx0XHR1cGRhdGVkQXQ6IERhdGUubm93KCksXG5cdFx0XHRcdGV4cGlyZXNBdDogb3B0aW9ucy5leHBpcmVzSW4gPyBEYXRlLm5vdygpICsgb3B0aW9ucy5leHBpcmVzSW4gOiBudWxsLFxuXHRcdFx0XHRyZXRyeUNvdW50OiAwLFxuXHRcdFx0XHRtYXhSZXRyaWVzOiBvcHRpb25zLm1heFJldHJpZXMgPz8gMyxcblx0XHRcdFx0bWV0YWRhdGE6IG9wdGlvbnMubWV0YWRhdGFcblx0XHRcdH07XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCB0eCA9IGRiLnRyYW5zYWN0aW9uKFtTVE9SRVMuTUVTU0FHRVMsIFNUT1JFUy5NQUlMQk9YXSwgXCJyZWFkd3JpdGVcIik7XG5cdFx0XHRcdGNvbnN0IG1lc3NhZ2VzU3RvcmUgPSB0eC5vYmplY3RTdG9yZShTVE9SRVMuTUVTU0FHRVMpO1xuXHRcdFx0XHRjb25zdCBtYWlsYm94U3RvcmUgPSB0eC5vYmplY3RTdG9yZShTVE9SRVMuTUFJTEJPWCk7XG5cdFx0XHRcdG1lc3NhZ2VzU3RvcmUuYWRkKHN0b3JlZE1lc3NhZ2UpO1xuXHRcdFx0XHRtYWlsYm94U3RvcmUuYWRkKHN0b3JlZE1lc3NhZ2UpO1xuXHRcdFx0XHR0eC5vbmNvbXBsZXRlID0gKCkgPT4ge1xuXHRcdFx0XHRcdHRoaXMuX21lc3NhZ2VVcGRhdGVzLm5leHQoc3RvcmVkTWVzc2FnZSk7XG5cdFx0XHRcdFx0cmVzb2x2ZShzdG9yZWRNZXNzYWdlLmlkKTtcblx0XHRcdFx0fTtcblx0XHRcdFx0dHgub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIGRlZmVyIG1lc3NhZ2VcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IGRlZmVycmVkIG1lc3NhZ2VzIGZvciBhIGNoYW5uZWxcblx0XHQqL1xuXHRcdGFzeW5jIGdldERlZmVycmVkTWVzc2FnZXMoY2hhbm5lbCwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3Qgc3RvcmUgPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuTUVTU0FHRVMsIFwicmVhZG9ubHlcIikub2JqZWN0U3RvcmUoU1RPUkVTLk1FU1NBR0VTKTtcblx0XHRcdFx0Y29uc3QgaW5kZXggPSBvcHRpb25zLnN0YXR1cyA/IHN0b3JlLmluZGV4KFwiY2hhbm5lbF9zdGF0dXNcIikgOiBzdG9yZS5pbmRleChcImNoYW5uZWxcIik7XG5cdFx0XHRcdGNvbnN0IHF1ZXJ5ID0gb3B0aW9ucy5zdGF0dXMgPyBJREJLZXlSYW5nZS5vbmx5KFtjaGFubmVsLCBvcHRpb25zLnN0YXR1c10pIDogSURCS2V5UmFuZ2Uub25seShjaGFubmVsKTtcblx0XHRcdFx0Y29uc3QgcmVxdWVzdCA9IGluZGV4LmdldEFsbChxdWVyeSwgb3B0aW9ucy5saW1pdCk7XG5cdFx0XHRcdHJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4ge1xuXHRcdFx0XHRcdGxldCByZXN1bHRzID0gcmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKG9wdGlvbnMub2Zmc2V0KSByZXN1bHRzID0gcmVzdWx0cy5zbGljZShvcHRpb25zLm9mZnNldCk7XG5cdFx0XHRcdFx0cmVzb2x2ZShyZXN1bHRzKTtcblx0XHRcdFx0fTtcblx0XHRcdFx0cmVxdWVzdC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gZ2V0IGRlZmVycmVkIG1lc3NhZ2VzXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFByb2Nlc3MgbmV4dCBwZW5kaW5nIG1lc3NhZ2Vcblx0XHQqL1xuXHRcdGFzeW5jIHByb2Nlc3NOZXh0UGVuZGluZyhjaGFubmVsKSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgcmVxdWVzdCA9IGRiLnRyYW5zYWN0aW9uKFNUT1JFUy5NRVNTQUdFUywgXCJyZWFkd3JpdGVcIikub2JqZWN0U3RvcmUoU1RPUkVTLk1FU1NBR0VTKS5pbmRleChcImNoYW5uZWxfc3RhdHVzXCIpLm9wZW5DdXJzb3IoSURCS2V5UmFuZ2Uub25seShbY2hhbm5lbCwgXCJwZW5kaW5nXCJdKSk7XG5cdFx0XHRcdHJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IGN1cnNvciA9IHJlcXVlc3QucmVzdWx0O1xuXHRcdFx0XHRcdGlmIChjdXJzb3IpIHtcblx0XHRcdFx0XHRcdGNvbnN0IG1lc3NhZ2UgPSBjdXJzb3IudmFsdWU7XG5cdFx0XHRcdFx0XHRtZXNzYWdlLnN0YXR1cyA9IFwicHJvY2Vzc2luZ1wiO1xuXHRcdFx0XHRcdFx0bWVzc2FnZS51cGRhdGVkQXQgPSBEYXRlLm5vdygpO1xuXHRcdFx0XHRcdFx0Y3Vyc29yLnVwZGF0ZShtZXNzYWdlKTtcblx0XHRcdFx0XHRcdHRoaXMuX21lc3NhZ2VVcGRhdGVzLm5leHQobWVzc2FnZSk7XG5cdFx0XHRcdFx0XHRyZXNvbHZlKG1lc3NhZ2UpO1xuXHRcdFx0XHRcdH0gZWxzZSByZXNvbHZlKG51bGwpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHRyZXF1ZXN0Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBwcm9jZXNzIHBlbmRpbmcgbWVzc2FnZVwiKSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBNYXJrIG1lc3NhZ2UgYXMgZGVsaXZlcmVkXG5cdFx0Ki9cblx0XHRhc3luYyBtYXJrRGVsaXZlcmVkKG1lc3NhZ2VJZCkge1xuXHRcdFx0YXdhaXQgdGhpcy5fdXBkYXRlTWVzc2FnZVN0YXR1cyhtZXNzYWdlSWQsIFwiZGVsaXZlcmVkXCIpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIE1hcmsgbWVzc2FnZSBhcyBmYWlsZWQgYW5kIHJldHJ5IGlmIHBvc3NpYmxlXG5cdFx0Ki9cblx0XHRhc3luYyBtYXJrRmFpbGVkKG1lc3NhZ2VJZCkge1xuXHRcdFx0Y29uc3QgZGIgPSBhd2FpdCB0aGlzLm9wZW4oKTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHN0b3JlID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLk1FU1NBR0VTLCBcInJlYWR3cml0ZVwiKS5vYmplY3RTdG9yZShTVE9SRVMuTUVTU0FHRVMpO1xuXHRcdFx0XHRjb25zdCByZXF1ZXN0ID0gc3RvcmUuZ2V0KG1lc3NhZ2VJZCk7XG5cdFx0XHRcdHJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IG1lc3NhZ2UgPSByZXF1ZXN0LnJlc3VsdDtcblx0XHRcdFx0XHRpZiAoIW1lc3NhZ2UpIHtcblx0XHRcdFx0XHRcdHJlc29sdmUoZmFsc2UpO1xuXHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRtZXNzYWdlLnJldHJ5Q291bnQrKztcblx0XHRcdFx0XHRtZXNzYWdlLnVwZGF0ZWRBdCA9IERhdGUubm93KCk7XG5cdFx0XHRcdFx0aWYgKG1lc3NhZ2UucmV0cnlDb3VudCA8IG1lc3NhZ2UubWF4UmV0cmllcykgbWVzc2FnZS5zdGF0dXMgPSBcInBlbmRpbmdcIjtcblx0XHRcdFx0XHRlbHNlIG1lc3NhZ2Uuc3RhdHVzID0gXCJmYWlsZWRcIjtcblx0XHRcdFx0XHRzdG9yZS5wdXQobWVzc2FnZSk7XG5cdFx0XHRcdFx0dGhpcy5fbWVzc2FnZVVwZGF0ZXMubmV4dChtZXNzYWdlKTtcblx0XHRcdFx0XHRyZXNvbHZlKG1lc3NhZ2Uuc3RhdHVzID09PSBcInBlbmRpbmdcIik7XG5cdFx0XHRcdH07XG5cdFx0XHRcdHJlcXVlc3Qub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIG1hcmsgbWVzc2FnZSBhcyBmYWlsZWRcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGFzeW5jIF91cGRhdGVNZXNzYWdlU3RhdHVzKG1lc3NhZ2VJZCwgc3RhdHVzKSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3Qgc3RvcmUgPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuTUVTU0FHRVMsIFwicmVhZHdyaXRlXCIpLm9iamVjdFN0b3JlKFNUT1JFUy5NRVNTQUdFUyk7XG5cdFx0XHRcdGNvbnN0IHJlcXVlc3QgPSBzdG9yZS5nZXQobWVzc2FnZUlkKTtcblx0XHRcdFx0cmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgbWVzc2FnZSA9IHJlcXVlc3QucmVzdWx0O1xuXHRcdFx0XHRcdGlmIChtZXNzYWdlKSB7XG5cdFx0XHRcdFx0XHRtZXNzYWdlLnN0YXR1cyA9IHN0YXR1cztcblx0XHRcdFx0XHRcdG1lc3NhZ2UudXBkYXRlZEF0ID0gRGF0ZS5ub3coKTtcblx0XHRcdFx0XHRcdHN0b3JlLnB1dChtZXNzYWdlKTtcblx0XHRcdFx0XHRcdHRoaXMuX21lc3NhZ2VVcGRhdGVzLm5leHQobWVzc2FnZSk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHJlc29sdmUoKTtcblx0XHRcdFx0fTtcblx0XHRcdFx0cmVxdWVzdC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gdXBkYXRlIG1lc3NhZ2Ugc3RhdHVzXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCBtYWlsYm94IGZvciBhIGNoYW5uZWxcblx0XHQqL1xuXHRcdGFzeW5jIGdldE1haWxib3goY2hhbm5lbCwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgcmVxdWVzdCA9IGRiLnRyYW5zYWN0aW9uKFNUT1JFUy5NQUlMQk9YLCBcInJlYWRvbmx5XCIpLm9iamVjdFN0b3JlKFNUT1JFUy5NQUlMQk9YKS5pbmRleChcImNoYW5uZWxcIikuZ2V0QWxsKElEQktleVJhbmdlLm9ubHkoY2hhbm5lbCksIG9wdGlvbnMubGltaXQpO1xuXHRcdFx0XHRyZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHRsZXQgcmVzdWx0cyA9IHJlcXVlc3QucmVzdWx0O1xuXHRcdFx0XHRcdGlmIChvcHRpb25zLnNvcnRCeSA9PT0gXCJwcmlvcml0eVwiKSByZXN1bHRzLnNvcnQoKGEsIGIpID0+IGIucHJpb3JpdHkgLSBhLnByaW9yaXR5KTtcblx0XHRcdFx0XHRlbHNlIHJlc3VsdHMuc29ydCgoYSwgYikgPT4gYi5jcmVhdGVkQXQgLSBhLmNyZWF0ZWRBdCk7XG5cdFx0XHRcdFx0cmVzb2x2ZShyZXN1bHRzKTtcblx0XHRcdFx0fTtcblx0XHRcdFx0cmVxdWVzdC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gZ2V0IG1haWxib3hcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IG1haWxib3ggc3RhdGlzdGljc1xuXHRcdCovXG5cdFx0YXN5bmMgZ2V0TWFpbGJveFN0YXRzKGNoYW5uZWwpIHtcblx0XHRcdGNvbnN0IG1lc3NhZ2VzID0gYXdhaXQgdGhpcy5nZXREZWZlcnJlZE1lc3NhZ2VzKGNoYW5uZWwpO1xuXHRcdFx0Y29uc3Qgc3RhdHMgPSB7XG5cdFx0XHRcdHRvdGFsOiBtZXNzYWdlcy5sZW5ndGgsXG5cdFx0XHRcdHBlbmRpbmc6IDAsXG5cdFx0XHRcdHByb2Nlc3Npbmc6IDAsXG5cdFx0XHRcdGRlbGl2ZXJlZDogMCxcblx0XHRcdFx0ZmFpbGVkOiAwLFxuXHRcdFx0XHRleHBpcmVkOiAwXG5cdFx0XHR9O1xuXHRcdFx0Y29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcblx0XHRcdGZvciAoY29uc3QgbXNnIG9mIG1lc3NhZ2VzKSBpZiAobXNnLmV4cGlyZXNBdCAmJiBtc2cuZXhwaXJlc0F0IDwgbm93KSBzdGF0cy5leHBpcmVkKys7XG5cdFx0XHRlbHNlIHN0YXRzW21zZy5zdGF0dXNdKys7XG5cdFx0XHRyZXR1cm4gc3RhdHM7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2xlYXIgbWFpbGJveCBmb3IgYSBjaGFubmVsXG5cdFx0Ki9cblx0XHRhc3luYyBjbGVhck1haWxib3goY2hhbm5lbCkge1xuXHRcdFx0Y29uc3QgZGIgPSBhd2FpdCB0aGlzLm9wZW4oKTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHR4ID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLk1BSUxCT1gsIFwicmVhZHdyaXRlXCIpO1xuXHRcdFx0XHRjb25zdCBpbmRleCA9IHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5NQUlMQk9YKS5pbmRleChcImNoYW5uZWxcIik7XG5cdFx0XHRcdGxldCBkZWxldGVkQ291bnQgPSAwO1xuXHRcdFx0XHRjb25zdCByZXF1ZXN0ID0gaW5kZXgub3BlbkN1cnNvcihJREJLZXlSYW5nZS5vbmx5KGNoYW5uZWwpKTtcblx0XHRcdFx0cmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgY3Vyc29yID0gcmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKGN1cnNvcikge1xuXHRcdFx0XHRcdFx0Y3Vyc29yLmRlbGV0ZSgpO1xuXHRcdFx0XHRcdFx0ZGVsZXRlZENvdW50Kys7XG5cdFx0XHRcdFx0XHRjdXJzb3IuY29udGludWUoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH07XG5cdFx0XHRcdHR4Lm9uY29tcGxldGUgPSAoKSA9PiByZXNvbHZlKGRlbGV0ZWRDb3VudCk7XG5cdFx0XHRcdHR4Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBjbGVhciBtYWlsYm94XCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFJlZ2lzdGVyIGEgcGVuZGluZyBvcGVyYXRpb25cblx0XHQqL1xuXHRcdGFzeW5jIHJlZ2lzdGVyUGVuZGluZyhvcGVyYXRpb24pIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRjb25zdCBwZW5kaW5nID0ge1xuXHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdGNoYW5uZWw6IHRoaXMuX2NoYW5uZWxOYW1lLFxuXHRcdFx0XHR0eXBlOiBvcGVyYXRpb24udHlwZSxcblx0XHRcdFx0ZGF0YTogb3BlcmF0aW9uLmRhdGEsXG5cdFx0XHRcdG1ldGFkYXRhOiBvcGVyYXRpb24ubWV0YWRhdGEsXG5cdFx0XHRcdGNyZWF0ZWRBdDogRGF0ZS5ub3coKSxcblx0XHRcdFx0c3RhdHVzOiBcInBlbmRpbmdcIlxuXHRcdFx0fTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHR4ID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLlBFTkRJTkcsIFwicmVhZHdyaXRlXCIpO1xuXHRcdFx0XHR0eC5vYmplY3RTdG9yZShTVE9SRVMuUEVORElORykuYWRkKHBlbmRpbmcpO1xuXHRcdFx0XHR0eC5vbmNvbXBsZXRlID0gKCkgPT4gcmVzb2x2ZShwZW5kaW5nLmlkKTtcblx0XHRcdFx0dHgub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIHJlZ2lzdGVyIHBlbmRpbmcgb3BlcmF0aW9uXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCBhbGwgcGVuZGluZyBvcGVyYXRpb25zIGZvciBjaGFubmVsXG5cdFx0Ki9cblx0XHRhc3luYyBnZXRQZW5kaW5nT3BlcmF0aW9ucygpIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCByZXF1ZXN0ID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLlBFTkRJTkcsIFwicmVhZG9ubHlcIikub2JqZWN0U3RvcmUoU1RPUkVTLlBFTkRJTkcpLmluZGV4KFwiY2hhbm5lbFwiKS5nZXRBbGwoSURCS2V5UmFuZ2Uub25seSh0aGlzLl9jaGFubmVsTmFtZSkpO1xuXHRcdFx0XHRyZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHJlc29sdmUocmVxdWVzdC5yZXN1bHQpO1xuXHRcdFx0XHRyZXF1ZXN0Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBnZXQgcGVuZGluZyBvcGVyYXRpb25zXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENvbXBsZXRlIGEgcGVuZGluZyBvcGVyYXRpb25cblx0XHQqL1xuXHRcdGFzeW5jIGNvbXBsZXRlUGVuZGluZyhvcGVyYXRpb25JZCkge1xuXHRcdFx0Y29uc3QgZGIgPSBhd2FpdCB0aGlzLm9wZW4oKTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHR4ID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLlBFTkRJTkcsIFwicmVhZHdyaXRlXCIpO1xuXHRcdFx0XHR0eC5vYmplY3RTdG9yZShTVE9SRVMuUEVORElORykuZGVsZXRlKG9wZXJhdGlvbklkKTtcblx0XHRcdFx0dHgub25jb21wbGV0ZSA9ICgpID0+IHJlc29sdmUoKTtcblx0XHRcdFx0dHgub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIGNvbXBsZXRlIHBlbmRpbmcgb3BlcmF0aW9uXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEF3YWl0IGEgcGVuZGluZyBvcGVyYXRpb24gKHBvbGwgdW50aWwgY29tcGxldGUgb3IgdGltZW91dClcblx0XHQqL1xuXHRcdGFzeW5jIGF3YWl0UGVuZGluZyhvcGVyYXRpb25JZCwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCB0aW1lb3V0ID0gb3B0aW9ucy50aW1lb3V0ID8/IDNlNDtcblx0XHRcdGNvbnN0IHBvbGxJbnRlcnZhbCA9IG9wdGlvbnMucG9sbEludGVydmFsID8/IDEwMDtcblx0XHRcdGNvbnN0IHN0YXJ0VGltZSA9IERhdGUubm93KCk7XG5cdFx0XHR3aGlsZSAoRGF0ZS5ub3coKSAtIHN0YXJ0VGltZSA8IHRpbWVvdXQpIHtcblx0XHRcdFx0Y29uc3QgcGVuZGluZyA9IGF3YWl0IHRoaXMuX2dldFBlbmRpbmdCeUlkKG9wZXJhdGlvbklkKTtcblx0XHRcdFx0aWYgKCFwZW5kaW5nKSByZXR1cm4gbnVsbDtcblx0XHRcdFx0aWYgKHBlbmRpbmcuc3RhdHVzID09PSBcImNvbXBsZXRlZFwiKSB7XG5cdFx0XHRcdFx0YXdhaXQgdGhpcy5jb21wbGV0ZVBlbmRpbmcob3BlcmF0aW9uSWQpO1xuXHRcdFx0XHRcdHJldHVybiBwZW5kaW5nLnJlc3VsdDtcblx0XHRcdFx0fVxuXHRcdFx0XHRhd2FpdCBuZXcgUHJvbWlzZSgocikgPT4gc2V0VGltZW91dChyLCBwb2xsSW50ZXJ2YWwpKTtcblx0XHRcdH1cblx0XHRcdHRocm93IG5ldyBFcnJvcihgUGVuZGluZyBvcGVyYXRpb24gJHtvcGVyYXRpb25JZH0gdGltZWQgb3V0YCk7XG5cdFx0fVxuXHRcdGFzeW5jIF9nZXRQZW5kaW5nQnlJZChpZCkge1xuXHRcdFx0Y29uc3QgZGIgPSBhd2FpdCB0aGlzLm9wZW4oKTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHJlcXVlc3QgPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuUEVORElORywgXCJyZWFkb25seVwiKS5vYmplY3RTdG9yZShTVE9SRVMuUEVORElORykuZ2V0KGlkKTtcblx0XHRcdFx0cmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiByZXNvbHZlKHJlcXVlc3QucmVzdWx0ID8/IG51bGwpO1xuXHRcdFx0XHRyZXF1ZXN0Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBnZXQgcGVuZGluZyBvcGVyYXRpb25cIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogUHV0IGRhdGEgaW4gZXhjaGFuZ2UgKHNoYXJlZCBzdG9yYWdlKVxuXHRcdCovXG5cdFx0YXN5bmMgZXhjaGFuZ2VQdXQoa2V5LCB2YWx1ZSwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0Y29uc3QgcmVjb3JkID0ge1xuXHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdGtleSxcblx0XHRcdFx0dmFsdWUsXG5cdFx0XHRcdG93bmVyOiB0aGlzLl9jaGFubmVsTmFtZSxcblx0XHRcdFx0c2hhcmVkV2l0aDogb3B0aW9ucy5zaGFyZWRXaXRoID8/IFtcIipcIl0sXG5cdFx0XHRcdHZlcnNpb246IDEsXG5cdFx0XHRcdGNyZWF0ZWRBdDogRGF0ZS5ub3coKSxcblx0XHRcdFx0dXBkYXRlZEF0OiBEYXRlLm5vdygpXG5cdFx0XHR9O1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdHggPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuRVhDSEFOR0UsIFwicmVhZHdyaXRlXCIpO1xuXHRcdFx0XHRjb25zdCBzdG9yZSA9IHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5FWENIQU5HRSk7XG5cdFx0XHRcdGNvbnN0IGdldFJlcXVlc3QgPSBzdG9yZS5pbmRleChcImtleVwiKS5nZXQoa2V5KTtcblx0XHRcdFx0Z2V0UmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgZXhpc3RpbmcgPSBnZXRSZXF1ZXN0LnJlc3VsdDtcblx0XHRcdFx0XHRpZiAoZXhpc3RpbmcpIHtcblx0XHRcdFx0XHRcdHJlY29yZC5pZCA9IGV4aXN0aW5nLmlkO1xuXHRcdFx0XHRcdFx0cmVjb3JkLnZlcnNpb24gPSBleGlzdGluZy52ZXJzaW9uICsgMTtcblx0XHRcdFx0XHRcdHJlY29yZC5jcmVhdGVkQXQgPSBleGlzdGluZy5jcmVhdGVkQXQ7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHN0b3JlLnB1dChyZWNvcmQpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHR0eC5vbmNvbXBsZXRlID0gKCkgPT4ge1xuXHRcdFx0XHRcdHRoaXMuX2V4Y2hhbmdlVXBkYXRlcy5uZXh0KHJlY29yZCk7XG5cdFx0XHRcdFx0cmVzb2x2ZShyZWNvcmQuaWQpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHR0eC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gcHV0IGV4Y2hhbmdlIGRhdGFcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IGRhdGEgZnJvbSBleGNoYW5nZVxuXHRcdCovXG5cdFx0YXN5bmMgZXhjaGFuZ2VHZXQoa2V5KSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgcmVxdWVzdCA9IGRiLnRyYW5zYWN0aW9uKFNUT1JFUy5FWENIQU5HRSwgXCJyZWFkb25seVwiKS5vYmplY3RTdG9yZShTVE9SRVMuRVhDSEFOR0UpLmluZGV4KFwia2V5XCIpLmdldChrZXkpO1xuXHRcdFx0XHRyZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHRjb25zdCByZWNvcmQgPSByZXF1ZXN0LnJlc3VsdDtcblx0XHRcdFx0XHRpZiAoIXJlY29yZCkge1xuXHRcdFx0XHRcdFx0cmVzb2x2ZShudWxsKTtcblx0XHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0aWYgKCF0aGlzLl9jYW5BY2Nlc3NFeGNoYW5nZShyZWNvcmQpKSB7XG5cdFx0XHRcdFx0XHRyZXNvbHZlKG51bGwpO1xuXHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRyZXNvbHZlKHJlY29yZC52YWx1ZSk7XG5cdFx0XHRcdH07XG5cdFx0XHRcdHJlcXVlc3Qub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIGdldCBleGNoYW5nZSBkYXRhXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIERlbGV0ZSBkYXRhIGZyb20gZXhjaGFuZ2Vcblx0XHQqL1xuXHRcdGFzeW5jIGV4Y2hhbmdlRGVsZXRlKGtleSkge1xuXHRcdFx0Y29uc3QgZGIgPSBhd2FpdCB0aGlzLm9wZW4oKTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHR4ID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLkVYQ0hBTkdFLCBcInJlYWR3cml0ZVwiKTtcblx0XHRcdFx0Y29uc3Qgc3RvcmUgPSB0eC5vYmplY3RTdG9yZShTVE9SRVMuRVhDSEFOR0UpO1xuXHRcdFx0XHRjb25zdCBnZXRSZXF1ZXN0ID0gc3RvcmUuaW5kZXgoXCJrZXlcIikuZ2V0KGtleSk7XG5cdFx0XHRcdGdldFJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IHJlY29yZCA9IGdldFJlcXVlc3QucmVzdWx0O1xuXHRcdFx0XHRcdGlmICghcmVjb3JkKSB7XG5cdFx0XHRcdFx0XHRyZXNvbHZlKGZhbHNlKTtcblx0XHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0aWYgKHJlY29yZC5vd25lciAhPT0gdGhpcy5fY2hhbm5lbE5hbWUpIHtcblx0XHRcdFx0XHRcdHJlc29sdmUoZmFsc2UpO1xuXHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRzdG9yZS5kZWxldGUocmVjb3JkLmlkKTtcblx0XHRcdFx0fTtcblx0XHRcdFx0dHgub25jb21wbGV0ZSA9ICgpID0+IHJlc29sdmUodHJ1ZSk7XG5cdFx0XHRcdHR4Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBkZWxldGUgZXhjaGFuZ2UgZGF0YVwiKSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBBY3F1aXJlIGxvY2sgb24gZXhjaGFuZ2Uga2V5XG5cdFx0Ki9cblx0XHRhc3luYyBleGNoYW5nZUxvY2soa2V5LCBvcHRpb25zID0ge30pIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRjb25zdCB0aW1lb3V0ID0gb3B0aW9ucy50aW1lb3V0ID8/IDNlNDtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHR4ID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLkVYQ0hBTkdFLCBcInJlYWR3cml0ZVwiKTtcblx0XHRcdFx0Y29uc3Qgc3RvcmUgPSB0eC5vYmplY3RTdG9yZShTVE9SRVMuRVhDSEFOR0UpO1xuXHRcdFx0XHRjb25zdCByZXF1ZXN0ID0gc3RvcmUuaW5kZXgoXCJrZXlcIikuZ2V0KGtleSk7XG5cdFx0XHRcdHJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IHJlY29yZCA9IHJlcXVlc3QucmVzdWx0O1xuXHRcdFx0XHRcdGlmICghcmVjb3JkKSB7XG5cdFx0XHRcdFx0XHRyZXNvbHZlKGZhbHNlKTtcblx0XHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0aWYgKHJlY29yZC5sb2NrICYmIHJlY29yZC5sb2NrLmhvbGRlciAhPT0gdGhpcy5fY2hhbm5lbE5hbWUpIHtcblx0XHRcdFx0XHRcdGlmIChyZWNvcmQubG9jay5leHBpcmVzQXQgPiBEYXRlLm5vdygpKSB7XG5cdFx0XHRcdFx0XHRcdHJlc29sdmUoZmFsc2UpO1xuXHRcdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHJlY29yZC5sb2NrID0ge1xuXHRcdFx0XHRcdFx0aG9sZGVyOiB0aGlzLl9jaGFubmVsTmFtZSxcblx0XHRcdFx0XHRcdGFjcXVpcmVkQXQ6IERhdGUubm93KCksXG5cdFx0XHRcdFx0XHRleHBpcmVzQXQ6IERhdGUubm93KCkgKyB0aW1lb3V0XG5cdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRyZWNvcmQudXBkYXRlZEF0ID0gRGF0ZS5ub3coKTtcblx0XHRcdFx0XHRzdG9yZS5wdXQocmVjb3JkKTtcblx0XHRcdFx0fTtcblx0XHRcdFx0dHgub25jb21wbGV0ZSA9ICgpID0+IHJlc29sdmUodHJ1ZSk7XG5cdFx0XHRcdHR4Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBhY3F1aXJlIGxvY2tcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogUmVsZWFzZSBsb2NrIG9uIGV4Y2hhbmdlIGtleVxuXHRcdCovXG5cdFx0YXN5bmMgZXhjaGFuZ2VVbmxvY2soa2V5KSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdHggPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuRVhDSEFOR0UsIFwicmVhZHdyaXRlXCIpO1xuXHRcdFx0XHRjb25zdCBzdG9yZSA9IHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5FWENIQU5HRSk7XG5cdFx0XHRcdGNvbnN0IHJlcXVlc3QgPSBzdG9yZS5pbmRleChcImtleVwiKS5nZXQoa2V5KTtcblx0XHRcdFx0cmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgcmVjb3JkID0gcmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKHJlY29yZCAmJiByZWNvcmQubG9jaz8uaG9sZGVyID09PSB0aGlzLl9jaGFubmVsTmFtZSkge1xuXHRcdFx0XHRcdFx0ZGVsZXRlIHJlY29yZC5sb2NrO1xuXHRcdFx0XHRcdFx0cmVjb3JkLnVwZGF0ZWRBdCA9IERhdGUubm93KCk7XG5cdFx0XHRcdFx0XHRzdG9yZS5wdXQocmVjb3JkKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH07XG5cdFx0XHRcdHR4Lm9uY29tcGxldGUgPSAoKSA9PiByZXNvbHZlKCk7XG5cdFx0XHRcdHR4Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byByZWxlYXNlIGxvY2tcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdF9jYW5BY2Nlc3NFeGNoYW5nZShyZWNvcmQpIHtcblx0XHRcdGlmIChyZWNvcmQub3duZXIgPT09IHRoaXMuX2NoYW5uZWxOYW1lKSByZXR1cm4gdHJ1ZTtcblx0XHRcdGlmIChyZWNvcmQuc2hhcmVkV2l0aC5pbmNsdWRlcyhcIipcIikpIHJldHVybiB0cnVlO1xuXHRcdFx0cmV0dXJuIHJlY29yZC5zaGFyZWRXaXRoLmluY2x1ZGVzKHRoaXMuX2NoYW5uZWxOYW1lKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBCZWdpbiBhIHRyYW5zYWN0aW9uIGZvciBiYXRjaCBvcGVyYXRpb25zXG5cdFx0Ki9cblx0XHRhc3luYyBiZWdpblRyYW5zYWN0aW9uKCkge1xuXHRcdFx0cmV0dXJuIG5ldyBDaGFubmVsVHJhbnNhY3Rpb24odGhpcyk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogRXhlY3V0ZSBvcGVyYXRpb25zIGluIHRyYW5zYWN0aW9uXG5cdFx0Ki9cblx0XHRhc3luYyBleGVjdXRlVHJhbnNhY3Rpb24ob3BlcmF0aW9ucykge1xuXHRcdFx0Y29uc3QgZGIgPSBhd2FpdCB0aGlzLm9wZW4oKTtcblx0XHRcdGNvbnN0IHN0b3JlTmFtZXMgPSBuZXcgU2V0KG9wZXJhdGlvbnMubWFwKChvcCkgPT4gb3Auc3RvcmUpKTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHR4ID0gZGIudHJhbnNhY3Rpb24oQXJyYXkuZnJvbShzdG9yZU5hbWVzKSwgXCJyZWFkd3JpdGVcIik7XG5cdFx0XHRcdGZvciAoY29uc3Qgb3Agb2Ygb3BlcmF0aW9ucykge1xuXHRcdFx0XHRcdGNvbnN0IHN0b3JlID0gdHgub2JqZWN0U3RvcmUob3Auc3RvcmUpO1xuXHRcdFx0XHRcdHN3aXRjaCAob3AudHlwZSkge1xuXHRcdFx0XHRcdFx0Y2FzZSBcInB1dFwiOlxuXHRcdFx0XHRcdFx0XHRpZiAob3AudmFsdWUgIT09IHZvaWQgMCkgc3RvcmUucHV0KG9wLnZhbHVlKTtcblx0XHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0XHRjYXNlIFwiZGVsZXRlXCI6XG5cdFx0XHRcdFx0XHRcdGlmIChvcC5rZXkgIT09IHZvaWQgMCkgc3RvcmUuZGVsZXRlKG9wLmtleSk7XG5cdFx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdFx0Y2FzZSBcInVwZGF0ZVwiOiBpZiAob3Aua2V5ICE9PSB2b2lkIDApIHtcblx0XHRcdFx0XHRcdFx0Y29uc3QgZ2V0UmVxID0gc3RvcmUuZ2V0KG9wLmtleSk7XG5cdFx0XHRcdFx0XHRcdGdldFJlcS5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0XHRcdFx0aWYgKGdldFJlcS5yZXN1bHQgJiYgb3AudmFsdWUpIHN0b3JlLnB1dCh7XG5cdFx0XHRcdFx0XHRcdFx0XHQuLi5nZXRSZXEucmVzdWx0LFxuXHRcdFx0XHRcdFx0XHRcdFx0Li4ub3AudmFsdWVcblx0XHRcdFx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdFx0dHgub25jb21wbGV0ZSA9ICgpID0+IHJlc29sdmUoKTtcblx0XHRcdFx0dHgub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiVHJhbnNhY3Rpb24gZmFpbGVkXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFN1YnNjcmliZSB0byBtZXNzYWdlIHVwZGF0ZXNcblx0XHQqL1xuXHRcdG9uTWVzc2FnZVVwZGF0ZShoYW5kbGVyKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fbWVzc2FnZVVwZGF0ZXMuc3Vic2NyaWJlKHsgbmV4dDogaGFuZGxlciB9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBTdWJzY3JpYmUgdG8gZXhjaGFuZ2UgdXBkYXRlc1xuXHRcdCovXG5cdFx0b25FeGNoYW5nZVVwZGF0ZShoYW5kbGVyKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fZXhjaGFuZ2VVcGRhdGVzLnN1YnNjcmliZSh7IG5leHQ6IGhhbmRsZXIgfSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2xlYW4gdXAgZXhwaXJlZCBtZXNzYWdlc1xuXHRcdCovXG5cdFx0YXN5bmMgY2xlYW51cEV4cGlyZWQoKSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0Y29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHR4ID0gZGIudHJhbnNhY3Rpb24oW1NUT1JFUy5NRVNTQUdFUywgU1RPUkVTLk1BSUxCT1hdLCBcInJlYWR3cml0ZVwiKTtcblx0XHRcdFx0Y29uc3QgbWVzc2FnZXNTdG9yZSA9IHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5NRVNTQUdFUyk7XG5cdFx0XHRcdGNvbnN0IG1haWxib3hTdG9yZSA9IHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5NQUlMQk9YKTtcblx0XHRcdFx0bGV0IGRlbGV0ZWRDb3VudCA9IDA7XG5cdFx0XHRcdGNvbnN0IG1zZ1JlcXVlc3QgPSBtZXNzYWdlc1N0b3JlLm9wZW5DdXJzb3IoKTtcblx0XHRcdFx0bXNnUmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgY3Vyc29yID0gbXNnUmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKGN1cnNvcikge1xuXHRcdFx0XHRcdFx0Y29uc3QgbXNnID0gY3Vyc29yLnZhbHVlO1xuXHRcdFx0XHRcdFx0aWYgKG1zZy5leHBpcmVzQXQgJiYgbXNnLmV4cGlyZXNBdCA8IG5vdykge1xuXHRcdFx0XHRcdFx0XHRjdXJzb3IuZGVsZXRlKCk7XG5cdFx0XHRcdFx0XHRcdGRlbGV0ZWRDb3VudCsrO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0Y3Vyc29yLmNvbnRpbnVlKCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9O1xuXHRcdFx0XHRjb25zdCBtYWlsUmVxdWVzdCA9IG1haWxib3hTdG9yZS5vcGVuQ3Vyc29yKCk7XG5cdFx0XHRcdG1haWxSZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHRjb25zdCBjdXJzb3IgPSBtYWlsUmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKGN1cnNvcikge1xuXHRcdFx0XHRcdFx0Y29uc3QgbXNnID0gY3Vyc29yLnZhbHVlO1xuXHRcdFx0XHRcdFx0aWYgKG1zZy5leHBpcmVzQXQgJiYgbXNnLmV4cGlyZXNBdCA8IG5vdykge1xuXHRcdFx0XHRcdFx0XHRjdXJzb3IuZGVsZXRlKCk7XG5cdFx0XHRcdFx0XHRcdGRlbGV0ZWRDb3VudCsrO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0Y3Vyc29yLmNvbnRpbnVlKCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9O1xuXHRcdFx0XHR0eC5vbmNvbXBsZXRlID0gKCkgPT4gcmVzb2x2ZShkZWxldGVkQ291bnQpO1xuXHRcdFx0XHR0eC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gY2xlYW51cCBleHBpcmVkXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0fTtcblx0LyoqXG5cdCogSGVscGVyIGNsYXNzIGZvciBiYXRjaCBvcGVyYXRpb25zIHdpdGggcm9sbGJhY2sgc3VwcG9ydFxuXHQqL1xuXHR2YXIgQ2hhbm5lbFRyYW5zYWN0aW9uID0gY2xhc3Mge1xuXHRcdF9zdG9yYWdlO1xuXHRcdF9vcGVyYXRpb25zID0gW107XG5cdFx0X2lzQ29tbWl0dGVkID0gZmFsc2U7XG5cdFx0X2lzUm9sbGVkQmFjayA9IGZhbHNlO1xuXHRcdGNvbnN0cnVjdG9yKF9zdG9yYWdlKSB7XG5cdFx0XHR0aGlzLl9zdG9yYWdlID0gX3N0b3JhZ2U7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQWRkIHB1dCBvcGVyYXRpb25cblx0XHQqL1xuXHRcdHB1dChzdG9yZSwgdmFsdWUpIHtcblx0XHRcdHRoaXMuX2NoZWNrU3RhdGUoKTtcblx0XHRcdHRoaXMuX29wZXJhdGlvbnMucHVzaCh7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0dHlwZTogXCJwdXRcIixcblx0XHRcdFx0c3RvcmUsXG5cdFx0XHRcdHZhbHVlLFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIHRoaXM7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQWRkIGRlbGV0ZSBvcGVyYXRpb25cblx0XHQqL1xuXHRcdGRlbGV0ZShzdG9yZSwga2V5KSB7XG5cdFx0XHR0aGlzLl9jaGVja1N0YXRlKCk7XG5cdFx0XHR0aGlzLl9vcGVyYXRpb25zLnB1c2goe1xuXHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdHR5cGU6IFwiZGVsZXRlXCIsXG5cdFx0XHRcdHN0b3JlLFxuXHRcdFx0XHRrZXksXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gdGhpcztcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBBZGQgdXBkYXRlIG9wZXJhdGlvblxuXHRcdCovXG5cdFx0dXBkYXRlKHN0b3JlLCBrZXksIHVwZGF0ZXMpIHtcblx0XHRcdHRoaXMuX2NoZWNrU3RhdGUoKTtcblx0XHRcdHRoaXMuX29wZXJhdGlvbnMucHVzaCh7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0dHlwZTogXCJ1cGRhdGVcIixcblx0XHRcdFx0c3RvcmUsXG5cdFx0XHRcdGtleSxcblx0XHRcdFx0dmFsdWU6IHVwZGF0ZXMsXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gdGhpcztcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDb21taXQgdHJhbnNhY3Rpb25cblx0XHQqL1xuXHRcdGFzeW5jIGNvbW1pdCgpIHtcblx0XHRcdHRoaXMuX2NoZWNrU3RhdGUoKTtcblx0XHRcdGlmICh0aGlzLl9vcGVyYXRpb25zLmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0XHR0aGlzLl9pc0NvbW1pdHRlZCA9IHRydWU7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdGF3YWl0IHRoaXMuX3N0b3JhZ2UuZXhlY3V0ZVRyYW5zYWN0aW9uKHRoaXMuX29wZXJhdGlvbnMpO1xuXHRcdFx0dGhpcy5faXNDb21taXR0ZWQgPSB0cnVlO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFJvbGxiYWNrIHRyYW5zYWN0aW9uIChqdXN0IGNsZWFyIG9wZXJhdGlvbnMsIGRvbid0IGV4ZWN1dGUpXG5cdFx0Ki9cblx0XHRyb2xsYmFjaygpIHtcblx0XHRcdHRoaXMuX29wZXJhdGlvbnMgPSBbXTtcblx0XHRcdHRoaXMuX2lzUm9sbGVkQmFjayA9IHRydWU7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IG9wZXJhdGlvbiBjb3VudFxuXHRcdCovXG5cdFx0Z2V0IG9wZXJhdGlvbkNvdW50KCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX29wZXJhdGlvbnMubGVuZ3RoO1xuXHRcdH1cblx0XHRfY2hlY2tTdGF0ZSgpIHtcblx0XHRcdGlmICh0aGlzLl9pc0NvbW1pdHRlZCkgdGhyb3cgbmV3IEVycm9yKFwiVHJhbnNhY3Rpb24gYWxyZWFkeSBjb21taXR0ZWRcIik7XG5cdFx0XHRpZiAodGhpcy5faXNSb2xsZWRCYWNrKSB0aHJvdyBuZXcgRXJyb3IoXCJUcmFuc2FjdGlvbiBhbHJlYWR5IHJvbGxlZCBiYWNrXCIpO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgX3N0b3JhZ2VJbnN0YW5jZXMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHQvKipcblx0KiBHZXQgc3RvcmFnZSBpbnN0YW5jZSBmb3IgY2hhbm5lbFxuXHQqL1xuXHRmdW5jdGlvbiBnZXRDaGFubmVsU3RvcmFnZShjaGFubmVsTmFtZSkge1xuXHRcdGlmICghX3N0b3JhZ2VJbnN0YW5jZXMuaGFzKGNoYW5uZWxOYW1lKSkgX3N0b3JhZ2VJbnN0YW5jZXMuc2V0KGNoYW5uZWxOYW1lLCBuZXcgQ2hhbm5lbFN0b3JhZ2UoY2hhbm5lbE5hbWUpKTtcblx0XHRyZXR1cm4gX3N0b3JhZ2VJbnN0YW5jZXMuZ2V0KGNoYW5uZWxOYW1lKTtcblx0fVxuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L2NoYW5uZWwvQ2hhbm5lbENvbnRleHQudHNcbi8qKlxuXHQqIENoYW5uZWwgQ29udGV4dCAtIE11bHRpLUNoYW5uZWwgU3VwcG9ydFxuXHQqXG5cdCogUHJvdmlkZXMgYSB3YXkgdG8gY3JlYXRlIG11bHRpcGxlIGluZGVwZW5kZW50IGNoYW5uZWwgZW5kcG9pbnRzL3BvcnRzXG5cdCogaW4gdGhlIHNhbWUgY29udGV4dC4gU3VpdGFibGUgZm9yOlxuXHQqIC0gTGF6eS1sb2FkZWQgY29tcG9uZW50c1xuXHQqIC0gTXVsdGlwbGUgRE9NIGNvbXBvbmVudHMgd2l0aCBpc29sYXRlZCBjb21tdW5pY2F0aW9uXG5cdCogLSBNaWNyby1mcm9udGVuZCBhcmNoaXRlY3R1cmVzXG5cdCogLSBDb21wb25lbnQtbGV2ZWwgY2hhbm5lbCBpc29sYXRpb25cblx0KlxuXHQqIHZOZXh0IGFyY2hpdGVjdHVyZSBub3RlOlxuXHQqIC0gQ2hhbm5lbENvbnRleHQgY29tcG9zZXMgVW5pZmllZENoYW5uZWwgaW5zdGFuY2VzIHBlciBlbmRwb2ludC5cblx0KiAtIFVuaWZpZWRDaGFubmVsIGlzIHRoZSBjYW5vbmljYWwgdHJhbnNwb3J0L2ludm9jYXRpb24gcnVudGltZSBlbmdpbmUuXG5cdCovXG5cdGNvbnN0IHdvcmtlckJhc2UgPSBnZXRXb3JrZXJSZXNvbHZlQmFzZVVybCgpO1xuXHRjb25zdCB3b3JrZXJDb2RlID0gd29ya2VyQmFzZS5sZW5ndGggPiAwID8gbmV3IFVSTChcIi4uL3RyYW5zcG9ydC9Xb3JrZXIudHNcIiwgd29ya2VyQmFzZSkgOiBcIlwiO1xuXHR2YXIgUmVtb3RlQ2hhbm5lbEhlbHBlciA9IGNsYXNzIHtcblx0XHRfY2hhbm5lbDtcblx0XHRfY29udGV4dDtcblx0XHRfb3B0aW9ucztcblx0XHRfY29ubmVjdGlvbjtcblx0XHRfc3RvcmFnZTtcblx0XHRjb25zdHJ1Y3RvcihfY2hhbm5lbCwgX2NvbnRleHQsIF9vcHRpb25zID0ge30pIHtcblx0XHRcdHRoaXMuX2NoYW5uZWwgPSBfY2hhbm5lbDtcblx0XHRcdHRoaXMuX2NvbnRleHQgPSBfY29udGV4dDtcblx0XHRcdHRoaXMuX29wdGlvbnMgPSBfb3B0aW9ucztcblx0XHRcdHRoaXMuX2Nvbm5lY3Rpb24gPSBnZXRDb25uZWN0aW9uKF9jaGFubmVsKTtcblx0XHRcdHRoaXMuX3N0b3JhZ2UgPSBnZXRDaGFubmVsU3RvcmFnZShfY2hhbm5lbCk7XG5cdFx0fVxuXHRcdGFzeW5jIHJlcXVlc3QocGF0aCwgYWN0aW9uLCBhcmdzLCBvcHRpb25zID0ge30pIHtcblx0XHRcdGxldCBub3JtYWxpemVkUGF0aCA9IHR5cGVvZiBwYXRoID09PSBcInN0cmluZ1wiID8gW3BhdGhdIDogcGF0aDtcblx0XHRcdGxldCBub3JtYWxpemVkQWN0aW9uID0gYWN0aW9uO1xuXHRcdFx0bGV0IG5vcm1hbGl6ZWRBcmdzID0gYXJncztcblx0XHRcdGlmIChBcnJheS5pc0FycmF5KGFjdGlvbikgJiYgaXNSZWZsZWN0QWN0aW9uKHBhdGgpKSB7XG5cdFx0XHRcdG9wdGlvbnMgPSBhcmdzO1xuXHRcdFx0XHRub3JtYWxpemVkQXJncyA9IGFjdGlvbjtcblx0XHRcdFx0bm9ybWFsaXplZEFjdGlvbiA9IHBhdGg7XG5cdFx0XHRcdG5vcm1hbGl6ZWRQYXRoID0gW107XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29udGV4dC5nZXRIb3N0KCk/LnJlcXVlc3Qobm9ybWFsaXplZFBhdGgsIG5vcm1hbGl6ZWRBY3Rpb24sIG5vcm1hbGl6ZWRBcmdzLCBvcHRpb25zLCB0aGlzLl9jaGFubmVsKTtcblx0XHR9XG5cdFx0YXN5bmMgZG9JbXBvcnRNb2R1bGUodXJsLCBvcHRpb25zID0ge30pIHtcblx0XHRcdHJldHVybiB0aGlzLnJlcXVlc3QoW10sIFdSZWZsZWN0QWN0aW9uLklNUE9SVCwgW3VybF0sIG9wdGlvbnMpO1xuXHRcdH1cblx0XHRhc3luYyBkZWZlck1lc3NhZ2UocGF5bG9hZCwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fc3RvcmFnZS5kZWZlcih7XG5cdFx0XHRcdGNoYW5uZWw6IHRoaXMuX2NoYW5uZWwsXG5cdFx0XHRcdHNlbmRlcjogdGhpcy5fY29udGV4dC5ob3N0TmFtZSxcblx0XHRcdFx0dHlwZTogXCJyZXF1ZXN0XCIsXG5cdFx0XHRcdHBheWxvYWRcblx0XHRcdH0sIG9wdGlvbnMpO1xuXHRcdH1cblx0XHRhc3luYyBnZXRQZW5kaW5nTWVzc2FnZXMoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fc3RvcmFnZS5nZXREZWZlcnJlZE1lc3NhZ2VzKHRoaXMuX2NoYW5uZWwsIHsgc3RhdHVzOiBcInBlbmRpbmdcIiB9KTtcblx0XHR9XG5cdFx0Z2V0IGNvbm5lY3Rpb24oKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvbjtcblx0XHR9XG5cdFx0Z2V0IGNoYW5uZWxOYW1lKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NoYW5uZWw7XG5cdFx0fVxuXHRcdGdldCBjb250ZXh0KCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NvbnRleHQ7XG5cdFx0fVxuXHR9O1xuXHR2YXIgQ2hhbm5lbEhhbmRsZXIgPSBjbGFzcyB7XG5cdFx0X2NoYW5uZWw7XG5cdFx0X2NvbnRleHQ7XG5cdFx0X29wdGlvbnM7XG5cdFx0X2Nvbm5lY3Rpb247XG5cdFx0X3VuaWZpZWQ7XG5cdFx0Z2V0IF9mb3JSZXNvbHZlcygpIHtcblx0XHRcdHJldHVybiB0aGlzLl91bmlmaWVkLl9fZ2V0UHJpdmF0ZShcIl9wZW5kaW5nXCIpO1xuXHRcdH1cblx0XHRnZXQgX3N1YnNjcmlwdGlvbnMoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fdW5pZmllZC5fX2dldFByaXZhdGUoXCJfc3Vic2NyaXB0aW9uc1wiKTtcblx0XHR9XG5cdFx0Z2V0IF9icm9hZGNhc3RzKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3VuaWZpZWQuX19nZXRQcml2YXRlKFwiX3RyYW5zcG9ydHNcIik7XG5cdFx0fVxuXHRcdGNvbnN0cnVjdG9yKF9jaGFubmVsLCBfY29udGV4dCwgX29wdGlvbnMgPSB7fSkge1xuXHRcdFx0dGhpcy5fY2hhbm5lbCA9IF9jaGFubmVsO1xuXHRcdFx0dGhpcy5fY29udGV4dCA9IF9jb250ZXh0O1xuXHRcdFx0dGhpcy5fb3B0aW9ucyA9IF9vcHRpb25zO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvbiA9IGdldENvbm5lY3Rpb25Qb29sKCkuZ2V0T3JDcmVhdGUoX2NoYW5uZWwsIFwiaW50ZXJuYWxcIiwgX29wdGlvbnMpO1xuXHRcdFx0dGhpcy5fdW5pZmllZCA9IG5ldyBVbmlmaWVkQ2hhbm5lbCh7XG5cdFx0XHRcdG5hbWU6IF9jaGFubmVsLFxuXHRcdFx0XHRhdXRvTGlzdGVuOiBmYWxzZSxcblx0XHRcdFx0dGltZW91dDogX29wdGlvbnM/LnRpbWVvdXRcblx0XHRcdH0pO1xuXHRcdH1cblx0XHRjcmVhdGVSZW1vdGVDaGFubmVsKGNoYW5uZWwsIG9wdGlvbnMgPSB7fSwgYnJvYWRjYXN0KSB7XG5cdFx0XHRjb25zdCB0cmFuc3BvcnQgPSBub3JtYWxpemVUcmFuc3BvcnRCaW5kaW5nKGJyb2FkY2FzdCA/PyB0aGlzLl9jb250ZXh0LiRjcmVhdGVPclVzZUV4aXN0aW5nUmVtb3RlKGNoYW5uZWwsIG9wdGlvbnMsIGJyb2FkY2FzdCA/PyBudWxsKT8ubWVzc2FnZUNoYW5uZWw/LnBvcnQxKTtcblx0XHRcdGNvbnN0IHRyYW5zcG9ydFR5cGUgPSBnZXREeW5hbWljVHJhbnNwb3J0VHlwZSh0cmFuc3BvcnQ/LnRhcmdldCA/PyB0cmFuc3BvcnQpO1xuXHRcdFx0dGhpcy5fdW5pZmllZC5saXN0ZW4odHJhbnNwb3J0Py50YXJnZXQsIHsgdGFyZ2V0Q2hhbm5lbDogY2hhbm5lbCB9KTtcblx0XHRcdGlmICh0cmFuc3BvcnQpIHtcblx0XHRcdFx0dGhpcy5fYnJvYWRjYXN0cz8uc2V0Py4oY2hhbm5lbCwgdHJhbnNwb3J0KTtcblx0XHRcdFx0aWYgKCEodHJhbnNwb3J0VHlwZSA9PT0gXCJzZWxmXCIgJiYgdHlwZW9mIHBvc3RNZXNzYWdlID09PSBcInVuZGVmaW5lZFwiKSkgdGhpcy5fdW5pZmllZC5jb25uZWN0KHRyYW5zcG9ydCwgeyB0YXJnZXRDaGFubmVsOiBjaGFubmVsIH0pO1xuXHRcdFx0XHR0aGlzLl9jb250ZXh0LiRyZWdpc3RlckNvbm5lY3Rpb24oe1xuXHRcdFx0XHRcdGxvY2FsQ2hhbm5lbDogdGhpcy5fY2hhbm5lbCxcblx0XHRcdFx0XHRyZW1vdGVDaGFubmVsOiBjaGFubmVsLFxuXHRcdFx0XHRcdHNlbmRlcjogdGhpcy5fY2hhbm5lbCxcblx0XHRcdFx0XHRkaXJlY3Rpb246IFwib3V0Z29pbmdcIixcblx0XHRcdFx0XHR0cmFuc3BvcnRUeXBlXG5cdFx0XHRcdH0pO1xuXHRcdFx0XHR0aGlzLm5vdGlmeUNoYW5uZWwoY2hhbm5lbCwge1xuXHRcdFx0XHRcdGNvbnRleHRJZDogdGhpcy5fY29udGV4dC5pZCxcblx0XHRcdFx0XHRjb250ZXh0TmFtZTogdGhpcy5fY29udGV4dC5ob3N0TmFtZVxuXHRcdFx0XHR9LCBcImNvbm5lY3RcIik7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbmV3IFJlbW90ZUNoYW5uZWxIZWxwZXIoY2hhbm5lbCwgdGhpcy5fY29udGV4dCwgb3B0aW9ucyk7XG5cdFx0fVxuXHRcdGdldENoYW5uZWwoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbDtcblx0XHR9XG5cdFx0Z2V0IGNvbm5lY3Rpb24oKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvbjtcblx0XHR9XG5cdFx0cmVxdWVzdChwYXRoLCBhY3Rpb24sIGFyZ3MsIG9wdGlvbnMgPSB7fSwgdG9DaGFubmVsID0gXCJ3b3JrZXJcIikge1xuXHRcdFx0bGV0IG5vcm1hbGl6ZWRQYXRoID0gdHlwZW9mIHBhdGggPT09IFwic3RyaW5nXCIgPyBbcGF0aF0gOiBwYXRoO1xuXHRcdFx0bGV0IG5vcm1hbGl6ZWRBcmdzID0gYXJncztcblx0XHRcdGlmIChBcnJheS5pc0FycmF5KGFjdGlvbikgJiYgaXNSZWZsZWN0QWN0aW9uKHBhdGgpKSB7XG5cdFx0XHRcdHRvQ2hhbm5lbCA9IG9wdGlvbnM7XG5cdFx0XHRcdG9wdGlvbnMgPSBhcmdzO1xuXHRcdFx0XHRub3JtYWxpemVkQXJncyA9IGFjdGlvbjtcblx0XHRcdFx0YWN0aW9uID0gcGF0aDtcblx0XHRcdFx0bm9ybWFsaXplZFBhdGggPSBbXTtcblx0XHRcdH1cblx0XHRcdHJldHVybiB0aGlzLl91bmlmaWVkLmludm9rZSh0b0NoYW5uZWwsIGFjdGlvbiwgbm9ybWFsaXplZFBhdGggPz8gW10sIEFycmF5LmlzQXJyYXkobm9ybWFsaXplZEFyZ3MpID8gbm9ybWFsaXplZEFyZ3MgOiBbbm9ybWFsaXplZEFyZ3NdKTtcblx0XHR9XG5cdFx0cmVzb2x2ZVJlc3BvbnNlKHJlcUlkLCByZXN1bHQpIHtcblx0XHRcdHRoaXMuX2ZvclJlc29sdmVzLmdldChyZXFJZCk/LnJlc29sdmU/LihyZXN1bHQpO1xuXHRcdFx0Y29uc3QgcHJvbWlzZSA9IHRoaXMuX2ZvclJlc29sdmVzLmdldChyZXFJZCk/LnByb21pc2U7XG5cdFx0XHR0aGlzLl9mb3JSZXNvbHZlcy5kZWxldGUocmVxSWQpO1xuXHRcdFx0cmV0dXJuIHByb21pc2U7XG5cdFx0fVxuXHRcdGFzeW5jIGhhbmRsZUFuZFJlc3BvbnNlKHJlcXVlc3QsIHJlcUlkLCByZXNwb25zZUZuKSB7fVxuXHRcdG5vdGlmeUNoYW5uZWwodGFyZ2V0Q2hhbm5lbCwgcGF5bG9hZCA9IHt9LCB0eXBlID0gXCJub3RpZnlcIikge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3VuaWZpZWQubm90aWZ5KHRhcmdldENoYW5uZWwsIHtcblx0XHRcdFx0Li4ucGF5bG9hZCxcblx0XHRcdFx0ZnJvbTogdGhpcy5fY2hhbm5lbCxcblx0XHRcdFx0dG86IHRhcmdldENoYW5uZWxcblx0XHRcdH0sIHR5cGUpO1xuXHRcdH1cblx0XHRnZXRDb25uZWN0ZWRDaGFubmVscygpIHtcblx0XHRcdHJldHVybiB0aGlzLl91bmlmaWVkLmNvbm5lY3RlZENoYW5uZWxzO1xuXHRcdH1cblx0XHRjbG9zZSgpIHtcblx0XHRcdHRoaXMuX3N1YnNjcmlwdGlvbnMuZm9yRWFjaCgocykgPT4gcy51bnN1YnNjcmliZSgpKTtcblx0XHRcdHRoaXMuX2ZvclJlc29sdmVzLmNsZWFyKCk7XG5cdFx0XHR0aGlzLl9icm9hZGNhc3RzPy52YWx1ZXM/LigpPy5mb3JFYWNoKCh0cmFuc3BvcnQpID0+IHRyYW5zcG9ydC5jbG9zZT8uKCkpO1xuXHRcdFx0dGhpcy5fYnJvYWRjYXN0cz8uY2xlYXI/LigpO1xuXHRcdFx0dGhpcy5fdW5pZmllZC5jbG9zZSgpO1xuXHRcdH1cblx0XHRnZXQgdW5pZmllZCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl91bmlmaWVkO1xuXHRcdH1cblx0fTtcblx0LyoqXG5cdCogQ2hhbm5lbCBDb250ZXh0IC0gTWFuYWdlcyBtdWx0aXBsZSBjaGFubmVscyBpbiBhIHNpbmdsZSBjb250ZXh0XG5cdCpcblx0KiBVc2UgdGhpcyB3aGVuIHlvdSBuZWVkIG11bHRpcGxlIGluZGVwZW5kZW50IGNoYW5uZWxzIGluIHRoZSBzYW1lXG5cdCogSmF2YVNjcmlwdCBjb250ZXh0IChzYW1lIHdpbmRvdywgaWZyYW1lLCB3b3JrZXIsIGV0Yy4pXG5cdCpcblx0KiBTdXBwb3J0czpcblx0KiAtIENyZWF0aW5nIG11bHRpcGxlIGNoYW5uZWxzIGF0IG9uY2Ugb3IgZGVmZXJyZWRcblx0KiAtIER5bmFtaWMgdHJhbnNwb3J0IGFkZGl0aW9uICh3b3JrZXJzLCBwb3J0cywgc29ja2V0cywgZXRjLilcblx0KiAtIEdsb2JhbCBzZWxmL2dsb2JhbFRoaXMgYXMgZGVmYXVsdCB0YXJnZXRcblx0Ki9cblx0dmFyIENoYW5uZWxDb250ZXh0ID0gY2xhc3Mge1xuXHRcdF9vcHRpb25zO1xuXHRcdF9pZCA9IFVVSUR2NCgpO1xuXHRcdF9ob3N0TmFtZTtcblx0XHRfaG9zdCA9IG51bGw7XG5cdFx0X2VuZHBvaW50cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X3VuaWZpZWRCeUNoYW5uZWwgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdF91bmlmaWVkQ29ubmVjdGlvblN1YnMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdF9yZW1vdGVDaGFubmVscyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X2RlZmVycmVkQ2hhbm5lbHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdF9jb25uZWN0aW9uRXZlbnRzID0gbmV3IENoYW5uZWxTdWJqZWN0KHsgYnVmZmVyU2l6ZTogMjAwIH0pO1xuXHRcdF9jb25uZWN0aW9uUmVnaXN0cnkgPSBuZXcgQ29ubmVjdGlvblJlZ2lzdHJ5KCgpID0+IFVVSUR2NCgpLCAoZXZlbnQpID0+IHRoaXMuX2VtaXRDb25uZWN0aW9uRXZlbnQoZXZlbnQpKTtcblx0XHRfY2xvc2VkID0gZmFsc2U7XG5cdFx0X2dsb2JhbFNlbGYgPSBudWxsO1xuXHRcdGNvbnN0cnVjdG9yKF9vcHRpb25zID0ge30pIHtcblx0XHRcdHRoaXMuX29wdGlvbnMgPSBfb3B0aW9ucztcblx0XHRcdHRoaXMuX2hvc3ROYW1lID0gX29wdGlvbnMubmFtZSA/PyBgY3R4LSR7dGhpcy5faWQuc2xpY2UoMCwgOCl9YDtcblx0XHRcdGlmIChfb3B0aW9ucy51c2VHbG9iYWxTZWxmICE9PSBmYWxzZSkgdGhpcy5fZ2xvYmFsU2VsZiA9IHR5cGVvZiBnbG9iYWxUaGlzICE9PSBcInVuZGVmaW5lZFwiID8gZ2xvYmFsVGhpcyA6IHR5cGVvZiBzZWxmICE9PSBcInVuZGVmaW5lZFwiID8gc2VsZiA6IG51bGw7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogSW5pdGlhbGl6ZS9nZXQgdGhlIGhvc3QgY2hhbm5lbCBmb3IgdGhpcyBjb250ZXh0XG5cdFx0Ki9cblx0XHRpbml0SG9zdChuYW1lKSB7XG5cdFx0XHRpZiAodGhpcy5faG9zdCAmJiAhbmFtZSkgcmV0dXJuIHRoaXMuX2hvc3Q7XG5cdFx0XHRjb25zdCBob3N0TmFtZSA9IG5hbWUgPz8gdGhpcy5faG9zdE5hbWU7XG5cdFx0XHR0aGlzLl9ob3N0TmFtZSA9IGhvc3ROYW1lO1xuXHRcdFx0aWYgKHRoaXMuX2VuZHBvaW50cy5oYXMoaG9zdE5hbWUpKSB7XG5cdFx0XHRcdHRoaXMuX2hvc3QgPSB0aGlzLl9lbmRwb2ludHMuZ2V0KGhvc3ROYW1lKS5oYW5kbGVyO1xuXHRcdFx0XHRyZXR1cm4gdGhpcy5faG9zdDtcblx0XHRcdH1cblx0XHRcdHRoaXMuX2hvc3QgPSBuZXcgQ2hhbm5lbEhhbmRsZXIoaG9zdE5hbWUsIHRoaXMsIHRoaXMuX29wdGlvbnMuZGVmYXVsdE9wdGlvbnMpO1xuXHRcdFx0Y29uc3QgZW5kcG9pbnQgPSB7XG5cdFx0XHRcdG5hbWU6IGhvc3ROYW1lLFxuXHRcdFx0XHRoYW5kbGVyOiB0aGlzLl9ob3N0LFxuXHRcdFx0XHRjb25uZWN0aW9uOiB0aGlzLl9ob3N0LmNvbm5lY3Rpb24sXG5cdFx0XHRcdHN1YnNjcmlwdGlvbnM6IFtdLFxuXHRcdFx0XHRyZWFkeTogUHJvbWlzZS5yZXNvbHZlKG51bGwpLFxuXHRcdFx0XHR1bmlmaWVkOiB0aGlzLl9ob3N0LnVuaWZpZWRcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9lbmRwb2ludHMuc2V0KGhvc3ROYW1lLCBlbmRwb2ludCk7XG5cdFx0XHR0aGlzLl9yZWdpc3RlclVuaWZpZWRDaGFubmVsKGhvc3ROYW1lLCB0aGlzLl9ob3N0LnVuaWZpZWQpO1xuXHRcdFx0cmV0dXJuIHRoaXMuX2hvc3Q7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IHRoZSBob3N0IGNoYW5uZWxcblx0XHQqL1xuXHRcdGdldEhvc3QoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faG9zdCA/PyB0aGlzLmluaXRIb3N0KCk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IGhvc3QgbmFtZVxuXHRcdCovXG5cdFx0Z2V0IGhvc3ROYW1lKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2hvc3ROYW1lO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCBjb250ZXh0IElEXG5cdFx0Ki9cblx0XHRnZXQgaWQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faWQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogT2JzZXJ2YWJsZTogY29ubmVjdGlvbiBldmVudHMgaW4gdGhpcyBjb250ZXh0XG5cdFx0Ki9cblx0XHRnZXQgb25Db25uZWN0aW9uKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2Nvbm5lY3Rpb25FdmVudHM7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogU3Vic2NyaWJlIHRvIGNvbm5lY3Rpb24gZXZlbnRzXG5cdFx0Ki9cblx0XHRzdWJzY3JpYmVDb25uZWN0aW9ucyhoYW5kbGVyKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvbkV2ZW50cy5zdWJzY3JpYmUoaGFuZGxlcik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogTm90aWZ5IGFsbCBjdXJyZW50bHkga25vd24gYWN0aXZlIGNvbm5lY3Rpb25zLlxuXHRcdCogVXNlZnVsIGZvciBzZXJ2aWNlIHdvcmtlciAvIGNyb3NzLXRhYiBoYW5kc2hha2VzLlxuXHRcdCovXG5cdFx0bm90aWZ5Q29ubmVjdGlvbnMocGF5bG9hZCA9IHt9LCBxdWVyeSA9IHt9KSB7XG5cdFx0XHRsZXQgc2VudCA9IDA7XG5cdFx0XHRmb3IgKGNvbnN0IGVuZHBvaW50IG9mIHRoaXMuX2VuZHBvaW50cy52YWx1ZXMoKSkge1xuXHRcdFx0XHRjb25zdCBjb25uZWN0ZWRUYXJnZXRzID0gZW5kcG9pbnQuaGFuZGxlci5nZXRDb25uZWN0ZWRDaGFubmVscygpO1xuXHRcdFx0XHRmb3IgKGNvbnN0IHJlbW90ZUNoYW5uZWwgb2YgY29ubmVjdGVkVGFyZ2V0cykge1xuXHRcdFx0XHRcdGlmIChxdWVyeS5sb2NhbENoYW5uZWwgJiYgcXVlcnkubG9jYWxDaGFubmVsICE9PSBlbmRwb2ludC5uYW1lKSBjb250aW51ZTtcblx0XHRcdFx0XHRpZiAocXVlcnkucmVtb3RlQ2hhbm5lbCAmJiBxdWVyeS5yZW1vdGVDaGFubmVsICE9PSByZW1vdGVDaGFubmVsKSBjb250aW51ZTtcblx0XHRcdFx0XHRjb25zdCBleGlzdGluZyA9IHRoaXMucXVlcnlDb25uZWN0aW9ucyh7XG5cdFx0XHRcdFx0XHRsb2NhbENoYW5uZWw6IGVuZHBvaW50Lm5hbWUsXG5cdFx0XHRcdFx0XHRyZW1vdGVDaGFubmVsLFxuXHRcdFx0XHRcdFx0c3RhdHVzOiBcImFjdGl2ZVwiXG5cdFx0XHRcdFx0fSlbMF07XG5cdFx0XHRcdFx0aWYgKHF1ZXJ5LnNlbmRlciAmJiBleGlzdGluZz8uc2VuZGVyICE9PSBxdWVyeS5zZW5kZXIpIGNvbnRpbnVlO1xuXHRcdFx0XHRcdGlmIChxdWVyeS50cmFuc3BvcnRUeXBlICYmIGV4aXN0aW5nPy50cmFuc3BvcnRUeXBlICE9PSBxdWVyeS50cmFuc3BvcnRUeXBlKSBjb250aW51ZTtcblx0XHRcdFx0XHRpZiAocXVlcnkuY2hhbm5lbCAmJiBxdWVyeS5jaGFubmVsICE9PSBlbmRwb2ludC5uYW1lICYmIHF1ZXJ5LmNoYW5uZWwgIT09IHJlbW90ZUNoYW5uZWwpIGNvbnRpbnVlO1xuXHRcdFx0XHRcdGlmIChlbmRwb2ludC5oYW5kbGVyLm5vdGlmeUNoYW5uZWwocmVtb3RlQ2hhbm5lbCwgcGF5bG9hZCwgXCJub3RpZnlcIikpIHNlbnQrKztcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHNlbnQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogUXVlcnkgdHJhY2tlZCBjb25uZWN0aW9ucyB3aXRoIGZpbHRlcnNcblx0XHQqL1xuXHRcdHF1ZXJ5Q29ubmVjdGlvbnMocXVlcnkgPSB7fSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2Nvbm5lY3Rpb25SZWdpc3RyeS5xdWVyeShxdWVyeSkubWFwKChjb25uZWN0aW9uKSA9PiAoe1xuXHRcdFx0XHQuLi5jb25uZWN0aW9uLFxuXHRcdFx0XHRjb250ZXh0SWQ6IHRoaXMuX2lkXG5cdFx0XHR9KSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ3JlYXRlIGEgbmV3IGNoYW5uZWwgZW5kcG9pbnQgaW4gdGhpcyBjb250ZXh0XG5cdFx0KlxuXHRcdCogQHBhcmFtIG5hbWUgLSBDaGFubmVsIG5hbWVcblx0XHQqIEBwYXJhbSBvcHRpb25zIC0gQ29ubmVjdGlvbiBvcHRpb25zXG5cdFx0KiBAcmV0dXJucyBDaGFubmVsRW5kcG9pbnQgd2l0aCBoYW5kbGVyIGFuZCBjb25uZWN0aW9uXG5cdFx0Ki9cblx0XHRjcmVhdGVDaGFubmVsKG5hbWUsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0aWYgKHRoaXMuX2VuZHBvaW50cy5oYXMobmFtZSkpIHJldHVybiB0aGlzLl9lbmRwb2ludHMuZ2V0KG5hbWUpO1xuXHRcdFx0Y29uc3QgaGFuZGxlciA9IG5ldyBDaGFubmVsSGFuZGxlcihuYW1lLCB0aGlzLCB7XG5cdFx0XHRcdC4uLnRoaXMuX29wdGlvbnMuZGVmYXVsdE9wdGlvbnMsXG5cdFx0XHRcdC4uLm9wdGlvbnNcblx0XHRcdH0pO1xuXHRcdFx0Y29uc3QgZW5kcG9pbnQgPSB7XG5cdFx0XHRcdG5hbWUsXG5cdFx0XHRcdGhhbmRsZXIsXG5cdFx0XHRcdGNvbm5lY3Rpb246IGhhbmRsZXIuY29ubmVjdGlvbixcblx0XHRcdFx0c3Vic2NyaXB0aW9uczogW10sXG5cdFx0XHRcdHJlYWR5OiBQcm9taXNlLnJlc29sdmUobnVsbCksXG5cdFx0XHRcdHVuaWZpZWQ6IGhhbmRsZXIudW5pZmllZFxuXHRcdFx0fTtcblx0XHRcdHRoaXMuX2VuZHBvaW50cy5zZXQobmFtZSwgZW5kcG9pbnQpO1xuXHRcdFx0dGhpcy5fcmVnaXN0ZXJVbmlmaWVkQ2hhbm5lbChuYW1lLCBoYW5kbGVyLnVuaWZpZWQpO1xuXHRcdFx0cmV0dXJuIGVuZHBvaW50O1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENyZWF0ZSBtdWx0aXBsZSBjaGFubmVsIGVuZHBvaW50cyBhdCBvbmNlXG5cdFx0KlxuXHRcdCogQHBhcmFtIG5hbWVzIC0gQXJyYXkgb2YgY2hhbm5lbCBuYW1lc1xuXHRcdCogQHBhcmFtIG9wdGlvbnMgLSBTaGFyZWQgY29ubmVjdGlvbiBvcHRpb25zXG5cdFx0KiBAcmV0dXJucyBNYXAgb2YgY2hhbm5lbCBuYW1lcyB0byBlbmRwb2ludHNcblx0XHQqL1xuXHRcdGNyZWF0ZUNoYW5uZWxzKG5hbWVzLCBvcHRpb25zID0ge30pIHtcblx0XHRcdGNvbnN0IHJlc3VsdCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0XHRmb3IgKGNvbnN0IG5hbWUgb2YgbmFtZXMpIHJlc3VsdC5zZXQobmFtZSwgdGhpcy5jcmVhdGVDaGFubmVsKG5hbWUsIG9wdGlvbnMpKTtcblx0XHRcdHJldHVybiByZXN1bHQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IGFuIGV4aXN0aW5nIGNoYW5uZWwgZW5kcG9pbnRcblx0XHQqL1xuXHRcdGdldENoYW5uZWwobmFtZSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2VuZHBvaW50cy5nZXQobmFtZSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IG9yIGNyZWF0ZSBhIGNoYW5uZWwgZW5kcG9pbnRcblx0XHQqL1xuXHRcdGdldE9yQ3JlYXRlQ2hhbm5lbChuYW1lLCBvcHRpb25zID0ge30pIHtcblx0XHRcdHJldHVybiB0aGlzLl9lbmRwb2ludHMuZ2V0KG5hbWUpID8/IHRoaXMuY3JlYXRlQ2hhbm5lbChuYW1lLCBvcHRpb25zKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDaGVjayBpZiBjaGFubmVsIGV4aXN0cyBpbiB0aGlzIGNvbnRleHRcblx0XHQqL1xuXHRcdGhhc0NoYW5uZWwobmFtZSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2VuZHBvaW50cy5oYXMobmFtZSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IGFsbCBjaGFubmVsIG5hbWVzIGluIHRoaXMgY29udGV4dFxuXHRcdCovXG5cdFx0Z2V0Q2hhbm5lbE5hbWVzKCkge1xuXHRcdFx0cmV0dXJuIFsuLi50aGlzLl9lbmRwb2ludHMua2V5cygpXTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgdG90YWwgbnVtYmVyIG9mIGNoYW5uZWxzXG5cdFx0Ki9cblx0XHRnZXQgc2l6ZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9lbmRwb2ludHMuc2l6ZTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBSZWdpc3RlciBhIGRlZmVycmVkIGNoYW5uZWwgdGhhdCB3aWxsIGJlIGluaXRpYWxpemVkIG9uIGZpcnN0IHVzZVxuXHRcdCpcblx0XHQqIEBwYXJhbSBuYW1lIC0gQ2hhbm5lbCBuYW1lXG5cdFx0KiBAcGFyYW0gaW5pdEZuIC0gRnVuY3Rpb24gdG8gaW5pdGlhbGl6ZSB0aGUgY2hhbm5lbFxuXHRcdCovXG5cdFx0ZGVmZXIobmFtZSwgaW5pdEZuKSB7XG5cdFx0XHR0aGlzLl9kZWZlcnJlZENoYW5uZWxzLnNldChuYW1lLCBpbml0Rm4pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEluaXRpYWxpemUgYSBwcmV2aW91c2x5IGRlZmVycmVkIGNoYW5uZWxcblx0XHQqL1xuXHRcdGFzeW5jIGluaXREZWZlcnJlZChuYW1lKSB7XG5cdFx0XHRjb25zdCBpbml0Rm4gPSB0aGlzLl9kZWZlcnJlZENoYW5uZWxzLmdldChuYW1lKTtcblx0XHRcdGlmICghaW5pdEZuKSByZXR1cm4gbnVsbDtcblx0XHRcdGNvbnN0IGVuZHBvaW50ID0gYXdhaXQgaW5pdEZuKCk7XG5cdFx0XHR0aGlzLl9lbmRwb2ludHMuc2V0KG5hbWUsIGVuZHBvaW50KTtcblx0XHRcdHRoaXMuX2RlZmVycmVkQ2hhbm5lbHMuZGVsZXRlKG5hbWUpO1xuXHRcdFx0cmV0dXJuIGVuZHBvaW50O1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENoZWNrIGlmIGNoYW5uZWwgaXMgZGVmZXJyZWQgKG5vdCB5ZXQgaW5pdGlhbGl6ZWQpXG5cdFx0Ki9cblx0XHRpc0RlZmVycmVkKG5hbWUpIHtcblx0XHRcdHJldHVybiB0aGlzLl9kZWZlcnJlZENoYW5uZWxzLmhhcyhuYW1lKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgY2hhbm5lbCwgaW5pdGlhbGl6aW5nIGRlZmVycmVkIGlmIG5lZWRlZFxuXHRcdCovXG5cdFx0YXN5bmMgZ2V0Q2hhbm5lbEFzeW5jKG5hbWUpIHtcblx0XHRcdGlmICh0aGlzLl9lbmRwb2ludHMuaGFzKG5hbWUpKSByZXR1cm4gdGhpcy5fZW5kcG9pbnRzLmdldChuYW1lKTtcblx0XHRcdGlmICh0aGlzLl9kZWZlcnJlZENoYW5uZWxzLmhhcyhuYW1lKSkgcmV0dXJuIHRoaXMuaW5pdERlZmVycmVkKG5hbWUpO1xuXHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQWRkIGEgV29ya2VyIGNoYW5uZWwgZHluYW1pY2FsbHlcblx0XHQqXG5cdFx0KiBAcGFyYW0gbmFtZSAtIENoYW5uZWwgbmFtZVxuXHRcdCogQHBhcmFtIHdvcmtlciAtIFdvcmtlciBpbnN0YW5jZSwgVVJMLCBvciBjb2RlIHN0cmluZ1xuXHRcdCogQHBhcmFtIG9wdGlvbnMgLSBDb25uZWN0aW9uIG9wdGlvbnNcblx0XHQqL1xuXHRcdGFzeW5jIGFkZFdvcmtlcihuYW1lLCB3b3JrZXIsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0Y29uc3Qgd29ya2VySW5zdGFuY2UgPSBsb2FkV29ya2VyKHdvcmtlcik7XG5cdFx0XHRpZiAoIXdvcmtlckluc3RhbmNlKSB0aHJvdyBuZXcgRXJyb3IoYEZhaWxlZCB0byBjcmVhdGUgd29ya2VyIGZvciBjaGFubmVsOiAke25hbWV9YCk7XG5cdFx0XHRjb25zdCBoYW5kbGVyID0gbmV3IENoYW5uZWxIYW5kbGVyKG5hbWUsIHRoaXMsIHtcblx0XHRcdFx0Li4udGhpcy5fb3B0aW9ucy5kZWZhdWx0T3B0aW9ucyxcblx0XHRcdFx0Li4ub3B0aW9uc1xuXHRcdFx0fSk7XG5cdFx0XHRjb25zdCByZWFkeSA9IGhhbmRsZXIuY3JlYXRlUmVtb3RlQ2hhbm5lbChuYW1lLCBvcHRpb25zLCB3b3JrZXJJbnN0YW5jZSk7XG5cdFx0XHRjb25zdCBlbmRwb2ludCA9IHtcblx0XHRcdFx0bmFtZSxcblx0XHRcdFx0aGFuZGxlcixcblx0XHRcdFx0Y29ubmVjdGlvbjogaGFuZGxlci5jb25uZWN0aW9uLFxuXHRcdFx0XHRzdWJzY3JpcHRpb25zOiBbXSxcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogXCJ3b3JrZXJcIixcblx0XHRcdFx0cmVhZHk6IFByb21pc2UucmVzb2x2ZShyZWFkeSksXG5cdFx0XHRcdHVuaWZpZWQ6IGhhbmRsZXIudW5pZmllZFxuXHRcdFx0fTtcblx0XHRcdHRoaXMuX2VuZHBvaW50cy5zZXQobmFtZSwgZW5kcG9pbnQpO1xuXHRcdFx0dGhpcy5fcmVnaXN0ZXJVbmlmaWVkQ2hhbm5lbChuYW1lLCBoYW5kbGVyLnVuaWZpZWQpO1xuXHRcdFx0dGhpcy5fcmVtb3RlQ2hhbm5lbHMuc2V0KG5hbWUsIHtcblx0XHRcdFx0Y2hhbm5lbDogbmFtZSxcblx0XHRcdFx0Y29udGV4dDogdGhpcyxcblx0XHRcdFx0cmVtb3RlOiBQcm9taXNlLnJlc29sdmUocmVhZHkpLFxuXHRcdFx0XHR0cmFuc3BvcnQ6IHdvcmtlckluc3RhbmNlLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBcIndvcmtlclwiXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiBlbmRwb2ludDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBBZGQgYSBNZXNzYWdlUG9ydCBjaGFubmVsIGR5bmFtaWNhbGx5XG5cdFx0KlxuXHRcdCogQHBhcmFtIG5hbWUgLSBDaGFubmVsIG5hbWVcblx0XHQqIEBwYXJhbSBwb3J0IC0gTWVzc2FnZVBvcnQgaW5zdGFuY2Vcblx0XHQqIEBwYXJhbSBvcHRpb25zIC0gQ29ubmVjdGlvbiBvcHRpb25zXG5cdFx0Ki9cblx0XHRhc3luYyBhZGRQb3J0KG5hbWUsIHBvcnQsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0Y29uc3QgaGFuZGxlciA9IG5ldyBDaGFubmVsSGFuZGxlcihuYW1lLCB0aGlzLCB7XG5cdFx0XHRcdC4uLnRoaXMuX29wdGlvbnMuZGVmYXVsdE9wdGlvbnMsXG5cdFx0XHRcdC4uLm9wdGlvbnNcblx0XHRcdH0pO1xuXHRcdFx0cG9ydC5zdGFydD8uKCk7XG5cdFx0XHRjb25zdCByZWFkeSA9IGhhbmRsZXIuY3JlYXRlUmVtb3RlQ2hhbm5lbChuYW1lLCBvcHRpb25zLCBwb3J0KTtcblx0XHRcdGNvbnN0IGVuZHBvaW50ID0ge1xuXHRcdFx0XHRuYW1lLFxuXHRcdFx0XHRoYW5kbGVyLFxuXHRcdFx0XHRjb25uZWN0aW9uOiBoYW5kbGVyLmNvbm5lY3Rpb24sXG5cdFx0XHRcdHN1YnNjcmlwdGlvbnM6IFtdLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBcIm1lc3NhZ2UtcG9ydFwiLFxuXHRcdFx0XHRyZWFkeTogUHJvbWlzZS5yZXNvbHZlKHJlYWR5KSxcblx0XHRcdFx0dW5pZmllZDogaGFuZGxlci51bmlmaWVkXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fZW5kcG9pbnRzLnNldChuYW1lLCBlbmRwb2ludCk7XG5cdFx0XHR0aGlzLl9yZWdpc3RlclVuaWZpZWRDaGFubmVsKG5hbWUsIGhhbmRsZXIudW5pZmllZCk7XG5cdFx0XHR0aGlzLl9yZW1vdGVDaGFubmVscy5zZXQobmFtZSwge1xuXHRcdFx0XHRjaGFubmVsOiBuYW1lLFxuXHRcdFx0XHRjb250ZXh0OiB0aGlzLFxuXHRcdFx0XHRyZW1vdGU6IFByb21pc2UucmVzb2x2ZShyZWFkeSksXG5cdFx0XHRcdHRyYW5zcG9ydDogcG9ydCxcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogXCJtZXNzYWdlLXBvcnRcIlxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gZW5kcG9pbnQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQWRkIGEgQnJvYWRjYXN0Q2hhbm5lbCBkeW5hbWljYWxseVxuXHRcdCpcblx0XHQqIEBwYXJhbSBuYW1lIC0gQ2hhbm5lbCBuYW1lIChhbHNvIHVzZWQgYXMgQnJvYWRjYXN0Q2hhbm5lbCBuYW1lIGlmIG5vdCBwcm92aWRlZClcblx0XHQqIEBwYXJhbSBicm9hZGNhc3ROYW1lIC0gT3B0aW9uYWwgQnJvYWRjYXN0Q2hhbm5lbCBuYW1lIChkZWZhdWx0cyB0byBjaGFubmVsIG5hbWUpXG5cdFx0KiBAcGFyYW0gb3B0aW9ucyAtIENvbm5lY3Rpb24gb3B0aW9uc1xuXHRcdCovXG5cdFx0YXN5bmMgYWRkQnJvYWRjYXN0KG5hbWUsIGJyb2FkY2FzdE5hbWUsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0Y29uc3QgYmMgPSBuZXcgQnJvYWRjYXN0Q2hhbm5lbChicm9hZGNhc3ROYW1lID8/IG5hbWUpO1xuXHRcdFx0Y29uc3QgaGFuZGxlciA9IG5ldyBDaGFubmVsSGFuZGxlcihuYW1lLCB0aGlzLCB7XG5cdFx0XHRcdC4uLnRoaXMuX29wdGlvbnMuZGVmYXVsdE9wdGlvbnMsXG5cdFx0XHRcdC4uLm9wdGlvbnNcblx0XHRcdH0pO1xuXHRcdFx0Y29uc3QgcmVhZHkgPSBoYW5kbGVyLmNyZWF0ZVJlbW90ZUNoYW5uZWwobmFtZSwgb3B0aW9ucywgYmMpO1xuXHRcdFx0Y29uc3QgZW5kcG9pbnQgPSB7XG5cdFx0XHRcdG5hbWUsXG5cdFx0XHRcdGhhbmRsZXIsXG5cdFx0XHRcdGNvbm5lY3Rpb246IGhhbmRsZXIuY29ubmVjdGlvbixcblx0XHRcdFx0c3Vic2NyaXB0aW9uczogW10sXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGU6IFwiYnJvYWRjYXN0XCIsXG5cdFx0XHRcdHJlYWR5OiBQcm9taXNlLnJlc29sdmUocmVhZHkpLFxuXHRcdFx0XHR1bmlmaWVkOiBoYW5kbGVyLnVuaWZpZWRcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9lbmRwb2ludHMuc2V0KG5hbWUsIGVuZHBvaW50KTtcblx0XHRcdHRoaXMuX3JlZ2lzdGVyVW5pZmllZENoYW5uZWwobmFtZSwgaGFuZGxlci51bmlmaWVkKTtcblx0XHRcdHRoaXMuX3JlbW90ZUNoYW5uZWxzLnNldChuYW1lLCB7XG5cdFx0XHRcdGNoYW5uZWw6IG5hbWUsXG5cdFx0XHRcdGNvbnRleHQ6IHRoaXMsXG5cdFx0XHRcdHJlbW90ZTogUHJvbWlzZS5yZXNvbHZlKHJlYWR5KSxcblx0XHRcdFx0dHJhbnNwb3J0OiBiYyxcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogXCJicm9hZGNhc3RcIlxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gZW5kcG9pbnQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQWRkIGEgY2hhbm5lbCB1c2luZyBzZWxmL2dsb2JhbFRoaXMgKGZvciBzYW1lLWNvbnRleHQgY29tbXVuaWNhdGlvbilcblx0XHQqXG5cdFx0KiBAcGFyYW0gbmFtZSAtIENoYW5uZWwgbmFtZVxuXHRcdCogQHBhcmFtIG9wdGlvbnMgLSBDb25uZWN0aW9uIG9wdGlvbnNcblx0XHQqL1xuXHRcdGFkZFNlbGZDaGFubmVsKG5hbWUsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0Y29uc3QgaGFuZGxlciA9IG5ldyBDaGFubmVsSGFuZGxlcihuYW1lLCB0aGlzLCB7XG5cdFx0XHRcdC4uLnRoaXMuX29wdGlvbnMuZGVmYXVsdE9wdGlvbnMsXG5cdFx0XHRcdC4uLm9wdGlvbnNcblx0XHRcdH0pO1xuXHRcdFx0Y29uc3Qgc2VsZlRhcmdldCA9IHRoaXMuX2dsb2JhbFNlbGYgPz8gKHR5cGVvZiBzZWxmICE9PSBcInVuZGVmaW5lZFwiID8gc2VsZiA6IG51bGwpO1xuXHRcdFx0Y29uc3QgZW5kcG9pbnQgPSB7XG5cdFx0XHRcdG5hbWUsXG5cdFx0XHRcdGhhbmRsZXIsXG5cdFx0XHRcdGNvbm5lY3Rpb246IGhhbmRsZXIuY29ubmVjdGlvbixcblx0XHRcdFx0c3Vic2NyaXB0aW9uczogW10sXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGU6IFwic2VsZlwiLFxuXHRcdFx0XHRyZWFkeTogUHJvbWlzZS5yZXNvbHZlKHNlbGZUYXJnZXQgPyBoYW5kbGVyLmNyZWF0ZVJlbW90ZUNoYW5uZWwobmFtZSwgb3B0aW9ucywgc2VsZlRhcmdldCkgOiBudWxsKSxcblx0XHRcdFx0dW5pZmllZDogaGFuZGxlci51bmlmaWVkXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fZW5kcG9pbnRzLnNldChuYW1lLCBlbmRwb2ludCk7XG5cdFx0XHR0aGlzLl9yZWdpc3RlclVuaWZpZWRDaGFubmVsKG5hbWUsIGhhbmRsZXIudW5pZmllZCk7XG5cdFx0XHRyZXR1cm4gZW5kcG9pbnQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQWRkIGNoYW5uZWwgd2l0aCBkeW5hbWljIHRyYW5zcG9ydCBjb25maWd1cmF0aW9uXG5cdFx0KlxuXHRcdCogQHBhcmFtIG5hbWUgLSBDaGFubmVsIG5hbWVcblx0XHQqIEBwYXJhbSBjb25maWcgLSBUcmFuc3BvcnQgY29uZmlndXJhdGlvblxuXHRcdCovXG5cdFx0YXN5bmMgYWRkVHJhbnNwb3J0KG5hbWUsIGNvbmZpZykge1xuXHRcdFx0Y29uc3Qgb3B0aW9ucyA9IGNvbmZpZy5vcHRpb25zID8/IHt9O1xuXHRcdFx0c3dpdGNoIChjb25maWcudHlwZSkge1xuXHRcdFx0XHRjYXNlIFwid29ya2VyXCI6XG5cdFx0XHRcdFx0aWYgKCFjb25maWcud29ya2VyKSB0aHJvdyBuZXcgRXJyb3IoXCJXb3JrZXIgcmVxdWlyZWQgZm9yIHdvcmtlciB0cmFuc3BvcnRcIik7XG5cdFx0XHRcdFx0cmV0dXJuIHRoaXMuYWRkV29ya2VyKG5hbWUsIGNvbmZpZy53b3JrZXIsIG9wdGlvbnMpO1xuXHRcdFx0XHRjYXNlIFwibWVzc2FnZS1wb3J0XCI6XG5cdFx0XHRcdFx0aWYgKCFjb25maWcucG9ydCkgdGhyb3cgbmV3IEVycm9yKFwiUG9ydCByZXF1aXJlZCBmb3IgbWVzc2FnZS1wb3J0IHRyYW5zcG9ydFwiKTtcblx0XHRcdFx0XHRyZXR1cm4gdGhpcy5hZGRQb3J0KG5hbWUsIGNvbmZpZy5wb3J0LCBvcHRpb25zKTtcblx0XHRcdFx0Y2FzZSBcImJyb2FkY2FzdFwiOlxuXHRcdFx0XHRcdGNvbnN0IGJjTmFtZSA9IHR5cGVvZiBjb25maWcuYnJvYWRjYXN0ID09PSBcInN0cmluZ1wiID8gY29uZmlnLmJyb2FkY2FzdCA6IHZvaWQgMDtcblx0XHRcdFx0XHRyZXR1cm4gdGhpcy5hZGRCcm9hZGNhc3QobmFtZSwgYmNOYW1lLCBvcHRpb25zKTtcblx0XHRcdFx0Y2FzZSBcInNlbGZcIjogcmV0dXJuIHRoaXMuYWRkU2VsZkNoYW5uZWwobmFtZSwgb3B0aW9ucyk7XG5cdFx0XHRcdGRlZmF1bHQ6IHJldHVybiB0aGlzLmNyZWF0ZUNoYW5uZWwobmFtZSwgb3B0aW9ucyk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ3JlYXRlIGEgTWVzc2FnZUNoYW5uZWwgcGFpciBmb3IgYmlkaXJlY3Rpb25hbCBjb21tdW5pY2F0aW9uXG5cdFx0KlxuXHRcdCogQHBhcmFtIG5hbWUxIC0gRmlyc3QgY2hhbm5lbCBuYW1lXG5cdFx0KiBAcGFyYW0gbmFtZTIgLSBTZWNvbmQgY2hhbm5lbCBuYW1lXG5cdFx0KiBAcmV0dXJucyBCb3RoIGVuZHBvaW50cyBjb25uZWN0ZWQgdmlhIE1lc3NhZ2VDaGFubmVsXG5cdFx0Ki9cblx0XHRjcmVhdGVDaGFubmVsUGFpcihuYW1lMSwgbmFtZTIsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0Y29uc3QgbWMgPSBuZXcgTWVzc2FnZUNoYW5uZWwoKTtcblx0XHRcdGNvbnN0IGhhbmRsZXIxID0gbmV3IENoYW5uZWxIYW5kbGVyKG5hbWUxLCB0aGlzLCB7XG5cdFx0XHRcdC4uLnRoaXMuX29wdGlvbnMuZGVmYXVsdE9wdGlvbnMsXG5cdFx0XHRcdC4uLm9wdGlvbnNcblx0XHRcdH0pO1xuXHRcdFx0Y29uc3QgaGFuZGxlcjIgPSBuZXcgQ2hhbm5lbEhhbmRsZXIobmFtZTIsIHRoaXMsIHtcblx0XHRcdFx0Li4udGhpcy5fb3B0aW9ucy5kZWZhdWx0T3B0aW9ucyxcblx0XHRcdFx0Li4ub3B0aW9uc1xuXHRcdFx0fSk7XG5cdFx0XHRtYy5wb3J0MS5zdGFydCgpO1xuXHRcdFx0bWMucG9ydDIuc3RhcnQoKTtcblx0XHRcdGNvbnN0IHJlYWR5MSA9IFByb21pc2UucmVzb2x2ZShoYW5kbGVyMS5jcmVhdGVSZW1vdGVDaGFubmVsKG5hbWUyLCBvcHRpb25zLCBtYy5wb3J0MSkpO1xuXHRcdFx0Y29uc3QgcmVhZHkyID0gUHJvbWlzZS5yZXNvbHZlKGhhbmRsZXIyLmNyZWF0ZVJlbW90ZUNoYW5uZWwobmFtZTEsIG9wdGlvbnMsIG1jLnBvcnQyKSk7XG5cdFx0XHRjb25zdCBjaGFubmVsMSA9IHtcblx0XHRcdFx0bmFtZTogbmFtZTEsXG5cdFx0XHRcdGhhbmRsZXI6IGhhbmRsZXIxLFxuXHRcdFx0XHRjb25uZWN0aW9uOiBoYW5kbGVyMS5jb25uZWN0aW9uLFxuXHRcdFx0XHRzdWJzY3JpcHRpb25zOiBbXSxcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogXCJtZXNzYWdlLXBvcnRcIixcblx0XHRcdFx0cmVhZHk6IHJlYWR5MSxcblx0XHRcdFx0dW5pZmllZDogaGFuZGxlcjEudW5pZmllZFxuXHRcdFx0fTtcblx0XHRcdGNvbnN0IGNoYW5uZWwyID0ge1xuXHRcdFx0XHRuYW1lOiBuYW1lMixcblx0XHRcdFx0aGFuZGxlcjogaGFuZGxlcjIsXG5cdFx0XHRcdGNvbm5lY3Rpb246IGhhbmRsZXIyLmNvbm5lY3Rpb24sXG5cdFx0XHRcdHN1YnNjcmlwdGlvbnM6IFtdLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBcIm1lc3NhZ2UtcG9ydFwiLFxuXHRcdFx0XHRyZWFkeTogcmVhZHkyLFxuXHRcdFx0XHR1bmlmaWVkOiBoYW5kbGVyMi51bmlmaWVkXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fZW5kcG9pbnRzLnNldChuYW1lMSwgY2hhbm5lbDEpO1xuXHRcdFx0dGhpcy5fZW5kcG9pbnRzLnNldChuYW1lMiwgY2hhbm5lbDIpO1xuXHRcdFx0dGhpcy5fcmVnaXN0ZXJVbmlmaWVkQ2hhbm5lbChuYW1lMSwgaGFuZGxlcjEudW5pZmllZCk7XG5cdFx0XHR0aGlzLl9yZWdpc3RlclVuaWZpZWRDaGFubmVsKG5hbWUyLCBoYW5kbGVyMi51bmlmaWVkKTtcblx0XHRcdHJldHVybiB7XG5cdFx0XHRcdGNoYW5uZWwxLFxuXHRcdFx0XHRjaGFubmVsMixcblx0XHRcdFx0bWVzc2FnZUNoYW5uZWw6IG1jXG5cdFx0XHR9O1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCB0aGUgZ2xvYmFsIHNlbGYgcmVmZXJlbmNlXG5cdFx0Ki9cblx0XHRnZXQgZ2xvYmFsU2VsZigpIHtcblx0XHRcdHJldHVybiB0aGlzLl9nbG9iYWxTZWxmO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENvbm5lY3QgdG8gYSByZW1vdGUgY2hhbm5lbCAoZS5nLiwgaW4gYSBXb3JrZXIpXG5cdFx0Ki9cblx0XHRhc3luYyBjb25uZWN0UmVtb3RlKGNoYW5uZWxOYW1lLCBvcHRpb25zID0ge30sIGJyb2FkY2FzdCkge1xuXHRcdFx0dGhpcy5pbml0SG9zdCgpO1xuXHRcdFx0cmV0dXJuIHRoaXMuX2hvc3QuY3JlYXRlUmVtb3RlQ2hhbm5lbChjaGFubmVsTmFtZSwgb3B0aW9ucywgYnJvYWRjYXN0KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBJbXBvcnQgYSBtb2R1bGUgaW4gYSByZW1vdGUgY2hhbm5lbFxuXHRcdCovXG5cdFx0YXN5bmMgaW1wb3J0TW9kdWxlSW5DaGFubmVsKGNoYW5uZWxOYW1lLCB1cmwsIG9wdGlvbnMgPSB7fSwgYnJvYWRjYXN0KSB7XG5cdFx0XHRyZXR1cm4gKGF3YWl0IHRoaXMuY29ubmVjdFJlbW90ZShjaGFubmVsTmFtZSwgb3B0aW9ucy5jaGFubmVsT3B0aW9ucywgYnJvYWRjYXN0KSk/LmRvSW1wb3J0TW9kdWxlPy4odXJsLCBvcHRpb25zLmltcG9ydE9wdGlvbnMpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEludGVybmFsOiBDcmVhdGUgb3IgdXNlIGV4aXN0aW5nIHJlbW90ZSBjaGFubmVsXG5cdFx0Ki9cblx0XHQkY3JlYXRlT3JVc2VFeGlzdGluZ1JlbW90ZShjaGFubmVsLCBvcHRpb25zID0ge30sIGJyb2FkY2FzdCkge1xuXHRcdFx0aWYgKGNoYW5uZWwgPT0gbnVsbCB8fCBicm9hZGNhc3QpIHJldHVybiBudWxsO1xuXHRcdFx0aWYgKHRoaXMuX3JlbW90ZUNoYW5uZWxzLmhhcyhjaGFubmVsKSkgcmV0dXJuIHRoaXMuX3JlbW90ZUNoYW5uZWxzLmdldChjaGFubmVsKTtcblx0XHRcdGNvbnN0IG1zZ0NoYW5uZWwgPSBuZXcgTWVzc2FnZUNoYW5uZWwoKTtcblx0XHRcdGNvbnN0IHByb21pc2UgPSBQcm9taXNlZChuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdFx0XHRjb25zdCB3b3JrZXIgPSBsb2FkV29ya2VyKHdvcmtlckNvZGUpO1xuXHRcdFx0XHR3b3JrZXI/LmFkZEV2ZW50TGlzdGVuZXI/LihcIm1lc3NhZ2VcIiwgKGV2ZW50KSA9PiB7XG5cdFx0XHRcdFx0aWYgKGV2ZW50LmRhdGEudHlwZSA9PT0gXCJjaGFubmVsQ3JlYXRlZFwiKSB7XG5cdFx0XHRcdFx0XHRtc2dDaGFubmVsLnBvcnQxPy5zdGFydD8uKCk7XG5cdFx0XHRcdFx0XHRyZXNvbHZlKG5ldyBSZW1vdGVDaGFubmVsSGVscGVyKGV2ZW50LmRhdGEuY2hhbm5lbCwgdGhpcywgb3B0aW9ucykpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSk7XG5cdFx0XHRcdHdvcmtlcj8ucG9zdE1lc3NhZ2U/Lih7XG5cdFx0XHRcdFx0dHlwZTogXCJjcmVhdGVDaGFubmVsXCIsXG5cdFx0XHRcdFx0Y2hhbm5lbCxcblx0XHRcdFx0XHRzZW5kZXI6IHRoaXMuX2hvc3ROYW1lLFxuXHRcdFx0XHRcdG9wdGlvbnMsXG5cdFx0XHRcdFx0bWVzc2FnZVBvcnQ6IG1zZ0NoYW5uZWwucG9ydDJcblx0XHRcdFx0fSwgeyB0cmFuc2ZlcjogW21zZ0NoYW5uZWwucG9ydDJdIH0pO1xuXHRcdFx0fSkpO1xuXHRcdFx0Y29uc3QgaW5mbyA9IHtcblx0XHRcdFx0Y2hhbm5lbCxcblx0XHRcdFx0Y29udGV4dDogdGhpcyxcblx0XHRcdFx0bWVzc2FnZUNoYW5uZWw6IG1zZ0NoYW5uZWwsXG5cdFx0XHRcdHJlbW90ZTogcHJvbWlzZVxuXHRcdFx0fTtcblx0XHRcdHRoaXMuX3JlbW90ZUNoYW5uZWxzLnNldChjaGFubmVsLCBpbmZvKTtcblx0XHRcdHJldHVybiBpbmZvO1xuXHRcdH1cblx0XHQkcmVnaXN0ZXJDb25uZWN0aW9uKHBhcmFtcykge1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0Li4udGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LnJlZ2lzdGVyKHBhcmFtcyksXG5cdFx0XHRcdGNvbnRleHRJZDogdGhpcy5faWRcblx0XHRcdH07XG5cdFx0fVxuXHRcdCRtYXJrTm90aWZpZWQocGFyYW1zKSB7XG5cdFx0XHRjb25zdCBjb25uZWN0aW9uID0gdGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LnJlZ2lzdGVyKHtcblx0XHRcdFx0bG9jYWxDaGFubmVsOiBwYXJhbXMubG9jYWxDaGFubmVsLFxuXHRcdFx0XHRyZW1vdGVDaGFubmVsOiBwYXJhbXMucmVtb3RlQ2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiBwYXJhbXMuc2VuZGVyLFxuXHRcdFx0XHRkaXJlY3Rpb246IHBhcmFtcy5kaXJlY3Rpb24sXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGU6IHBhcmFtcy50cmFuc3BvcnRUeXBlXG5cdFx0XHR9KTtcblx0XHRcdHRoaXMuX2Nvbm5lY3Rpb25SZWdpc3RyeS5tYXJrTm90aWZpZWQoY29ubmVjdGlvbiwgcGFyYW1zLnBheWxvYWQpO1xuXHRcdH1cblx0XHQkb2JzZXJ2ZVNpZ25hbChwYXJhbXMpIHtcblx0XHRcdGNvbnN0IGRpcmVjdGlvbiA9IChwYXJhbXMucGF5bG9hZD8udHlwZSA/PyBcIm5vdGlmeVwiKSA9PT0gXCJjb25uZWN0XCIgPyBcImluY29taW5nXCIgOiBcImluY29taW5nXCI7XG5cdFx0XHR0aGlzLiRtYXJrTm90aWZpZWQoe1xuXHRcdFx0XHRsb2NhbENoYW5uZWw6IHBhcmFtcy5sb2NhbENoYW5uZWwsXG5cdFx0XHRcdHJlbW90ZUNoYW5uZWw6IHBhcmFtcy5yZW1vdGVDaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHBhcmFtcy5zZW5kZXIsXG5cdFx0XHRcdGRpcmVjdGlvbixcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogcGFyYW1zLnRyYW5zcG9ydFR5cGUsXG5cdFx0XHRcdHBheWxvYWQ6IHBhcmFtcy5wYXlsb2FkXG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0JGZvcndhcmRVbmlmaWVkQ29ubmVjdGlvbkV2ZW50KGNoYW5uZWwsIGV2ZW50KSB7XG5cdFx0XHRjb25zdCBtYXBwZWRUcmFuc3BvcnRUeXBlID0gZXZlbnQuY29ubmVjdGlvbi50cmFuc3BvcnRUeXBlID8/IFwiaW50ZXJuYWxcIjtcblx0XHRcdGNvbnN0IGNvbm5lY3Rpb24gPSB0aGlzLl9jb25uZWN0aW9uUmVnaXN0cnkucmVnaXN0ZXIoe1xuXHRcdFx0XHRsb2NhbENoYW5uZWw6IGV2ZW50LmNvbm5lY3Rpb24ubG9jYWxDaGFubmVsIHx8IGNoYW5uZWwsXG5cdFx0XHRcdHJlbW90ZUNoYW5uZWw6IGV2ZW50LmNvbm5lY3Rpb24ucmVtb3RlQ2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiBldmVudC5jb25uZWN0aW9uLnNlbmRlcixcblx0XHRcdFx0ZGlyZWN0aW9uOiBldmVudC5jb25uZWN0aW9uLmRpcmVjdGlvbixcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogbWFwcGVkVHJhbnNwb3J0VHlwZSxcblx0XHRcdFx0bWV0YWRhdGE6IGV2ZW50LmNvbm5lY3Rpb24ubWV0YWRhdGFcblx0XHRcdH0pO1xuXHRcdFx0aWYgKGV2ZW50LnR5cGUgPT09IFwibm90aWZpZWRcIikgdGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5Lm1hcmtOb3RpZmllZChjb25uZWN0aW9uLCBldmVudC5wYXlsb2FkKTtcblx0XHRcdGVsc2UgaWYgKGV2ZW50LnR5cGUgPT09IFwiZGlzY29ubmVjdGVkXCIpIHRoaXMuX2Nvbm5lY3Rpb25SZWdpc3RyeS5jbG9zZUJ5Q2hhbm5lbChldmVudC5jb25uZWN0aW9uLmxvY2FsQ2hhbm5lbCk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2xvc2UgYSBzcGVjaWZpYyBjaGFubmVsXG5cdFx0Ki9cblx0XHRjbG9zZUNoYW5uZWwobmFtZSkge1xuXHRcdFx0Y29uc3QgZW5kcG9pbnQgPSB0aGlzLl9lbmRwb2ludHMuZ2V0KG5hbWUpO1xuXHRcdFx0aWYgKCFlbmRwb2ludCkgcmV0dXJuIGZhbHNlO1xuXHRcdFx0ZW5kcG9pbnQuc3Vic2NyaXB0aW9ucy5mb3JFYWNoKChzKSA9PiBzLnVuc3Vic2NyaWJlKCkpO1xuXHRcdFx0ZW5kcG9pbnQuaGFuZGxlci5jbG9zZSgpO1xuXHRcdFx0ZW5kcG9pbnQudHJhbnNwb3J0Py5kZXRhY2goKTtcblx0XHRcdHRoaXMuX3VuaWZpZWRDb25uZWN0aW9uU3Vicy5nZXQobmFtZSk/LnVuc3Vic2NyaWJlKCk7XG5cdFx0XHR0aGlzLl91bmlmaWVkQ29ubmVjdGlvblN1YnMuZGVsZXRlKG5hbWUpO1xuXHRcdFx0dGhpcy5fdW5pZmllZEJ5Q2hhbm5lbC5kZWxldGUobmFtZSk7XG5cdFx0XHR0aGlzLl9lbmRwb2ludHMuZGVsZXRlKG5hbWUpO1xuXHRcdFx0aWYgKG5hbWUgPT09IHRoaXMuX2hvc3ROYW1lKSB0aGlzLl9ob3N0ID0gbnVsbDtcblx0XHRcdHRoaXMuX2Nvbm5lY3Rpb25SZWdpc3RyeS5jbG9zZUJ5Q2hhbm5lbChuYW1lKTtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENsb3NlIGFsbCBjaGFubmVscyBhbmQgY2xlYW51cFxuXHRcdCovXG5cdFx0Y2xvc2UoKSB7XG5cdFx0XHRpZiAodGhpcy5fY2xvc2VkKSByZXR1cm47XG5cdFx0XHR0aGlzLl9jbG9zZWQgPSB0cnVlO1xuXHRcdFx0Zm9yIChjb25zdCBbbmFtZV0gb2YgdGhpcy5fZW5kcG9pbnRzKSB0aGlzLmNsb3NlQ2hhbm5lbChuYW1lKTtcblx0XHRcdHRoaXMuX3JlbW90ZUNoYW5uZWxzLmNsZWFyKCk7XG5cdFx0XHR0aGlzLl9ob3N0ID0gbnVsbDtcblx0XHRcdHRoaXMuX3VuaWZpZWRDb25uZWN0aW9uU3Vicy5mb3JFYWNoKChzdWIpID0+IHN1Yi51bnN1YnNjcmliZSgpKTtcblx0XHRcdHRoaXMuX3VuaWZpZWRDb25uZWN0aW9uU3Vicy5jbGVhcigpO1xuXHRcdFx0dGhpcy5fdW5pZmllZEJ5Q2hhbm5lbC5jbGVhcigpO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LmNsZWFyKCk7XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9uRXZlbnRzLmNvbXBsZXRlKCk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2hlY2sgaWYgY29udGV4dCBpcyBjbG9zZWRcblx0XHQqL1xuXHRcdGdldCBjbG9zZWQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2xvc2VkO1xuXHRcdH1cblx0XHRfcmVnaXN0ZXJVbmlmaWVkQ2hhbm5lbChuYW1lLCB1bmlmaWVkKSB7XG5cdFx0XHR0aGlzLl91bmlmaWVkQnlDaGFubmVsLnNldChuYW1lLCB1bmlmaWVkKTtcblx0XHRcdHRoaXMuX3VuaWZpZWRDb25uZWN0aW9uU3Vicy5nZXQobmFtZSk/LnVuc3Vic2NyaWJlKCk7XG5cdFx0XHRjb25zdCBzdWJzY3JpcHRpb24gPSB1bmlmaWVkLnN1YnNjcmliZUNvbm5lY3Rpb25zKChldmVudCkgPT4ge1xuXHRcdFx0XHR0aGlzLiRmb3J3YXJkVW5pZmllZENvbm5lY3Rpb25FdmVudChuYW1lLCBldmVudCk7XG5cdFx0XHR9KTtcblx0XHRcdHRoaXMuX3VuaWZpZWRDb25uZWN0aW9uU3Vicy5zZXQobmFtZSwgc3Vic2NyaXB0aW9uKTtcblx0XHR9XG5cdFx0X2VtaXRDb25uZWN0aW9uRXZlbnQoZXZlbnQpIHtcblx0XHRcdHRoaXMuX2Nvbm5lY3Rpb25FdmVudHMubmV4dCh7XG5cdFx0XHRcdC4uLmV2ZW50LFxuXHRcdFx0XHRjb25uZWN0aW9uOiB7XG5cdFx0XHRcdFx0Li4uZXZlbnQuY29ubmVjdGlvbixcblx0XHRcdFx0XHRjb250ZXh0SWQ6IHRoaXMuX2lkXG5cdFx0XHRcdH1cblx0XHRcdH0pO1xuXHRcdH1cblx0fTtcblx0ZnVuY3Rpb24gaXNSZWZsZWN0QWN0aW9uKGFjdGlvbikge1xuXHRcdHJldHVybiBbLi4uT2JqZWN0LnZhbHVlcyhXUmVmbGVjdEFjdGlvbildLmluY2x1ZGVzKGFjdGlvbik7XG5cdH1cblx0ZnVuY3Rpb24gbm9ybWFsaXplVHJhbnNwb3J0QmluZGluZyh0YXJnZXQpIHtcblx0XHRpZiAoIXRhcmdldCkgcmV0dXJuIG51bGw7XG5cdFx0aWYgKGlzVHJhbnNwb3J0QmluZGluZyh0YXJnZXQpKSByZXR1cm4gdGFyZ2V0O1xuXHRcdGNvbnN0IG5hdGl2ZVRhcmdldCA9IHRhcmdldDtcblx0XHRjb25zdCB0cmFuc3BvcnRUeXBlID0gZ2V0RHluYW1pY1RyYW5zcG9ydFR5cGUobmF0aXZlVGFyZ2V0KTtcblx0XHRyZXR1cm4ge1xuXHRcdFx0dGFyZ2V0OiBuYXRpdmVUYXJnZXQsXG5cdFx0XHR0YXJnZXRDaGFubmVsOiBcInVua25vd25cIixcblx0XHRcdHRyYW5zcG9ydFR5cGU6IHRyYW5zcG9ydFR5cGUgPT09IFwiaW50ZXJuYWxcIiA/IFwic2VsZlwiIDogdHJhbnNwb3J0VHlwZSxcblx0XHRcdHNlbmRlcjogKG1lc3NhZ2UsIHRyYW5zZmVyKSA9PiB7XG5cdFx0XHRcdGlmICh0eXBlb2YgV2ViU29ja2V0ICE9PSBcInVuZGVmaW5lZFwiICYmIG5hdGl2ZVRhcmdldCBpbnN0YW5jZW9mIFdlYlNvY2tldCkge1xuXHRcdFx0XHRcdG5hdGl2ZVRhcmdldC5zZW5kKEpTT04uc3RyaW5naWZ5KG1lc3NhZ2UpKTtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0bmF0aXZlVGFyZ2V0LnBvc3RNZXNzYWdlPy4obWVzc2FnZSwgdHJhbnNmZXI/Lmxlbmd0aCA/IHsgdHJhbnNmZXIgfSA6IHZvaWQgMCk7XG5cdFx0XHR9LFxuXHRcdFx0cG9zdE1lc3NhZ2U6IChtZXNzYWdlLCBvcHRpb25zKSA9PiB7XG5cdFx0XHRcdG5hdGl2ZVRhcmdldC5wb3N0TWVzc2FnZT8uKG1lc3NhZ2UsIG9wdGlvbnMpO1xuXHRcdFx0fSxcblx0XHRcdGFkZEV2ZW50TGlzdGVuZXI6IG5hdGl2ZVRhcmdldC5hZGRFdmVudExpc3RlbmVyPy5iaW5kKG5hdGl2ZVRhcmdldCksXG5cdFx0XHRyZW1vdmVFdmVudExpc3RlbmVyOiBuYXRpdmVUYXJnZXQucmVtb3ZlRXZlbnRMaXN0ZW5lcj8uYmluZChuYXRpdmVUYXJnZXQpLFxuXHRcdFx0c3RhcnQ6IG5hdGl2ZVRhcmdldC5zdGFydD8uYmluZChuYXRpdmVUYXJnZXQpLFxuXHRcdFx0Y2xvc2U6IG5hdGl2ZVRhcmdldC5jbG9zZT8uYmluZChuYXRpdmVUYXJnZXQpXG5cdFx0fTtcblx0fVxuXHRmdW5jdGlvbiBpc1RyYW5zcG9ydEJpbmRpbmcodmFsdWUpIHtcblx0XHRyZXR1cm4gISF2YWx1ZSAmJiB0eXBlb2YgdmFsdWUgPT09IFwib2JqZWN0XCIgJiYgXCJ0YXJnZXRcIiBpbiB2YWx1ZSAmJiB0eXBlb2YgdmFsdWUucG9zdE1lc3NhZ2UgPT09IFwiZnVuY3Rpb25cIjtcblx0fVxuXHRmdW5jdGlvbiBnZXREeW5hbWljVHJhbnNwb3J0VHlwZSh0YXJnZXQpIHtcblx0XHRjb25zdCBlZmZlY3RpdmVUYXJnZXQgPSBpc1RyYW5zcG9ydEJpbmRpbmcodGFyZ2V0KSA/IHRhcmdldC50YXJnZXQgOiB0YXJnZXQ7XG5cdFx0aWYgKCFlZmZlY3RpdmVUYXJnZXQpIHJldHVybiBcImludGVybmFsXCI7XG5cdFx0aWYgKGVmZmVjdGl2ZVRhcmdldCA9PT0gXCJjaHJvbWUtcnVudGltZVwiKSByZXR1cm4gXCJjaHJvbWUtcnVudGltZVwiO1xuXHRcdGlmIChlZmZlY3RpdmVUYXJnZXQgPT09IFwiY2hyb21lLXRhYnNcIikgcmV0dXJuIFwiY2hyb21lLXRhYnNcIjtcblx0XHRpZiAoZWZmZWN0aXZlVGFyZ2V0ID09PSBcImNocm9tZS1wb3J0XCIpIHJldHVybiBcImNocm9tZS1wb3J0XCI7XG5cdFx0aWYgKGVmZmVjdGl2ZVRhcmdldCA9PT0gXCJjaHJvbWUtZXh0ZXJuYWxcIikgcmV0dXJuIFwiY2hyb21lLWV4dGVybmFsXCI7XG5cdFx0aWYgKHR5cGVvZiBNZXNzYWdlUG9ydCAhPT0gXCJ1bmRlZmluZWRcIiAmJiBlZmZlY3RpdmVUYXJnZXQgaW5zdGFuY2VvZiBNZXNzYWdlUG9ydCkgcmV0dXJuIFwibWVzc2FnZS1wb3J0XCI7XG5cdFx0aWYgKHR5cGVvZiBCcm9hZGNhc3RDaGFubmVsICE9PSBcInVuZGVmaW5lZFwiICYmIGVmZmVjdGl2ZVRhcmdldCBpbnN0YW5jZW9mIEJyb2FkY2FzdENoYW5uZWwpIHJldHVybiBcImJyb2FkY2FzdFwiO1xuXHRcdGlmICh0eXBlb2YgV29ya2VyICE9PSBcInVuZGVmaW5lZFwiICYmIGVmZmVjdGl2ZVRhcmdldCBpbnN0YW5jZW9mIFdvcmtlcikgcmV0dXJuIFwid29ya2VyXCI7XG5cdFx0aWYgKHR5cGVvZiBXZWJTb2NrZXQgIT09IFwidW5kZWZpbmVkXCIgJiYgZWZmZWN0aXZlVGFyZ2V0IGluc3RhbmNlb2YgV2ViU29ja2V0KSByZXR1cm4gXCJ3ZWJzb2NrZXRcIjtcblx0XHRpZiAodHlwZW9mIGNocm9tZSAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgZWZmZWN0aXZlVGFyZ2V0ID09PSBcIm9iamVjdFwiICYmIGVmZmVjdGl2ZVRhcmdldCAmJiB0eXBlb2YgZWZmZWN0aXZlVGFyZ2V0LnBvc3RNZXNzYWdlID09PSBcImZ1bmN0aW9uXCIgJiYgZWZmZWN0aXZlVGFyZ2V0Lm9uTWVzc2FnZT8uYWRkTGlzdGVuZXIpIHJldHVybiBcImNocm9tZS1wb3J0XCI7XG5cdFx0aWYgKHR5cGVvZiBzZWxmICE9PSBcInVuZGVmaW5lZFwiICYmIGVmZmVjdGl2ZVRhcmdldCA9PT0gc2VsZikgcmV0dXJuIFwic2VsZlwiO1xuXHRcdHJldHVybiBcImludGVybmFsXCI7XG5cdH1cblx0ZnVuY3Rpb24gbG9hZFdvcmtlcihXWCkge1xuXHRcdGlmIChXWCBpbnN0YW5jZW9mIFdvcmtlcikgcmV0dXJuIFdYO1xuXHRcdGlmIChXWCBpbnN0YW5jZW9mIFVSTCkgcmV0dXJuIG5ldyBXb3JrZXIoV1guaHJlZiwgeyB0eXBlOiBcIm1vZHVsZVwiIH0pO1xuXHRcdGlmICh0eXBlb2YgV1ggPT09IFwiZnVuY3Rpb25cIikgdHJ5IHtcblx0XHRcdHJldHVybiBuZXcgV1goeyB0eXBlOiBcIm1vZHVsZVwiIH0pO1xuXHRcdH0gY2F0Y2gge1xuXHRcdFx0cmV0dXJuIFdYKHsgdHlwZTogXCJtb2R1bGVcIiB9KTtcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiBXWCA9PT0gXCJzdHJpbmdcIikge1xuXHRcdFx0aWYgKFdYLnN0YXJ0c1dpdGgoXCIvXCIpKSByZXR1cm4gbmV3IFdvcmtlcihyZXNvbHZlV29ya2VyU3BlY2lmaWVySHJlZihXWC5yZXBsYWNlKC9eXFwvLywgXCIuL1wiKSksIHsgdHlwZTogXCJtb2R1bGVcIiB9KTtcblx0XHRcdGlmIChVUkwuY2FuUGFyc2UoV1gpIHx8IFdYLnN0YXJ0c1dpdGgoXCIuL1wiKSkgcmV0dXJuIG5ldyBXb3JrZXIocmVzb2x2ZVdvcmtlclNwZWNpZmllckhyZWYoV1gpLCB7IHR5cGU6IFwibW9kdWxlXCIgfSk7XG5cdFx0XHRyZXR1cm4gbmV3IFdvcmtlcihVUkwuY3JlYXRlT2JqZWN0VVJMKG5ldyBCbG9iKFtXWF0sIHsgdHlwZTogXCJhcHBsaWNhdGlvbi9qYXZhc2NyaXB0XCIgfSkpLCB7IHR5cGU6IFwibW9kdWxlXCIgfSk7XG5cdFx0fVxuXHRcdGlmIChXWCBpbnN0YW5jZW9mIEJsb2IgfHwgV1ggaW5zdGFuY2VvZiBGaWxlKSByZXR1cm4gbmV3IFdvcmtlcihVUkwuY3JlYXRlT2JqZWN0VVJMKFdYKSwgeyB0eXBlOiBcIm1vZHVsZVwiIH0pO1xuXHRcdHJldHVybiBXWCA/PyAodHlwZW9mIHNlbGYgIT09IFwidW5kZWZpbmVkXCIgPyBzZWxmIDogbnVsbCk7XG5cdH1cblx0LyoqIEdsb2JhbCBjb250ZXh0IHJlZ2lzdHJ5IGZvciBzaGFyZWQgY29udGV4dHMgKi9cblx0Y29uc3QgQ09OVEVYVF9SRUdJU1RSWSA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdC8qKlxuXHQqIENyZWF0ZSBhIG5ldyBjaGFubmVsIGNvbnRleHRcblx0KlxuXHQqIFVzZSB0aGlzIGZvciBpc29sYXRlZCBjaGFubmVsIG1hbmFnZW1lbnQgaW4gY29tcG9uZW50c1xuXHQqL1xuXHRmdW5jdGlvbiBjcmVhdGVDaGFubmVsQ29udGV4dChvcHRpb25zID0ge30pIHtcblx0XHRjb25zdCBjdHggPSBuZXcgQ2hhbm5lbENvbnRleHQob3B0aW9ucyk7XG5cdFx0aWYgKG9wdGlvbnMubmFtZSkgQ09OVEVYVF9SRUdJU1RSWS5zZXQob3B0aW9ucy5uYW1lLCBjdHgpO1xuXHRcdHJldHVybiBjdHg7XG5cdH1cblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC90cmFuc3BvcnQvV29ya2VyLnRzXG4vKipcblx0KiBXb3JrZXIgRW50cnkgUG9pbnQgLSBNdWx0aS1DaGFubmVsIFN1cHBvcnRcblx0KlxuXHQqIFRoaXMgd29ya2VyIGNvbnRleHQgc3VwcG9ydHM6XG5cdCogLSBNdWx0aXBsZSBjaGFubmVsIGNyZWF0aW9uL2luaXRpYWxpemF0aW9uXG5cdCogLSBPYnNlcnZpbmcgbmV3IGluY29taW5nIGNoYW5uZWwgY29ubmVjdGlvbnNcblx0KiAtIER5bmFtaWMgY2hhbm5lbCBhZGRpdGlvbiBhZnRlciBpbml0aWFsaXphdGlvblxuXHQqIC0gQ29ubmVjdGlvbiBmcm9tIHJlbW90ZS9ob3N0IGNvbnRleHRzXG5cdCovXG5cdC8qKlxuXHQqIFdvcmtlckNvbnRleHQgLSBNYW5hZ2VzIGNoYW5uZWxzIHdpdGhpbiBhIFdvcmtlclxuXHQqXG5cdCogU3VwcG9ydHMgb2JzZXJ2aW5nIG5ldyBpbmNvbWluZyBjb25uZWN0aW9ucyBmcm9tIGhvc3QvcmVtb3RlIGNvbnRleHRzLlxuXHQqL1xuXHR2YXIgV29ya2VyQ29udGV4dCA9IGNsYXNzIHtcblx0XHRfY29udGV4dDtcblx0XHRfY29uZmlnO1xuXHRcdF9zdWJzY3JpcHRpb25zID0gW107XG5cdFx0X2luY29taW5nQ29ubmVjdGlvbnMgPSBuZXcgQ2hhbm5lbFN1YmplY3QoeyBidWZmZXJTaXplOiAxMDAgfSk7XG5cdFx0X2NoYW5uZWxDcmVhdGVkID0gbmV3IENoYW5uZWxTdWJqZWN0KHsgYnVmZmVyU2l6ZTogMTAwIH0pO1xuXHRcdF9jaGFubmVsQ2xvc2VkID0gbmV3IENoYW5uZWxTdWJqZWN0KCk7XG5cdFx0Y29uc3RydWN0b3IoY29uZmlnID0ge30pIHtcblx0XHRcdHRoaXMuX2NvbmZpZyA9IHtcblx0XHRcdFx0bmFtZTogY29uZmlnLm5hbWUgPz8gXCJ3b3JrZXJcIixcblx0XHRcdFx0d29ya2VyTmFtZTogY29uZmlnLndvcmtlck5hbWUgPz8gYHdvcmtlci0ke1VVSUR2NCgpLnNsaWNlKDAsIDgpfWAsXG5cdFx0XHRcdGF1dG9BY2NlcHRDaGFubmVsczogY29uZmlnLmF1dG9BY2NlcHRDaGFubmVscyA/PyB0cnVlLFxuXHRcdFx0XHRhbGxvd2VkQ2hhbm5lbHM6IGNvbmZpZy5hbGxvd2VkQ2hhbm5lbHMgPz8gW10sXG5cdFx0XHRcdG1heENoYW5uZWxzOiBjb25maWcubWF4Q2hhbm5lbHMgPz8gMTAwLFxuXHRcdFx0XHRhdXRvQ29ubmVjdDogY29uZmlnLmF1dG9Db25uZWN0ID8/IHRydWUsXG5cdFx0XHRcdHVzZUdsb2JhbFNlbGY6IHRydWUsXG5cdFx0XHRcdGRlZmF1bHRPcHRpb25zOiBjb25maWcuZGVmYXVsdE9wdGlvbnMgPz8ge30sXG5cdFx0XHRcdGlzb2xhdGVkU3RvcmFnZTogY29uZmlnLmlzb2xhdGVkU3RvcmFnZSA/PyBmYWxzZSxcblx0XHRcdFx0Li4uY29uZmlnXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fY29udGV4dCA9IGNyZWF0ZUNoYW5uZWxDb250ZXh0KHtcblx0XHRcdFx0bmFtZTogdGhpcy5fY29uZmlnLm5hbWUsXG5cdFx0XHRcdHVzZUdsb2JhbFNlbGY6IHRydWUsXG5cdFx0XHRcdGRlZmF1bHRPcHRpb25zOiBjb25maWcuZGVmYXVsdE9wdGlvbnNcblx0XHRcdH0pO1xuXHRcdFx0dGhpcy5fc2V0dXBNZXNzYWdlTGlzdGVuZXIoKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBPYnNlcnZhYmxlOiBOZXcgaW5jb21pbmcgY29ubmVjdGlvbiByZXF1ZXN0c1xuXHRcdCovXG5cdFx0Z2V0IG9uQ29ubmVjdGlvbigpIHtcblx0XHRcdHJldHVybiB0aGlzLl9pbmNvbWluZ0Nvbm5lY3Rpb25zO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIE9ic2VydmFibGU6IENoYW5uZWwgY3JlYXRlZCBldmVudHNcblx0XHQqL1xuXHRcdGdldCBvbkNoYW5uZWxDcmVhdGVkKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NoYW5uZWxDcmVhdGVkO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIE9ic2VydmFibGU6IENoYW5uZWwgY2xvc2VkIGV2ZW50c1xuXHRcdCovXG5cdFx0Z2V0IG9uQ2hhbm5lbENsb3NlZCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jaGFubmVsQ2xvc2VkO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFN1YnNjcmliZSB0byBpbmNvbWluZyBjb25uZWN0aW9uc1xuXHRcdCovXG5cdFx0c3Vic2NyaWJlQ29ubmVjdGlvbnMoaGFuZGxlcikge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2luY29taW5nQ29ubmVjdGlvbnMuc3Vic2NyaWJlKGhhbmRsZXIpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFN1YnNjcmliZSB0byBjaGFubmVsIGNyZWF0aW9uXG5cdFx0Ki9cblx0XHRzdWJzY3JpYmVDaGFubmVsQ3JlYXRlZChoYW5kbGVyKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbENyZWF0ZWQuc3Vic2NyaWJlKGhhbmRsZXIpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEFjY2VwdCBhbiBpbmNvbWluZyBjb25uZWN0aW9uIGFuZCBjcmVhdGUgdGhlIGNoYW5uZWxcblx0XHQqL1xuXHRcdGFjY2VwdENvbm5lY3Rpb24oY29ubmVjdGlvbikge1xuXHRcdFx0aWYgKCF0aGlzLl9jYW5BY2NlcHRDaGFubmVsKGNvbm5lY3Rpb24uY2hhbm5lbCkpIHJldHVybiBudWxsO1xuXHRcdFx0Y29uc3QgZW5kcG9pbnQgPSB0aGlzLl9jb250ZXh0LmNyZWF0ZUNoYW5uZWwoY29ubmVjdGlvbi5jaGFubmVsLCBjb25uZWN0aW9uLm9wdGlvbnMpO1xuXHRcdFx0aWYgKGNvbm5lY3Rpb24ucG9ydCkge1xuXHRcdFx0XHRjb25uZWN0aW9uLnBvcnQuc3RhcnQ/LigpO1xuXHRcdFx0XHRlbmRwb2ludC5oYW5kbGVyLmNyZWF0ZVJlbW90ZUNoYW5uZWwoY29ubmVjdGlvbi5zZW5kZXIsIGNvbm5lY3Rpb24ub3B0aW9ucywgY29ubmVjdGlvbi5wb3J0KTtcblx0XHRcdH1cblx0XHRcdHRoaXMuX2NoYW5uZWxDcmVhdGVkLm5leHQoe1xuXHRcdFx0XHRjaGFubmVsOiBjb25uZWN0aW9uLmNoYW5uZWwsXG5cdFx0XHRcdGVuZHBvaW50LFxuXHRcdFx0XHRzZW5kZXI6IGNvbm5lY3Rpb24uc2VuZGVyLFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH0pO1xuXHRcdFx0dGhpcy5fcG9zdENoYW5uZWxDcmVhdGVkKGNvbm5lY3Rpb24uY2hhbm5lbCwgY29ubmVjdGlvbi5zZW5kZXIsIGNvbm5lY3Rpb24uaWQpO1xuXHRcdFx0cmV0dXJuIGVuZHBvaW50O1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENyZWF0ZSBhIG5ldyBjaGFubmVsIGluIHRoaXMgd29ya2VyIGNvbnRleHRcblx0XHQqL1xuXHRcdGNyZWF0ZUNoYW5uZWwobmFtZSwgb3B0aW9ucykge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NvbnRleHQuY3JlYXRlQ2hhbm5lbChuYW1lLCBvcHRpb25zKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgYW4gZXhpc3RpbmcgY2hhbm5lbFxuXHRcdCovXG5cdFx0Z2V0Q2hhbm5lbChuYW1lKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29udGV4dC5nZXRDaGFubmVsKG5hbWUpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENoZWNrIGlmIGNoYW5uZWwgZXhpc3RzXG5cdFx0Ki9cblx0XHRoYXNDaGFubmVsKG5hbWUpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb250ZXh0Lmhhc0NoYW5uZWwobmFtZSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IGFsbCBjaGFubmVsIG5hbWVzXG5cdFx0Ki9cblx0XHRnZXRDaGFubmVsTmFtZXMoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29udGV4dC5nZXRDaGFubmVsTmFtZXMoKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBRdWVyeSBjdXJyZW50bHkgdHJhY2tlZCBjaGFubmVsIGNvbm5lY3Rpb25zIGluIHRoaXMgd29ya2VyLlxuXHRcdCovXG5cdFx0cXVlcnlDb25uZWN0aW9ucyhxdWVyeSA9IHt9KSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29udGV4dC5xdWVyeUNvbm5lY3Rpb25zKHF1ZXJ5KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBOb3RpZnkgYWN0aXZlIGNvbm5lY3Rpb25zICh1c2VmdWwgZm9yIHdvcmtlcjwtPmhvc3Qgc3luYykuXG5cdFx0Ki9cblx0XHRub3RpZnlDb25uZWN0aW9ucyhwYXlsb2FkID0ge30sIHF1ZXJ5ID0ge30pIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb250ZXh0Lm5vdGlmeUNvbm5lY3Rpb25zKHBheWxvYWQsIHF1ZXJ5KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDbG9zZSBhIHNwZWNpZmljIGNoYW5uZWxcblx0XHQqL1xuXHRcdGNsb3NlQ2hhbm5lbChuYW1lKSB7XG5cdFx0XHRjb25zdCBjbG9zZWQgPSB0aGlzLl9jb250ZXh0LmNsb3NlQ2hhbm5lbChuYW1lKTtcblx0XHRcdGlmIChjbG9zZWQpIHRoaXMuX2NoYW5uZWxDbG9zZWQubmV4dCh7XG5cdFx0XHRcdGNoYW5uZWw6IG5hbWUsXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gY2xvc2VkO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCB0aGUgdW5kZXJseWluZyBjb250ZXh0XG5cdFx0Ki9cblx0XHRnZXQgY29udGV4dCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb250ZXh0O1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCB3b3JrZXIgY29uZmlndXJhdGlvblxuXHRcdCovXG5cdFx0Z2V0IGNvbmZpZygpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb25maWc7XG5cdFx0fVxuXHRcdF9zZXR1cE1lc3NhZ2VMaXN0ZW5lcigpIHtcblx0XHRcdGNvbnN0IHRhcmdldCA9IHR5cGVvZiBnbG9iYWxUaGlzICE9PSBcInVuZGVmaW5lZFwiID8gZ2xvYmFsVGhpcyA6IG51bGw7XG5cdFx0XHRpZiAodHlwZW9mIHRhcmdldD8uYWRkRXZlbnRMaXN0ZW5lciAhPT0gXCJmdW5jdGlvblwiKSByZXR1cm47XG5cdFx0XHR0YXJnZXQuYWRkRXZlbnRMaXN0ZW5lcihcIm1lc3NhZ2VcIiwgKChldmVudCkgPT4ge1xuXHRcdFx0XHR0aGlzLl9oYW5kbGVJbmNvbWluZ01lc3NhZ2UoZXZlbnQpO1xuXHRcdFx0fSkpO1xuXHRcdH1cblx0XHRfaGFuZGxlSW5jb21pbmdNZXNzYWdlKGV2ZW50KSB7XG5cdFx0XHRjb25zdCBkYXRhID0gZXZlbnQuZGF0YTtcblx0XHRcdGlmICghZGF0YSB8fCB0eXBlb2YgZGF0YSAhPT0gXCJvYmplY3RcIikgcmV0dXJuO1xuXHRcdFx0c3dpdGNoIChkYXRhLnR5cGUpIHtcblx0XHRcdFx0Y2FzZSBcImNyZWF0ZUNoYW5uZWxcIjpcblx0XHRcdFx0XHR0aGlzLl9oYW5kbGVDcmVhdGVDaGFubmVsKGRhdGEpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiY29ubmVjdENoYW5uZWxcIjpcblx0XHRcdFx0XHR0aGlzLl9oYW5kbGVDb25uZWN0Q2hhbm5lbChkYXRhKTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSBcImFkZFBvcnRcIjpcblx0XHRcdFx0XHR0aGlzLl9oYW5kbGVBZGRQb3J0KGRhdGEpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwibGlzdENoYW5uZWxzXCI6XG5cdFx0XHRcdFx0dGhpcy5faGFuZGxlTGlzdENoYW5uZWxzKGRhdGEpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiY2xvc2VDaGFubmVsXCI6XG5cdFx0XHRcdFx0dGhpcy5faGFuZGxlQ2xvc2VDaGFubmVsKGRhdGEpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwicGluZ1wiOlxuXHRcdFx0XHRcdHBvc3RNZXNzYWdlKHtcblx0XHRcdFx0XHRcdHR5cGU6IFwicG9uZ1wiLFxuXHRcdFx0XHRcdFx0aWQ6IGRhdGEuaWQsXG5cdFx0XHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0ZGVmYXVsdDogaWYgKGRhdGEuY2hhbm5lbCAmJiB0aGlzLl9jb250ZXh0Lmhhc0NoYW5uZWwoZGF0YS5jaGFubmVsKSkgKHRoaXMuX2NvbnRleHQuZ2V0Q2hhbm5lbChkYXRhLmNoYW5uZWwpPy5oYW5kbGVyKT8uaGFuZGxlQW5kUmVzcG9uc2U/LihkYXRhLnBheWxvYWQsIGRhdGEucmVxSWQpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRfaGFuZGxlQ3JlYXRlQ2hhbm5lbChkYXRhKSB7XG5cdFx0XHRjb25zdCBjb25uZWN0aW9uID0ge1xuXHRcdFx0XHRpZDogZGF0YS5yZXFJZCA/PyBVVUlEdjQoKSxcblx0XHRcdFx0Y2hhbm5lbDogZGF0YS5jaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IGRhdGEuc2VuZGVyID8/IFwidW5rbm93blwiLFxuXHRcdFx0XHR0eXBlOiBcImNoYW5uZWxcIixcblx0XHRcdFx0cG9ydDogZGF0YS5tZXNzYWdlUG9ydCxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpLFxuXHRcdFx0XHRvcHRpb25zOiBkYXRhLm9wdGlvbnNcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9pbmNvbWluZ0Nvbm5lY3Rpb25zLm5leHQoY29ubmVjdGlvbik7XG5cdFx0XHRpZiAodGhpcy5fY29uZmlnLmF1dG9BY2NlcHRDaGFubmVscykgdGhpcy5hY2NlcHRDb25uZWN0aW9uKGNvbm5lY3Rpb24pO1xuXHRcdH1cblx0XHRfaGFuZGxlQ29ubmVjdENoYW5uZWwoZGF0YSkge1xuXHRcdFx0Y29uc3QgY29ubmVjdGlvbiA9IHtcblx0XHRcdFx0aWQ6IGRhdGEucmVxSWQgPz8gVVVJRHY0KCksXG5cdFx0XHRcdGNoYW5uZWw6IGRhdGEuY2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiBkYXRhLnNlbmRlciA/PyBcInVua25vd25cIixcblx0XHRcdFx0dHlwZTogZGF0YS5wb3J0VHlwZSA/PyBcImNoYW5uZWxcIixcblx0XHRcdFx0cG9ydDogZGF0YS5wb3J0LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KCksXG5cdFx0XHRcdG9wdGlvbnM6IGRhdGEub3B0aW9uc1xuXHRcdFx0fTtcblx0XHRcdHRoaXMuX2luY29taW5nQ29ubmVjdGlvbnMubmV4dChjb25uZWN0aW9uKTtcblx0XHRcdGlmICh0aGlzLl9jb25maWcuYXV0b0FjY2VwdENoYW5uZWxzICYmIHRoaXMuX2NhbkFjY2VwdENoYW5uZWwoZGF0YS5jaGFubmVsKSkge1xuXHRcdFx0XHRjb25zdCBlbmRwb2ludCA9IHRoaXMuX2NvbnRleHQuZ2V0T3JDcmVhdGVDaGFubmVsKGRhdGEuY2hhbm5lbCwgZGF0YS5vcHRpb25zKTtcblx0XHRcdFx0aWYgKGRhdGEucG9ydCkge1xuXHRcdFx0XHRcdGRhdGEucG9ydC5zdGFydD8uKCk7XG5cdFx0XHRcdFx0ZW5kcG9pbnQuaGFuZGxlci5jcmVhdGVSZW1vdGVDaGFubmVsKGRhdGEuc2VuZGVyLCBkYXRhLm9wdGlvbnMsIGRhdGEucG9ydCk7XG5cdFx0XHRcdH1cblx0XHRcdFx0cG9zdE1lc3NhZ2Uoe1xuXHRcdFx0XHRcdHR5cGU6IFwiY2hhbm5lbENvbm5lY3RlZFwiLFxuXHRcdFx0XHRcdGNoYW5uZWw6IGRhdGEuY2hhbm5lbCxcblx0XHRcdFx0XHRyZXFJZDogZGF0YS5yZXFJZFxuXHRcdFx0XHR9KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0X2hhbmRsZUFkZFBvcnQoZGF0YSkge1xuXHRcdFx0aWYgKCFkYXRhLnBvcnQgfHwgIWRhdGEuY2hhbm5lbCkgcmV0dXJuO1xuXHRcdFx0Y29uc3QgY29ubmVjdGlvbiA9IHtcblx0XHRcdFx0aWQ6IGRhdGEucmVxSWQgPz8gVVVJRHY0KCksXG5cdFx0XHRcdGNoYW5uZWw6IGRhdGEuY2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiBkYXRhLnNlbmRlciA/PyBcInVua25vd25cIixcblx0XHRcdFx0dHlwZTogXCJwb3J0XCIsXG5cdFx0XHRcdHBvcnQ6IGRhdGEucG9ydCxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpLFxuXHRcdFx0XHRvcHRpb25zOiBkYXRhLm9wdGlvbnNcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9pbmNvbWluZ0Nvbm5lY3Rpb25zLm5leHQoY29ubmVjdGlvbik7XG5cdFx0XHRpZiAodGhpcy5fY29uZmlnLmF1dG9BY2NlcHRDaGFubmVscykgdGhpcy5hY2NlcHRDb25uZWN0aW9uKGNvbm5lY3Rpb24pO1xuXHRcdH1cblx0XHRfaGFuZGxlTGlzdENoYW5uZWxzKGRhdGEpIHtcblx0XHRcdHBvc3RNZXNzYWdlKHtcblx0XHRcdFx0dHlwZTogXCJjaGFubmVsTGlzdFwiLFxuXHRcdFx0XHRjaGFubmVsczogdGhpcy5nZXRDaGFubmVsTmFtZXMoKSxcblx0XHRcdFx0cmVxSWQ6IGRhdGEucmVxSWRcblx0XHRcdH0pO1xuXHRcdH1cblx0XHRfaGFuZGxlQ2xvc2VDaGFubmVsKGRhdGEpIHtcblx0XHRcdGlmIChkYXRhLmNoYW5uZWwpIHtcblx0XHRcdFx0dGhpcy5jbG9zZUNoYW5uZWwoZGF0YS5jaGFubmVsKTtcblx0XHRcdFx0cG9zdE1lc3NhZ2Uoe1xuXHRcdFx0XHRcdHR5cGU6IFwiY2hhbm5lbENsb3NlZFwiLFxuXHRcdFx0XHRcdGNoYW5uZWw6IGRhdGEuY2hhbm5lbCxcblx0XHRcdFx0XHRyZXFJZDogZGF0YS5yZXFJZFxuXHRcdFx0XHR9KTtcblx0XHRcdH1cblx0XHR9XG5cdFx0X2NhbkFjY2VwdENoYW5uZWwoY2hhbm5lbCkge1xuXHRcdFx0aWYgKHRoaXMuX2NvbnRleHQuc2l6ZSA+PSB0aGlzLl9jb25maWcubWF4Q2hhbm5lbHMpIHJldHVybiBmYWxzZTtcblx0XHRcdGlmICh0aGlzLl9jb25maWcuYWxsb3dlZENoYW5uZWxzLmxlbmd0aCA+IDApIHJldHVybiB0aGlzLl9jb25maWcuYWxsb3dlZENoYW5uZWxzLmluY2x1ZGVzKGNoYW5uZWwpO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHRcdF9wb3N0Q2hhbm5lbENyZWF0ZWQoY2hhbm5lbCwgc2VuZGVyLCByZXFJZCkge1xuXHRcdFx0cG9zdE1lc3NhZ2Uoe1xuXHRcdFx0XHR0eXBlOiBcImNoYW5uZWxDcmVhdGVkXCIsXG5cdFx0XHRcdGNoYW5uZWwsXG5cdFx0XHRcdHNlbmRlcixcblx0XHRcdFx0cmVxSWQsXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGNsb3NlKCkge1xuXHRcdFx0dGhpcy5fc3Vic2NyaXB0aW9ucy5mb3JFYWNoKChzKSA9PiBzLnVuc3Vic2NyaWJlKCkpO1xuXHRcdFx0dGhpcy5fc3Vic2NyaXB0aW9ucyA9IFtdO1xuXHRcdFx0dGhpcy5faW5jb21pbmdDb25uZWN0aW9ucy5jb21wbGV0ZSgpO1xuXHRcdFx0dGhpcy5fY2hhbm5lbENyZWF0ZWQuY29tcGxldGUoKTtcblx0XHRcdHRoaXMuX2NoYW5uZWxDbG9zZWQuY29tcGxldGUoKTtcblx0XHRcdHRoaXMuX2NvbnRleHQuY2xvc2UoKTtcblx0XHR9XG5cdH07XG5cdGxldCBXT1JLRVJfQ09OVEVYVCA9IG51bGw7XG5cdC8qKlxuXHQqIEdldCBvciBjcmVhdGUgdGhlIHdvcmtlciBjb250ZXh0IHNpbmdsZXRvblxuXHQqL1xuXHRmdW5jdGlvbiBnZXRXb3JrZXJDb250ZXh0KGNvbmZpZykge1xuXHRcdGlmICghV09SS0VSX0NPTlRFWFQpIFdPUktFUl9DT05URVhUID0gbmV3IFdvcmtlckNvbnRleHQoY29uZmlnKTtcblx0XHRyZXR1cm4gV09SS0VSX0NPTlRFWFQ7XG5cdH1cblx0bGV0IHdvcmtlckNvbnRleHRJbnN0YW5jZSA9IG51bGw7XG5cdGNvbnN0IHJlc29sdmVXb3JrZXJDb250ZXh0ID0gKCkgPT4ge1xuXHRcdGlmICghd29ya2VyQ29udGV4dEluc3RhbmNlKSB3b3JrZXJDb250ZXh0SW5zdGFuY2UgPSBnZXRXb3JrZXJDb250ZXh0KHsgbmFtZTogXCJ3b3JrZXJcIiB9KTtcblx0XHRyZXR1cm4gd29ya2VyQ29udGV4dEluc3RhbmNlO1xuXHR9O1xuXHRjb25zdCB3b3JrZXJDb250ZXh0ID0gbmV3IFByb3h5KHt9LCB7XG5cdFx0Z2V0KF90YXJnZXQsIHByb3ApIHtcblx0XHRcdGNvbnN0IGluc3RhbmNlID0gcmVzb2x2ZVdvcmtlckNvbnRleHQoKTtcblx0XHRcdGNvbnN0IHZhbHVlID0gaW5zdGFuY2U/Lltwcm9wXTtcblx0XHRcdHJldHVybiB0eXBlb2YgdmFsdWUgPT09IFwiZnVuY3Rpb25cIiA/IHZhbHVlLmJpbmQoaW5zdGFuY2UpIDogdmFsdWU7XG5cdFx0fSxcblx0XHRoYXMoX3RhcmdldCwgcHJvcCkge1xuXHRcdFx0cmV0dXJuIHByb3AgaW4gcmVzb2x2ZVdvcmtlckNvbnRleHQoKTtcblx0XHR9LFxuXHRcdG93bktleXMoKSB7XG5cdFx0XHRyZXR1cm4gUmVmbGVjdC5vd25LZXlzKHJlc29sdmVXb3JrZXJDb250ZXh0KCkpO1xuXHRcdH0sXG5cdFx0Z2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKF90YXJnZXQsIHByb3ApIHtcblx0XHRcdGNvbnN0IGRlc2NyaXB0b3IgPSBSZWZsZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihyZXNvbHZlV29ya2VyQ29udGV4dCgpLCBwcm9wKTtcblx0XHRcdHJldHVybiBkZXNjcmlwdG9yID8ge1xuXHRcdFx0XHQuLi5kZXNjcmlwdG9yLFxuXHRcdFx0XHRjb25maWd1cmFibGU6IHRydWVcblx0XHRcdH0gOiB2b2lkIDA7XG5cdFx0fVxuXHR9KTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC90cmFuc3BvcnQvUG9ydFRyYW5zcG9ydC50c1xuLyoqXG5cdCogTWVzc2FnZVBvcnQvTWVzc2FnZUNoYW5uZWwgRW5oYW5jZWQgVHJhbnNwb3J0XG5cdCpcblx0KiBBZHZhbmNlZCBwb3J0LWJhc2VkIGNvbW11bmljYXRpb24gd2l0aDpcblx0KiAtIE1lc3NhZ2VDaGFubmVsIHBhaXIgY3JlYXRpb25cblx0KiAtIFBvcnQgcG9vbGluZyBhbmQgbWFuYWdlbWVudFxuXHQqIC0gQ3Jvc3MtY29udGV4dCB0cmFuc2ZlciAoaWZyYW1lLCB3b3JrZXIsIHdpbmRvdylcblx0KiAtIEF1dG9tYXRpYyByZWNvbm5lY3Rpb25cblx0KiAtIFJlcXVlc3QvcmVzcG9uc2Ugd2l0aCB0aW1lb3V0XG5cdCovXG5cdHZhciBQb3J0VHJhbnNwb3J0ID0gY2xhc3Mge1xuXHRcdF9jaGFubmVsTmFtZTtcblx0XHRfY29uZmlnO1xuXHRcdF9wb3J0O1xuXHRcdF9zdWJzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKTtcblx0XHRfcGVuZGluZyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X2xpc3RlbmluZyA9IGZhbHNlO1xuXHRcdF9jbGVhbnVwID0gbnVsbDtcblx0XHRfcG9ydElkID0gVVVJRHY0KCk7XG5cdFx0X3N0YXRlID0gbmV3IENoYW5uZWxTdWJqZWN0KCk7XG5cdFx0X2tlZXBBbGl2ZVRpbWVyID0gbnVsbDtcblx0XHRjb25zdHJ1Y3Rvcihwb3J0LCBfY2hhbm5lbE5hbWUsIF9jb25maWcgPSB7fSkge1xuXHRcdFx0dGhpcy5fY2hhbm5lbE5hbWUgPSBfY2hhbm5lbE5hbWU7XG5cdFx0XHR0aGlzLl9jb25maWcgPSBfY29uZmlnO1xuXHRcdFx0dGhpcy5fcG9ydCA9IHBvcnQ7XG5cdFx0XHR0aGlzLl9zZXR1cFBvcnQoKTtcblx0XHRcdGlmIChfY29uZmlnLmF1dG9TdGFydCAhPT0gZmFsc2UpIHRoaXMuc3RhcnQoKTtcblx0XHR9XG5cdFx0X3NldHVwUG9ydCgpIHtcblx0XHRcdGNvbnN0IG1zZ0hhbmRsZXIgPSAoZSkgPT4ge1xuXHRcdFx0XHRjb25zdCBkYXRhID0gZS5kYXRhO1xuXHRcdFx0XHRpZiAoZGF0YS50eXBlID09PSBcInJlc3BvbnNlXCIgJiYgZGF0YS5yZXFJZCkge1xuXHRcdFx0XHRcdGNvbnN0IHAgPSB0aGlzLl9wZW5kaW5nLmdldChkYXRhLnJlcUlkKTtcblx0XHRcdFx0XHRpZiAocCkge1xuXHRcdFx0XHRcdFx0dGhpcy5fcGVuZGluZy5kZWxldGUoZGF0YS5yZXFJZCk7XG5cdFx0XHRcdFx0XHRpZiAoZGF0YS5wYXlsb2FkPy5lcnJvcikgcC5yZWplY3QobmV3IEVycm9yKGRhdGEucGF5bG9hZC5lcnJvcikpO1xuXHRcdFx0XHRcdFx0ZWxzZSBwLnJlc29sdmUoZGF0YS5wYXlsb2FkPy5yZXN1bHQgPz8gZGF0YS5wYXlsb2FkKTtcblx0XHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKGRhdGEudHlwZSA9PT0gXCJzaWduYWxcIiAmJiBkYXRhLnBheWxvYWQ/LmFjdGlvbiA9PT0gXCJwaW5nXCIpIHtcblx0XHRcdFx0XHR0aGlzLnNlbmQoe1xuXHRcdFx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHRcdFx0Y2hhbm5lbDogdGhpcy5fY2hhbm5lbE5hbWUsXG5cdFx0XHRcdFx0XHRzZW5kZXI6IHRoaXMuX3BvcnRJZCxcblx0XHRcdFx0XHRcdHR5cGU6IFwic2lnbmFsXCIsXG5cdFx0XHRcdFx0XHRwYXlsb2FkOiB7IGFjdGlvbjogXCJwb25nXCIgfVxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRkYXRhLnBvcnRJZCA9IGRhdGEucG9ydElkID8/IHRoaXMuX3BvcnRJZDtcblx0XHRcdFx0Zm9yIChjb25zdCBzIG9mIHRoaXMuX3N1YnMpIHRyeSB7XG5cdFx0XHRcdFx0cy5uZXh0Py4oZGF0YSk7XG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHRzLmVycm9yPy4oZSk7XG5cdFx0XHRcdH1cblx0XHRcdH07XG5cdFx0XHRjb25zdCBlcnJIYW5kbGVyID0gKCkgPT4ge1xuXHRcdFx0XHR0aGlzLl9zdGF0ZS5uZXh0KFwiZXJyb3JcIik7XG5cdFx0XHRcdGNvbnN0IGVyciA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJQb3J0IGVycm9yXCIpO1xuXHRcdFx0XHRmb3IgKGNvbnN0IHMgb2YgdGhpcy5fc3Vicykgcy5lcnJvcj8uKGVycik7XG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fcG9ydC5hZGRFdmVudExpc3RlbmVyKFwibWVzc2FnZVwiLCBtc2dIYW5kbGVyKTtcblx0XHRcdHRoaXMuX3BvcnQuYWRkRXZlbnRMaXN0ZW5lcihcIm1lc3NhZ2VlcnJvclwiLCBlcnJIYW5kbGVyKTtcblx0XHRcdHRoaXMuX2NsZWFudXAgPSAoKSA9PiB7XG5cdFx0XHRcdHRoaXMuX3BvcnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcIm1lc3NhZ2VcIiwgbXNnSGFuZGxlcik7XG5cdFx0XHRcdHRoaXMuX3BvcnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcIm1lc3NhZ2VlcnJvclwiLCBlcnJIYW5kbGVyKTtcblx0XHRcdH07XG5cdFx0fVxuXHRcdHN0YXJ0KCkge1xuXHRcdFx0aWYgKHRoaXMuX2xpc3RlbmluZykgcmV0dXJuO1xuXHRcdFx0dGhpcy5fcG9ydC5zdGFydCgpO1xuXHRcdFx0dGhpcy5fbGlzdGVuaW5nID0gdHJ1ZTtcblx0XHRcdHRoaXMuX3N0YXRlLm5leHQoXCJyZWFkeVwiKTtcblx0XHRcdGlmICh0aGlzLl9jb25maWcua2VlcEFsaXZlKSB0aGlzLl9zdGFydEtlZXBBbGl2ZSgpO1xuXHRcdH1cblx0XHRzZW5kKG1zZywgdHJhbnNmZXIpIHtcblx0XHRcdGNvbnN0IHsgdHJhbnNmZXJhYmxlLCAuLi5kYXRhIH0gPSBtc2c7XG5cdFx0XHR0aGlzLl9wb3J0LnBvc3RNZXNzYWdlKHtcblx0XHRcdFx0Li4uZGF0YSxcblx0XHRcdFx0cG9ydElkOiB0aGlzLl9wb3J0SWRcblx0XHRcdH0sIHRyYW5zZmVyID8/IFtdKTtcblx0XHR9XG5cdFx0cmVxdWVzdChtc2cpIHtcblx0XHRcdGNvbnN0IHJlcUlkID0gbXNnLnJlcUlkID8/IFVVSUR2NCgpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdGltZW91dCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuXHRcdFx0XHRcdHRoaXMuX3BlbmRpbmcuZGVsZXRlKHJlcUlkKTtcblx0XHRcdFx0XHRyZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIlJlcXVlc3QgdGltZW91dFwiKSk7XG5cdFx0XHRcdH0sIHRoaXMuX2NvbmZpZy50aW1lb3V0ID8/IDNlNCk7XG5cdFx0XHRcdHRoaXMuX3BlbmRpbmcuc2V0KHJlcUlkLCB7XG5cdFx0XHRcdFx0cmVzb2x2ZTogKHYpID0+IHtcblx0XHRcdFx0XHRcdGNsZWFyVGltZW91dCh0aW1lb3V0KTtcblx0XHRcdFx0XHRcdHJlc29sdmUodik7XG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRyZWplY3Q6IChlKSA9PiB7XG5cdFx0XHRcdFx0XHRjbGVhclRpbWVvdXQodGltZW91dCk7XG5cdFx0XHRcdFx0XHRyZWplY3QoZSk7XG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHRoaXMuc2VuZCh7XG5cdFx0XHRcdFx0Li4ubXNnLFxuXHRcdFx0XHRcdHJlcUlkLFxuXHRcdFx0XHRcdHR5cGU6IFwicmVxdWVzdFwiXG5cdFx0XHRcdH0pO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdHN1YnNjcmliZShvYnNlcnZlcikge1xuXHRcdFx0Y29uc3Qgb2JzID0gdHlwZW9mIG9ic2VydmVyID09PSBcImZ1bmN0aW9uXCIgPyB7IG5leHQ6IG9ic2VydmVyIH0gOiBvYnNlcnZlcjtcblx0XHRcdHRoaXMuX3N1YnMuYWRkKG9icyk7XG5cdFx0XHRyZXR1cm4ge1xuXHRcdFx0XHRjbG9zZWQ6IGZhbHNlLFxuXHRcdFx0XHR1bnN1YnNjcmliZTogKCkgPT4ge1xuXHRcdFx0XHRcdHRoaXMuX3N1YnMuZGVsZXRlKG9icyk7XG5cdFx0XHRcdH1cblx0XHRcdH07XG5cdFx0fVxuXHRcdF9zdGFydEtlZXBBbGl2ZSgpIHtcblx0XHRcdHRoaXMuX2tlZXBBbGl2ZVRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4ge1xuXHRcdFx0XHR0aGlzLnNlbmQoe1xuXHRcdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0XHRjaGFubmVsOiB0aGlzLl9jaGFubmVsTmFtZSxcblx0XHRcdFx0XHRzZW5kZXI6IHRoaXMuX3BvcnRJZCxcblx0XHRcdFx0XHR0eXBlOiBcInNpZ25hbFwiLFxuXHRcdFx0XHRcdHBheWxvYWQ6IHsgYWN0aW9uOiBcInBpbmdcIiB9XG5cdFx0XHRcdH0pO1xuXHRcdFx0fSwgdGhpcy5fY29uZmlnLmtlZXBBbGl2ZUludGVydmFsID8/IDNlNCk7XG5cdFx0fVxuXHRcdGNsb3NlKCkge1xuXHRcdFx0aWYgKHRoaXMuX2tlZXBBbGl2ZVRpbWVyKSB7XG5cdFx0XHRcdGNsZWFySW50ZXJ2YWwodGhpcy5fa2VlcEFsaXZlVGltZXIpO1xuXHRcdFx0XHR0aGlzLl9rZWVwQWxpdmVUaW1lciA9IG51bGw7XG5cdFx0XHR9XG5cdFx0XHR0aGlzLl9jbGVhbnVwPy4oKTtcblx0XHRcdHRoaXMuX3N1YnMuZm9yRWFjaCgocykgPT4gcy5jb21wbGV0ZT8uKCkpO1xuXHRcdFx0dGhpcy5fc3Vicy5jbGVhcigpO1xuXHRcdFx0dGhpcy5fcG9ydC5jbG9zZSgpO1xuXHRcdFx0dGhpcy5fc3RhdGUubmV4dChcImNsb3NlZFwiKTtcblx0XHR9XG5cdFx0Z2V0IHBvcnQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fcG9ydDtcblx0XHR9XG5cdFx0Z2V0IHBvcnRJZCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9wb3J0SWQ7XG5cdFx0fVxuXHRcdGdldCBpc0xpc3RlbmluZygpIHtcblx0XHRcdHJldHVybiB0aGlzLl9saXN0ZW5pbmc7XG5cdFx0fVxuXHRcdGdldCBzdGF0ZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9zdGF0ZTtcblx0XHR9XG5cdFx0Z2V0IGNoYW5uZWxOYW1lKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NoYW5uZWxOYW1lO1xuXHRcdH1cblx0fTtcblx0LyoqXG5cdCogQ3JlYXRlIGEgTWVzc2FnZUNoYW5uZWwgcGFpciB3aXRoIGNvbmZpZ3VyZWQgbG9jYWwgdHJhbnNwb3J0XG5cdCovXG5cdGZ1bmN0aW9uIGNyZWF0ZUNoYW5uZWxQYWlyKGNoYW5uZWxOYW1lLCBjb25maWcpIHtcblx0XHRjb25zdCBjaGFubmVsID0gbmV3IE1lc3NhZ2VDaGFubmVsKCk7XG5cdFx0cmV0dXJuIHtcblx0XHRcdGxvY2FsOiBuZXcgUG9ydFRyYW5zcG9ydChjaGFubmVsLnBvcnQxLCBjaGFubmVsTmFtZSwgY29uZmlnKSxcblx0XHRcdHJlbW90ZTogY2hhbm5lbC5wb3J0Mixcblx0XHRcdHRyYW5zZmVyOiAoKSA9PiB7XG5cdFx0XHRcdHJldHVybiBjaGFubmVsLnBvcnQyO1xuXHRcdFx0fVxuXHRcdH07XG5cdH1cblx0dmFyIFBvcnRQb29sID0gY2xhc3Mge1xuXHRcdF9kZWZhdWx0Q29uZmlnO1xuXHRcdF9jaGFubmVscyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X21haW5Qb3J0ID0gbnVsbDtcblx0XHRfc3VicyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgU2V0KCk7XG5cdFx0Y29uc3RydWN0b3IoX2RlZmF1bHRDb25maWcgPSB7fSkge1xuXHRcdFx0dGhpcy5fZGVmYXVsdENvbmZpZyA9IF9kZWZhdWx0Q29uZmlnO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENyZWF0ZSBuZXcgY2hhbm5lbCBpbiBwb29sXG5cdFx0Ki9cblx0XHRjcmVhdGUoY2hhbm5lbE5hbWUsIGNvbmZpZykge1xuXHRcdFx0Y29uc3QgcmVzdWx0ID0gY3JlYXRlQ2hhbm5lbFBhaXIoY2hhbm5lbE5hbWUsIHtcblx0XHRcdFx0Li4udGhpcy5fZGVmYXVsdENvbmZpZyxcblx0XHRcdFx0Li4uY29uZmlnXG5cdFx0XHR9KTtcblx0XHRcdHJlc3VsdC5sb2NhbC5zdWJzY3JpYmUoeyBuZXh0OiAobXNnKSA9PiB7XG5cdFx0XHRcdGZvciAoY29uc3QgcyBvZiB0aGlzLl9zdWJzKSB0cnkge1xuXHRcdFx0XHRcdHMubmV4dD8uKG1zZyk7XG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHRzLmVycm9yPy4oZSk7XG5cdFx0XHRcdH1cblx0XHRcdH0gfSk7XG5cdFx0XHR0aGlzLl9jaGFubmVscy5zZXQoY2hhbm5lbE5hbWUsIHJlc3VsdC5sb2NhbCk7XG5cdFx0XHRyZXR1cm4gcmVzdWx0O1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEFkZCBleGlzdGluZyBwb3J0IHRvIHBvb2xcblx0XHQqL1xuXHRcdGFkZChjaGFubmVsTmFtZSwgcG9ydCwgY29uZmlnKSB7XG5cdFx0XHRjb25zdCB0cmFuc3BvcnQgPSBuZXcgUG9ydFRyYW5zcG9ydChwb3J0LCBjaGFubmVsTmFtZSwge1xuXHRcdFx0XHQuLi50aGlzLl9kZWZhdWx0Q29uZmlnLFxuXHRcdFx0XHQuLi5jb25maWdcblx0XHRcdH0pO1xuXHRcdFx0dHJhbnNwb3J0LnN1YnNjcmliZSh7IG5leHQ6IChtc2cpID0+IHtcblx0XHRcdFx0Zm9yIChjb25zdCBzIG9mIHRoaXMuX3N1YnMpIHRyeSB7XG5cdFx0XHRcdFx0cy5uZXh0Py4obXNnKTtcblx0XHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRcdHMuZXJyb3I/LihlKTtcblx0XHRcdFx0fVxuXHRcdFx0fSB9KTtcblx0XHRcdHRoaXMuX2NoYW5uZWxzLnNldChjaGFubmVsTmFtZSwgdHJhbnNwb3J0KTtcblx0XHRcdHJldHVybiB0cmFuc3BvcnQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IGNoYW5uZWwgYnkgbmFtZVxuXHRcdCovXG5cdFx0Z2V0KGNoYW5uZWxOYW1lKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbHMuZ2V0KGNoYW5uZWxOYW1lKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBTZW5kIHRvIHNwZWNpZmljIGNoYW5uZWxcblx0XHQqL1xuXHRcdHNlbmQoY2hhbm5lbE5hbWUsIG1zZywgdHJhbnNmZXIpIHtcblx0XHRcdHRoaXMuX2NoYW5uZWxzLmdldChjaGFubmVsTmFtZSk/LnNlbmQobXNnLCB0cmFuc2Zlcik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQnJvYWRjYXN0IHRvIGFsbCBjaGFubmVsc1xuXHRcdCovXG5cdFx0YnJvYWRjYXN0KG1zZywgdHJhbnNmZXIpIHtcblx0XHRcdGZvciAoY29uc3QgdHJhbnNwb3J0IG9mIHRoaXMuX2NoYW5uZWxzLnZhbHVlcygpKSB0cmFuc3BvcnQuc2VuZChtc2csIHRyYW5zZmVyKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBSZXF1ZXN0IG9uIHNwZWNpZmljIGNoYW5uZWxcblx0XHQqL1xuXHRcdHJlcXVlc3QoY2hhbm5lbE5hbWUsIG1zZykge1xuXHRcdFx0Y29uc3QgY2hhbm5lbCA9IHRoaXMuX2NoYW5uZWxzLmdldChjaGFubmVsTmFtZSk7XG5cdFx0XHRpZiAoIWNoYW5uZWwpIHJldHVybiBQcm9taXNlLnJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKGBDaGFubmVsICR7Y2hhbm5lbE5hbWV9IG5vdCBmb3VuZGApKTtcblx0XHRcdHJldHVybiBjaGFubmVsLnJlcXVlc3QobXNnKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBTdWJzY3JpYmUgdG8gYWxsIGNoYW5uZWxzXG5cdFx0Ki9cblx0XHRzdWJzY3JpYmUob2JzZXJ2ZXIpIHtcblx0XHRcdGNvbnN0IG9icyA9IHR5cGVvZiBvYnNlcnZlciA9PT0gXCJmdW5jdGlvblwiID8geyBuZXh0OiBvYnNlcnZlciB9IDogb2JzZXJ2ZXI7XG5cdFx0XHR0aGlzLl9zdWJzLmFkZChvYnMpO1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0Y2xvc2VkOiBmYWxzZSxcblx0XHRcdFx0dW5zdWJzY3JpYmU6ICgpID0+IHtcblx0XHRcdFx0XHR0aGlzLl9zdWJzLmRlbGV0ZShvYnMpO1xuXHRcdFx0XHR9XG5cdFx0XHR9O1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFJlbW92ZSBjaGFubmVsXG5cdFx0Ki9cblx0XHRyZW1vdmUoY2hhbm5lbE5hbWUpIHtcblx0XHRcdGNvbnN0IGNoYW5uZWwgPSB0aGlzLl9jaGFubmVscy5nZXQoY2hhbm5lbE5hbWUpO1xuXHRcdFx0aWYgKGNoYW5uZWwpIHtcblx0XHRcdFx0Y2hhbm5lbC5jbG9zZSgpO1xuXHRcdFx0XHR0aGlzLl9jaGFubmVscy5kZWxldGUoY2hhbm5lbE5hbWUpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHQvKipcblx0XHQqIENsb3NlIGFsbCBjaGFubmVsc1xuXHRcdCovXG5cdFx0Y2xvc2UoKSB7XG5cdFx0XHR0aGlzLl9zdWJzLmZvckVhY2goKHMpID0+IHMuY29tcGxldGU/LigpKTtcblx0XHRcdHRoaXMuX3N1YnMuY2xlYXIoKTtcblx0XHRcdGZvciAoY29uc3QgY2hhbm5lbCBvZiB0aGlzLl9jaGFubmVscy52YWx1ZXMoKSkgY2hhbm5lbC5jbG9zZSgpO1xuXHRcdFx0dGhpcy5fY2hhbm5lbHMuY2xlYXIoKTtcblx0XHR9XG5cdFx0Z2V0IGNoYW5uZWxOYW1lcygpIHtcblx0XHRcdHJldHVybiBBcnJheS5mcm9tKHRoaXMuX2NoYW5uZWxzLmtleXMoKSk7XG5cdFx0fVxuXHRcdGdldCBzaXplKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NoYW5uZWxzLnNpemU7XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBDb25uZWN0IHRvIHdpbmRvdy9pZnJhbWUgdmlhIE1lc3NhZ2VDaGFubmVsXG5cdCovXG5cdHZhciBXaW5kb3dQb3J0Q29ubmVjdG9yID0gY2xhc3Mge1xuXHRcdF90YXJnZXQ7XG5cdFx0X2NoYW5uZWxOYW1lO1xuXHRcdF9jb25maWc7XG5cdFx0X3RyYW5zcG9ydCA9IG51bGw7XG5cdFx0X3N0YXRlID0gbmV3IENoYW5uZWxTdWJqZWN0KCk7XG5cdFx0X2hhbmRzaGFrZUNvbXBsZXRlID0gZmFsc2U7XG5cdFx0Y29uc3RydWN0b3IoX3RhcmdldCwgX2NoYW5uZWxOYW1lLCBfY29uZmlnID0ge30pIHtcblx0XHRcdHRoaXMuX3RhcmdldCA9IF90YXJnZXQ7XG5cdFx0XHR0aGlzLl9jaGFubmVsTmFtZSA9IF9jaGFubmVsTmFtZTtcblx0XHRcdHRoaXMuX2NvbmZpZyA9IF9jb25maWc7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogSW5pdGlhdGUgY29ubmVjdGlvbiB0byB0YXJnZXQgd2luZG93XG5cdFx0Ki9cblx0XHRhc3luYyBjb25uZWN0KCkge1xuXHRcdFx0aWYgKHRoaXMuX3RyYW5zcG9ydCAmJiB0aGlzLl9oYW5kc2hha2VDb21wbGV0ZSkgcmV0dXJuIHRoaXMuX3RyYW5zcG9ydDtcblx0XHRcdHRoaXMuX3N0YXRlLm5leHQoXCJjb25uZWN0aW5nXCIpO1xuXHRcdFx0Y29uc3QgeyBsb2NhbCwgcmVtb3RlIH0gPSBjcmVhdGVDaGFubmVsUGFpcih0aGlzLl9jaGFubmVsTmFtZSwgdGhpcy5fY29uZmlnKTtcblx0XHRcdHRoaXMuX3RhcmdldC5wb3N0TWVzc2FnZSh7XG5cdFx0XHRcdHR5cGU6IFwicG9ydC1jb25uZWN0XCIsXG5cdFx0XHRcdGNoYW5uZWxOYW1lOiB0aGlzLl9jaGFubmVsTmFtZSxcblx0XHRcdFx0cG9ydElkOiBsb2NhbC5wb3J0SWRcblx0XHRcdH0sIHRoaXMuX2NvbmZpZy50YXJnZXRPcmlnaW4gPz8gXCIqXCIsIFtyZW1vdGVdKTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHRpbWVvdXQgPSBzZXRUaW1lb3V0KCgpID0+IHtcblx0XHRcdFx0XHRyZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkhhbmRzaGFrZSB0aW1lb3V0XCIpKTtcblx0XHRcdFx0XHR0aGlzLl9zdGF0ZS5uZXh0KFwiZXJyb3JcIik7XG5cdFx0XHRcdH0sIHRoaXMuX2NvbmZpZy5oYW5kc2hha2VUaW1lb3V0ID8/IDFlNCk7XG5cdFx0XHRcdGNvbnN0IHN1YiA9IGxvY2FsLnN1YnNjcmliZSh7IG5leHQ6IChtc2cpID0+IHtcblx0XHRcdFx0XHRpZiAobXNnLnR5cGUgPT09IFwic2lnbmFsXCIgJiYgbXNnLnBheWxvYWQ/LmFjdGlvbiA9PT0gXCJoYW5kc2hha2UtYWNrXCIpIHtcblx0XHRcdFx0XHRcdGNsZWFyVGltZW91dCh0aW1lb3V0KTtcblx0XHRcdFx0XHRcdHRoaXMuX2hhbmRzaGFrZUNvbXBsZXRlID0gdHJ1ZTtcblx0XHRcdFx0XHRcdHRoaXMuX3RyYW5zcG9ydCA9IGxvY2FsO1xuXHRcdFx0XHRcdFx0dGhpcy5fc3RhdGUubmV4dChcImNvbm5lY3RlZFwiKTtcblx0XHRcdFx0XHRcdHN1Yi51bnN1YnNjcmliZSgpO1xuXHRcdFx0XHRcdFx0cmVzb2x2ZShsb2NhbCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9IH0pO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogTGlzdGVuIGZvciBpbmNvbWluZyBjb25uZWN0aW9ucyAodGFyZ2V0IHNpZGUpXG5cdFx0Ki9cblx0XHRzdGF0aWMgbGlzdGVuKGNoYW5uZWxOYW1lLCBoYW5kbGVyLCBjb25maWcpIHtcblx0XHRcdGNvbnN0IG1zZ0hhbmRsZXIgPSAoZSkgPT4ge1xuXHRcdFx0XHRpZiAoZS5kYXRhPy50eXBlICE9PSBcInBvcnQtY29ubmVjdFwiIHx8IGUuZGF0YT8uY2hhbm5lbE5hbWUgIT09IGNoYW5uZWxOYW1lKSByZXR1cm47XG5cdFx0XHRcdGlmICghZS5wb3J0c1swXSkgcmV0dXJuO1xuXHRcdFx0XHRjb25zdCB0cmFuc3BvcnQgPSBuZXcgUG9ydFRyYW5zcG9ydChlLnBvcnRzWzBdLCBjaGFubmVsTmFtZSwgY29uZmlnKTtcblx0XHRcdFx0dHJhbnNwb3J0LnNlbmQoe1xuXHRcdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0XHRjaGFubmVsOiBjaGFubmVsTmFtZSxcblx0XHRcdFx0XHRzZW5kZXI6IHRyYW5zcG9ydC5wb3J0SWQsXG5cdFx0XHRcdFx0dHlwZTogXCJzaWduYWxcIixcblx0XHRcdFx0XHRwYXlsb2FkOiB7IGFjdGlvbjogXCJoYW5kc2hha2UtYWNrXCIgfVxuXHRcdFx0XHR9KTtcblx0XHRcdFx0aGFuZGxlcih0cmFuc3BvcnQpO1xuXHRcdFx0fTtcblx0XHRcdGdsb2JhbFRoaXMuYWRkRXZlbnRMaXN0ZW5lcihcIm1lc3NhZ2VcIiwgbXNnSGFuZGxlcik7XG5cdFx0XHRyZXR1cm4gKCkgPT4gZ2xvYmFsVGhpcy5yZW1vdmVFdmVudExpc3RlbmVyKFwibWVzc2FnZVwiLCBtc2dIYW5kbGVyKTtcblx0XHR9XG5cdFx0ZGlzY29ubmVjdCgpIHtcblx0XHRcdHRoaXMuX3RyYW5zcG9ydD8uY2xvc2UoKTtcblx0XHRcdHRoaXMuX3RyYW5zcG9ydCA9IG51bGw7XG5cdFx0XHR0aGlzLl9oYW5kc2hha2VDb21wbGV0ZSA9IGZhbHNlO1xuXHRcdFx0dGhpcy5fc3RhdGUubmV4dChcImRpc2Nvbm5lY3RlZFwiKTtcblx0XHR9XG5cdFx0Z2V0IGlzQ29ubmVjdGVkKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2hhbmRzaGFrZUNvbXBsZXRlO1xuXHRcdH1cblx0XHRnZXQgc3RhdGUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fc3RhdGU7XG5cdFx0fVxuXHRcdGdldCB0cmFuc3BvcnQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fdHJhbnNwb3J0O1xuXHRcdH1cblx0fTtcblx0LyoqXG5cdCogQ3JlYXRlIHByb3h5IGZvciByZW1vdGUgb2JqZWN0IG92ZXIgUG9ydFRyYW5zcG9ydFxuXHQqXG5cdCogVXNlcyB1bmlmaWVkIFByb3h5IG1vZHVsZSBmb3IgY29uc2lzdGVudCBiZWhhdmlvci5cblx0Ki9cblx0ZnVuY3Rpb24gY3JlYXRlUG9ydFByb3h5KHRyYW5zcG9ydCwgdGFyZ2V0UGF0aCA9IFtdKSB7XG5cdFx0cmV0dXJuIGNyZWF0ZVNlbmRlclByb3h5KHtcblx0XHRcdHJlcXVlc3Q6IChtc2cpID0+IHRyYW5zcG9ydC5yZXF1ZXN0KG1zZyksXG5cdFx0XHRjaGFubmVsTmFtZTogdHJhbnNwb3J0LmNoYW5uZWxOYW1lLFxuXHRcdFx0c2VuZGVySWQ6IHRyYW5zcG9ydC5wb3J0SWRcblx0XHR9LCB0YXJnZXRQYXRoKTtcblx0fVxuXHQvKipcblx0KiBFeHBvc2Ugb2JqZWN0IG1ldGhvZHMgb3ZlciBQb3J0VHJhbnNwb3J0XG5cdCpcblx0KiBVc2VzIHVuaWZpZWQgUHJveHkgbW9kdWxlJ3MgZXhwb3NlIGhhbmRsZXIuXG5cdCovXG5cdGZ1bmN0aW9uIGV4cG9zZU92ZXJQb3J0KHRyYW5zcG9ydCwgdGFyZ2V0KSB7XG5cdFx0Y29uc3QgaGFuZGxlciA9IGNyZWF0ZUV4cG9zZUhhbmRsZXIodGFyZ2V0KTtcblx0XHRyZXR1cm4gdHJhbnNwb3J0LnN1YnNjcmliZSh7IG5leHQ6IGFzeW5jIChtc2cpID0+IHtcblx0XHRcdGlmIChtc2cudHlwZSAhPT0gXCJyZXF1ZXN0XCIgfHwgIW1zZy5wYXlsb2FkPy5wYXRoKSByZXR1cm47XG5cdFx0XHRjb25zdCB7IGFjdGlvbiwgcGF0aCwgYXJncyB9ID0gbXNnLnBheWxvYWQ7XG5cdFx0XHRsZXQgcmVzdWx0O1xuXHRcdFx0bGV0IGVycm9yO1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0cmVzdWx0ID0gYXdhaXQgaGFuZGxlcihhY3Rpb24sIHBhdGgsIGFyZ3MgPz8gW10pO1xuXHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRlcnJvciA9IGUgaW5zdGFuY2VvZiBFcnJvciA/IGUubWVzc2FnZSA6IFN0cmluZyhlKTtcblx0XHRcdH1cblx0XHRcdHRyYW5zcG9ydC5zZW5kKHtcblx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHRjaGFubmVsOiBtc2cuc2VuZGVyLFxuXHRcdFx0XHRzZW5kZXI6IHRyYW5zcG9ydC5wb3J0SWQsXG5cdFx0XHRcdHR5cGU6IFwicmVzcG9uc2VcIixcblx0XHRcdFx0cmVxSWQ6IG1zZy5yZXFJZCxcblx0XHRcdFx0cGF5bG9hZDogZXJyb3IgPyB7IGVycm9yIH0gOiB7IHJlc3VsdCB9XG5cdFx0XHR9KTtcblx0XHR9IH0pO1xuXHR9XG5cdGNvbnN0IFBvcnRUcmFuc3BvcnRGYWN0b3J5ID0ge1xuXHRcdGNyZWF0ZTogKHBvcnQsIG5hbWUsIGNvbmZpZykgPT4gbmV3IFBvcnRUcmFuc3BvcnQocG9ydCwgbmFtZSwgY29uZmlnKSxcblx0XHRjcmVhdGVQYWlyOiAobmFtZSwgY29uZmlnKSA9PiBjcmVhdGVDaGFubmVsUGFpcihuYW1lLCBjb25maWcpLFxuXHRcdGNyZWF0ZVBvb2w6IChjb25maWcpID0+IG5ldyBQb3J0UG9vbChjb25maWcpLFxuXHRcdGNyZWF0ZVdpbmRvd0Nvbm5lY3RvcjogKHRhcmdldCwgbmFtZSwgY29uZmlnKSA9PiBuZXcgV2luZG93UG9ydENvbm5lY3Rvcih0YXJnZXQsIG5hbWUsIGNvbmZpZyksXG5cdFx0bGlzdGVuOiBXaW5kb3dQb3J0Q29ubmVjdG9yLmxpc3Rlbixcblx0XHRjcmVhdGVQcm94eTogY3JlYXRlUG9ydFByb3h5LFxuXHRcdGV4cG9zZTogZXhwb3NlT3ZlclBvcnRcblx0fTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9zdG9yYWdlL1F1ZXVlZC50c1xuLyoqXG5cdCogU2ltcGxpZmllZCB3b3JrZXIgcmVnaXN0cmF0aW9uIGZvciBjb21tb24gcGF0dGVybnNcblx0Ki9cblx0Y29uc3QgcmVnaXN0ZXJXb3JrZXJBUEkgPSAoYXBpLCBjaGFubmVsTmFtZSA9IFwid29ya2VyXCIpID0+IHtcblx0XHRjb25zdCBjaGFubmVsSGFuZGxlciA9IGluaXRDaGFubmVsSGFuZGxlcihjaGFubmVsTmFtZSA/PyBcIndvcmtlclwiKTtcblx0XHRPYmplY3Qua2V5cyhhcGkpLmZvckVhY2goKG1ldGhvZE5hbWUpID0+IHtcblx0XHRcdGlmICh0eXBlb2YgYXBpW21ldGhvZE5hbWVdID09PSBcImZ1bmN0aW9uXCIpIHt9XG5cdFx0fSk7XG5cdFx0cmV0dXJuIGNoYW5uZWxIYW5kbGVyO1xuXHR9O1xuXG4vLyBzcmMvdXRpbHMvb3Bmcy9PUEZTLndvcmtlci50c1xuXHR2YXIgT1BGU193b3JrZXJfZXhwb3J0cyA9IC8qIEBfX1BVUkVfXyAqLyBfX2V4cG9ydEFsbCh7XG5cdFx0Z2V0RGlySGFuZGxlOiAoKSA9PiBnZXREaXJIYW5kbGUsXG5cdFx0Z2V0RmlsZVN5c3RlbVJvb3Q6ICgpID0+IGdldEZpbGVTeXN0ZW1Sb290LFxuXHRcdGhhbmRsZXJzOiAoKSA9PiBoYW5kbGVycyxcblx0XHRub3JtYWxpemVQYXRoOiAoKSA9PiBub3JtYWxpemVQYXRoLFxuXHRcdHJlc29sdmVGaWxlU3lzdGVtSGFuZGxlOiAoKSA9PiByZXNvbHZlRmlsZVN5c3RlbUhhbmRsZVxuXHR9KTtcblx0dmFyIG1hcHBlZFJvb3RzLCBhY3RpdmVPYnNlcnZlcnMsIGdldEZpbGVTeXN0ZW1Sb290LCBub3JtYWxpemVQYXRoLCByZXNvbHZlRmlsZVN5c3RlbUhhbmRsZSwgZ2V0RGlySGFuZGxlLCBoYW5kbGVycywgU1dfQlJJREdFX0NIQU5ORUxfTkFNRSwgc3dCcmlkZ2VDaGFubmVsO1xuXHR2YXIgaW5pdF9PUEZTX3dvcmtlciA9IF9fZXNtTWluKCgoKSA9PiB7XG5cdFx0bWFwcGVkUm9vdHMgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdGFjdGl2ZU9ic2VydmVycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0Z2V0RmlsZVN5c3RlbVJvb3QgPSBhc3luYyAoaWQgPSBcIlwiKSA9PiB7XG5cdFx0XHRpZiAoaWQgJiYgbWFwcGVkUm9vdHMuaGFzKGlkKSkgcmV0dXJuIG1hcHBlZFJvb3RzLmdldChpZCk7XG5cdFx0XHRyZXR1cm4gYXdhaXQgbmF2aWdhdG9yLnN0b3JhZ2UuZ2V0RGlyZWN0b3J5KCk7XG5cdFx0fTtcblx0XHRub3JtYWxpemVQYXRoID0gKHBhdGgpID0+IHtcblx0XHRcdHJldHVybiBwYXRoPy50cmltPy4oKT8ucmVwbGFjZSgvXFwvKy9nLCBcIi9cIikgfHwgXCIvXCI7XG5cdFx0fTtcblx0XHRyZXNvbHZlRmlsZVN5c3RlbUhhbmRsZSA9IGFzeW5jIChyb290LCBwYXRoLCBjcmVhdGUgPSBmYWxzZSkgPT4ge1xuXHRcdFx0Y29uc3QgcGFydHMgPSBub3JtYWxpemVQYXRoKHBhdGgpLnNwbGl0KFwiL1wiKS5maWx0ZXIoKHApID0+IHAgJiYgcCAhPT0gXCIuXCIpO1xuXHRcdFx0bGV0IGN1cnJlbnQgPSByb290O1xuXHRcdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBwYXJ0cy5sZW5ndGg7IGkrKykge1xuXHRcdFx0XHRjb25zdCBwYXJ0ID0gcGFydHNbaV07XG5cdFx0XHRcdGlmIChpID09PSBwYXJ0cy5sZW5ndGggLSAxKSB0cnkge1xuXHRcdFx0XHRcdHJldHVybiBhd2FpdCBjdXJyZW50LmdldERpcmVjdG9yeUhhbmRsZShwYXJ0LCB7IGNyZWF0ZSB9KTtcblx0XHRcdFx0fSBjYXRjaCB7XG5cdFx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRcdHJldHVybiBhd2FpdCBjdXJyZW50LmdldEZpbGVIYW5kbGUocGFydCwgeyBjcmVhdGUgfSk7XG5cdFx0XHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRcdFx0aWYgKGNyZWF0ZSkgdGhyb3cgZTtcblx0XHRcdFx0XHRcdHJldHVybiBudWxsO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRlbHNlIGN1cnJlbnQgPSBhd2FpdCBjdXJyZW50LmdldERpcmVjdG9yeUhhbmRsZShwYXJ0LCB7IGNyZWF0ZSB9KTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBjdXJyZW50O1xuXHRcdH07XG5cdFx0Z2V0RGlySGFuZGxlID0gYXN5bmMgKHJvb3QsIHBhdGgsIGNyZWF0ZSkgPT4ge1xuXHRcdFx0Y29uc3QgcGFydHMgPSBub3JtYWxpemVQYXRoKHBhdGgpLnNwbGl0KFwiL1wiKS5maWx0ZXIoKHApID0+IHApO1xuXHRcdFx0bGV0IGN1cnJlbnQgPSByb290O1xuXHRcdFx0Zm9yIChjb25zdCBwYXJ0IG9mIHBhcnRzKSBjdXJyZW50ID0gYXdhaXQgY3VycmVudC5nZXREaXJlY3RvcnlIYW5kbGUocGFydCwgeyBjcmVhdGUgfSk7XG5cdFx0XHRyZXR1cm4gY3VycmVudDtcblx0XHR9O1xuXHRcdGhhbmRsZXJzID0ge1xuXHRcdFx0bW91bnQ6IGFzeW5jICh7IGlkLCBoYW5kbGUgfSkgPT4ge1xuXHRcdFx0XHRtYXBwZWRSb290cy5zZXQoaWQsIGhhbmRsZSk7XG5cdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0fSxcblx0XHRcdHVubW91bnQ6IGFzeW5jICh7IGlkIH0pID0+IHtcblx0XHRcdFx0bWFwcGVkUm9vdHMuZGVsZXRlKGlkKTtcblx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHR9LFxuXHRcdFx0cmVhZERpcmVjdG9yeTogYXN5bmMgKHsgcm9vdElkLCBwYXRoLCBjcmVhdGUgfSkgPT4ge1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdGNvbnN0IHJvb3QgPSBhd2FpdCBnZXRGaWxlU3lzdGVtUm9vdChyb290SWQpO1xuXHRcdFx0XHRcdGNvbnN0IGhhbmRsZSA9IGF3YWl0IGdldERpckhhbmRsZShyb290LCBwYXRoLCBjcmVhdGUpO1xuXHRcdFx0XHRcdGNvbnN0IGVudHJpZXMgPSBbXTtcblx0XHRcdFx0XHRmb3IgYXdhaXQgKGNvbnN0IFtuYW1lLCBlbnRyeV0gb2YgaGFuZGxlLmVudHJpZXMoKSkgZW50cmllcy5wdXNoKFtuYW1lLCBlbnRyeV0pO1xuXHRcdFx0XHRcdHJldHVybiBlbnRyaWVzO1xuXHRcdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdFx0Y29uc29sZS53YXJuKFwiV29ya2VyIHJlYWREaXJlY3RvcnkgZXJyb3I6XCIsIGUpO1xuXHRcdFx0XHRcdHJldHVybiBbXTtcblx0XHRcdFx0fVxuXHRcdFx0fSxcblx0XHRcdHJlYWRGaWxlOiBhc3luYyAoeyByb290SWQsIHBhdGgsIHR5cGUgfSkgPT4ge1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdGNvbnN0IHJvb3QgPSBhd2FpdCBnZXRGaWxlU3lzdGVtUm9vdChyb290SWQpO1xuXHRcdFx0XHRcdGNvbnN0IHBhcnRzID0gbm9ybWFsaXplUGF0aChwYXRoKS5zcGxpdChcIi9cIikuZmlsdGVyKChwKSA9PiBwKTtcblx0XHRcdFx0XHRjb25zdCBmaWxlbmFtZSA9IHBhcnRzLnBvcCgpO1xuXHRcdFx0XHRcdGNvbnN0IGRpclBhdGggPSBwYXJ0cy5qb2luKFwiL1wiKTtcblx0XHRcdFx0XHRjb25zdCBmaWxlID0gYXdhaXQgKGF3YWl0IChhd2FpdCBnZXREaXJIYW5kbGUocm9vdCwgZGlyUGF0aCwgZmFsc2UpKS5nZXRGaWxlSGFuZGxlKGZpbGVuYW1lLCB7IGNyZWF0ZTogZmFsc2UgfSkpLmdldEZpbGUoKTtcblx0XHRcdFx0XHRpZiAodHlwZSA9PT0gXCJ0ZXh0XCIpIHJldHVybiBhd2FpdCBmaWxlLnRleHQoKTtcblx0XHRcdFx0XHRpZiAodHlwZSA9PT0gXCJhcnJheUJ1ZmZlclwiKSByZXR1cm4gYXdhaXQgZmlsZS5hcnJheUJ1ZmZlcigpO1xuXHRcdFx0XHRcdGlmICh0eXBlID09PSBcImJsb2JcIikgcmV0dXJuIGZpbGU7XG5cdFx0XHRcdFx0cmV0dXJuIGZpbGU7XG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHRjb25zb2xlLndhcm4oXCJXb3JrZXIgcmVhZEZpbGUgZXJyb3I6XCIsIGUpO1xuXHRcdFx0XHRcdHJldHVybiBudWxsO1xuXHRcdFx0XHR9XG5cdFx0XHR9LFxuXHRcdFx0d3JpdGVGaWxlOiBhc3luYyAoeyByb290SWQsIHBhdGgsIGRhdGEgfSkgPT4ge1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdGNvbnN0IHJvb3QgPSBhd2FpdCBnZXRGaWxlU3lzdGVtUm9vdChyb290SWQpO1xuXHRcdFx0XHRcdGNvbnN0IHBhcnRzID0gbm9ybWFsaXplUGF0aChwYXRoKS5zcGxpdChcIi9cIikuZmlsdGVyKChwKSA9PiBwKTtcblx0XHRcdFx0XHRjb25zdCBmaWxlbmFtZSA9IHBhcnRzLnBvcCgpO1xuXHRcdFx0XHRcdGNvbnN0IGRpclBhdGggPSBwYXJ0cy5qb2luKFwiL1wiKTtcblx0XHRcdFx0XHRjb25zdCB3cml0YWJsZSA9IGF3YWl0IChhd2FpdCAoYXdhaXQgZ2V0RGlySGFuZGxlKHJvb3QsIGRpclBhdGgsIHRydWUpKS5nZXRGaWxlSGFuZGxlKGZpbGVuYW1lLCB7IGNyZWF0ZTogdHJ1ZSB9KSkuY3JlYXRlV3JpdGFibGUoKTtcblx0XHRcdFx0XHRhd2FpdCB3cml0YWJsZS53cml0ZShkYXRhKTtcblx0XHRcdFx0XHRhd2FpdCB3cml0YWJsZS5jbG9zZSgpO1xuXHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdFx0Y29uc29sZS53YXJuKFwiV29ya2VyIHdyaXRlRmlsZSBlcnJvcjpcIiwgZSk7XG5cdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHR9XG5cdFx0XHR9LFxuXHRcdFx0cmVtb3ZlOiBhc3luYyAoeyByb290SWQsIHBhdGgsIHJlY3Vyc2l2ZSB9KSA9PiB7XG5cdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0Y29uc3Qgcm9vdCA9IGF3YWl0IGdldEZpbGVTeXN0ZW1Sb290KHJvb3RJZCk7XG5cdFx0XHRcdFx0Y29uc3QgcGFydHMgPSBub3JtYWxpemVQYXRoKHBhdGgpLnNwbGl0KFwiL1wiKS5maWx0ZXIoKHApID0+IHApO1xuXHRcdFx0XHRcdGNvbnN0IG5hbWUgPSBwYXJ0cy5wb3AoKTtcblx0XHRcdFx0XHRjb25zdCBkaXJQYXRoID0gcGFydHMuam9pbihcIi9cIik7XG5cdFx0XHRcdFx0YXdhaXQgKGF3YWl0IGdldERpckhhbmRsZShyb290LCBkaXJQYXRoLCBmYWxzZSkpLnJlbW92ZUVudHJ5KG5hbWUsIHsgcmVjdXJzaXZlIH0pO1xuXHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHR9XG5cdFx0XHR9LFxuXHRcdFx0b2JzZXJ2ZTogYXN5bmMgKHsgcm9vdElkLCBwYXRoLCBpZCB9KSA9PiB7XG5cdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0aWYgKGFjdGl2ZU9ic2VydmVycy5oYXMoaWQpKSByZXR1cm4gdHJ1ZTtcblx0XHRcdFx0XHRjb25zdCByb290ID0gYXdhaXQgZ2V0RmlsZVN5c3RlbVJvb3Qocm9vdElkKTtcblx0XHRcdFx0XHRjb25zdCBoYW5kbGUgPSBhd2FpdCBnZXREaXJIYW5kbGUocm9vdCwgcGF0aCwgZmFsc2UpO1xuXHRcdFx0XHRcdGlmICh0eXBlb2YgRmlsZVN5c3RlbU9ic2VydmVyICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0XHRcdFx0XHRjb25zdCBvYnNlcnZlciA9IG5ldyBGaWxlU3lzdGVtT2JzZXJ2ZXIoKHJlY29yZHMpID0+IHtcblx0XHRcdFx0XHRcdFx0Y29uc3QgY2hhbmdlcyA9IHJlY29yZHMubWFwKChyKSA9PiB7XG5cdFx0XHRcdFx0XHRcdFx0Y29uc3QgbmFtZSA9IHIuY2hhbmdlZEhhbmRsZT8ubmFtZSB8fCByLnJlbGF0aXZlUGF0aENvbXBvbmVudHM/LmF0KC0xKTtcblx0XHRcdFx0XHRcdFx0XHRyZXR1cm4ge1xuXHRcdFx0XHRcdFx0XHRcdFx0dHlwZTogci50eXBlLFxuXHRcdFx0XHRcdFx0XHRcdFx0bmFtZSxcblx0XHRcdFx0XHRcdFx0XHRcdGtpbmQ6IHIuY2hhbmdlZEhhbmRsZT8ua2luZCB8fCAobmFtZT8uaW5jbHVkZXMoXCIuXCIpID8gXCJmaWxlXCIgOiBcImRpcmVjdG9yeVwiKSxcblx0XHRcdFx0XHRcdFx0XHRcdGhhbmRsZTogci5jaGFuZ2VkSGFuZGxlLFxuXHRcdFx0XHRcdFx0XHRcdFx0cGF0aDogci5yZWxhdGl2ZVBhdGhDb21wb25lbnRzLmpvaW4oXCIvXCIpXG5cdFx0XHRcdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0XHRcdHNlbGYucG9zdE1lc3NhZ2Uoe1xuXHRcdFx0XHRcdFx0XHRcdHR5cGU6IFwib2JzZXJ2YXRpb25cIixcblx0XHRcdFx0XHRcdFx0XHRpZCxcblx0XHRcdFx0XHRcdFx0XHRjaGFuZ2VzXG5cdFx0XHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0XHRvYnNlcnZlci5vYnNlcnZlKGhhbmRsZSk7XG5cdFx0XHRcdFx0XHRhY3RpdmVPYnNlcnZlcnMuc2V0KGlkLCBvYnNlcnZlcik7XG5cdFx0XHRcdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHR9XG5cdFx0XHR9LFxuXHRcdFx0dW5vYnNlcnZlOiBhc3luYyAoeyBpZCB9KSA9PiB7XG5cdFx0XHRcdGNvbnN0IG9ic2VydmVyID0gYWN0aXZlT2JzZXJ2ZXJzLmdldChpZCk7XG5cdFx0XHRcdGlmIChvYnNlcnZlcikge1xuXHRcdFx0XHRcdG9ic2VydmVyLmRpc2Nvbm5lY3QoKTtcblx0XHRcdFx0XHRhY3RpdmVPYnNlcnZlcnMuZGVsZXRlKGlkKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHRcdH0sXG5cdFx0XHRjb3B5OiBhc3luYyAoeyBmcm9tLCB0byB9KSA9PiB7XG5cdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0Y29uc3QgY29weVJlY3Vyc2l2ZSA9IGFzeW5jIChzb3VyY2UsIGRlc3QpID0+IHtcblx0XHRcdFx0XHRcdGlmIChzb3VyY2Uua2luZCA9PT0gXCJkaXJlY3RvcnlcIikgZm9yIGF3YWl0IChjb25zdCBbbmFtZSwgZW50cnldIG9mIHNvdXJjZS5lbnRyaWVzKCkpIGlmIChlbnRyeS5raW5kID09PSBcImRpcmVjdG9yeVwiKSB7XG5cdFx0XHRcdFx0XHRcdGNvbnN0IG5ld0Rlc3QgPSBhd2FpdCBkZXN0LmdldERpcmVjdG9yeUhhbmRsZShuYW1lLCB7IGNyZWF0ZTogdHJ1ZSB9KTtcblx0XHRcdFx0XHRcdFx0YXdhaXQgY29weVJlY3Vyc2l2ZShlbnRyeSwgbmV3RGVzdCk7XG5cdFx0XHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdFx0XHRjb25zdCBmaWxlID0gYXdhaXQgZW50cnkuZ2V0RmlsZSgpO1xuXHRcdFx0XHRcdFx0XHRjb25zdCB3cml0YWJsZSA9IGF3YWl0IChhd2FpdCBkZXN0LmdldEZpbGVIYW5kbGUobmFtZSwgeyBjcmVhdGU6IHRydWUgfSkpLmNyZWF0ZVdyaXRhYmxlKCk7XG5cdFx0XHRcdFx0XHRcdGF3YWl0IHdyaXRhYmxlLndyaXRlKGZpbGUpO1xuXHRcdFx0XHRcdFx0XHRhd2FpdCB3cml0YWJsZS5jbG9zZSgpO1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0ZWxzZSB7XG5cdFx0XHRcdFx0XHRcdGNvbnN0IGZpbGUgPSBhd2FpdCBzb3VyY2UuZ2V0RmlsZSgpO1xuXHRcdFx0XHRcdFx0XHRjb25zdCB3cml0YWJsZSA9IGF3YWl0IGRlc3QuY3JlYXRlV3JpdGFibGUoKTtcblx0XHRcdFx0XHRcdFx0YXdhaXQgd3JpdGFibGUud3JpdGUoZmlsZSk7XG5cdFx0XHRcdFx0XHRcdGF3YWl0IHdyaXRhYmxlLmNsb3NlKCk7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRhd2FpdCBjb3B5UmVjdXJzaXZlKGZyb20sIHRvKTtcblx0XHRcdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRcdGNvbnNvbGUud2FybihcIldvcmtlciBjb3B5IGVycm9yOlwiLCBlKTtcblx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9O1xuXHRcdFNXX0JSSURHRV9DSEFOTkVMX05BTUUgPSBcIm9wZnMtc3ctYnJpZGdlLXYxXCI7XG5cdFx0c3dCcmlkZ2VDaGFubmVsID0gbnVsbDtcblx0XHR0cnkge1xuXHRcdFx0aWYgKHR5cGVvZiBCcm9hZGNhc3RDaGFubmVsICE9PSBcInVuZGVmaW5lZFwiKSB7XG5cdFx0XHRcdHN3QnJpZGdlQ2hhbm5lbCA9IG5ldyBCcm9hZGNhc3RDaGFubmVsKFNXX0JSSURHRV9DSEFOTkVMX05BTUUpO1xuXHRcdFx0XHRzd0JyaWRnZUNoYW5uZWwub25tZXNzYWdlID0gYXN5bmMgKGV2ZW50KSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgZGF0YSA9IGV2ZW50Py5kYXRhIHx8IHt9O1xuXHRcdFx0XHRcdGlmICghZGF0YSB8fCB0eXBlb2YgZGF0YSAhPT0gXCJvYmplY3RcIikgcmV0dXJuO1xuXHRcdFx0XHRcdGlmIChkYXRhPy50eXBlICE9PSBcIm9wZnMtc3ctcmVxdWVzdFwiKSByZXR1cm47XG5cdFx0XHRcdFx0Y29uc3QgcmVxdWVzdElkID0gU3RyaW5nKGRhdGE/LnJlcXVlc3RJZCB8fCBcIlwiKTtcblx0XHRcdFx0XHRjb25zdCBhY3Rpb24gPSBTdHJpbmcoZGF0YT8uYWN0aW9uIHx8IFwiXCIpO1xuXHRcdFx0XHRcdGNvbnN0IHBheWxvYWQgPSBkYXRhPy5wYXlsb2FkO1xuXHRcdFx0XHRcdGlmICghcmVxdWVzdElkIHx8ICFhY3Rpb24pIHJldHVybjtcblx0XHRcdFx0XHRjb25zdCBoYW5kbGVyID0gaGFuZGxlcnNbYWN0aW9uXTtcblx0XHRcdFx0XHRpZiAoIWhhbmRsZXIpIHtcblx0XHRcdFx0XHRcdHN3QnJpZGdlQ2hhbm5lbD8ucG9zdE1lc3NhZ2U/Lih7XG5cdFx0XHRcdFx0XHRcdHR5cGU6IFwib3Bmcy1zdy1yZXNwb25zZVwiLFxuXHRcdFx0XHRcdFx0XHRyZXF1ZXN0SWQsXG5cdFx0XHRcdFx0XHRcdG9rOiBmYWxzZSxcblx0XHRcdFx0XHRcdFx0ZXJyb3I6IGBVbmtub3duIG9wZXJhdGlvbiB0eXBlOiAke2FjdGlvbn1gXG5cdFx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRcdGNvbnN0IHJlc3VsdCA9IGF3YWl0IGhhbmRsZXIocGF5bG9hZCk7XG5cdFx0XHRcdFx0XHRzd0JyaWRnZUNoYW5uZWw/LnBvc3RNZXNzYWdlPy4oe1xuXHRcdFx0XHRcdFx0XHR0eXBlOiBcIm9wZnMtc3ctcmVzcG9uc2VcIixcblx0XHRcdFx0XHRcdFx0cmVxdWVzdElkLFxuXHRcdFx0XHRcdFx0XHRvazogdHJ1ZSxcblx0XHRcdFx0XHRcdFx0cmVzdWx0XG5cdFx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0XHRcdFx0c3dCcmlkZ2VDaGFubmVsPy5wb3N0TWVzc2FnZT8uKHtcblx0XHRcdFx0XHRcdFx0dHlwZTogXCJvcGZzLXN3LXJlc3BvbnNlXCIsXG5cdFx0XHRcdFx0XHRcdHJlcXVlc3RJZCxcblx0XHRcdFx0XHRcdFx0b2s6IGZhbHNlLFxuXHRcdFx0XHRcdFx0XHRlcnJvcjogZXJyb3I/Lm1lc3NhZ2UgfHwgU3RyaW5nKGVycm9yKVxuXHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9O1xuXHRcdFx0fVxuXHRcdH0gY2F0Y2gge1xuXHRcdFx0c3dCcmlkZ2VDaGFubmVsID0gbnVsbDtcblx0XHR9XG5cdFx0c2VsZi5hZGRFdmVudExpc3RlbmVyKFwibWVzc2FnZVwiLCBhc3luYyAoZSkgPT4ge1xuXHRcdFx0aWYgKCFlLmRhdGEgfHwgdHlwZW9mIGUuZGF0YSAhPT0gXCJvYmplY3RcIikgcmV0dXJuO1xuXHRcdFx0Y29uc3QgeyBpZCwgdHlwZSwgcGF5bG9hZCB9ID0gZS5kYXRhO1xuXHRcdFx0aWYgKGhhbmRsZXJzW3R5cGVdKSB0cnkge1xuXHRcdFx0XHRjb25zdCByZXN1bHQgPSBhd2FpdCBoYW5kbGVyc1t0eXBlXShwYXlsb2FkKTtcblx0XHRcdFx0c2VsZi5wb3N0TWVzc2FnZSh7XG5cdFx0XHRcdFx0aWQsXG5cdFx0XHRcdFx0cmVzdWx0XG5cdFx0XHRcdH0pO1xuXHRcdFx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRcdFx0c2VsZi5wb3N0TWVzc2FnZSh7XG5cdFx0XHRcdFx0aWQsXG5cdFx0XHRcdFx0ZXJyb3I6IGVycm9yPy5tZXNzYWdlIHx8IFN0cmluZyhlcnJvcilcblx0XHRcdFx0fSk7XG5cdFx0XHR9XG5cdFx0XHRlbHNlIGlmIChpZCkgc2VsZi5wb3N0TWVzc2FnZSh7XG5cdFx0XHRcdGlkLFxuXHRcdFx0XHRlcnJvcjogYFVua25vd24gb3BlcmF0aW9uIHR5cGU6ICR7dHlwZX1gXG5cdFx0XHR9KTtcblx0XHR9KTtcblx0fSkpO1xuXG4vLyBzcmMvdXRpbHMvb3Bmcy9PUEZTLnVuaWZvcm0ud29ya2VyLnRzXG5cdGluaXRfT1BGU193b3JrZXIoKTtcblx0aWYgKGhhbmRsZXJzKSByZWdpc3RlcldvcmtlckFQSShoYW5kbGVycyk7XG5cdGNvbnN0IHByb2Nlc3NNZXNzYWdlID0gYXN5bmMgKGVudmVsb3BlKSA9PiB7XG5cdFx0dHJ5IHtcblx0XHRcdGlmIChlbnZlbG9wZS50eXBlID09PSBcImJhdGNoXCIpIHtcblx0XHRcdFx0Y29uc3QgcmVzdWx0cyA9IFtdO1xuXHRcdFx0XHRmb3IgKGNvbnN0IG1zZyBvZiBlbnZlbG9wZS5wYXlsb2FkKSB7XG5cdFx0XHRcdFx0Y29uc3QgcmVzdWx0ID0gYXdhaXQgcHJvY2Vzc1NpbmdsZU1lc3NhZ2UobXNnKTtcblx0XHRcdFx0XHRyZXN1bHRzLnB1c2gocmVzdWx0KTtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gcmVzdWx0cztcblx0XHRcdH0gZWxzZSByZXR1cm4gYXdhaXQgcHJvY2Vzc1NpbmdsZU1lc3NhZ2UoZW52ZWxvcGUpO1xuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRjb25zb2xlLmVycm9yKFwiW09QRlMgV29ya2VyXSBNZXNzYWdlIHByb2Nlc3NpbmcgZXJyb3I6XCIsIGVycm9yKTtcblx0XHRcdHRocm93IGVycm9yO1xuXHRcdH1cblx0fTtcblx0Y29uc3QgcHJvY2Vzc1NpbmdsZU1lc3NhZ2UgPSBhc3luYyAoZW52ZWxvcGUpID0+IHtcblx0XHRjb25zdCBoYW5kbGVyID0gaGFuZGxlcnNbZW52ZWxvcGUudHlwZV07XG5cdFx0aWYgKCFoYW5kbGVyKSB0aHJvdyBuZXcgRXJyb3IoYFVua25vd24gbWVzc2FnZSB0eXBlOiAke2VudmVsb3BlLnR5cGV9YCk7XG5cdFx0cmV0dXJuIGF3YWl0IGhhbmRsZXIoZW52ZWxvcGUucGF5bG9hZCk7XG5cdH07XG5cdGdsb2JhbFRoaXMucHJvY2Vzc01lc3NhZ2UgPSBwcm9jZXNzTWVzc2FnZTtcblx0Y29uc3QgaW5pdFdvcmtlciA9IGFzeW5jICgpID0+IHtcblx0XHR0cnkge1xuXHRcdFx0Y29uc3QgaGFuZGxlcnMgPSAoYXdhaXQgUHJvbWlzZS5yZXNvbHZlKCkudGhlbigoKSA9PiAoaW5pdF9PUEZTX3dvcmtlcigpLCBPUEZTX3dvcmtlcl9leHBvcnRzKSkpLmhhbmRsZXJzO1xuXHRcdFx0aWYgKGhhbmRsZXJzKSByZWdpc3RlcldvcmtlckFQSShoYW5kbGVycyk7XG5cdFx0XHRjb25zb2xlLmxvZyhcIltPUEZTIFdvcmtlcl0gSW5pdGlhbGl6ZWQgd2l0aCBoYW5kbGVyczpcIiwgT2JqZWN0LmtleXMoaGFuZGxlcnMgfHwge30pKTtcblx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0Y29uc29sZS5lcnJvcihcIltPUEZTIFdvcmtlcl0gRmFpbGVkIHRvIGluaXRpYWxpemU6XCIsIGVycm9yKTtcblx0XHR9XG5cdH07XG5cdGluaXRXb3JrZXIoKTtcblxufSkoKTsiXSwKICAibWFwcGluZ3MiOiAiY0FBQyxVQUFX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RSxLQUFLLEtBQU9PLEdBQWlCLEVBQUdWLEdBQW9CLEdBQUcsU0FDN0ZHLEdBQVVQLEdBQWtCTyxDQUFRLEVBQ3hDLFFBQVEsSUFBSSwyQ0FBNEMsT0FBTyxLQUFLQSxHQUFZLENBQUMsQ0FBQyxDQUFDLENBQ3BGLE9BQVNULEVBQU8sQ0FDZixRQUFRLE1BQU0sc0NBQXVDQSxDQUFLLENBQzNELENBQ0QsR0FDVyxDQUVaLEdBQUciLAogICJuYW1lcyI6IFsiX19kZWZQcm9wIiwgIl9fZXNtTWluIiwgImZuIiwgInJlcyIsICJlcnIiLCAiZSIsICJfX2V4cG9ydEFsbCIsICJhbGwiLCAibm9fc3ltYm9scyIsICJ0YXJnZXQiLCAibmFtZSIsICJXUmVmbGVjdEFjdGlvbiIsICJUUkFOU1BPUlRfVFlQRV9BTElBU0VTIiwgIm5vcm1hbGl6ZVRyYW5zcG9ydFR5cGVBbGlhcyIsICJ0cmFuc3BvcnQiLCAicmF3IiwgImRldGVjdFRyYW5zcG9ydFR5cGUkMSIsICIkZnh5IiwgImlzUHJpbWl0aXZlIiwgIm9iaiIsICJ0cnlQYXJzZUJ5SGludCIsICJ2YWx1ZSIsICJoaW50IiwgInVud3JhcCIsICJmYWxsYmFjayIsICJmaXhGeCIsICJmeCIsICJnZXRSYW5kb21WYWx1ZXMiLCAiYXJyYXkiLCAidmFsdWVzIiwgImkiLCAiVVVJRHY0IiwgImMiLCAidW53cmFwQXJyYXkiLCAiYXJyIiwgImVsIiwgImlzTm90Q29tcGxleEFycmF5IiwgImlzQ2FuSnVzdFJldHVybiIsICJpc1R5cGVkQXJyYXkiLCAiaXNDYW5UcmFuc2ZlciIsICIkcHJvbWlzZSIsICJTS0lQX0tFWVMiLCAiaXNUaGVuYWJsZSQxIiwgInNldHRsZU9uZSIsICJ2IiwgInJlYXNvbiIsICJvd25FbnVtZXJhYmxlS2V5cyIsICJrZXkiLCAiZGVzYyIsICJoYXNQZW5kaW5nUHJvbWlzZXMiLCAic2VlbiIsICJzZWVuU2V0IiwgIml0ZW0iLCAicmVzb2x2ZWREZWVwIiwgIm1vZGUiLCAic2xvdCIsICJpdGVtcyIsICJyZWNvcmQiLCAicmVzb2x2ZWQiLCAiY2FsbGJhY2tPclZhbHVlIiwgImFyZ3MiLCAiYm91bmRDdHhTeW1ib2wiLCAiYm91bmRDdHgiLCAiZGVlcE9wZXJhdGVBbmRDbG9uZSIsICJvcGVyYXRpb24iLCAiJHByZXYiLCAiaW5kZXgiLCAiZW50cmllcyIsICJyZXNvbHZlZFN5bWJvbCIsICJoYW5kbGVkU3ltYm9sIiwgInJlc29sdmVkTWFwIiwgImhhbmRsZWRNYXAiLCAiJGV4dHJhY3RLZXkkIiwgImlzVGhlbmFibGUiLCAiYWN0V2l0aCIsICJwcm9taXNlT3JQbGFpbiIsICJjYiIsICJQcm9taXNlSGFuZGxlciIsICIjcmVzb2x2ZSIsICIjcmVqZWN0IiwgInJlc29sdmUiLCAicmVqZWN0IiwgInByb3AiLCAiZGVzY3JpcHRvciIsICJwcm90byIsICJ1d3AiLCAibmV3VGFyZ2V0IiwgImN0IiwgInJlY2VpdmVyIiwgInJlc3VsdCIsICIkdG1wIiwgIlByb21pc2VkIiwgInRoaXNBcmciLCAicHJvbWlzZSIsICJwcm9taXNlcyIsICJSRUFDVElWRV9IT09LIiwgIlJFR0lTVFJZX0hPT0siLCAiUkVNT1RFX1RSSUdHRVIiLCAiUkVNT1RFX0NIQU5HRV9FVkVOVCIsICJpc09wdGlvbnNPYmplY3QiLCAib3B0aW9ucyIsICJ0cmlnZ2VyRmlsdGVyQWxsb3dzIiwgInRyaWdnZXIiLCAic2hvdWxkRmlyZUltbWVkaWF0ZWx5IiwgImN1cnJlbnRWYWx1ZU9mIiwgIm9ic2VydmFibGUiLCAibWFrZVJlYWN0aXZlIiwgInNvdXJjZSIsICJob29rIiwgInN1YnNjcmlwdGlvbiIsICJob3N0IiwgInJlbW90ZUNoYW5nZUxpc3RlbmVyc1N5bWJvbCIsICJyZW1vdGVDaGFuZ2VMaXN0ZW5lcnMiLCAib25SZW1vdGVDaGFuZ2UiLCAibGlzdGVuZXIiLCAibGlzdGVuZXJzIiwgIm5vdGlmeVJlbW90ZUNoYW5nZSIsICJvbGRWYWx1ZSIsICJuZXdWYWx1ZSIsICJtZXRhIiwgImNoYW5nZSIsICJ0cmlnZ2VyUmVhY3RpdmUiLCAicmVnaXN0cnkiLCAicmVtb3RlQmluZGluZ3NTeW1ib2wiLCAicmVtb3RlQmluZGluZ3MiLCAiYmluZFJlbW90ZUNoYW5nZXMiLCAicHJvcHMiLCAiYXBwbHlpbmdSZW1vdGUiLCAib2ZmUmVtb3RlIiwgInB1c2hMb2NhbCIsICJuZXh0IiwgInByZXZpb3VzIiwgImludGVydmFsTXMiLCAidGltZXIiLCAiYmluZGluZyIsICJiaW5kaW5ncyIsICJsaXN0IiwgImFwcGx5UmVtb3RlQ2hhbmdlIiwgIkJhc2VTdWJzY3JpcHRpb24iLCAiX3Vuc3Vic2NyaWJlIiwgIk9ic2VydmFibGUiLCAiX3Byb2R1Y2VyIiwgIm9ic2VydmVyT3JOZXh0IiwgIm9wdHMiLCAib2JzZXJ2ZXIiLCAiY3RybCIsICJhY3RpdmUiLCAiY2xlYW51cCIsICJkb0NsZWFudXAiLCAic3Vic2NyaWJlciIsICJvcHMiLCAicyIsICJvcCIsICJDaGFubmVsU3ViamVjdCIsICJvYnMiLCAiZmlsdGVyIiwgInByZWQiLCAic3JjIiwgInN1YiIsICJkZXRlY3RDb250ZXh0VHlwZSIsICJzZXJ2aWNlV29ya2VyU2NvcGUiLCAic2hhcmVkV29ya2VyU2NvcGUiLCAiZGVkaWNhdGVkV29ya2VyU2NvcGUiLCAic2VsZkdsb2JhbCIsICJkZXRlY3RUcmFuc3BvcnRUeXBlIiwgImRldGVjdGVkIiwgImRldGVjdEluY29taW5nQ29udGV4dFR5cGUiLCAiZGF0YSIsICJzZW5kZXIiLCAiRGVmYXVsdFJlZmxlY3QiLCAiUFJPWFlfTUFSS0VSIiwgIlBST1hZX0lOVEVSTkFMUyIsICJSZW1vdGVQcm94eUhhbmRsZXIiLCAiX2ludm9rZXIiLCAiY29uZmlnIiwgInByb3BTdHIiLCAiJHJlcXVlc3RIYW5kbGVyIiwgIiRkZXNjcmlwdG9yIiwgImNoaWxkUGF0aCIsICJjaGlsZFByb3h5IiwgImNyZWF0ZVJlbW90ZVByb3h5IiwgImludm9rZXIiLCAiaGFuZGxlciIsICJ3cmFwRGVzY3JpcHRvciIsICJ0YXJnZXRDaGFubmVsIiwgImNhY2hlZCIsICJkZXNjTWFwIiwgInByb3h5IiwgIndyYXBNYXAiLCAiY3JlYXRlRXhwb3NlSGFuZGxlciIsICJyZWZsZWN0IiwgImNyZWF0ZU9iamVjdEhhbmRsZXIiLCAiY3JlYXRlU2VuZGVyUHJveHkiLCAiYmFzZVBhdGgiLCAiYWN0aW9uIiwgInBhdGgiLCAibWFrZVJlcXVlc3RQcm94eSIsICJjcmVhdGVDb25uZWN0aW9uS2V5IiwgInBhcmFtcyIsICJxdWVyeUNvbm5lY3Rpb25zIiwgImNvbm5lY3Rpb25zIiwgInF1ZXJ5IiwgImluY2x1ZGVDbG9zZWQiLCAiZGVzaXJlZFN0YXR1cyIsICJjb25uZWN0aW9uIiwgImEiLCAiYiIsICJDb25uZWN0aW9uUmVnaXN0cnkiLCAiX2NyZWF0ZUlkIiwgIl9lbWl0RXZlbnQiLCAibm93IiwgImV4aXN0aW5nIiwgInBheWxvYWQiLCAiY2hhbm5lbCIsICJVbmlmaWVkQ2hhbm5lbCIsICJldmVudCIsICJjZmciLCAidHJhbnNwb3J0VHlwZSIsICJzb3VyY2VDaGFubmVsIiwgIm1zZyIsICJzZW5kUmVzcG9uc2UiLCAid3JpdGVCeVBhdGgiLCAidXJsIiwgImlkIiwgInJlc29sdmVycyIsICJ0aW1lb3V0IiwgIm1lc3NhZ2UiLCAibW9kdWxlTmFtZSIsICJyZW1vdGVDaGFubmVsIiwgImVudHJ5IiwgImRpc3Bvc2UiLCAibGlzdEluZGV4IiwgImV2ZW50VHlwZSIsICJ0eXBlIiwgInNlbnQiLCAidGFyZ2V0cyIsICJyZXFJZCIsICJ0b1RyYW5zZmVyIiwgIm5ld1BhdGgiLCAiZXhlY3V0ZUFjdGlvbiIsICJyYXdSZXN1bHQiLCAiY29yZVJlc3BvbnNlIiwgInRyYW5zZmVyIiwgImJ1aWxkUmVzcG9uc2UiLCAicmVzcG9uc2UiLCAic2lnbmFsVHlwZSIsICJ0YWJJZCIsICJzZW5kZXJNZXRhIiwgInBvcnROYW1lIiwgInBvcnQiLCAiY3JlYXRlVW5pZmllZENoYW5uZWwiLCAiV09SS0VSX0NIQU5ORUwiLCAiZ2V0V29ya2VyQ2hhbm5lbCIsICJjb250ZXh0VHlwZSIsICJUUyIsICJUcmFuc2ZlcmFibGUiLCAiRSIsICJnZXRXb3JrZXJSZXNvbHZlQmFzZVVybCIsICJocmVmIiwgInJlc29sdmVXb3JrZXJTcGVjaWZpZXJIcmVmIiwgInNwZWMiLCAiYmFzZSIsICJub3JtYWxpemVkIiwgIlNFTEZfQ0hBTk5FTCIsICJDSEFOTkVMX01BUCIsICJpc1JlZmxlY3RBY3Rpb24kMSIsICJSZW1vdGVDaGFubmVsSGVscGVyJDEiLCAiY2hhbm5lbE5hbWUiLCAiQ2hhbm5lbEhhbmRsZXIkMSIsICJicm9hZGNhc3QiLCAidG9DaGFubmVsIiwgInJlcXVlc3QiLCAicmVzcG9uc2VGbiIsICJoYW5kbGVSZXF1ZXN0IiwgImluaXRDaGFubmVsSGFuZGxlciIsICIkY2hhbm5lbCIsICJoYW5kTWFwIiwgIm9iamVjdFRvUmVmIiwgInJlZ2lzdGVyZWRJblBhdGgiLCAibm9ybWFsaXplUmVmIiwgInN0b3JlZERhdGEiLCAidHJhdmVyc2VCeVBhdGgiLCAiJGRlc2MiLCAicmVhZEJ5UGF0aCIsICJyb290IiwgInJlbW92ZUJ5UGF0aCIsICJyZW1vdmVCeURhdGEiLCAiaGFzTm9QYXRoIiwgIkVYVFJBQ1RfS0VZIiwgIlJFR0lTVFJZX0tFWSIsICJpc09iamVjdCIsICJkZWZhdWx0UmVmbGVjdCIsICJ0IiwgInAiLCAiY3R4IiwgIm5vdGlmeVJlbW90ZVNldCIsICJvd25lciIsICJpc1JlYWN0aXZlVGFyZ2V0IiwgImxlZ2FjeVNoYXBlIiwgInBhcmVudFBhdGgiLCAicGFyZW50IiwgImdvdCIsICJub3JtYWxpemVkVmFsdWUiLCAibm9ybWFsaXplZEFyZ3MiLCAiY2FuQmVSZXR1cm4iLCAiZmluYWxQYXRoIiwgImN0eEtleSIsICJjdXJyZW50IiwgImNhbGxBcmdzIiwgImN0b3JBcmdzIiwgIkNoYW5uZWxDb25uZWN0aW9uIiwgIl9uYW1lIiwgIl90cmFuc3BvcnRUeXBlIiwgImZyb21DaGFubmVsIiwgIm0iLCAib3JpZ2luYWwiLCAiciIsICJzdGF0ZSIsICJDb25uZWN0aW9uUG9vbCIsICJnZXRDb25uZWN0aW9uUG9vbCIsICJnZXRDb25uZWN0aW9uIiwgIkRCX05BTUUiLCAiREJfVkVSU0lPTiIsICJTVE9SRVMiLCAiQ2hhbm5lbFN0b3JhZ2UiLCAiZGIiLCAibWVzc2FnZXNTdG9yZSIsICJtYWlsYm94U3RvcmUiLCAicGVuZGluZ1N0b3JlIiwgImV4Y2hhbmdlU3RvcmUiLCAic3RvcmVkTWVzc2FnZSIsICJ0eCIsICJzdG9yZSIsICJyZXN1bHRzIiwgImN1cnNvciIsICJtZXNzYWdlSWQiLCAic3RhdHVzIiwgIm1lc3NhZ2VzIiwgInN0YXRzIiwgImRlbGV0ZWRDb3VudCIsICJwZW5kaW5nIiwgIm9wZXJhdGlvbklkIiwgInBvbGxJbnRlcnZhbCIsICJzdGFydFRpbWUiLCAiZ2V0UmVxdWVzdCIsICJDaGFubmVsVHJhbnNhY3Rpb24iLCAib3BlcmF0aW9ucyIsICJzdG9yZU5hbWVzIiwgImdldFJlcSIsICJtc2dSZXF1ZXN0IiwgIm1haWxSZXF1ZXN0IiwgIl9zdG9yYWdlIiwgInVwZGF0ZXMiLCAiX3N0b3JhZ2VJbnN0YW5jZXMiLCAiZ2V0Q2hhbm5lbFN0b3JhZ2UiLCAid29ya2VyQmFzZSIsICJ3b3JrZXJDb2RlIiwgIlJlbW90ZUNoYW5uZWxIZWxwZXIiLCAiX2NoYW5uZWwiLCAiX2NvbnRleHQiLCAiX29wdGlvbnMiLCAibm9ybWFsaXplZFBhdGgiLCAibm9ybWFsaXplZEFjdGlvbiIsICJpc1JlZmxlY3RBY3Rpb24iLCAiQ2hhbm5lbEhhbmRsZXIiLCAibm9ybWFsaXplVHJhbnNwb3J0QmluZGluZyIsICJnZXREeW5hbWljVHJhbnNwb3J0VHlwZSIsICJDaGFubmVsQ29udGV4dCIsICJob3N0TmFtZSIsICJlbmRwb2ludCIsICJjb25uZWN0ZWRUYXJnZXRzIiwgIm5hbWVzIiwgImluaXRGbiIsICJ3b3JrZXIiLCAid29ya2VySW5zdGFuY2UiLCAibG9hZFdvcmtlciIsICJyZWFkeSIsICJicm9hZGNhc3ROYW1lIiwgImJjIiwgInNlbGZUYXJnZXQiLCAiYmNOYW1lIiwgIm5hbWUxIiwgIm5hbWUyIiwgIm1jIiwgImhhbmRsZXIxIiwgImhhbmRsZXIyIiwgInJlYWR5MSIsICJyZWFkeTIiLCAiY2hhbm5lbDEiLCAiY2hhbm5lbDIiLCAibXNnQ2hhbm5lbCIsICJpbmZvIiwgImRpcmVjdGlvbiIsICJtYXBwZWRUcmFuc3BvcnRUeXBlIiwgInVuaWZpZWQiLCAiaXNUcmFuc3BvcnRCaW5kaW5nIiwgIm5hdGl2ZVRhcmdldCIsICJlZmZlY3RpdmVUYXJnZXQiLCAiV1giLCAiQ09OVEVYVF9SRUdJU1RSWSIsICJjcmVhdGVDaGFubmVsQ29udGV4dCIsICJXb3JrZXJDb250ZXh0IiwgImNsb3NlZCIsICJXT1JLRVJfQ09OVEVYVCIsICJnZXRXb3JrZXJDb250ZXh0IiwgIndvcmtlckNvbnRleHRJbnN0YW5jZSIsICJyZXNvbHZlV29ya2VyQ29udGV4dCIsICJ3b3JrZXJDb250ZXh0IiwgIl90YXJnZXQiLCAiaW5zdGFuY2UiLCAiUG9ydFRyYW5zcG9ydCIsICJfY2hhbm5lbE5hbWUiLCAiX2NvbmZpZyIsICJtc2dIYW5kbGVyIiwgImVyckhhbmRsZXIiLCAidHJhbnNmZXJhYmxlIiwgImNyZWF0ZUNoYW5uZWxQYWlyIiwgIlBvcnRQb29sIiwgIl9kZWZhdWx0Q29uZmlnIiwgIldpbmRvd1BvcnRDb25uZWN0b3IiLCAibG9jYWwiLCAicmVtb3RlIiwgImNyZWF0ZVBvcnRQcm94eSIsICJ0YXJnZXRQYXRoIiwgImV4cG9zZU92ZXJQb3J0IiwgImVycm9yIiwgIlBvcnRUcmFuc3BvcnRGYWN0b3J5IiwgInJlZ2lzdGVyV29ya2VyQVBJIiwgImFwaSIsICJjaGFubmVsSGFuZGxlciIsICJtZXRob2ROYW1lIiwgIk9QRlNfd29ya2VyX2V4cG9ydHMiLCAiZ2V0RGlySGFuZGxlIiwgImdldEZpbGVTeXN0ZW1Sb290IiwgImhhbmRsZXJzIiwgIm5vcm1hbGl6ZVBhdGgiLCAicmVzb2x2ZUZpbGVTeXN0ZW1IYW5kbGUiLCAibWFwcGVkUm9vdHMiLCAiYWN0aXZlT2JzZXJ2ZXJzIiwgIlNXX0JSSURHRV9DSEFOTkVMX05BTUUiLCAic3dCcmlkZ2VDaGFubmVsIiwgImluaXRfT1BGU193b3JrZXIiLCAiY3JlYXRlIiwgInBhcnRzIiwgInBhcnQiLCAiaGFuZGxlIiwgInJvb3RJZCIsICJmaWxlbmFtZSIsICJkaXJQYXRoIiwgImZpbGUiLCAid3JpdGFibGUiLCAicmVjdXJzaXZlIiwgInJlY29yZHMiLCAiY2hhbmdlcyIsICJmcm9tIiwgInRvIiwgImNvcHlSZWN1cnNpdmUiLCAiZGVzdCIsICJuZXdEZXN0IiwgInJlcXVlc3RJZCIsICJwcm9jZXNzTWVzc2FnZSIsICJlbnZlbG9wZSIsICJwcm9jZXNzU2luZ2xlTWVzc2FnZSJdCn0K
