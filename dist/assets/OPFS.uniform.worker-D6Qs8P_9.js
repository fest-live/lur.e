"use strict";
(function() {
	var le = Object.defineProperty, je = (e, t, n) => () => {
		if (n) throw n[0];
		try {
			return e && (t = e(e = 0)), t;
		} catch (r) {
			throw n = [r], r;
		}
	}, Xe = (e, t) => {
		let n = {};
		for (var r in e) le(n, r, {
			get: e[r],
			enumerable: !0
		});
		return t || le(n, Symbol.toStringTag, { value: "Module" }), n;
	};
	let h = (function(e) {
		return e.GET = "get", e.SET = "set", e.CALL = "call", e.APPLY = "apply", e.CONSTRUCT = "construct", e.DELETE = "delete", e.DELETE_PROPERTY = "deleteProperty", e.HAS = "has", e.OWN_KEYS = "ownKeys", e.GET_OWN_PROPERTY_DESCRIPTOR = "getOwnPropertyDescriptor", e.GET_PROPERTY_DESCRIPTOR = "getPropertyDescriptor", e.GET_PROTOTYPE_OF = "getPrototypeOf", e.SET_PROTOTYPE_OF = "setPrototypeOf", e.IS_EXTENSIBLE = "isExtensible", e.PREVENT_EXTENSIONS = "preventExtensions", e.TRANSFER = "transfer", e.IMPORT = "import", e.DISPOSE = "dispose", e;
	})({});
	const Je = {
		ws: "websocket",
		socket: "websocket",
		socketio: "socket-io",
		service: "service-worker",
		sw: "service-worker",
		"service-worker-client": "service-worker",
		"service-worker-host": "service-worker",
		"ring-buffer": "atomics"
	};
	function Qe(e) {
		const t = String(e ?? "").trim().toLowerCase();
		return t ? Je[t] ?? t : "internal";
	}
	function Ze(e) {
		return typeof e == "string" ? Qe(e) : typeof Worker < "u" && e instanceof Worker ? "worker" : typeof SharedWorker < "u" && e instanceof SharedWorker ? "shared-worker" : typeof MessagePort < "u" && e instanceof MessagePort ? "message-port" : typeof BroadcastChannel < "u" && e instanceof BroadcastChannel ? "broadcast" : typeof WebSocket < "u" && e instanceof WebSocket ? "websocket" : typeof RTCDataChannel < "u" && e instanceof RTCDataChannel ? "rtc-data" : typeof chrome < "u" && e && typeof e == "object" && typeof e.postMessage == "function" && e.onMessage?.addListener ? "chrome-port" : "internal";
	}
	const ue = Symbol.for("@fix"), b = (e) => typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint" || typeof e > "u" || e == null, et = (e, t) => b(e) ? t == "number" ? Number(e) || 0 : t == "string" ? String(e) || "" : t == "boolean" ? !!e : e : null, p = (e, t) => e?.[ue] ?? e ?? t ?? t, tt = (e) => {
		if (typeof e == "function" || e == null) return e;
		const t = function() {};
		return t[ue] = e, t;
	}, nt = (e) => crypto?.getRandomValues ? crypto?.getRandomValues?.(e) : (() => {
		const t = new Uint8Array(e.length);
		for (let n = 0; n < e.length; n++) t[n] = Math.floor(Math.random() * 256);
		return t;
	})(), f = () => crypto?.randomUUID ? crypto?.randomUUID?.() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (e) => (+e ^ nt?.(/* @__PURE__ */ new Uint8Array(1))?.[0] & 15 >> +e / 4).toString(16)), he = (e) => Array.isArray(e) ? e?.flatMap?.((t) => Array.isArray(t) ? he(t) : t) : e, X = (e) => he(e)?.every?.(x), x = (e) => b(e) || typeof SharedArrayBuffer == "function" && e instanceof SharedArrayBuffer || rt(e) || Array.isArray(e) && X(e), rt = (e) => ArrayBuffer.isView(e) && !(e instanceof DataView), J = (e) => b(e) || typeof ArrayBuffer == "function" && e instanceof ArrayBuffer || typeof MessagePort == "function" && e instanceof MessagePort || typeof ReadableStream == "function" && e instanceof ReadableStream || typeof WritableStream == "function" && e instanceof WritableStream || typeof TransformStream == "function" && e instanceof TransformStream || typeof ImageBitmap == "function" && e instanceof ImageBitmap || typeof VideoFrame == "function" && e instanceof VideoFrame || typeof OffscreenCanvas == "function" && e instanceof OffscreenCanvas || typeof RTCDataChannel == "function" && e instanceof RTCDataChannel || typeof AudioData == "function" && e instanceof AudioData || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream || typeof WebTransportSendStream == "function" && e instanceof WebTransportSendStream || typeof WebTransportReceiveStream == "function" && e instanceof WebTransportReceiveStream, Q = Symbol.for("@promise"), st = /* @__PURE__ */ new Set([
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
	]), L = (e) => e instanceof Promise || typeof e?.then == "function", fe = (e) => Promise.resolve(e).then((t) => ({
		status: "fulfilled",
		value: t
	}), (t) => ({
		status: "rejected",
		reason: t
	})), de = (e) => Reflect.ownKeys(e).filter((t) => {
		if (st.has(t)) return !1;
		const n = Object.getOwnPropertyDescriptor(e, t);
		return n !== void 0 && n.enumerable;
	}), B = (e, t) => {
		if (e == null || b(e)) return !1;
		if (L(e) || L(e?.[Q])) return !0;
		if (typeof e != "object" && typeof e != "function") return !1;
		const n = t ?? /* @__PURE__ */ new WeakSet();
		return n.has(e) ? !1 : (n.add(e), Array.isArray(e) ? e.some((r) => B(r, n)) : e instanceof Map ? [...e.values()].some((r) => B(r, n)) : e instanceof Set ? [...e.values()].some((r) => B(r, n)) : de(e).some((r) => B(e[r], n)));
	};
	function H(e, t, n) {
		if (e == null || b(e) || typeof e == "symbol" || L(e)) return e;
		const r = e?.[Q];
		if (L(r)) return r;
		if (typeof e != "object" && typeof e != "function" || n.has(e)) return e;
		if (n.add(e), Array.isArray(e)) {
			const o = e.map((i) => H(i, t, n));
			return t == "settled" ? Promise.allSettled(o) : Promise.all(o);
		}
		if (e instanceof Set) {
			const o = [...e.values()].map((i) => H(i, t, n));
			return t == "settled" ? Promise.allSettled(o) : Promise.all(o);
		}
		const s = {};
		if (e instanceof Map) for (const [o, i] of e.entries()) s[o] = H(i, t, n);
		else for (const o of de(e)) s[o] = H(e[o], t, n);
		return t == "settled" ? Promise.allSettledKeyed(s) : Promise.allKeyed(s);
	}
	function S(e, t = "all") {
		if (L(e)) return t == "settled" ? fe(e) : Promise.resolve(e);
		const n = e?.[Q];
		return L(n) ? t == "settled" ? fe(n) : Promise.resolve(n) : Promise.resolve(H(e, t, /* @__PURE__ */ new WeakSet()));
	}
	S.all = (e) => S(e, "all"), S.allSettled = (e) => S(e, "settled"), S.allKeyed = (e) => Promise.allKeyed(e), S.allSettledKeyed = (e) => Promise.allSettledKeyed(e), S.try = (e, ...t) => Promise.try(e, ...t).then((n) => S(n, "all"));
	const pe = Symbol.for("object.boundCtx");
	globalThis[pe] ??= /* @__PURE__ */ new WeakMap();
	globalThis[pe];
	const k = (e, t, n) => {
		if (Array.isArray(e)) return e.every(x) ? e.map(t) : e.map((r, s) => k(r, t, [e, s]));
		if (e instanceof Map) {
			const r = Array.from(e.entries());
			return r.map(([s, o]) => o).every(x) ? new Map(r.map(([s, o]) => [s, t(o, s, e)])) : new Map(r.map(([s, o]) => [s, k(o, t, [e, s])]));
		}
		if (e instanceof Set) {
			const r = Array.from(e.entries()), s = r.map(([o, i]) => i);
			return r.every(x) ? new Set(s.map(t)) : new Set(s.map((o) => k(o, t, [e, o])));
		}
		if (typeof e == "object" && e?.constructor == Object && Object.prototype.toString.call(e) == "[object Object]") {
			const r = Array.from(Object.entries(e));
			return r.map(([s, o]) => o).every(x) ? Object.fromEntries(r.map(([s, o]) => [s, t(o, s, e)])) : Object.fromEntries(r.map(([s, o]) => [s, k(o, t, [e, s])]));
		}
		return t(e, n?.[1] ?? "", n?.[0] ?? null);
	}, _e = Symbol.for("@resolved-promise"), ye = Symbol.for("@handled-promise");
	globalThis[_e] ??= /* @__PURE__ */ new WeakMap(), globalThis[ye] ??= /* @__PURE__ */ new WeakMap();
	const P = globalThis[_e], me = globalThis[ye], ot = Symbol.for("@extract"), Z = (e) => e instanceof Promise || typeof e?.then == "function", m = (e, t) => Z(e) ? P?.has?.(e) ? t(P?.get?.(e)) : Promise.try?.(async () => {
		const n = await e;
		return P?.set?.(e, n), n;
	})?.then?.(t) : t(e);
	var it = class {
		#e;
		#t;
		constructor(e, t) {
			this.#e = e, this.#t = t;
		}
		defineProperty(e, t, n) {
			return p(e) instanceof Promise ? Reflect.defineProperty(e, t, n) : m(p(e), (r) => Reflect.defineProperty(r, t, n));
		}
		deleteProperty(e, t) {
			return p(e) instanceof Promise ? Reflect.deleteProperty(e, t) : m(p(e), (n) => Reflect.deleteProperty(n, t));
		}
		getPrototypeOf(e) {
			return p(e) instanceof Promise ? Reflect.getPrototypeOf(e) : m(p(e), (t) => Reflect.getPrototypeOf(t));
		}
		setPrototypeOf(e, t) {
			return p(e) instanceof Promise ? Reflect.setPrototypeOf(e, t) : m(p(e), (n) => Reflect.setPrototypeOf(n, t));
		}
		isExtensible(e) {
			return p(e) instanceof Promise ? Reflect.isExtensible(e) : m(p(e), (t) => Reflect.isExtensible(t));
		}
		preventExtensions(e) {
			return p(e) instanceof Promise ? Reflect.ownKeys(e) : m(p(e), (t) => Reflect.preventExtensions(t));
		}
		ownKeys(e) {
			const t = p(e);
			return t instanceof Promise ? Object.keys(t) : m(t, (n) => (typeof n == "object" || typeof n == "function") && n != null ? Object.keys(n) : []) ?? [];
		}
		getOwnPropertyDescriptor(e, t) {
			return p(e) instanceof Promise ? Reflect.getOwnPropertyDescriptor(e, t) : m(p(e), (n) => Reflect.getOwnPropertyDescriptor(n, t));
		}
		construct(e, t, n) {
			return m(p(e), (r) => Reflect.construct(r, t, n));
		}
		has(e, t) {
			return p(e) instanceof Promise ? Reflect.has(e, t) : m(p(e), (n) => Reflect.has(n, t));
		}
		get(e, t, n) {
			if (e = p(e), t == "promise") return e;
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
			return P?.has?.(e) && (r = P?.get?.(e))?.[t] != null ? r = P?.get?.(e)?.[t] : r = E(m(e, async (s) => {
				if (p(s) instanceof Promise) return Reflect.get(s, t, n);
				if (b(s)) return t == Symbol.toPrimitive || t == Symbol.toStringTag ? s : void 0;
				let o;
				try {
					o = Reflect.get(s, t, n);
				} catch {
					o = e?.[t];
				}
				return typeof o == "function" ? o?.bind?.(s) : o;
			})), t == Symbol.toStringTag ? b(r) ? String(r ?? "") || "" : r?.[Symbol.toStringTag]?.() || String(r ?? "") || "" : t == Symbol.toPrimitive ? (s) => {
				if (b(r)) return et(r, s);
			} : r;
		}
		set(e, t, n) {
			return m(p(e), (r) => Reflect.set(r, t, n));
		}
		apply(e, t, n) {
			if (this.#e) {
				const r = this.#e?.(...n);
				return this.#e = null, r;
			}
			return m(p(e, this.#e), (r) => {
				if (typeof r == "function") return p(r) instanceof Promise, Reflect.apply(r, t, n);
			});
		}
	};
	function E(e, t, n) {
		return e != null && typeof e?.resolved == "function" && e[ot] != null && B(e) ? E(e.resolved(), t, n) : !Z(e) && B(e) ? E(S(e), t, n) : Z(e) ? P?.has?.(e) ? P?.get?.(e) : (me?.has?.(e) || e?.then?.((r) => P?.set?.(e, r)), me.getOrInsertComputed(e, () => new Proxy(tt(e), new it(t, n)))) : e;
	}
	E.allKeyed = function(e, t, n) {
		return E(Promise.allKeyed(e), t, n);
	}, E.allSettledKeyed = function(e, t, n) {
		return E(Promise.allSettledKeyed(e), t, n);
	};
	const ee = Symbol.for("@subscribe"), ge = (e) => !!e && typeof e == "object" && !Array.isArray(e) && ("affectTypes" in e || "triggers" in e || "triggerImmediately" in e), at = (e, t) => {
		if (e == null) return !0;
		if (ge(e)) {
			const n = e.affectTypes ?? e.triggers;
			return n == null ? !0 : (typeof n == "string" ? [n] : [...n]).some((r) => r === "*" || r === "all" || r === t);
		}
		return typeof e == "string" ? e === "*" || e === "all" || e === t : typeof e[Symbol.iterator] == "function" ? [...e].some((n) => n === "*" || n === "all" || n === t) : !0;
	}, ct = (e) => e == null ? !0 : ge(e) ? e.triggerImmediately !== !1 : !0, lt = (e) => {
		try {
			return typeof e?.getValue == "function" ? e.getValue() : void 0;
		} catch {
			return;
		}
	}, we = (e, t) => {
		if (!e || typeof e.subscribe != "function") throw new TypeError("makeReactive requires an object with a subscribe() method");
		const n = (o, i, a) => {
			if (typeof o != "function") return () => {};
			const c = e.subscribe({
				next: (l) => {
					at(a, "set") && o(l, i ?? t ?? null, void 0, "set");
				},
				error: () => {}
			});
			return ct(a) && queueMicrotask(() => {
				o(lt(e), i ?? t ?? null, void 0, "initial");
			}), () => c?.unsubscribe?.();
		}, r = e;
		return r[ee] = n, Object.assign(() => {
			if (r[ee] === n) try {
				delete r[ee];
			} catch {}
		}, r);
	};
	var be = class {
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
	}, ut = class {
		_producer;
		constructor(e) {
			this._producer = e, we(this, "uniform");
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
			return new be(i);
		}
		pipe(...e) {
			return e.reduce((t, n) => n(t), this);
		}
	}, y = class {
		_subs = /* @__PURE__ */ new Set();
		_buffer = [];
		_maxBuffer;
		_replay;
		constructor(e = {}) {
			this._maxBuffer = e.bufferSize ?? 0, this._replay = e.replayOnSubscribe ?? !1, we(this, "uniform-subject");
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
			return new be(() => {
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
	const ht = (e) => (t) => new ut((n) => {
		const r = t.subscribe({
			next: (s) => e(s) && n.next(s),
			error: (s) => n.error(s),
			complete: () => n.complete()
		});
		return () => r.unsubscribe();
	});
	function Ce() {
		if (typeof globalThis.Deno < "u") return "deno";
		if (typeof globalThis.process < "u" && globalThis.process?.versions?.node) return "node";
		const e = globalThis.ServiceWorkerGlobalScope, t = globalThis.SharedWorkerGlobalScope, n = globalThis.DedicatedWorkerGlobalScope;
		if (e && self instanceof e) return "service-worker";
		if (t && self instanceof t) return "shared-worker";
		if (n && self instanceof n) return "worker";
		if (typeof chrome < "u" && chrome.runtime?.id) {
			if (typeof chrome.runtime.getBackgroundPage == "function" || chrome.runtime.getManifest?.()?.background?.service_worker) return "chrome-background";
			if (typeof chrome.devtools < "u") return "chrome-devtools";
			if (typeof document < "u" && globalThis?.location?.protocol === "chrome-extension:" && (chrome.extension?.getViews?.({ type: "popup" }) ?? []).includes(globalThis)) return "chrome-popup";
			if (typeof document < "u" && globalThis?.location?.protocol !== "chrome-extension:") return "chrome-content";
		}
		return typeof globalThis < "u" && typeof document < "u" ? "window" : "unknown";
	}
	function Se(e) {
		if (typeof RTCDataChannel < "u" && e instanceof RTCDataChannel) return "rtc-data";
		const t = Ze(e);
		return t && t !== "internal" ? t : e === self || e === globalThis || e === "self" ? "self" : "internal";
	}
	function ft(e) {
		if (!e) return "unknown";
		if (e.contextType) return e.contextType;
		const t = e.sender ?? "";
		return t.includes("worker") ? "worker" : t.includes("sw") || t.includes("service") ? "service-worker" : t.includes("chrome") || t.includes("crx") ? "chrome-content" : t.includes("background") ? "chrome-background" : "unknown";
	}
	const dt = {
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
	}, pt = Symbol.for("uniform.proxy"), _t = Symbol.for("uniform.proxy.internals");
	var yt = class {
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
			if (t === pt) return !0;
			if (t === _t) return this._config;
			if (t === Tt) return !0;
			if (t === q) return this._getDescriptor();
			if (t === "then" || t === "catch" || t === "finally" || typeof t == "symbol") return;
			if (t === "$path") return this._config.basePath;
			if (t === "$channel") return this._config.channel;
			if (t === "$descriptor") return this._getDescriptor();
			if (t === "$invoke") return this._invoker;
			const s = [...this._config.basePath, r];
			if (this._config.cache && this._childCache.has(r)) return this._childCache.get(r);
			const o = K(this._invoker, {
				...this._config,
				basePath: s
			});
			return this._config.cache && this._childCache.set(r, o), o;
		}
		set(e, t, n, r) {
			return typeof t == "symbol" || this._invoker(h.SET, [...this._config.basePath, String(t)], [n]), !0;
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
	function K(e, t) {
		const n = function() {}, r = new yt(e, t);
		return new Proxy(n, r);
	}
	function Pe(e, t, n) {
		if (!e || typeof e != "object" || e.primitive) return e;
		const r = Ae.get(e);
		if (r) return r;
		const s = K(t, {
			channel: n ?? e.channel ?? "unknown",
			basePath: e.path ?? []
		});
		return Ae.set(e, s), re.set(s, e), s;
	}
	const wt = Pe;
	function bt(e) {
		return [
			e.localChannel,
			e.remoteChannel,
			e.sender,
			e.transportType,
			e.direction
		].join("::");
	}
	function Ct(e, t = {}) {
		const n = t.includeClosed ?? !1, r = t.status ?? (n ? void 0 : "active");
		return [...e].filter((s) => !(r && s.status !== r || t.channel && s.localChannel !== t.channel && s.remoteChannel !== t.channel || t.localChannel && s.localChannel !== t.localChannel || t.remoteChannel && s.remoteChannel !== t.remoteChannel || t.sender && s.sender !== t.sender || t.transportType && s.transportType !== t.transportType || t.direction && s.direction !== t.direction)).sort((s, o) => o.updatedAt - s.updatedAt);
	}
	var xe = class {
		_createId;
		_emitEvent;
		_connections = /* @__PURE__ */ new Map();
		constructor(e, t) {
			this._createId = e, this._emitEvent = t;
		}
		register(e) {
			const t = bt(e), n = Date.now(), r = this._connections.get(t);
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
			return Ct(this._connections.values(), e);
		}
		values() {
			return [...this._connections.values()];
		}
		clear() {
			this._connections.clear();
		}
	}, ke = class {
		_name;
		_contextType;
		_config;
		_transports = /* @__PURE__ */ new Map();
		_defaultTransport = null;
		_connectionEvents = new y({ bufferSize: 200 });
		_connectionRegistry = new xe(() => f(), (e) => this._connectionEvents.next(e));
		_pending = /* @__PURE__ */ new Map();
		_subscriptions = [];
		_inbound = new y({ bufferSize: 100 });
		_outbound = new y({ bufferSize: 100 });
		_invocations = new y({ bufferSize: 100 });
		_responses = new y({ bufferSize: 100 });
		_exposed = /* @__PURE__ */ new Map();
		_proxyCache = /* @__PURE__ */ new WeakMap();
		__getPrivate(e) {
			return this[e];
		}
		__setPrivate(e, t) {
			this[e] = t;
		}
		constructor(e) {
			const t = typeof e == "string" ? { name: e } : e;
			this._name = t.name, this._contextType = t.autoDetect !== !1 ? Ce() : "unknown", this._config = {
				name: t.name,
				autoDetect: t.autoDetect ?? !0,
				timeout: t.timeout ?? 3e4,
				reflect: t.reflect ?? dt,
				bufferSize: t.bufferSize ?? 100,
				autoListen: t.autoListen ?? !0
			}, this._config.autoListen && this._isWorkerContext() && this.listen(self);
		}
		connect(e, t = {}) {
			const n = Se(e), r = t.targetChannel ?? this._inferTargetChannel(e, n), s = this._createTransportBinding(e, n, r, t);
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
			const n = Se(e), r = t.targetChannel ?? this._inferTargetChannel(e, n), s = (i) => this._handleIncoming(i), o = this._registerConnection({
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
			return Y(n, t), this._exposed.set(e, {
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
			return Pe(e, (r, s, o) => {
				const i = t ?? e?.channel ?? this._getDefaultTarget();
				return this.invoke(i, r, s, o);
			}, t ?? e?.channel ?? this._getDefaultTarget());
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
				case "event": break;
				case "signal": this._handleSignal(e);
			}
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
				contextType: ft(e)
			});
			const { result: a, toTransfer: c, newPath: l } = await this._executeAction(n, r, s ?? [], o);
			await this._sendResponse(i, n, o, l, a, c);
		}
		async _executeAction(e, t, n, r) {
			const { result: s, toTransfer: o, path: i } = De(e, t, n, {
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
			const { response: i, transfer: a } = await Ne(e, t, this._name, n, r, s, o), c = {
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
			return K((r, s, o) => this.invoke(e, r, s, o), {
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
	function te(e) {
		return new ke(e);
	}
	let z = null;
	function St() {
		if (!z) {
			const e = Ce();
			[
				"worker",
				"shared-worker",
				"service-worker"
			].includes(e) ? z = te({
				name: "worker",
				autoListen: !0
			}) : z = te({
				name: "host",
				autoListen: !1
			});
		}
		return z;
	}
	const g = {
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
		typeof ArrayBuffer != g.udf ? ArrayBuffer : null,
		typeof MessagePort != g.udf ? MessagePort : null,
		typeof ReadableStream != g.udf ? ReadableStream : null,
		typeof WritableStream != g.udf ? WritableStream : null,
		typeof TransformStream != g.udf ? TransformStream : null,
		typeof WebTransportReceiveStream != g.udf ? WebTransportReceiveStream : null,
		typeof WebTransportSendStream != g.udf ? WebTransportSendStream : null,
		typeof AudioData != g.udf ? AudioData : null,
		typeof ImageBitmap != g.udf ? ImageBitmap : null,
		typeof VideoFrame != g.udf ? VideoFrame : null,
		typeof OffscreenCanvas != g.udf ? OffscreenCanvas : null,
		typeof RTCDataChannel != g.udf ? RTCDataChannel : null
	].filter((e) => e != null);
	function Ee() {
		try {
			const e = globalThis.location?.href;
			if (typeof e == "string" && e.length > 0) return e;
		} catch {}
		try {
			if (typeof document < "u" && typeof document.baseURI == "string" && document.baseURI.length > 0) return document.baseURI;
		} catch {}
		return "";
	}
	function Te(e) {
		const t = Ee();
		if (!t.length) throw new TypeError("[uniform] No base URL for worker resolution (missing location / document.baseURI)");
		const n = e.startsWith("/") ? e.replace(/^\//, "./") : e;
		return new URL(n, t).href;
	}
	const w = {
		name: "unknown",
		instance: null
	}, ne = /* @__PURE__ */ new Map(), ve = (e) => [...Object.values(h)].includes(e);
	var Pt = class {
		channelName;
		options;
		_channel;
		constructor(e, t = {}) {
			this.channelName = e, this.options = t, this._channel = St();
		}
		request(e, t, n, r = {}) {
			return typeof e == "string" && (e = [e]), Array.isArray(t) && ve(e) && (r = n, n = t, t = e, e = []), this._channel.invoke(this.channelName, t, e, n);
		}
		doImportModule(e, t) {
			return this._channel.import(e, this.channelName);
		}
	}, xt = class {
		channel;
		options;
		_unified;
		broadcasts = {};
		constructor(e, t = {}) {
			this.channel = e, this.options = t, this._unified = te({
				name: e,
				autoListen: !1
			}), w.name = e, w.instance = this;
		}
		createRemoteChannel(e, t = {}, n) {
			return n && (this._unified.attach(n, { targetChannel: e }), this.broadcasts[e] = n), Promise.resolve(new Pt(e, t));
		}
		getChannel() {
			return this.channel;
		}
		request(e, t, n, r = {}, s = "worker") {
			return typeof e == "string" && (e = [e]), Array.isArray(t) && ve(e) && (s = r, r = n, n = t, t = e, e = []), this._unified.invoke(s, t, e, n);
		}
		resolveResponse(e, t) {
			return Promise.resolve(t);
		}
		async handleAndResponse(e, t, n) {
			const r = await At(e, t, this.channel);
			r && n?.(r.response, r.transfer);
		}
		close() {
			this._unified.close();
		}
	};
	const kt = (e = "$host$") => {
		if (w?.instance && e === "$host$") return w.instance;
		if (ne.has(e)) return ne.get(e) ?? null;
		const t = new xt(e);
		return e === "$host$" && (w.name = e, w.instance = t), ne.set(e, t), t;
	}, Re = /* @__PURE__ */ new WeakMap(), re = /* @__PURE__ */ new WeakMap(), Ae = /* @__PURE__ */ new WeakMap(), Et = (e, t = w?.name, n) => typeof e == "object" && e != null || typeof e == "function" && e != null ? re.has(e) ? re.get(e) : Re.has(e) ? Re.get(e) : X(e) || n?.includes?.(e) || t == w?.name ? e : {
		$isDescriptor: !0,
		path: A.get(e) ?? (() => {
			const r = [f()];
			return Y(r, e), r;
		})(),
		owner: w?.name,
		channel: t,
		primitive: b(e),
		writable: !0,
		enumerable: !0,
		configurable: !0,
		argumentCount: e instanceof Function ? e.length : -1
	} : x(e) ? e : null, Tt = Symbol.for("@requestHandler"), q = Symbol.for("@descriptor"), se = (e) => x(e) || e?.[q] ? e : e?.$isDescriptor ? wt(e, async () => {}) : X(e) ? e : null, G = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new WeakMap(), Oe = (e, t) => {
		if (t != null && !Array.isArray(t) && (t = [t]), t == null || t?.length < 1) return e;
		const n = e?.[q] ?? (e?.$isDescriptor ? e : null);
		if (n && n?.owner == w?.name && (e = O(n?.path) ?? e), b(e)) return e;
		for (const r of t) if (e = e?.[r], e == null) return e;
		return e;
	}, O = (e) => {
		if (e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1) return null;
		const t = G?.get?.(e?.[0]) ?? null;
		return t != null ? Oe(t, e?.slice?.(1)) : null;
	}, Y = (e, t) => {
		const n = t?.[q] ?? (t?.$isDescriptor ? t : null);
		if (n && n?.owner == w?.name && (t = O(n?.path) ?? t), e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1) return null;
		const r = G?.get?.(e?.[0]) ?? null;
		return e?.length > 1 ? Oe(r, e?.slice?.(1, -1))[e?.[e?.length - 1]] = t : G?.set?.(e?.[0], t), (typeof t == "object" || typeof t == "function") && A?.set?.(t, e), t;
	}, Ie = (e) => (e != null && !Array.isArray(e) && (e = [e]), e == null || e?.length < 1 ? !1 : !(G?.get?.(e?.[0]) ?? null) && e?.length <= 1 ? (G?.delete?.(e?.[0]), !0) : !1), vt = (e) => {
		const t = e?.[q] ?? (e?.$isDescriptor ? e : null);
		t && t?.owner == w?.name && (e = O(t?.path) ?? e);
		const n = A?.get?.(e) ?? t?.path;
		return n == null || n?.length < 1 ? !1 : (Ie(n), (typeof e == "object" || typeof e == "function") && A?.delete?.(e), !0);
	}, Rt = (e) => {
		const t = e?.[q] ?? (e?.$isDescriptor ? e : null);
		return (A?.get?.(e) ?? t?.path) == null;
	}, T = (e) => (typeof e == "object" || typeof e == "function") && e != null, Me = {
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
	};
	function De(e, t, n, r = {}) {
		const { channel: s = "", sender: o = "", reflect: i = Me } = r, a = r.target ?? O(t), c = [];
		let l = null, _ = t;
		switch (String(e).toLowerCase()) {
			case "import":
			case h.IMPORT:
				l = import(n?.[0]);
				break;
			case "transfer":
			case h.TRANSFER:
				J(a) && s !== o && c.push(a), l = a;
				break;
			case "get":
			case h.GET: {
				const d = n?.[0], C = i.get?.(a, d) ?? a?.[d];
				l = typeof C == "function" && a != null ? C.bind(a) : C, _ = [...t, String(d)];
				break;
			}
			case "set":
			case h.SET: {
				const [d, C] = n, F = k(C, se);
				r.target ? l = i.set?.(a, d, F) ?? (a[d] = F, !0) : l = i.set?.(a, d, F) ?? Y([...t, String(d)], F);
				break;
			}
			case "apply":
			case "call":
			case h.APPLY:
			case h.CALL:
				if (typeof a == "function") {
					const d = r.context ?? (r.target ? void 0 : O(t.slice(0, -1))), C = k(n?.[0] ?? n ?? [], se);
					l = i.apply?.(a, d, C) ?? a.apply(d, C), J(l) && t?.at(-1) === "transfer" && s !== o && c.push(l);
				}
				break;
			case "construct":
			case h.CONSTRUCT:
				if (typeof a == "function") {
					const d = k(n?.[0] ?? n ?? [], se);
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
				} else l = t?.length > 0 ? Ie(t) : vt(a), l && (_ = A.get(a) ?? []);
				break;
			case "has":
			case h.HAS:
				l = i.has?.(a, n?.[0]) ?? (T(a) ? n?.[0] in a : !1);
				break;
			case "ownkeys":
			case h.OWN_KEYS:
				l = i.ownKeys?.(a) ?? (T(a) ? Object.keys(a) : []);
				break;
			case "getownpropertydescriptor":
			case "getpropertydescriptor":
			case h.GET_OWN_PROPERTY_DESCRIPTOR:
			case h.GET_PROPERTY_DESCRIPTOR:
				l = i.getOwnPropertyDescriptor?.(a, n?.[0] ?? t?.at(-1) ?? "") ?? (T(a) ? Object.getOwnPropertyDescriptor(a, n?.[0] ?? t?.at(-1) ?? "") : void 0);
				break;
			case "getprototypeof":
			case h.GET_PROTOTYPE_OF:
				l = i.getPrototypeOf?.(a) ?? (T(a) ? Object.getPrototypeOf(a) : null);
				break;
			case "setprototypeof":
			case h.SET_PROTOTYPE_OF:
				l = i.setPrototypeOf?.(a, n?.[0]) ?? (T(a) ? Object.setPrototypeOf(a, n?.[0]) : !1);
				break;
			case "isextensible":
			case h.IS_EXTENSIBLE:
				l = i.isExtensible?.(a) ?? (T(a) ? Object.isExtensible(a) : !0);
				break;
			case "preventextensions":
			case h.PREVENT_EXTENSIONS: l = i.preventExtensions?.(a) ?? (T(a) ? Object.preventExtensions(a) : !1);
		}
		return {
			result: l,
			toTransfer: c,
			path: _
		};
	}
	async function Ne(e, t, n, r, s, o, i) {
		const a = await o, c = J(a) && i.includes(a) || x(a);
		let l = s;
		!c && t !== "get" && t !== h.GET && (typeof a == "object" || typeof a == "function") && (Rt(a) ? (l = [f()], Y(l, a)) : l = A.get(a) ?? []);
		const _ = O(l), d = t === "get" || t === h.GET ? l?.at(-1) : void 0, C = O(s), F = k(a, (Qt) => Et(Qt, n, i)) ?? a;
		return {
			response: {
				channel: r,
				sender: n,
				reqId: e,
				action: t,
				type: "response",
				payload: {
					result: c ? F : null,
					type: typeof a,
					channel: r,
					sender: n,
					descriptor: {
						$isDescriptor: !0,
						path: l,
						owner: n,
						channel: n,
						primitive: b(a),
						writable: !0,
						enumerable: !0,
						configurable: !0,
						argumentCount: C instanceof Function ? C.length : -1,
						...T(_) && d != null ? Object.getOwnPropertyDescriptor(_, d) : {}
					}
				}
			},
			transfer: i
		};
	}
	async function At(e, t, n, r) {
		const { channel: s, sender: o, path: i, action: a, args: c } = e;
		if (s !== n) return null;
		const { result: l, toTransfer: _, path: d } = De(a, i, c, {
			channel: s,
			sender: o,
			...r
		});
		return Ne(t, a, n, o, d, l, _);
	}
	var It = class {
		_name;
		_transportType;
		_id = f();
		_state = "disconnected";
		_inbound = new y({ bufferSize: 1e3 });
		_outbound = new y({ bufferSize: 1e3 });
		_stateChanges = new y();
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
			return (t ? ht((n) => n.sender === t)(this._inbound) : this._inbound).subscribe(typeof e == "function" ? { next: e } : e);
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
	}, Mt = class $ {
		_connections = /* @__PURE__ */ new Map();
		static _instance = null;
		static getInstance() {
			return $._instance || ($._instance = new $()), $._instance;
		}
		getOrCreate(t, n = "internal", r = {}) {
			return this._connections.has(t) || this._connections.set(t, new It(t, n, r)), this._connections.get(t);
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
	const Le = () => Mt.getInstance(), Dt = (e, t, n) => Le().getOrCreate(e, t, n), Nt = "uniform_channels", Lt = 1, u = {
		MESSAGES: "messages",
		MAILBOX: "mailbox",
		PENDING: "pending",
		EXCHANGE: "exchange",
		TRANSACTIONS: "transactions"
	};
	var Bt = class {
		_db = null;
		_isOpen = !1;
		_openPromise = null;
		_channelName;
		_messageUpdates = new y();
		_exchangeUpdates = new y();
		constructor(e) {
			this._channelName = e;
		}
		async open() {
			return this._db && this._isOpen ? this._db : this._openPromise ? this._openPromise : (this._openPromise = new Promise((e, t) => {
				const n = indexedDB.open(Nt, Lt);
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
			return new qt(this);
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
	}, qt = class {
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
	const oe = /* @__PURE__ */ new Map();
	function Ft(e) {
		return oe.has(e) || oe.set(e, new Bt(e)), oe.get(e);
	}
	const Be = Ee(), Ht = Be.length > 0 ? new URL("../transport/Worker.ts", Be) : "";
	var qe = class {
		_channel;
		_context;
		_options;
		_connection;
		_storage;
		constructor(e, t, n = {}) {
			this._channel = e, this._context = t, this._options = n, this._connection = Dt(e), this._storage = Ft(e);
		}
		async request(e, t, n, r = {}) {
			let s = typeof e == "string" ? [e] : e, o = t, i = n;
			return Array.isArray(t) && Fe(e) && (r = n, i = t, o = e, s = []), this._context.getHost()?.request(s, o, i, r, this._channel);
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
	}, v = class {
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
			this._channel = e, this._context = t, this._options = n, this._connection = Le().getOrCreate(e, "internal", n), this._unified = new ke({
				name: e,
				autoListen: !1,
				timeout: n?.timeout
			});
		}
		createRemoteChannel(e, t = {}, n) {
			const r = Wt(n ?? this._context.$createOrUseExistingRemote(e, t, n ?? null)?.messageChannel?.port1), s = Ge(r?.target ?? r);
			return this._unified.listen(r?.target, { targetChannel: e }), r && (this._broadcasts?.set?.(e, r), s === "self" && typeof postMessage > "u" || this._unified.connect(r, { targetChannel: e }), this._context.$registerConnection({
				localChannel: this._channel,
				remoteChannel: e,
				sender: this._channel,
				direction: "outgoing",
				transportType: s
			}), this.notifyChannel(e, {
				contextId: this._context.id,
				contextName: this._context.hostName
			}, "connect")), new qe(e, this._context, t);
		}
		getChannel() {
			return this._channel;
		}
		get connection() {
			return this._connection;
		}
		request(e, t, n, r = {}, s = "worker") {
			let o = typeof e == "string" ? [e] : e, i = n;
			return Array.isArray(t) && Fe(e) && (s = r, r = n, i = t, t = e, o = []), this._unified.invoke(s, t, o ?? [], Array.isArray(i) ? i : [i]);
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
	}, Gt = class {
		_options;
		_id = f();
		_hostName;
		_host = null;
		_endpoints = /* @__PURE__ */ new Map();
		_unifiedByChannel = /* @__PURE__ */ new Map();
		_unifiedConnectionSubs = /* @__PURE__ */ new Map();
		_remoteChannels = /* @__PURE__ */ new Map();
		_deferredChannels = /* @__PURE__ */ new Map();
		_connectionEvents = new y({ bufferSize: 200 });
		_connectionRegistry = new xe(() => f(), (e) => this._emitConnectionEvent(e));
		_closed = !1;
		_globalSelf = null;
		constructor(e = {}) {
			this._options = e, this._hostName = e.name ?? `ctx-${this._id.slice(0, 8)}`, e.useGlobalSelf !== !1 && (this._globalSelf = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : null);
		}
		initHost(e) {
			if (this._host && !e) return this._host;
			const t = e ?? this._hostName;
			if (this._hostName = t, this._endpoints.has(t)) return this._host = this._endpoints.get(t).handler, this._host;
			this._host = new v(t, this, this._options.defaultOptions);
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
			const n = new v(e, this, {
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
			const r = We(t);
			if (!r) throw new Error(`Failed to create worker for channel: ${e}`);
			const s = new v(e, this, {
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
			const r = new v(e, this, {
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
			const r = new BroadcastChannel(t ?? e), s = new v(e, this, {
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
			const n = new v(e, this, {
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
			const r = new MessageChannel(), s = new v(e, this, {
				...this._options.defaultOptions,
				...n
			}), o = new v(t, this, {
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
			const r = new MessageChannel(), s = E(new Promise((i) => {
				const a = We(Ht);
				a?.addEventListener?.("message", (c) => {
					c.data.type === "channelCreated" && (r.port1?.start?.(), i(new qe(c.data.channel, this, t)));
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
	function Fe(e) {
		return [...Object.values(h)].includes(e);
	}
	function Wt(e) {
		if (!e) return null;
		if (He(e)) return e;
		const t = e, n = Ge(t);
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
	function He(e) {
		return !!e && typeof e == "object" && "target" in e && typeof e.postMessage == "function";
	}
	function Ge(e) {
		const t = He(e) ? e.target : e;
		return t ? t === "chrome-runtime" ? "chrome-runtime" : t === "chrome-tabs" ? "chrome-tabs" : t === "chrome-port" ? "chrome-port" : t === "chrome-external" ? "chrome-external" : typeof MessagePort < "u" && t instanceof MessagePort ? "message-port" : typeof BroadcastChannel < "u" && t instanceof BroadcastChannel ? "broadcast" : typeof Worker < "u" && t instanceof Worker ? "worker" : typeof WebSocket < "u" && t instanceof WebSocket ? "websocket" : typeof chrome < "u" && typeof t == "object" && t && typeof t.postMessage == "function" && t.onMessage?.addListener ? "chrome-port" : typeof self < "u" && t === self ? "self" : "internal" : "internal";
	}
	function We(e) {
		if (e instanceof Worker) return e;
		if (e instanceof URL) return new Worker(e.href, { type: "module" });
		if (typeof e == "function") try {
			return new e({ type: "module" });
		} catch {
			return e({ type: "module" });
		}
		return typeof e == "string" ? e.startsWith("/") ? new Worker(Te(e.replace(/^\//, "./")), { type: "module" }) : URL.canParse(e) || e.startsWith("./") ? new Worker(Te(e), { type: "module" }) : new Worker(URL.createObjectURL(new Blob([e], { type: "application/javascript" })), { type: "module" }) : e instanceof Blob || e instanceof File ? new Worker(URL.createObjectURL(e), { type: "module" }) : e ?? (typeof self < "u" ? self : null);
	}
	const Ut = /* @__PURE__ */ new Map();
	function $t(e = {}) {
		const t = new Gt(e);
		return e.name && Ut.set(e.name, t), t;
	}
	var Kt = class {
		_context;
		_config;
		_subscriptions = [];
		_incomingConnections = new y({ bufferSize: 100 });
		_channelCreated = new y({ bufferSize: 100 });
		_channelClosed = new y();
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
			}, this._context = $t({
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
	let ie = null;
	function zt(e) {
		return ie || (ie = new Kt(e)), ie;
	}
	let ae = null;
	const V = () => (ae || (ae = zt({ name: "worker" })), ae);
	new Proxy({}, {
		get(e, t) {
			const n = V(), r = n?.[t];
			return typeof r == "function" ? r.bind(n) : r;
		},
		has(e, t) {
			return t in V();
		},
		ownKeys() {
			return Reflect.ownKeys(V());
		},
		getOwnPropertyDescriptor(e, t) {
			const n = Reflect.getOwnPropertyDescriptor(V(), t);
			return n ? {
				...n,
				configurable: !0
			} : void 0;
		}
	});
	var j = class {
		_channelName;
		_config;
		_port;
		_subs = /* @__PURE__ */ new Set();
		_pending = /* @__PURE__ */ new Map();
		_listening = !1;
		_cleanup = null;
		_portId = f();
		_state = new y();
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
	function ce(e, t) {
		const n = new MessageChannel();
		return {
			local: new j(n.port1, e, t),
			remote: n.port2,
			transfer: () => n.port2
		};
	}
	var Ue = class {
		_target;
		_channelName;
		_config;
		_transport = null;
		_state = new y();
		_handshakeComplete = !1;
		constructor(e, t, n = {}) {
			this._target = e, this._channelName = t, this._config = n;
		}
		async connect() {
			if (this._transport && this._handshakeComplete) return this._transport;
			this._state.next("connecting");
			const { local: e, remote: t } = ce(this._channelName, this._config);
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
				const o = new j(s.ports[0], e, n);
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
	Ue.listen;
	const $e = (e, t = "worker") => {
		const n = kt(t ?? "worker");
		return Object.keys(e).forEach((r) => {
			e[r];
		}), n;
	};
	var Xt = Xe({
		getDirHandle: () => D,
		getFileSystemRoot: () => I,
		handlers: () => R,
		normalizePath: () => M,
		resolveFileSystemHandle: () => Ke
	}), W, U, I, M, Ke, D, R, ze, N, Ye = je((() => {
		W = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map(), I = async (e = "") => e && W.has(e) ? W.get(e) : await navigator.storage.getDirectory(), M = (e) => e?.trim?.()?.replace(/\/+/g, "/") || "/", Ke = async (e, t, n = !1) => {
			const r = M(t).split("/").filter((o) => o && o !== ".");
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
		}, D = async (e, t, n) => {
			const r = M(t).split("/").filter((o) => o);
			let s = e;
			for (const o of r) s = await s.getDirectoryHandle(o, { create: n });
			return s;
		}, R = {
			mount: async ({ id: e, handle: t }) => (W.set(e, t), !0),
			unmount: async ({ id: e }) => (W.delete(e), !0),
			readDirectory: async ({ rootId: e, path: t, create: n }) => {
				try {
					const r = await I(e), s = await D(r, t, n), o = [];
					for await (const [i, a] of s.entries()) o.push([i, a]);
					return o;
				} catch (r) {
					return console.warn("Worker readDirectory error:", r), [];
				}
			},
			readFile: async ({ rootId: e, path: t, type: n }) => {
				try {
					const r = await I(e), s = M(t).split("/").filter((c) => c), o = s.pop(), i = s.join("/"), a = await (await (await D(r, i, !1)).getFileHandle(o, { create: !1 })).getFile();
					return n === "text" ? await a.text() : n === "arrayBuffer" ? await a.arrayBuffer() : a;
				} catch (r) {
					return console.warn("Worker readFile error:", r), null;
				}
			},
			writeFile: async ({ rootId: e, path: t, data: n }) => {
				try {
					const r = await I(e), s = M(t).split("/").filter((c) => c), o = s.pop(), i = s.join("/"), a = await (await (await D(r, i, !0)).getFileHandle(o, { create: !0 })).createWritable();
					return await a.write(n), await a.close(), !0;
				} catch (r) {
					return console.warn("Worker writeFile error:", r), !1;
				}
			},
			remove: async ({ rootId: e, path: t, recursive: n }) => {
				try {
					const r = await I(e), s = M(t).split("/").filter((a) => a), o = s.pop(), i = s.join("/");
					return await (await D(r, i, !1)).removeEntry(o, { recursive: n }), !0;
				} catch {
					return !1;
				}
			},
			observe: async ({ rootId: e, path: t, id: n }) => {
				try {
					if (U.has(n)) return !0;
					const r = await I(e), s = await D(r, t, !1);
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
						return o.observe(s), U.set(n, o), !0;
					}
					return !1;
				} catch {
					return !1;
				}
			},
			unobserve: async ({ id: e }) => {
				const t = U.get(e);
				return t && (t.disconnect(), U.delete(e)), !0;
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
		}, ze = "opfs-sw-bridge-v1", N = null;
		try {
			typeof BroadcastChannel < "u" && (N = new BroadcastChannel(ze), N.onmessage = async (e) => {
				const t = e?.data || {};
				if (!t || typeof t != "object" || t?.type !== "opfs-sw-request") return;
				const n = String(t?.requestId || ""), r = String(t?.action || ""), s = t?.payload;
				if (!n || !r) return;
				const o = R[r];
				if (!o) {
					N?.postMessage?.({
						type: "opfs-sw-response",
						requestId: n,
						ok: !1,
						error: `Unknown operation type: ${r}`
					});
					return;
				}
				try {
					const i = await o(s);
					N?.postMessage?.({
						type: "opfs-sw-response",
						requestId: n,
						ok: !0,
						result: i
					});
				} catch (i) {
					N?.postMessage?.({
						type: "opfs-sw-response",
						requestId: n,
						ok: !1,
						error: i?.message || String(i)
					});
				}
			});
		} catch {
			N = null;
		}
		self.addEventListener("message", async (e) => {
			if (!e.data || typeof e.data != "object") return;
			const { id: t, type: n, payload: r } = e.data;
			if (R[n]) try {
				const s = await R[n](r);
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
	Ye(), R && $e(R);
	const Jt = async (e) => {
		try {
			if (e.type === "batch") {
				const t = [];
				for (const n of e.payload) {
					const r = await Ve(n);
					t.push(r);
				}
				return t;
			} else return await Ve(e);
		} catch (t) {
			throw console.error("[OPFS Worker] Message processing error:", t), t;
		}
	}, Ve = async (e) => {
		const t = R[e.type];
		if (!t) throw new Error(`Unknown message type: ${e.type}`);
		return await t(e.payload);
	};
	globalThis.processMessage = Jt, (async () => {
		try {
			const e = (await Promise.resolve().then(() => (Ye(), Xt))).handlers;
			e && $e(e), console.log("[OPFS Worker] Initialized with handlers:", Object.keys(e || {}));
		} catch (e) {
			console.error("[OPFS Worker] Failed to initialize:", e);
		}
	})();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiYXNzZXRzL09QRlMudW5pZm9ybS53b3JrZXItIX57MDAwfX4uanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIihmdW5jdGlvbigpIHtcblxuLy8gXFwwcm9sbGRvd24vcnVudGltZS5qc1xuXHR2YXIgX19kZWZQcm9wID0gT2JqZWN0LmRlZmluZVByb3BlcnR5O1xuXHR2YXIgX19lc21NaW4gPSAoZm4sIHJlcywgZXJyKSA9PiAoKSA9PiB7XG5cdFx0aWYgKGVycikgdGhyb3cgZXJyWzBdO1xuXHRcdHRyeSB7XG5cdFx0XHRyZXR1cm4gZm4gJiYgKHJlcyA9IGZuKGZuID0gMCkpLCByZXM7XG5cdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0dGhyb3cgZXJyID0gW2VdLCBlO1xuXHRcdH1cblx0fTtcblx0dmFyIF9fZXhwb3J0QWxsID0gKGFsbCwgbm9fc3ltYm9scykgPT4ge1xuXHRcdGxldCB0YXJnZXQgPSB7fTtcblx0XHRmb3IgKHZhciBuYW1lIGluIGFsbCkge1xuXHRcdFx0X19kZWZQcm9wKHRhcmdldCwgbmFtZSwge1xuXHRcdFx0XHRnZXQ6IGFsbFtuYW1lXSxcblx0XHRcdFx0ZW51bWVyYWJsZTogdHJ1ZVxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGlmICghbm9fc3ltYm9scykge1xuXHRcdFx0X19kZWZQcm9wKHRhcmdldCwgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiBcIk1vZHVsZVwiIH0pO1xuXHRcdH1cblx0XHRyZXR1cm4gdGFyZ2V0O1xuXHR9O1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L3R5cGVzL0ludGVyZmFjZS50c1xuXHRsZXQgV1JlZmxlY3RBY3Rpb24gPSAvKiBAX19QVVJFX18gKi8gZnVuY3Rpb24oV1JlZmxlY3RBY3Rpb24pIHtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkdFVFwiXSA9IFwiZ2V0XCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJTRVRcIl0gPSBcInNldFwiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiQ0FMTFwiXSA9IFwiY2FsbFwiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiQVBQTFlcIl0gPSBcImFwcGx5XCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJDT05TVFJVQ1RcIl0gPSBcImNvbnN0cnVjdFwiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiREVMRVRFXCJdID0gXCJkZWxldGVcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkRFTEVURV9QUk9QRVJUWVwiXSA9IFwiZGVsZXRlUHJvcGVydHlcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkhBU1wiXSA9IFwiaGFzXCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJPV05fS0VZU1wiXSA9IFwib3duS2V5c1wiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiR0VUX09XTl9QUk9QRVJUWV9ERVNDUklQVE9SXCJdID0gXCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkdFVF9QUk9QRVJUWV9ERVNDUklQVE9SXCJdID0gXCJnZXRQcm9wZXJ0eURlc2NyaXB0b3JcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIkdFVF9QUk9UT1RZUEVfT0ZcIl0gPSBcImdldFByb3RvdHlwZU9mXCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJTRVRfUFJPVE9UWVBFX09GXCJdID0gXCJzZXRQcm90b3R5cGVPZlwiO1xuXHRcdFdSZWZsZWN0QWN0aW9uW1wiSVNfRVhURU5TSUJMRVwiXSA9IFwiaXNFeHRlbnNpYmxlXCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJQUkVWRU5UX0VYVEVOU0lPTlNcIl0gPSBcInByZXZlbnRFeHRlbnNpb25zXCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJUUkFOU0ZFUlwiXSA9IFwidHJhbnNmZXJcIjtcblx0XHRXUmVmbGVjdEFjdGlvbltcIklNUE9SVFwiXSA9IFwiaW1wb3J0XCI7XG5cdFx0V1JlZmxlY3RBY3Rpb25bXCJESVNQT1NFXCJdID0gXCJkaXNwb3NlXCI7XG5cdFx0cmV0dXJuIFdSZWZsZWN0QWN0aW9uO1xuXHR9KHt9KTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvY29yZS9UcmFuc3BvcnRDb3JlLnRzXG5cdGNvbnN0IFRSQU5TUE9SVF9UWVBFX0FMSUFTRVMgPSB7XG5cdFx0XCJ3c1wiOiBcIndlYnNvY2tldFwiLFxuXHRcdFwic29ja2V0XCI6IFwid2Vic29ja2V0XCIsXG5cdFx0XCJzb2NrZXRpb1wiOiBcInNvY2tldC1pb1wiLFxuXHRcdFwic2VydmljZVwiOiBcInNlcnZpY2Utd29ya2VyXCIsXG5cdFx0XCJzd1wiOiBcInNlcnZpY2Utd29ya2VyXCIsXG5cdFx0XCJzZXJ2aWNlLXdvcmtlci1jbGllbnRcIjogXCJzZXJ2aWNlLXdvcmtlclwiLFxuXHRcdFwic2VydmljZS13b3JrZXItaG9zdFwiOiBcInNlcnZpY2Utd29ya2VyXCIsXG5cdFx0XCJyaW5nLWJ1ZmZlclwiOiBcImF0b21pY3NcIlxuXHR9O1xuXHRmdW5jdGlvbiBub3JtYWxpemVUcmFuc3BvcnRUeXBlQWxpYXModHJhbnNwb3J0KSB7XG5cdFx0Y29uc3QgcmF3ID0gU3RyaW5nKHRyYW5zcG9ydCA/PyBcIlwiKS50cmltKCkudG9Mb3dlckNhc2UoKTtcblx0XHRpZiAoIXJhdykgcmV0dXJuIFwiaW50ZXJuYWxcIjtcblx0XHRyZXR1cm4gVFJBTlNQT1JUX1RZUEVfQUxJQVNFU1tyYXddID8/IHJhdztcblx0fVxuXHRmdW5jdGlvbiBkZXRlY3RUcmFuc3BvcnRUeXBlJDEodHJhbnNwb3J0KSB7XG5cdFx0aWYgKHR5cGVvZiB0cmFuc3BvcnQgPT09IFwic3RyaW5nXCIpIHJldHVybiBub3JtYWxpemVUcmFuc3BvcnRUeXBlQWxpYXModHJhbnNwb3J0KTtcblx0XHRpZiAodHlwZW9mIFdvcmtlciAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0cmFuc3BvcnQgaW5zdGFuY2VvZiBXb3JrZXIpIHJldHVybiBcIndvcmtlclwiO1xuXHRcdGlmICh0eXBlb2YgU2hhcmVkV29ya2VyICE9PSBcInVuZGVmaW5lZFwiICYmIHRyYW5zcG9ydCBpbnN0YW5jZW9mIFNoYXJlZFdvcmtlcikgcmV0dXJuIFwic2hhcmVkLXdvcmtlclwiO1xuXHRcdGlmICh0eXBlb2YgTWVzc2FnZVBvcnQgIT09IFwidW5kZWZpbmVkXCIgJiYgdHJhbnNwb3J0IGluc3RhbmNlb2YgTWVzc2FnZVBvcnQpIHJldHVybiBcIm1lc3NhZ2UtcG9ydFwiO1xuXHRcdGlmICh0eXBlb2YgQnJvYWRjYXN0Q2hhbm5lbCAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0cmFuc3BvcnQgaW5zdGFuY2VvZiBCcm9hZGNhc3RDaGFubmVsKSByZXR1cm4gXCJicm9hZGNhc3RcIjtcblx0XHRpZiAodHlwZW9mIFdlYlNvY2tldCAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0cmFuc3BvcnQgaW5zdGFuY2VvZiBXZWJTb2NrZXQpIHJldHVybiBcIndlYnNvY2tldFwiO1xuXHRcdGlmICh0eXBlb2YgUlRDRGF0YUNoYW5uZWwgIT09IFwidW5kZWZpbmVkXCIgJiYgdHJhbnNwb3J0IGluc3RhbmNlb2YgUlRDRGF0YUNoYW5uZWwpIHJldHVybiBcInJ0Yy1kYXRhXCI7XG5cdFx0aWYgKHR5cGVvZiBjaHJvbWUgIT09IFwidW5kZWZpbmVkXCIgJiYgdHJhbnNwb3J0ICYmIHR5cGVvZiB0cmFuc3BvcnQgPT09IFwib2JqZWN0XCIgJiYgdHlwZW9mIHRyYW5zcG9ydC5wb3N0TWVzc2FnZSA9PT0gXCJmdW5jdGlvblwiICYmIHRyYW5zcG9ydC5vbk1lc3NhZ2U/LmFkZExpc3RlbmVyKSByZXR1cm4gXCJjaHJvbWUtcG9ydFwiO1xuXHRcdHJldHVybiBcImludGVybmFsXCI7XG5cdH1cblxuLy8gLi4vY29yZS50cy9zcmMvdXRpbHMvUHJpbWl0aXZlLnRzXG5cdGNvbnN0ICRmeHkgPSBTeW1ib2wuZm9yKFwiQGZpeFwiKTtcblx0LyoqXG5cdCogQ2hlY2sgaWYgYSB2YWx1ZSBpcyBhIHByaW1pdGl2ZSB0eXBlIChudWxsLCBzdHJpbmcsIG51bWJlciwgYm9vbGVhbiwgYmlnaW50LCBvciB1bmRlZmluZWQpLlxuXHQqIEBwYXJhbSBvYmogLSBUaGUgdmFsdWUgdG8gY2hlY2tcblx0KiBAcmV0dXJucyBUcnVlIGlmIHRoZSB2YWx1ZSBpcyBhIHByaW1pdGl2ZSB0eXBlLCBmYWxzZSBvdGhlcndpc2Vcblx0Ki9cblx0Y29uc3QgaXNQcmltaXRpdmUgPSAob2JqKSA9PiB7XG5cdFx0cmV0dXJuIHR5cGVvZiBvYmogPT0gXCJzdHJpbmdcIiB8fCB0eXBlb2Ygb2JqID09IFwibnVtYmVyXCIgfHwgdHlwZW9mIG9iaiA9PSBcImJvb2xlYW5cIiB8fCB0eXBlb2Ygb2JqID09IFwiYmlnaW50XCIgfHwgdHlwZW9mIG9iaiA9PSBcInVuZGVmaW5lZFwiIHx8IG9iaiA9PSBudWxsO1xuXHR9O1xuXHRjb25zdCB0cnlQYXJzZUJ5SGludCA9ICh2YWx1ZSwgaGludCkgPT4ge1xuXHRcdGlmICghaXNQcmltaXRpdmUodmFsdWUpKSByZXR1cm4gbnVsbDtcblx0XHRpZiAoaGludCA9PSBcIm51bWJlclwiKSByZXR1cm4gTnVtYmVyKHZhbHVlKSB8fCAwO1xuXHRcdGlmIChoaW50ID09IFwic3RyaW5nXCIpIHJldHVybiBTdHJpbmcodmFsdWUpIHx8IFwiXCI7XG5cdFx0aWYgKGhpbnQgPT0gXCJib29sZWFuXCIpIHJldHVybiAhIXZhbHVlO1xuXHRcdHJldHVybiB2YWx1ZTtcblx0fTtcblx0Y29uc3QgdW53cmFwID0gKG9iaiwgZmFsbGJhY2spID0+IHtcblx0XHRyZXR1cm4gb2JqPy5bJGZ4eV0gPz8gKG9iaiAhPSBudWxsID8gb2JqIDogZmFsbGJhY2spID8/IGZhbGxiYWNrO1xuXHR9O1xuXHRjb25zdCBmaXhGeCA9IChvYmopID0+IHtcblx0XHRpZiAodHlwZW9mIG9iaiA9PSBcImZ1bmN0aW9uXCIgfHwgb2JqID09IG51bGwpIHJldHVybiBvYmo7XG5cdFx0Y29uc3QgZnggPSBmdW5jdGlvbigpIHt9O1xuXHRcdGZ4WyRmeHldID0gb2JqO1xuXHRcdHJldHVybiBmeDtcblx0fTtcblx0Y29uc3QgZ2V0UmFuZG9tVmFsdWVzID0gKGFycmF5KSA9PiB7XG5cdFx0cmV0dXJuIGNyeXB0bz8uZ2V0UmFuZG9tVmFsdWVzID8gY3J5cHRvPy5nZXRSYW5kb21WYWx1ZXM/LihhcnJheSkgOiAoKCkgPT4ge1xuXHRcdFx0Y29uc3QgdmFsdWVzID0gbmV3IFVpbnQ4QXJyYXkoYXJyYXkubGVuZ3RoKTtcblx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgYXJyYXkubGVuZ3RoOyBpKyspIHZhbHVlc1tpXSA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDI1Nik7XG5cdFx0XHRyZXR1cm4gdmFsdWVzO1xuXHRcdH0pKCk7XG5cdH07XG5cdGNvbnN0IFVVSUR2NCA9ICgpID0+IGNyeXB0bz8ucmFuZG9tVVVJRCA/IGNyeXB0bz8ucmFuZG9tVVVJRD8uKCkgOiBcIjEwMDAwMDAwLTEwMDAtNDAwMC04MDAwLTEwMDAwMDAwMDAwMFwiLnJlcGxhY2UoL1swMThdL2csIChjKSA9PiAoK2MgXiBnZXRSYW5kb21WYWx1ZXM/LigvKiBAX19QVVJFX18gKi8gbmV3IFVpbnQ4QXJyYXkoMSkpPy5bMF0gJiAxNSA+PiArYyAvIDQpLnRvU3RyaW5nKDE2KSk7XG5cdGNvbnN0IHVud3JhcEFycmF5ID0gKGFycikgPT4ge1xuXHRcdGlmIChBcnJheS5pc0FycmF5KGFycikpIHJldHVybiBhcnI/LmZsYXRNYXA/LigoZWwpID0+IHtcblx0XHRcdGlmIChBcnJheS5pc0FycmF5KGVsKSkgcmV0dXJuIHVud3JhcEFycmF5KGVsKTtcblx0XHRcdHJldHVybiBlbDtcblx0XHR9KTtcblx0XHRlbHNlIHJldHVybiBhcnI7XG5cdH07XG5cdGNvbnN0IGlzTm90Q29tcGxleEFycmF5ID0gKGFycikgPT4ge1xuXHRcdHJldHVybiB1bndyYXBBcnJheShhcnIpPy5ldmVyeT8uKGlzQ2FuSnVzdFJldHVybik7XG5cdH07XG5cdGNvbnN0IGlzQ2FuSnVzdFJldHVybiA9IChvYmopID0+IHtcblx0XHRyZXR1cm4gaXNQcmltaXRpdmUob2JqKSB8fCB0eXBlb2YgU2hhcmVkQXJyYXlCdWZmZXIgPT0gXCJmdW5jdGlvblwiICYmIG9iaiBpbnN0YW5jZW9mIFNoYXJlZEFycmF5QnVmZmVyIHx8IGlzVHlwZWRBcnJheShvYmopIHx8IEFycmF5LmlzQXJyYXkob2JqKSAmJiBpc05vdENvbXBsZXhBcnJheShvYmopO1xuXHR9O1xuXHRjb25zdCBpc1R5cGVkQXJyYXkgPSAodmFsdWUpID0+IHtcblx0XHRyZXR1cm4gQXJyYXlCdWZmZXIuaXNWaWV3KHZhbHVlKSAmJiAhKHZhbHVlIGluc3RhbmNlb2YgRGF0YVZpZXcpO1xuXHR9O1xuXHRjb25zdCBpc0NhblRyYW5zZmVyID0gKG9iaikgPT4ge1xuXHRcdHJldHVybiBpc1ByaW1pdGl2ZShvYmopIHx8IHR5cGVvZiBBcnJheUJ1ZmZlciA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgQXJyYXlCdWZmZXIgfHwgdHlwZW9mIE1lc3NhZ2VQb3J0ID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBNZXNzYWdlUG9ydCB8fCB0eXBlb2YgUmVhZGFibGVTdHJlYW0gPT0gXCJmdW5jdGlvblwiICYmIG9iaiBpbnN0YW5jZW9mIFJlYWRhYmxlU3RyZWFtIHx8IHR5cGVvZiBXcml0YWJsZVN0cmVhbSA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgV3JpdGFibGVTdHJlYW0gfHwgdHlwZW9mIFRyYW5zZm9ybVN0cmVhbSA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgVHJhbnNmb3JtU3RyZWFtIHx8IHR5cGVvZiBJbWFnZUJpdG1hcCA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgSW1hZ2VCaXRtYXAgfHwgdHlwZW9mIFZpZGVvRnJhbWUgPT0gXCJmdW5jdGlvblwiICYmIG9iaiBpbnN0YW5jZW9mIFZpZGVvRnJhbWUgfHwgdHlwZW9mIE9mZnNjcmVlbkNhbnZhcyA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgT2Zmc2NyZWVuQ2FudmFzIHx8IHR5cGVvZiBSVENEYXRhQ2hhbm5lbCA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgUlRDRGF0YUNoYW5uZWwgfHwgdHlwZW9mIEF1ZGlvRGF0YSA9PSBcImZ1bmN0aW9uXCIgJiYgb2JqIGluc3RhbmNlb2YgQXVkaW9EYXRhIHx8IHR5cGVvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtIHx8IHR5cGVvZiBXZWJUcmFuc3BvcnRTZW5kU3RyZWFtID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBXZWJUcmFuc3BvcnRTZW5kU3RyZWFtIHx8IHR5cGVvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtID09IFwiZnVuY3Rpb25cIiAmJiBvYmogaW5zdGFuY2VvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtO1xuXHR9O1xuXG4vLyAuLi9jb3JlLnRzL3NyYy91dGlscy9SZXNvbHZlZC50c1xuXHRjb25zdCAkcHJvbWlzZSA9IFN5bWJvbC5mb3IoXCJAcHJvbWlzZVwiKTtcblx0Y29uc3QgU0tJUF9LRVlTID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoW1xuXHRcdFN5bWJvbC5mb3IoXCJAZXh0cmFjdFwiKSxcblx0XHRTeW1ib2wuZm9yKFwiQG9yaWdpblwiKSxcblx0XHRTeW1ib2wuZm9yKFwiQHJlZ2lzdHJ5XCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAdmFsdWVcIiksXG5cdFx0U3ltYm9sLmZvcihcIkBwcm9taXNlXCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAYmVoYXZpb3JcIiksXG5cdFx0U3ltYm9sLmZvcihcIkB0cmlnZ2VyXCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAc3Vic2NyaWJlXCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAcmVhbFByb3BcIiksXG5cdFx0U3ltYm9sLmZvcihcIkB0cmlnZ2VyLWxvY2tcIiksXG5cdFx0U3ltYm9sLmZvcihcIkB0cmlnZ2VyLWxlc3NcIiksXG5cdFx0U3ltYm9sLmZvcihcIkB0cmlnZ2VyLWNvbnRyb2xcIiksXG5cdFx0U3ltYm9sLmZvcihcIkBpc05vdEVxdWFsXCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAZml4XCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAdGFyZ2V0XCIpLFxuXHRcdFN5bWJvbC5mb3IoXCJAcmVzb2x2ZWRcIilcblx0XSk7XG5cdGNvbnN0IGlzVGhlbmFibGUkMSA9ICh2YWx1ZSkgPT4gdmFsdWUgaW5zdGFuY2VvZiBQcm9taXNlIHx8IHR5cGVvZiB2YWx1ZT8udGhlbiA9PSBcImZ1bmN0aW9uXCI7XG5cdGNvbnN0IHNldHRsZU9uZSA9ICh2YWx1ZSkgPT4gUHJvbWlzZS5yZXNvbHZlKHZhbHVlKS50aGVuKCh2KSA9PiAoe1xuXHRcdHN0YXR1czogXCJmdWxmaWxsZWRcIixcblx0XHR2YWx1ZTogdlxuXHR9KSwgKHJlYXNvbikgPT4gKHtcblx0XHRzdGF0dXM6IFwicmVqZWN0ZWRcIixcblx0XHRyZWFzb25cblx0fSkpO1xuXHRjb25zdCBvd25FbnVtZXJhYmxlS2V5cyA9IChvYmopID0+IFJlZmxlY3Qub3duS2V5cyhvYmopLmZpbHRlcigoa2V5KSA9PiB7XG5cdFx0aWYgKFNLSVBfS0VZUy5oYXMoa2V5KSkgcmV0dXJuIGZhbHNlO1xuXHRcdGNvbnN0IGRlc2MgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKG9iaiwga2V5KTtcblx0XHRyZXR1cm4gZGVzYyAhPT0gdm9pZCAwICYmIGRlc2MuZW51bWVyYWJsZTtcblx0fSk7XG5cdC8qKiBUcnVlIHdoZW4gYSB2YWx1ZSAob3IgYSBuZXN0ZWQgZW51bWVyYWJsZSBmaWVsZCkgc3RpbGwgbmVlZHMgYSBQcm9taXNlIGNvbWJpbmF0b3IuICovXG5cdGNvbnN0IGhhc1BlbmRpbmdQcm9taXNlcyA9ICh2YWx1ZSwgc2VlbikgPT4ge1xuXHRcdGlmICh2YWx1ZSA9PSBudWxsIHx8IGlzUHJpbWl0aXZlKHZhbHVlKSkgcmV0dXJuIGZhbHNlO1xuXHRcdGlmIChpc1RoZW5hYmxlJDEodmFsdWUpIHx8IGlzVGhlbmFibGUkMSh2YWx1ZT8uWyRwcm9taXNlXSkpIHJldHVybiB0cnVlO1xuXHRcdGlmICh0eXBlb2YgdmFsdWUgIT0gXCJvYmplY3RcIiAmJiB0eXBlb2YgdmFsdWUgIT0gXCJmdW5jdGlvblwiKSByZXR1cm4gZmFsc2U7XG5cdFx0Y29uc3Qgc2VlblNldCA9IHNlZW4gPz8gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrU2V0KCk7XG5cdFx0aWYgKHNlZW5TZXQuaGFzKHZhbHVlKSkgcmV0dXJuIGZhbHNlO1xuXHRcdHNlZW5TZXQuYWRkKHZhbHVlKTtcblx0XHRpZiAoQXJyYXkuaXNBcnJheSh2YWx1ZSkpIHJldHVybiB2YWx1ZS5zb21lKChpdGVtKSA9PiBoYXNQZW5kaW5nUHJvbWlzZXMoaXRlbSwgc2VlblNldCkpO1xuXHRcdGlmICh2YWx1ZSBpbnN0YW5jZW9mIE1hcCkgcmV0dXJuIFsuLi52YWx1ZS52YWx1ZXMoKV0uc29tZSgoaXRlbSkgPT4gaGFzUGVuZGluZ1Byb21pc2VzKGl0ZW0sIHNlZW5TZXQpKTtcblx0XHRpZiAodmFsdWUgaW5zdGFuY2VvZiBTZXQpIHJldHVybiBbLi4udmFsdWUudmFsdWVzKCldLnNvbWUoKGl0ZW0pID0+IGhhc1BlbmRpbmdQcm9taXNlcyhpdGVtLCBzZWVuU2V0KSk7XG5cdFx0cmV0dXJuIG93bkVudW1lcmFibGVLZXlzKHZhbHVlKS5zb21lKChrZXkpID0+IGhhc1BlbmRpbmdQcm9taXNlcyh2YWx1ZVtrZXldLCBzZWVuU2V0KSk7XG5cdH07XG5cdGZ1bmN0aW9uIHJlc29sdmVkRGVlcCh2YWx1ZSwgbW9kZSwgc2Vlbikge1xuXHRcdGlmICh2YWx1ZSA9PSBudWxsIHx8IGlzUHJpbWl0aXZlKHZhbHVlKSB8fCB0eXBlb2YgdmFsdWUgPT0gXCJzeW1ib2xcIikgcmV0dXJuIHZhbHVlO1xuXHRcdGlmIChpc1RoZW5hYmxlJDEodmFsdWUpKSByZXR1cm4gdmFsdWU7XG5cdFx0Y29uc3Qgc2xvdCA9IHZhbHVlPy5bJHByb21pc2VdO1xuXHRcdGlmIChpc1RoZW5hYmxlJDEoc2xvdCkpIHJldHVybiBzbG90O1xuXHRcdGlmICh0eXBlb2YgdmFsdWUgIT0gXCJvYmplY3RcIiAmJiB0eXBlb2YgdmFsdWUgIT0gXCJmdW5jdGlvblwiKSByZXR1cm4gdmFsdWU7XG5cdFx0aWYgKHNlZW4uaGFzKHZhbHVlKSkgcmV0dXJuIHZhbHVlO1xuXHRcdHNlZW4uYWRkKHZhbHVlKTtcblx0XHRpZiAoQXJyYXkuaXNBcnJheSh2YWx1ZSkpIHtcblx0XHRcdGNvbnN0IGl0ZW1zID0gdmFsdWUubWFwKChpdGVtKSA9PiByZXNvbHZlZERlZXAoaXRlbSwgbW9kZSwgc2VlbikpO1xuXHRcdFx0cmV0dXJuIG1vZGUgPT0gXCJzZXR0bGVkXCIgPyBQcm9taXNlLmFsbFNldHRsZWQoaXRlbXMpIDogUHJvbWlzZS5hbGwoaXRlbXMpO1xuXHRcdH1cblx0XHRpZiAodmFsdWUgaW5zdGFuY2VvZiBTZXQpIHtcblx0XHRcdGNvbnN0IGl0ZW1zID0gWy4uLnZhbHVlLnZhbHVlcygpXS5tYXAoKGl0ZW0pID0+IHJlc29sdmVkRGVlcChpdGVtLCBtb2RlLCBzZWVuKSk7XG5cdFx0XHRyZXR1cm4gbW9kZSA9PSBcInNldHRsZWRcIiA/IFByb21pc2UuYWxsU2V0dGxlZChpdGVtcykgOiBQcm9taXNlLmFsbChpdGVtcyk7XG5cdFx0fVxuXHRcdGNvbnN0IHJlY29yZCA9IHt9O1xuXHRcdGlmICh2YWx1ZSBpbnN0YW5jZW9mIE1hcCkgZm9yIChjb25zdCBba2V5LCBpdGVtXSBvZiB2YWx1ZS5lbnRyaWVzKCkpIHJlY29yZFtrZXldID0gcmVzb2x2ZWREZWVwKGl0ZW0sIG1vZGUsIHNlZW4pO1xuXHRcdGVsc2UgZm9yIChjb25zdCBrZXkgb2Ygb3duRW51bWVyYWJsZUtleXModmFsdWUpKSByZWNvcmRba2V5XSA9IHJlc29sdmVkRGVlcCh2YWx1ZVtrZXldLCBtb2RlLCBzZWVuKTtcblx0XHRyZXR1cm4gbW9kZSA9PSBcInNldHRsZWRcIiA/IFByb21pc2UuYWxsU2V0dGxlZEtleWVkKHJlY29yZCkgOiBQcm9taXNlLmFsbEtleWVkKHJlY29yZCk7XG5cdH1cblx0LyoqXG5cdCogQXdhaXQgYSB2YWx1ZSB3aXRoIHRoZSBtYXRjaGluZyBQcm9taXNlIGNvbWJpbmF0b3IgKGBhbGxgIC8gYGFsbEtleWVkYCAvIHNldHRsZWQgdmFyaWFudHMpLlxuXHQqIE5lc3RlZCByZWNvcmRzLCBhcnJheXMsIG1hcHMsIHNldHMsIGFuZCBgQHByb21pc2VgIHNsb3RzIGFyZSB3YWxrZWQgb25jZS5cblx0Ki9cblx0ZnVuY3Rpb24gcmVzb2x2ZWQodmFsdWUsIG1vZGUgPSBcImFsbFwiKSB7XG5cdFx0aWYgKGlzVGhlbmFibGUkMSh2YWx1ZSkpIHJldHVybiBtb2RlID09IFwic2V0dGxlZFwiID8gc2V0dGxlT25lKHZhbHVlKSA6IFByb21pc2UucmVzb2x2ZSh2YWx1ZSk7XG5cdFx0Y29uc3Qgc2xvdCA9IHZhbHVlPy5bJHByb21pc2VdO1xuXHRcdGlmIChpc1RoZW5hYmxlJDEoc2xvdCkpIHJldHVybiBtb2RlID09IFwic2V0dGxlZFwiID8gc2V0dGxlT25lKHNsb3QpIDogUHJvbWlzZS5yZXNvbHZlKHNsb3QpO1xuXHRcdHJldHVybiBQcm9taXNlLnJlc29sdmUocmVzb2x2ZWREZWVwKHZhbHVlLCBtb2RlLCAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtTZXQoKSkpO1xuXHR9XG5cdHJlc29sdmVkLmFsbCA9ICh2YWx1ZSkgPT4gcmVzb2x2ZWQodmFsdWUsIFwiYWxsXCIpO1xuXHRyZXNvbHZlZC5hbGxTZXR0bGVkID0gKHZhbHVlKSA9PiByZXNvbHZlZCh2YWx1ZSwgXCJzZXR0bGVkXCIpO1xuXHRyZXNvbHZlZC5hbGxLZXllZCA9ICh2YWx1ZSkgPT4gUHJvbWlzZS5hbGxLZXllZCh2YWx1ZSk7XG5cdHJlc29sdmVkLmFsbFNldHRsZWRLZXllZCA9ICh2YWx1ZSkgPT4gUHJvbWlzZS5hbGxTZXR0bGVkS2V5ZWQodmFsdWUpO1xuXHRyZXNvbHZlZC50cnkgPSAoY2FsbGJhY2tPclZhbHVlLCAuLi5hcmdzKSA9PiBQcm9taXNlLnRyeShjYWxsYmFja09yVmFsdWUsIC4uLmFyZ3MpLnRoZW4oKHZhbHVlKSA9PiByZXNvbHZlZCh2YWx1ZSwgXCJhbGxcIikpO1xuXG4vLyAuLi9jb3JlLnRzL3NyYy91dGlscy9PYmplY3QudHNcblx0Y29uc3QgYm91bmRDdHhTeW1ib2wgPSBTeW1ib2wuZm9yKFwib2JqZWN0LmJvdW5kQ3R4XCIpO1xuXHRnbG9iYWxUaGlzW2JvdW5kQ3R4U3ltYm9sXSA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGNvbnN0IGJvdW5kQ3R4ID0gZ2xvYmFsVGhpc1tib3VuZEN0eFN5bWJvbF07XG5cdGNvbnN0IGRlZXBPcGVyYXRlQW5kQ2xvbmUgPSAob2JqLCBvcGVyYXRpb24sICRwcmV2KSA9PiB7XG5cdFx0aWYgKEFycmF5LmlzQXJyYXkob2JqKSkge1xuXHRcdFx0aWYgKG9iai5ldmVyeShpc0Nhbkp1c3RSZXR1cm4pKSByZXR1cm4gb2JqLm1hcChvcGVyYXRpb24pO1xuXHRcdFx0cmV0dXJuIG9iai5tYXAoKHZhbHVlLCBpbmRleCkgPT4gZGVlcE9wZXJhdGVBbmRDbG9uZSh2YWx1ZSwgb3BlcmF0aW9uLCBbb2JqLCBpbmRleF0pKTtcblx0XHR9XG5cdFx0aWYgKG9iaiBpbnN0YW5jZW9mIE1hcCkge1xuXHRcdFx0Y29uc3QgZW50cmllcyA9IEFycmF5LmZyb20ob2JqLmVudHJpZXMoKSk7XG5cdFx0XHRpZiAoZW50cmllcy5tYXAoKFtrZXksIHZhbHVlXSkgPT4gdmFsdWUpLmV2ZXJ5KGlzQ2FuSnVzdFJldHVybikpIHJldHVybiBuZXcgTWFwKGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IFtrZXksIG9wZXJhdGlvbih2YWx1ZSwga2V5LCBvYmopXSkpO1xuXHRcdFx0cmV0dXJuIG5ldyBNYXAoZW50cmllcy5tYXAoKFtrZXksIHZhbHVlXSkgPT4gW2tleSwgZGVlcE9wZXJhdGVBbmRDbG9uZSh2YWx1ZSwgb3BlcmF0aW9uLCBbb2JqLCBrZXldKV0pKTtcblx0XHR9XG5cdFx0aWYgKG9iaiBpbnN0YW5jZW9mIFNldCkge1xuXHRcdFx0Y29uc3QgZW50cmllcyA9IEFycmF5LmZyb20ob2JqLmVudHJpZXMoKSk7XG5cdFx0XHRjb25zdCB2YWx1ZXMgPSBlbnRyaWVzLm1hcCgoW2tleSwgdmFsdWVdKSA9PiB2YWx1ZSk7XG5cdFx0XHRpZiAoZW50cmllcy5ldmVyeShpc0Nhbkp1c3RSZXR1cm4pKSByZXR1cm4gbmV3IFNldCh2YWx1ZXMubWFwKG9wZXJhdGlvbikpO1xuXHRcdFx0cmV0dXJuIG5ldyBTZXQodmFsdWVzLm1hcCgodmFsdWUpID0+IGRlZXBPcGVyYXRlQW5kQ2xvbmUodmFsdWUsIG9wZXJhdGlvbiwgW29iaiwgdmFsdWVdKSkpO1xuXHRcdH1cblx0XHRpZiAodHlwZW9mIG9iaiA9PSBcIm9iamVjdFwiICYmIG9iaj8uY29uc3RydWN0b3IgPT0gT2JqZWN0ICYmIE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChvYmopID09IFwiW29iamVjdCBPYmplY3RdXCIpIHtcblx0XHRcdGNvbnN0IGVudHJpZXMgPSBBcnJheS5mcm9tKE9iamVjdC5lbnRyaWVzKG9iaikpO1xuXHRcdFx0aWYgKGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IHZhbHVlKS5ldmVyeShpc0Nhbkp1c3RSZXR1cm4pKSByZXR1cm4gT2JqZWN0LmZyb21FbnRyaWVzKGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IFtrZXksIG9wZXJhdGlvbih2YWx1ZSwga2V5LCBvYmopXSkpO1xuXHRcdFx0cmV0dXJuIE9iamVjdC5mcm9tRW50cmllcyhlbnRyaWVzLm1hcCgoW2tleSwgdmFsdWVdKSA9PiBba2V5LCBkZWVwT3BlcmF0ZUFuZENsb25lKHZhbHVlLCBvcGVyYXRpb24sIFtvYmosIGtleV0pXSkpO1xuXHRcdH1cblx0XHRyZXR1cm4gb3BlcmF0aW9uKG9iaiwgJHByZXY/LlsxXSA/PyBcIlwiLCAkcHJldj8uWzBdID8/IG51bGwpO1xuXHR9O1xuXG4vLyAuLi9jb3JlLnRzL3NyYy91dGlscy9Qcm9taXNlZC50c1xuXHRjb25zdCByZXNvbHZlZFN5bWJvbCA9IFN5bWJvbC5mb3IoXCJAcmVzb2x2ZWQtcHJvbWlzZVwiKTtcblx0Y29uc3QgaGFuZGxlZFN5bWJvbCA9IFN5bWJvbC5mb3IoXCJAaGFuZGxlZC1wcm9taXNlXCIpO1xuXHRnbG9iYWxUaGlzW3Jlc29sdmVkU3ltYm9sXSA/Pz0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGdsb2JhbFRoaXNbaGFuZGxlZFN5bWJvbF0gPz89IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCByZXNvbHZlZE1hcCA9IGdsb2JhbFRoaXNbcmVzb2x2ZWRTeW1ib2xdO1xuXHRjb25zdCBoYW5kbGVkTWFwID0gZ2xvYmFsVGhpc1toYW5kbGVkU3ltYm9sXTtcblx0Y29uc3QgJGV4dHJhY3RLZXkkID0gU3ltYm9sLmZvcihcIkBleHRyYWN0XCIpO1xuXHRjb25zdCBpc1RoZW5hYmxlID0gKHZhbHVlKSA9PiB2YWx1ZSBpbnN0YW5jZW9mIFByb21pc2UgfHwgdHlwZW9mIHZhbHVlPy50aGVuID09IFwiZnVuY3Rpb25cIjtcblx0Y29uc3QgYWN0V2l0aCA9IChwcm9taXNlT3JQbGFpbiwgY2IpID0+IHtcblx0XHRpZiAoaXNUaGVuYWJsZShwcm9taXNlT3JQbGFpbikpIHtcblx0XHRcdGlmIChyZXNvbHZlZE1hcD8uaGFzPy4ocHJvbWlzZU9yUGxhaW4pKSByZXR1cm4gY2IocmVzb2x2ZWRNYXA/LmdldD8uKHByb21pc2VPclBsYWluKSk7XG5cdFx0XHRyZXR1cm4gUHJvbWlzZS50cnk/Lihhc3luYyAoKSA9PiB7XG5cdFx0XHRcdGNvbnN0IGl0ZW0gPSBhd2FpdCBwcm9taXNlT3JQbGFpbjtcblx0XHRcdFx0cmVzb2x2ZWRNYXA/LnNldD8uKHByb21pc2VPclBsYWluLCBpdGVtKTtcblx0XHRcdFx0cmV0dXJuIGl0ZW07XG5cdFx0XHR9KT8udGhlbj8uKGNiKTtcblx0XHR9XG5cdFx0cmV0dXJuIGNiKHByb21pc2VPclBsYWluKTtcblx0fTtcblx0dmFyIFByb21pc2VIYW5kbGVyID0gY2xhc3Mge1xuXHRcdCNyZXNvbHZlO1xuXHRcdCNyZWplY3Q7XG5cdFx0Y29uc3RydWN0b3IocmVzb2x2ZSwgcmVqZWN0KSB7XG5cdFx0XHR0aGlzLiNyZXNvbHZlID0gcmVzb2x2ZTtcblx0XHRcdHRoaXMuI3JlamVjdCA9IHJlamVjdDtcblx0XHR9XG5cdFx0ZGVmaW5lUHJvcGVydHkodGFyZ2V0LCBwcm9wLCBkZXNjcmlwdG9yKSB7XG5cdFx0XHRpZiAodW53cmFwKHRhcmdldCkgaW5zdGFuY2VvZiBQcm9taXNlKSByZXR1cm4gUmVmbGVjdC5kZWZpbmVQcm9wZXJ0eSh0YXJnZXQsIHByb3AsIGRlc2NyaXB0b3IpO1xuXHRcdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuZGVmaW5lUHJvcGVydHkob2JqLCBwcm9wLCBkZXNjcmlwdG9yKSk7XG5cdFx0fVxuXHRcdGRlbGV0ZVByb3BlcnR5KHRhcmdldCwgcHJvcCkge1xuXHRcdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3QuZGVsZXRlUHJvcGVydHkodGFyZ2V0LCBwcm9wKTtcblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAob2JqKSA9PiBSZWZsZWN0LmRlbGV0ZVByb3BlcnR5KG9iaiwgcHJvcCkpO1xuXHRcdH1cblx0XHRnZXRQcm90b3R5cGVPZih0YXJnZXQpIHtcblx0XHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmdldFByb3RvdHlwZU9mKHRhcmdldCk7XG5cdFx0XHRyZXR1cm4gYWN0V2l0aCh1bndyYXAodGFyZ2V0KSwgKG9iaikgPT4gUmVmbGVjdC5nZXRQcm90b3R5cGVPZihvYmopKTtcblx0XHR9XG5cdFx0c2V0UHJvdG90eXBlT2YodGFyZ2V0LCBwcm90bykge1xuXHRcdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3Quc2V0UHJvdG90eXBlT2YodGFyZ2V0LCBwcm90byk7XG5cdFx0XHRyZXR1cm4gYWN0V2l0aCh1bndyYXAodGFyZ2V0KSwgKG9iaikgPT4gUmVmbGVjdC5zZXRQcm90b3R5cGVPZihvYmosIHByb3RvKSk7XG5cdFx0fVxuXHRcdGlzRXh0ZW5zaWJsZSh0YXJnZXQpIHtcblx0XHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmlzRXh0ZW5zaWJsZSh0YXJnZXQpO1xuXHRcdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuaXNFeHRlbnNpYmxlKG9iaikpO1xuXHRcdH1cblx0XHRwcmV2ZW50RXh0ZW5zaW9ucyh0YXJnZXQpIHtcblx0XHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0Lm93bktleXModGFyZ2V0KTtcblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAob2JqKSA9PiBSZWZsZWN0LnByZXZlbnRFeHRlbnNpb25zKG9iaikpO1xuXHRcdH1cblx0XHRvd25LZXlzKHRhcmdldCkge1xuXHRcdFx0Y29uc3QgdXdwID0gdW53cmFwKHRhcmdldCk7XG5cdFx0XHRpZiAodXdwIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIE9iamVjdC5rZXlzKHV3cCk7XG5cdFx0XHRyZXR1cm4gYWN0V2l0aCh1d3AsIChvYmopID0+IHtcblx0XHRcdFx0cmV0dXJuICh0eXBlb2Ygb2JqID09IFwib2JqZWN0XCIgfHwgdHlwZW9mIG9iaiA9PSBcImZ1bmN0aW9uXCIpICYmIG9iaiAhPSBudWxsID8gT2JqZWN0LmtleXMob2JqKSA6IFtdO1xuXHRcdFx0fSkgPz8gW107XG5cdFx0fVxuXHRcdGdldE93blByb3BlcnR5RGVzY3JpcHRvcih0YXJnZXQsIHByb3ApIHtcblx0XHRcdGlmICh1bndyYXAodGFyZ2V0KSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcih0YXJnZXQsIHByb3ApO1xuXHRcdFx0cmV0dXJuIGFjdFdpdGgodW53cmFwKHRhcmdldCksIChvYmopID0+IFJlZmxlY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKG9iaiwgcHJvcCkpO1xuXHRcdH1cblx0XHRjb25zdHJ1Y3QodGFyZ2V0LCBhcmdzLCBuZXdUYXJnZXQpIHtcblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAoY3QpID0+IFJlZmxlY3QuY29uc3RydWN0KGN0LCBhcmdzLCBuZXdUYXJnZXQpKTtcblx0XHR9XG5cdFx0aGFzKHRhcmdldCwgcHJvcCkge1xuXHRcdFx0aWYgKHVud3JhcCh0YXJnZXQpIGluc3RhbmNlb2YgUHJvbWlzZSkgcmV0dXJuIFJlZmxlY3QuaGFzKHRhcmdldCwgcHJvcCk7XG5cdFx0XHRyZXR1cm4gYWN0V2l0aCh1bndyYXAodGFyZ2V0KSwgKG9iaikgPT4gUmVmbGVjdC5oYXMob2JqLCBwcm9wKSk7XG5cdFx0fVxuXHRcdGdldCh0YXJnZXQsIHByb3AsIHJlY2VpdmVyKSB7XG5cdFx0XHR0YXJnZXQgPSB1bndyYXAodGFyZ2V0KTtcblx0XHRcdGlmIChwcm9wID09IFwicHJvbWlzZVwiKSByZXR1cm4gdGFyZ2V0O1xuXHRcdFx0aWYgKHByb3AgPT0gXCJyZXNvbHZlXCIgJiYgdGhpcy4jcmVzb2x2ZSkgcmV0dXJuICguLi5hcmdzKSA9PiB7XG5cdFx0XHRcdGNvbnN0IHJlc3VsdCA9IHRoaXMuI3Jlc29sdmU/LiguLi5hcmdzKTtcblx0XHRcdFx0dGhpcy4jcmVzb2x2ZSA9IG51bGw7XG5cdFx0XHRcdHJldHVybiByZXN1bHQ7XG5cdFx0XHR9O1xuXHRcdFx0aWYgKHByb3AgPT0gXCJyZWplY3RcIiAmJiB0aGlzLiNyZWplY3QpIHJldHVybiAoLi4uYXJncykgPT4ge1xuXHRcdFx0XHRjb25zdCByZXN1bHQgPSB0aGlzLiNyZWplY3Q/LiguLi5hcmdzKTtcblx0XHRcdFx0dGhpcy4jcmVqZWN0ID0gbnVsbDtcblx0XHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHRcdH07XG5cdFx0XHRpZiAocHJvcCA9PSBcInRoZW5cIiB8fCBwcm9wID09IFwiY2F0Y2hcIiB8fCBwcm9wID09IFwiZmluYWxseVwiKSB7XG5cdFx0XHRcdGlmICh0YXJnZXQgaW5zdGFuY2VvZiBQcm9taXNlKSByZXR1cm4gdGFyZ2V0Py5bcHJvcF0/LmJpbmQ/Lih0YXJnZXQpO1xuXHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRjb25zdCAkdG1wID0gUHJvbWlzZS50cnkoKCkgPT4gdGFyZ2V0KTtcblx0XHRcdFx0XHRyZXR1cm4gJHRtcD8uW3Byb3BdPy5iaW5kPy4oJHRtcCk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdGxldCByZXN1bHQgPSB2b2lkIDA7XG5cdFx0XHRpZiAocmVzb2x2ZWRNYXA/Lmhhcz8uKHRhcmdldCkgJiYgKHJlc3VsdCA9IHJlc29sdmVkTWFwPy5nZXQ/Lih0YXJnZXQpKT8uW3Byb3BdICE9IG51bGwpIHJlc3VsdCA9IHJlc29sdmVkTWFwPy5nZXQ/Lih0YXJnZXQpPy5bcHJvcF07XG5cdFx0XHRlbHNlIHJlc3VsdCA9IFByb21pc2VkKGFjdFdpdGgodGFyZ2V0LCBhc3luYyAob2JqKSA9PiB7XG5cdFx0XHRcdGlmICh1bndyYXAob2JqKSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmdldChvYmosIHByb3AsIHJlY2VpdmVyKTtcblx0XHRcdFx0aWYgKGlzUHJpbWl0aXZlKG9iaikpIHJldHVybiBwcm9wID09IFN5bWJvbC50b1ByaW1pdGl2ZSB8fCBwcm9wID09IFN5bWJvbC50b1N0cmluZ1RhZyA/IG9iaiA6IHZvaWQgMDtcblx0XHRcdFx0bGV0IHZhbHVlID0gdm9pZCAwO1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdHZhbHVlID0gUmVmbGVjdC5nZXQob2JqLCBwcm9wLCByZWNlaXZlcik7XG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHR2YWx1ZSA9IHRhcmdldD8uW3Byb3BdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmICh0eXBlb2YgdmFsdWUgPT0gXCJmdW5jdGlvblwiKSByZXR1cm4gdmFsdWU/LmJpbmQ/LihvYmopO1xuXHRcdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0XHR9KSk7XG5cdFx0XHRpZiAocHJvcCA9PSBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRcdFx0aWYgKGlzUHJpbWl0aXZlKHJlc3VsdCkpIHJldHVybiBTdHJpbmcocmVzdWx0ID8/IFwiXCIpIHx8IFwiXCI7XG5cdFx0XHRcdHJldHVybiByZXN1bHQ/LltTeW1ib2wudG9TdHJpbmdUYWddPy4oKSB8fCBTdHJpbmcocmVzdWx0ID8/IFwiXCIpIHx8IFwiXCI7XG5cdFx0XHR9XG5cdFx0XHRpZiAocHJvcCA9PSBTeW1ib2wudG9QcmltaXRpdmUpIHJldHVybiAoaGludCkgPT4ge1xuXHRcdFx0XHRpZiAoaXNQcmltaXRpdmUocmVzdWx0KSkgcmV0dXJuIHRyeVBhcnNlQnlIaW50KHJlc3VsdCwgaGludCk7XG5cdFx0XHR9O1xuXHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHR9XG5cdFx0c2V0KHRhcmdldCwgcHJvcCwgdmFsdWUpIHtcblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQpLCAob2JqKSA9PiBSZWZsZWN0LnNldChvYmosIHByb3AsIHZhbHVlKSk7XG5cdFx0fVxuXHRcdGFwcGx5KHRhcmdldCwgdGhpc0FyZywgYXJncykge1xuXHRcdFx0aWYgKHRoaXMuI3Jlc29sdmUpIHtcblx0XHRcdFx0Y29uc3QgcmVzdWx0ID0gdGhpcy4jcmVzb2x2ZT8uKC4uLmFyZ3MpO1xuXHRcdFx0XHR0aGlzLiNyZXNvbHZlID0gbnVsbDtcblx0XHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHRcdH1cblx0XHRcdHJldHVybiBhY3RXaXRoKHVud3JhcCh0YXJnZXQsIHRoaXMuI3Jlc29sdmUpLCAob2JqKSA9PiB7XG5cdFx0XHRcdGlmICh0eXBlb2Ygb2JqID09IFwiZnVuY3Rpb25cIikge1xuXHRcdFx0XHRcdGlmICh1bndyYXAob2JqKSBpbnN0YW5jZW9mIFByb21pc2UpIHJldHVybiBSZWZsZWN0LmFwcGx5KG9iaiwgdGhpc0FyZywgYXJncyk7XG5cdFx0XHRcdFx0cmV0dXJuIFJlZmxlY3QuYXBwbHkob2JqLCB0aGlzQXJnLCBhcmdzKTtcblx0XHRcdFx0fVxuXHRcdFx0fSk7XG5cdFx0fVxuXHR9O1xuXHRmdW5jdGlvbiBQcm9taXNlZChwcm9taXNlLCByZXNvbHZlLCByZWplY3QpIHtcblx0XHRpZiAocHJvbWlzZSAhPSBudWxsICYmIHR5cGVvZiBwcm9taXNlPy5yZXNvbHZlZCA9PSBcImZ1bmN0aW9uXCIgJiYgcHJvbWlzZVskZXh0cmFjdEtleSRdICE9IG51bGwgJiYgaGFzUGVuZGluZ1Byb21pc2VzKHByb21pc2UpKSByZXR1cm4gUHJvbWlzZWQocHJvbWlzZS5yZXNvbHZlZCgpLCByZXNvbHZlLCByZWplY3QpO1xuXHRcdGlmICghaXNUaGVuYWJsZShwcm9taXNlKSAmJiBoYXNQZW5kaW5nUHJvbWlzZXMocHJvbWlzZSkpIHJldHVybiBQcm9taXNlZChyZXNvbHZlZChwcm9taXNlKSwgcmVzb2x2ZSwgcmVqZWN0KTtcblx0XHRpZiAoIWlzVGhlbmFibGUocHJvbWlzZSkpIHJldHVybiBwcm9taXNlO1xuXHRcdGlmIChyZXNvbHZlZE1hcD8uaGFzPy4ocHJvbWlzZSkpIHJldHVybiByZXNvbHZlZE1hcD8uZ2V0Py4ocHJvbWlzZSk7XG5cdFx0aWYgKCFoYW5kbGVkTWFwPy5oYXM/Lihwcm9taXNlKSkgcHJvbWlzZT8udGhlbj8uKChpdGVtKSA9PiByZXNvbHZlZE1hcD8uc2V0Py4ocHJvbWlzZSwgaXRlbSkpO1xuXHRcdHJldHVybiBoYW5kbGVkTWFwLmdldE9ySW5zZXJ0Q29tcHV0ZWQocHJvbWlzZSwgKCkgPT4gbmV3IFByb3h5KGZpeEZ4KHByb21pc2UpLCBuZXcgUHJvbWlzZUhhbmRsZXIocmVzb2x2ZSwgcmVqZWN0KSkpO1xuXHR9XG5cdFByb21pc2VkLmFsbEtleWVkID0gZnVuY3Rpb24ocHJvbWlzZXMsIHJlc29sdmUsIHJlamVjdCkge1xuXHRcdHJldHVybiBQcm9taXNlZChQcm9taXNlLmFsbEtleWVkKHByb21pc2VzKSwgcmVzb2x2ZSwgcmVqZWN0KTtcblx0fTtcblx0UHJvbWlzZWQuYWxsU2V0dGxlZEtleWVkID0gZnVuY3Rpb24ocHJvbWlzZXMsIHJlc29sdmUsIHJlamVjdCkge1xuXHRcdHJldHVybiBQcm9taXNlZChQcm9taXNlLmFsbFNldHRsZWRLZXllZChwcm9taXNlcyksIHJlc29sdmUsIHJlamVjdCk7XG5cdH07XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL25leHQvb2JzZXJ2YWJsZS9SZWFjdGl2ZS50c1xuLyoqIFRoZSByZWFjdGl2ZSBob29rIGtleSBvYmplY3QudHMgcHJvYmVzIGZvciAoYCRhZmZlY3RlZGAgaW4gb2JqZWN0LnRzKS4gKi9cblx0Y29uc3QgUkVBQ1RJVkVfSE9PSyA9IFN5bWJvbC5mb3IoXCJAc3Vic2NyaWJlXCIpO1xuXHRjb25zdCBpc09wdGlvbnNPYmplY3QgPSAob3B0aW9ucykgPT4gISFvcHRpb25zICYmIHR5cGVvZiBvcHRpb25zID09PSBcIm9iamVjdFwiICYmICFBcnJheS5pc0FycmF5KG9wdGlvbnMpICYmIChcImFmZmVjdFR5cGVzXCIgaW4gb3B0aW9ucyB8fCBcInRyaWdnZXJzXCIgaW4gb3B0aW9ucyB8fCBcInRyaWdnZXJJbW1lZGlhdGVseVwiIGluIG9wdGlvbnMpO1xuXHQvKipcblx0KiBUcmlnZ2VyIGZpbHRlciwgbWF0Y2hpbmcgb2JqZWN0LnRzIGBub3JtYWxpemVUcmlnZ2VyRmlsdGVyYCAvIGB0cmlnZ2VyRmlsdGVyQWxsb3dzYC5cblx0KlxuXHQqIENPTVBBVDogb2JqZWN0LnRzIGBhZmZlY3RlZChvYmosIGNiKWAgKHRoZSBjYWxsYmFjay1zaG9ydGhhbmQpIHBhc3NlcyB0aGVcblx0KiBkZWZhdWx0IGAoKSA9PiB7fWAgZnVuY3Rpb24gYXMgYG9wdGlvbnNgIOKAlCBhIGZ1bmN0aW9uIGlzIG5laXRoZXIgYW4gb3B0aW9uc1xuXHQqIG9iamVjdCBub3IgYW4gaXRlcmFibGUuIG9iamVjdC50cyByZXNvbHZlcyB0aGF0IHRvIHRoZSB3aWxkY2FyZCBmaWx0ZXIsIHNvXG5cdCogdGhlIGJyaWRnZSBtdXN0IGFsbG93IGV2ZXJ5IHRyaWdnZXIgaW5zdGVhZCBvZiB0aHJvd2luZy5cblx0Ki9cblx0Y29uc3QgdHJpZ2dlckZpbHRlckFsbG93cyA9IChvcHRpb25zLCB0cmlnZ2VyKSA9PiB7XG5cdFx0aWYgKG9wdGlvbnMgPT0gbnVsbCkgcmV0dXJuIHRydWU7XG5cdFx0aWYgKGlzT3B0aW9uc09iamVjdChvcHRpb25zKSkge1xuXHRcdFx0Y29uc3QgcmF3ID0gb3B0aW9ucy5hZmZlY3RUeXBlcyA/PyBvcHRpb25zLnRyaWdnZXJzO1xuXHRcdFx0aWYgKHJhdyA9PSBudWxsKSByZXR1cm4gdHJ1ZTtcblx0XHRcdHJldHVybiAodHlwZW9mIHJhdyA9PT0gXCJzdHJpbmdcIiA/IFtyYXddIDogWy4uLnJhd10pLnNvbWUoKG5hbWUpID0+IG5hbWUgPT09IFwiKlwiIHx8IG5hbWUgPT09IFwiYWxsXCIgfHwgbmFtZSA9PT0gdHJpZ2dlcik7XG5cdFx0fVxuXHRcdGlmICh0eXBlb2Ygb3B0aW9ucyA9PT0gXCJzdHJpbmdcIikgcmV0dXJuIG9wdGlvbnMgPT09IFwiKlwiIHx8IG9wdGlvbnMgPT09IFwiYWxsXCIgfHwgb3B0aW9ucyA9PT0gdHJpZ2dlcjtcblx0XHRpZiAodHlwZW9mIG9wdGlvbnNbU3ltYm9sLml0ZXJhdG9yXSA9PT0gXCJmdW5jdGlvblwiKSByZXR1cm4gWy4uLm9wdGlvbnNdLnNvbWUoKG5hbWUpID0+IG5hbWUgPT09IFwiKlwiIHx8IG5hbWUgPT09IFwiYWxsXCIgfHwgbmFtZSA9PT0gdHJpZ2dlcik7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH07XG5cdC8qKlxuXHQqIEluaXRpYWwtZXZlbnQgcG9saWN5LCBtYXRjaGluZyBvYmplY3QudHMgYG5vcm1hbGl6ZUFmZmVjdGVkT3B0aW9uc2AuXG5cdCogQ09NUEFUOiBgYWZmZWN0ZWQoKWAgZGVmYXVsdHMgYHRyaWdnZXJJbW1lZGlhdGVseWAgdG8gdHJ1ZTsgYGVmZmVjdCgpYCB1c2VzXG5cdCogZmFsc2UuIFRoZSBicmlkZ2UgZm9sbG93cyBgYWZmZWN0ZWQoKWAg4oCUIHRoZSBzdWJzY3JpcHRpb24gZW50cnkgcG9pbnQuXG5cdCovXG5cdGNvbnN0IHNob3VsZEZpcmVJbW1lZGlhdGVseSA9IChvcHRpb25zKSA9PiB7XG5cdFx0aWYgKG9wdGlvbnMgPT0gbnVsbCkgcmV0dXJuIHRydWU7XG5cdFx0aWYgKGlzT3B0aW9uc09iamVjdChvcHRpb25zKSkgcmV0dXJuIG9wdGlvbnMudHJpZ2dlckltbWVkaWF0ZWx5ICE9PSBmYWxzZTtcblx0XHRyZXR1cm4gdHJ1ZTtcblx0fTtcblx0LyoqIEN1cnJlbnQgdmFsdWUgb2YgYSB1bmlmb3JtIHNvdXJjZSwgd2hlbiBpdCBleHBvc2VzIG9uZS4gKi9cblx0Y29uc3QgY3VycmVudFZhbHVlT2YgPSAob2JzZXJ2YWJsZSkgPT4ge1xuXHRcdHRyeSB7XG5cdFx0XHRyZXR1cm4gdHlwZW9mIG9ic2VydmFibGU/LmdldFZhbHVlID09PSBcImZ1bmN0aW9uXCIgPyBvYnNlcnZhYmxlLmdldFZhbHVlKCkgOiB2b2lkIDA7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBBdHRhY2ggdGhlIG9iamVjdC50cyByZWFjdGl2ZSBob29rIHRvIGEgdW5pZm9ybSBvYnNlcnZhYmxlLlxuXHQqXG5cdCogVGhlIHJldHVybmVkIGRpc3Bvc2VyIHJlbW92ZXMgdGhlIGhvb2sg4oCUIHRoZSBvYnNlcnZhYmxlIGl0c2VsZiBzdGF5cyB1c2FibGUuXG5cdCpcblx0KiBAcGFyYW0gb2JzZXJ2YWJsZSAtIHVuaWZvcm0gYE9ic2VydmFibGVgIC8gYENoYW5uZWxTdWJqZWN0YCAvIGBDaGFubmVsT2JzZXJ2YWJsZWBcblx0KiBAcGFyYW0gc291cmNlICAgICAtIG9wdGlvbmFsIGxhYmVsIHJlcG9ydGVkIGFzIHRoZSBgbmFtZWAgb2YgZXZlcnkgZXZlbnRcblx0Ki9cblx0Y29uc3QgbWFrZVJlYWN0aXZlID0gKG9ic2VydmFibGUsIHNvdXJjZSkgPT4ge1xuXHRcdGlmICghb2JzZXJ2YWJsZSB8fCB0eXBlb2Ygb2JzZXJ2YWJsZS5zdWJzY3JpYmUgIT09IFwiZnVuY3Rpb25cIikgdGhyb3cgbmV3IFR5cGVFcnJvcihcIm1ha2VSZWFjdGl2ZSByZXF1aXJlcyBhbiBvYmplY3Qgd2l0aCBhIHN1YnNjcmliZSgpIG1ldGhvZFwiKTtcblx0XHRjb25zdCBob29rID0gKGNiLCBwcm9wLCBvcHRpb25zKSA9PiB7XG5cdFx0XHRpZiAodHlwZW9mIGNiICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybiAoKSA9PiB7fTtcblx0XHRcdGNvbnN0IHN1YnNjcmlwdGlvbiA9IG9ic2VydmFibGUuc3Vic2NyaWJlKHtcblx0XHRcdFx0bmV4dDogKHZhbHVlKSA9PiB7XG5cdFx0XHRcdFx0aWYgKCF0cmlnZ2VyRmlsdGVyQWxsb3dzKG9wdGlvbnMsIFwic2V0XCIpKSByZXR1cm47XG5cdFx0XHRcdFx0Y2IodmFsdWUsIHByb3AgPz8gc291cmNlID8/IG51bGwsIHZvaWQgMCwgXCJzZXRcIik7XG5cdFx0XHRcdH0sXG5cdFx0XHRcdGVycm9yOiAoKSA9PiB7fVxuXHRcdFx0fSk7XG5cdFx0XHRpZiAoc2hvdWxkRmlyZUltbWVkaWF0ZWx5KG9wdGlvbnMpKSBxdWV1ZU1pY3JvdGFzaygoKSA9PiB7XG5cdFx0XHRcdGNiKGN1cnJlbnRWYWx1ZU9mKG9ic2VydmFibGUpLCBwcm9wID8/IHNvdXJjZSA/PyBudWxsLCB2b2lkIDAsIFwiaW5pdGlhbFwiKTtcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuICgpID0+IHN1YnNjcmlwdGlvbj8udW5zdWJzY3JpYmU/LigpO1xuXHRcdH07XG5cdFx0Y29uc3QgaG9zdCA9IG9ic2VydmFibGU7XG5cdFx0aG9zdFtSRUFDVElWRV9IT09LXSA9IGhvb2s7XG5cdFx0Y29uc3QgZGlzcG9zZSA9ICgpID0+IHtcblx0XHRcdGlmIChob3N0W1JFQUNUSVZFX0hPT0tdID09PSBob29rKSB0cnkge1xuXHRcdFx0XHRkZWxldGUgaG9zdFtSRUFDVElWRV9IT09LXTtcblx0XHRcdH0gY2F0Y2gge31cblx0XHR9O1xuXHRcdHJldHVybiBPYmplY3QuYXNzaWduKGRpc3Bvc2UsIGhvc3QpO1xuXHR9O1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L29ic2VydmFibGUvT2JzZXJ2YWJsZS50c1xuXHR2YXIgQmFzZVN1YnNjcmlwdGlvbiA9IGNsYXNzIHtcblx0XHRfdW5zdWJzY3JpYmU7XG5cdFx0X2Nsb3NlZCA9IGZhbHNlO1xuXHRcdGNvbnN0cnVjdG9yKF91bnN1YnNjcmliZSkge1xuXHRcdFx0dGhpcy5fdW5zdWJzY3JpYmUgPSBfdW5zdWJzY3JpYmU7XG5cdFx0fVxuXHRcdGdldCBjbG9zZWQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2xvc2VkO1xuXHRcdH1cblx0XHR1bnN1YnNjcmliZSgpIHtcblx0XHRcdGlmICghdGhpcy5fY2xvc2VkKSB7XG5cdFx0XHRcdHRoaXMuX2Nsb3NlZCA9IHRydWU7XG5cdFx0XHRcdHRoaXMuX3Vuc3Vic2NyaWJlKCk7XG5cdFx0XHR9XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBDb3JlIE9ic2VydmFibGUgd2l0aCBwcm9kdWNlciBmdW5jdGlvblxuXHQqL1xuXHR2YXIgT2JzZXJ2YWJsZSA9IGNsYXNzIHtcblx0XHRfcHJvZHVjZXI7XG5cdFx0Y29uc3RydWN0b3IoX3Byb2R1Y2VyKSB7XG5cdFx0XHR0aGlzLl9wcm9kdWNlciA9IF9wcm9kdWNlcjtcblx0XHRcdG1ha2VSZWFjdGl2ZSh0aGlzLCBcInVuaWZvcm1cIik7XG5cdFx0fVxuXHRcdHN1YnNjcmliZShvYnNlcnZlck9yTmV4dCwgb3B0cykge1xuXHRcdFx0Y29uc3Qgb2JzZXJ2ZXIgPSB0eXBlb2Ygb2JzZXJ2ZXJPck5leHQgPT09IFwiZnVuY3Rpb25cIiA/IHsgbmV4dDogb2JzZXJ2ZXJPck5leHQgfSA6IG9ic2VydmVyT3JOZXh0ID8/IHt9O1xuXHRcdFx0Y29uc3QgY3RybCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcblx0XHRcdG9wdHM/LnNpZ25hbD8uYWRkRXZlbnRMaXN0ZW5lcihcImFib3J0XCIsICgpID0+IGN0cmwuYWJvcnQoKSk7XG5cdFx0XHRsZXQgYWN0aXZlID0gdHJ1ZTtcblx0XHRcdGxldCBjbGVhbnVwO1xuXHRcdFx0Y29uc3QgZG9DbGVhbnVwID0gKCkgPT4ge1xuXHRcdFx0XHRhY3RpdmUgPSBmYWxzZTtcblx0XHRcdFx0Y3RybC5hYm9ydCgpO1xuXHRcdFx0XHRjbGVhbnVwPy4oKTtcblx0XHRcdH07XG5cdFx0XHRjb25zdCBzdWJzY3JpYmVyID0ge1xuXHRcdFx0XHRuZXh0OiAodikgPT4gYWN0aXZlICYmIG9ic2VydmVyLm5leHQ/Lih2KSxcblx0XHRcdFx0ZXJyb3I6IChlKSA9PiB7XG5cdFx0XHRcdFx0aWYgKGFjdGl2ZSkge1xuXHRcdFx0XHRcdFx0b2JzZXJ2ZXIuZXJyb3I/LihlKTtcblx0XHRcdFx0XHRcdGRvQ2xlYW51cCgpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSxcblx0XHRcdFx0Y29tcGxldGU6ICgpID0+IHtcblx0XHRcdFx0XHRpZiAoYWN0aXZlKSB7XG5cdFx0XHRcdFx0XHRvYnNlcnZlci5jb21wbGV0ZT8uKCk7XG5cdFx0XHRcdFx0XHRkb0NsZWFudXAoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0sXG5cdFx0XHRcdHNpZ25hbDogY3RybC5zaWduYWwsXG5cdFx0XHRcdGdldCBhY3RpdmUoKSB7XG5cdFx0XHRcdFx0cmV0dXJuIGFjdGl2ZSAmJiAhY3RybC5zaWduYWwuYWJvcnRlZDtcblx0XHRcdFx0fVxuXHRcdFx0fTtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGNsZWFudXAgPSB0aGlzLl9wcm9kdWNlcihzdWJzY3JpYmVyKTtcblx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0c3Vic2NyaWJlci5lcnJvcihlKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBuZXcgQmFzZVN1YnNjcmlwdGlvbihkb0NsZWFudXApO1xuXHRcdH1cblx0XHRwaXBlKC4uLm9wcykge1xuXHRcdFx0cmV0dXJuIG9wcy5yZWR1Y2UoKHMsIG9wKSA9PiBvcChzKSwgdGhpcyk7XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBTdWJqZWN0IC0gT2JzZXJ2YWJsZSB0aGF0IGNhbiBiZSBwdXNoZWQgdG9cblx0Ki9cblx0dmFyIENoYW5uZWxTdWJqZWN0ID0gY2xhc3Mge1xuXHRcdF9zdWJzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKTtcblx0XHRfYnVmZmVyID0gW107XG5cdFx0X21heEJ1ZmZlcjtcblx0XHRfcmVwbGF5O1xuXHRcdGNvbnN0cnVjdG9yKG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0dGhpcy5fbWF4QnVmZmVyID0gb3B0aW9ucy5idWZmZXJTaXplID8/IDA7XG5cdFx0XHR0aGlzLl9yZXBsYXkgPSBvcHRpb25zLnJlcGxheU9uU3Vic2NyaWJlID8/IGZhbHNlO1xuXHRcdFx0bWFrZVJlYWN0aXZlKHRoaXMsIFwidW5pZm9ybS1zdWJqZWN0XCIpO1xuXHRcdH1cblx0XHRuZXh0KHZhbHVlKSB7XG5cdFx0XHRpZiAodGhpcy5fbWF4QnVmZmVyID4gMCkge1xuXHRcdFx0XHR0aGlzLl9idWZmZXIucHVzaCh2YWx1ZSk7XG5cdFx0XHRcdGlmICh0aGlzLl9idWZmZXIubGVuZ3RoID4gdGhpcy5fbWF4QnVmZmVyKSB0aGlzLl9idWZmZXIuc2hpZnQoKTtcblx0XHRcdH1cblx0XHRcdGZvciAoY29uc3QgcyBvZiB0aGlzLl9zdWJzKSB0cnkge1xuXHRcdFx0XHRzLm5leHQ/Lih2YWx1ZSk7XG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdHMuZXJyb3I/LihlKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0ZXJyb3IoZXJyKSB7XG5cdFx0XHRmb3IgKGNvbnN0IHMgb2YgdGhpcy5fc3Vicykgcy5lcnJvcj8uKGVycik7XG5cdFx0fVxuXHRcdGNvbXBsZXRlKCkge1xuXHRcdFx0Zm9yIChjb25zdCBzIG9mIHRoaXMuX3N1YnMpIHMuY29tcGxldGU/LigpO1xuXHRcdFx0dGhpcy5fc3Vicy5jbGVhcigpO1xuXHRcdH1cblx0XHRzdWJzY3JpYmUob2JzZXJ2ZXJPck5leHQpIHtcblx0XHRcdGNvbnN0IG9icyA9IHR5cGVvZiBvYnNlcnZlck9yTmV4dCA9PT0gXCJmdW5jdGlvblwiID8geyBuZXh0OiBvYnNlcnZlck9yTmV4dCB9IDogb2JzZXJ2ZXJPck5leHQ7XG5cdFx0XHR0aGlzLl9zdWJzLmFkZChvYnMpO1xuXHRcdFx0aWYgKHRoaXMuX3JlcGxheSkgZm9yIChjb25zdCB2IG9mIHRoaXMuX2J1ZmZlcikgdHJ5IHtcblx0XHRcdFx0b2JzLm5leHQ/Lih2KTtcblx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0b2JzLmVycm9yPy4oZSk7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gbmV3IEJhc2VTdWJzY3JpcHRpb24oKCkgPT4ge1xuXHRcdFx0XHR0aGlzLl9zdWJzLmRlbGV0ZShvYnMpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGdldFZhbHVlKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2J1ZmZlci5hdCgtMSk7XG5cdFx0fVxuXHRcdGdldEJ1ZmZlcigpIHtcblx0XHRcdHJldHVybiBbLi4udGhpcy5fYnVmZmVyXTtcblx0XHR9XG5cdFx0Z2V0IHN1YnNjcmliZXJDb3VudCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9zdWJzLnNpemU7XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBmaWx0ZXIgPSAocHJlZCkgPT4gKHNyYykgPT4gbmV3IE9ic2VydmFibGUoKHN1YikgPT4ge1xuXHRcdGNvbnN0IHMgPSBzcmMuc3Vic2NyaWJlKHtcblx0XHRcdG5leHQ6ICh2KSA9PiBwcmVkKHYpICYmIHN1Yi5uZXh0KHYpLFxuXHRcdFx0ZXJyb3I6IChlKSA9PiBzdWIuZXJyb3IoZSksXG5cdFx0XHRjb21wbGV0ZTogKCkgPT4gc3ViLmNvbXBsZXRlKClcblx0XHR9KTtcblx0XHRyZXR1cm4gKCkgPT4gcy51bnN1YnNjcmliZSgpO1xuXHR9KTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9wcm94eS9JbnZva2VyLnRzXG5cdGZ1bmN0aW9uIGRldGVjdENvbnRleHRUeXBlKCkge1xuXHRcdGlmICh0eXBlb2YgZ2xvYmFsVGhpcy5EZW5vICE9PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gXCJkZW5vXCI7XG5cdFx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzLnByb2Nlc3MgIT09IFwidW5kZWZpbmVkXCIgJiYgZ2xvYmFsVGhpcy5wcm9jZXNzPy52ZXJzaW9ucz8ubm9kZSkgcmV0dXJuIFwibm9kZVwiO1xuXHRcdGNvbnN0IHNlcnZpY2VXb3JrZXJTY29wZSA9IGdsb2JhbFRoaXMuU2VydmljZVdvcmtlckdsb2JhbFNjb3BlO1xuXHRcdGNvbnN0IHNoYXJlZFdvcmtlclNjb3BlID0gZ2xvYmFsVGhpcy5TaGFyZWRXb3JrZXJHbG9iYWxTY29wZTtcblx0XHRjb25zdCBkZWRpY2F0ZWRXb3JrZXJTY29wZSA9IGdsb2JhbFRoaXMuRGVkaWNhdGVkV29ya2VyR2xvYmFsU2NvcGU7XG5cdFx0aWYgKHNlcnZpY2VXb3JrZXJTY29wZSAmJiBzZWxmIGluc3RhbmNlb2Ygc2VydmljZVdvcmtlclNjb3BlKSByZXR1cm4gXCJzZXJ2aWNlLXdvcmtlclwiO1xuXHRcdGlmIChzaGFyZWRXb3JrZXJTY29wZSAmJiBzZWxmIGluc3RhbmNlb2Ygc2hhcmVkV29ya2VyU2NvcGUpIHJldHVybiBcInNoYXJlZC13b3JrZXJcIjtcblx0XHRpZiAoZGVkaWNhdGVkV29ya2VyU2NvcGUgJiYgc2VsZiBpbnN0YW5jZW9mIGRlZGljYXRlZFdvcmtlclNjb3BlKSByZXR1cm4gXCJ3b3JrZXJcIjtcblx0XHRpZiAodHlwZW9mIGNocm9tZSAhPT0gXCJ1bmRlZmluZWRcIiAmJiBjaHJvbWUucnVudGltZT8uaWQpIHtcblx0XHRcdGlmICh0eXBlb2YgY2hyb21lLnJ1bnRpbWUuZ2V0QmFja2dyb3VuZFBhZ2UgPT09IFwiZnVuY3Rpb25cIiB8fCAoY2hyb21lLnJ1bnRpbWUuZ2V0TWFuaWZlc3Q/LigpPy5iYWNrZ3JvdW5kKT8uc2VydmljZV93b3JrZXIpIHJldHVybiBcImNocm9tZS1iYWNrZ3JvdW5kXCI7XG5cdFx0XHRpZiAodHlwZW9mIGNocm9tZS5kZXZ0b29scyAhPT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuIFwiY2hyb21lLWRldnRvb2xzXCI7XG5cdFx0XHRpZiAodHlwZW9mIGRvY3VtZW50ICE9PSBcInVuZGVmaW5lZFwiICYmIGdsb2JhbFRoaXM/LmxvY2F0aW9uPy5wcm90b2NvbCA9PT0gXCJjaHJvbWUtZXh0ZW5zaW9uOlwiKSB7XG5cdFx0XHRcdGlmICgoY2hyb21lLmV4dGVuc2lvbj8uZ2V0Vmlld3M/Lih7IHR5cGU6IFwicG9wdXBcIiB9KSA/PyBbXSkuaW5jbHVkZXMoZ2xvYmFsVGhpcykpIHJldHVybiBcImNocm9tZS1wb3B1cFwiO1xuXHRcdFx0fVxuXHRcdFx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiAmJiBnbG9iYWxUaGlzPy5sb2NhdGlvbj8ucHJvdG9jb2wgIT09IFwiY2hyb21lLWV4dGVuc2lvbjpcIikgcmV0dXJuIFwiY2hyb21lLWNvbnRlbnRcIjtcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiBnbG9iYWxUaGlzICE9PSBcInVuZGVmaW5lZFwiICYmIHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIikgcmV0dXJuIFwid2luZG93XCI7XG5cdFx0cmV0dXJuIFwidW5rbm93blwiO1xuXHR9XG5cdGZ1bmN0aW9uIGRldGVjdFRyYW5zcG9ydFR5cGUoc291cmNlKSB7XG5cdFx0aWYgKHR5cGVvZiBSVENEYXRhQ2hhbm5lbCAhPT0gXCJ1bmRlZmluZWRcIiAmJiBzb3VyY2UgaW5zdGFuY2VvZiBSVENEYXRhQ2hhbm5lbCkgcmV0dXJuIFwicnRjLWRhdGFcIjtcblx0XHRjb25zdCBkZXRlY3RlZCA9IGRldGVjdFRyYW5zcG9ydFR5cGUkMShzb3VyY2UpO1xuXHRcdGlmIChkZXRlY3RlZCAmJiBkZXRlY3RlZCAhPT0gXCJpbnRlcm5hbFwiKSByZXR1cm4gZGV0ZWN0ZWQ7XG5cdFx0aWYgKHNvdXJjZSA9PT0gc2VsZiB8fCBzb3VyY2UgPT09IGdsb2JhbFRoaXMgfHwgc291cmNlID09PSBcInNlbGZcIikgcmV0dXJuIFwic2VsZlwiO1xuXHRcdHJldHVybiBcImludGVybmFsXCI7XG5cdH1cblx0ZnVuY3Rpb24gZGV0ZWN0SW5jb21pbmdDb250ZXh0VHlwZShkYXRhKSB7XG5cdFx0aWYgKCFkYXRhKSByZXR1cm4gXCJ1bmtub3duXCI7XG5cdFx0aWYgKGRhdGEuY29udGV4dFR5cGUpIHJldHVybiBkYXRhLmNvbnRleHRUeXBlO1xuXHRcdGNvbnN0IHNlbmRlciA9IGRhdGEuc2VuZGVyID8/IFwiXCI7XG5cdFx0aWYgKHNlbmRlci5pbmNsdWRlcyhcIndvcmtlclwiKSkgcmV0dXJuIFwid29ya2VyXCI7XG5cdFx0aWYgKHNlbmRlci5pbmNsdWRlcyhcInN3XCIpIHx8IHNlbmRlci5pbmNsdWRlcyhcInNlcnZpY2VcIikpIHJldHVybiBcInNlcnZpY2Utd29ya2VyXCI7XG5cdFx0aWYgKHNlbmRlci5pbmNsdWRlcyhcImNocm9tZVwiKSB8fCBzZW5kZXIuaW5jbHVkZXMoXCJjcnhcIikpIHJldHVybiBcImNocm9tZS1jb250ZW50XCI7XG5cdFx0aWYgKHNlbmRlci5pbmNsdWRlcyhcImJhY2tncm91bmRcIikpIHJldHVybiBcImNocm9tZS1iYWNrZ3JvdW5kXCI7XG5cdFx0cmV0dXJuIFwidW5rbm93blwiO1xuXHR9XG5cdGNvbnN0IERlZmF1bHRSZWZsZWN0ID0ge1xuXHRcdGdldDogKHRhcmdldCwgcHJvcCkgPT4gUmVmbGVjdC5nZXQodGFyZ2V0LCBwcm9wKSxcblx0XHRzZXQ6ICh0YXJnZXQsIHByb3AsIHZhbHVlKSA9PiBSZWZsZWN0LnNldCh0YXJnZXQsIHByb3AsIHZhbHVlKSxcblx0XHRoYXM6ICh0YXJnZXQsIHByb3ApID0+IFJlZmxlY3QuaGFzKHRhcmdldCwgcHJvcCksXG5cdFx0YXBwbHk6ICh0YXJnZXQsIHRoaXNBcmcsIGFyZ3MpID0+IFJlZmxlY3QuYXBwbHkodGFyZ2V0LCB0aGlzQXJnLCBhcmdzKSxcblx0XHRjb25zdHJ1Y3Q6ICh0YXJnZXQsIGFyZ3MpID0+IFJlZmxlY3QuY29uc3RydWN0KHRhcmdldCwgYXJncyksXG5cdFx0ZGVsZXRlUHJvcGVydHk6ICh0YXJnZXQsIHByb3ApID0+IFJlZmxlY3QuZGVsZXRlUHJvcGVydHkodGFyZ2V0LCBwcm9wKSxcblx0XHRvd25LZXlzOiAodGFyZ2V0KSA9PiBSZWZsZWN0Lm93bktleXModGFyZ2V0KSxcblx0XHRnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I6ICh0YXJnZXQsIHByb3ApID0+IFJlZmxlY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHRhcmdldCwgcHJvcCksXG5cdFx0Z2V0UHJvdG90eXBlT2Y6ICh0YXJnZXQpID0+IFJlZmxlY3QuZ2V0UHJvdG90eXBlT2YodGFyZ2V0KSxcblx0XHRzZXRQcm90b3R5cGVPZjogKHRhcmdldCwgcHJvdG8pID0+IFJlZmxlY3Quc2V0UHJvdG90eXBlT2YodGFyZ2V0LCBwcm90byksXG5cdFx0aXNFeHRlbnNpYmxlOiAodGFyZ2V0KSA9PiBSZWZsZWN0LmlzRXh0ZW5zaWJsZSh0YXJnZXQpLFxuXHRcdHByZXZlbnRFeHRlbnNpb25zOiAodGFyZ2V0KSA9PiBSZWZsZWN0LnByZXZlbnRFeHRlbnNpb25zKHRhcmdldClcblx0fTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9wcm94eS9Qcm94eS50c1xuLyoqXG5cdCogUHJveHkgLSBVbmlmaWVkIFJlbW90ZSBQcm94eSBDcmVhdGlvblxuXHQqXG5cdCogU2luZ2xlIHNvdXJjZSBvZiB0cnV0aCBmb3IgYWxsIHByb3h5LXJlbGF0ZWQgZnVuY3Rpb25hbGl0eTpcblx0KiAtIFJlbW90ZSBvYmplY3QgcHJveGllcyAodHJhbnNwYXJlbnQgUlBDKVxuXHQqIC0gRGVzY3JpcHRvci1iYXNlZCBwcm94aWVzXG5cdCogLSBUeXBlLXNhZmUgcHJveHkgY3JlYXRpb25cblx0KiAtIEV4cG9zZS9saXN0ZW4gcGF0dGVybnNcblx0Ki9cblx0LyoqIFN5bWJvbCB0byBpZGVudGlmeSBwcm94eSBvYmplY3RzICovXG5cdGNvbnN0IFBST1hZX01BUktFUiA9IFN5bWJvbC5mb3IoXCJ1bmlmb3JtLnByb3h5XCIpO1xuXHQvKiogU3ltYm9sIHRvIGFjY2VzcyBwcm94eSBpbnRlcm5hbHMgKi9cblx0Y29uc3QgUFJPWFlfSU5URVJOQUxTID0gU3ltYm9sLmZvcihcInVuaWZvcm0ucHJveHkuaW50ZXJuYWxzXCIpO1xuXHQvKipcblx0KiBSZW1vdGVQcm94eUhhbmRsZXIgLSBVbmlmaWVkIHByb3h5IGhhbmRsZXIgZm9yIHJlbW90ZSBpbnZvY2F0aW9uXG5cdCpcblx0KiBIYW5kbGVzIGFsbCBSZWZsZWN0IG9wZXJhdGlvbnMgYW5kIGZvcndhcmRzIHRoZW0gdG8gdGhlIGludm9rZXIuXG5cdCovXG5cdHZhciBSZW1vdGVQcm94eUhhbmRsZXIgPSBjbGFzcyB7XG5cdFx0X2ludm9rZXI7XG5cdFx0X2NvbmZpZztcblx0XHRfY2hpbGRDYWNoZSA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0Y29uc3RydWN0b3IoX2ludm9rZXIsIGNvbmZpZykge1xuXHRcdFx0dGhpcy5faW52b2tlciA9IF9pbnZva2VyO1xuXHRcdFx0dGhpcy5fY29uZmlnID0ge1xuXHRcdFx0XHRjaGFubmVsOiBjb25maWcuY2hhbm5lbCxcblx0XHRcdFx0YmFzZVBhdGg6IGNvbmZpZy5iYXNlUGF0aCA/PyBbXSxcblx0XHRcdFx0aW52b2tlcjogX2ludm9rZXIsXG5cdFx0XHRcdGNhY2hlOiBjb25maWcuY2FjaGUgPz8gdHJ1ZSxcblx0XHRcdFx0dGltZW91dDogY29uZmlnLnRpbWVvdXQgPz8gM2U0XG5cdFx0XHR9O1xuXHRcdH1cblx0XHQvKiogR2V0IHByb3BlcnR5IC0gcmV0dXJucyBuZXN0ZWQgcHJveHkgb3IgaW52b2tlcyBHRVQgKi9cblx0XHRnZXQodGFyZ2V0LCBwcm9wLCByZWNlaXZlcikge1xuXHRcdFx0Y29uc3QgcHJvcFN0ciA9IFN0cmluZyhwcm9wKTtcblx0XHRcdGlmIChwcm9wID09PSBQUk9YWV9NQVJLRVIpIHJldHVybiB0cnVlO1xuXHRcdFx0aWYgKHByb3AgPT09IFBST1hZX0lOVEVSTkFMUykgcmV0dXJuIHRoaXMuX2NvbmZpZztcblx0XHRcdGlmIChwcm9wID09PSAkcmVxdWVzdEhhbmRsZXIpIHJldHVybiB0cnVlO1xuXHRcdFx0aWYgKHByb3AgPT09ICRkZXNjcmlwdG9yKSByZXR1cm4gdGhpcy5fZ2V0RGVzY3JpcHRvcigpO1xuXHRcdFx0aWYgKHByb3AgPT09IFwidGhlblwiIHx8IHByb3AgPT09IFwiY2F0Y2hcIiB8fCBwcm9wID09PSBcImZpbmFsbHlcIikgcmV0dXJuIHZvaWQgMDtcblx0XHRcdGlmICh0eXBlb2YgcHJvcCA9PT0gXCJzeW1ib2xcIikgcmV0dXJuIHZvaWQgMDtcblx0XHRcdGlmIChwcm9wID09PSBcIiRwYXRoXCIpIHJldHVybiB0aGlzLl9jb25maWcuYmFzZVBhdGg7XG5cdFx0XHRpZiAocHJvcCA9PT0gXCIkY2hhbm5lbFwiKSByZXR1cm4gdGhpcy5fY29uZmlnLmNoYW5uZWw7XG5cdFx0XHRpZiAocHJvcCA9PT0gXCIkZGVzY3JpcHRvclwiKSByZXR1cm4gdGhpcy5fZ2V0RGVzY3JpcHRvcigpO1xuXHRcdFx0aWYgKHByb3AgPT09IFwiJGludm9rZVwiKSByZXR1cm4gdGhpcy5faW52b2tlcjtcblx0XHRcdGNvbnN0IGNoaWxkUGF0aCA9IFsuLi50aGlzLl9jb25maWcuYmFzZVBhdGgsIHByb3BTdHJdO1xuXHRcdFx0aWYgKHRoaXMuX2NvbmZpZy5jYWNoZSAmJiB0aGlzLl9jaGlsZENhY2hlLmhhcyhwcm9wU3RyKSkgcmV0dXJuIHRoaXMuX2NoaWxkQ2FjaGUuZ2V0KHByb3BTdHIpO1xuXHRcdFx0Y29uc3QgY2hpbGRQcm94eSA9IGNyZWF0ZVJlbW90ZVByb3h5KHRoaXMuX2ludm9rZXIsIHtcblx0XHRcdFx0Li4udGhpcy5fY29uZmlnLFxuXHRcdFx0XHRiYXNlUGF0aDogY2hpbGRQYXRoXG5cdFx0XHR9KTtcblx0XHRcdGlmICh0aGlzLl9jb25maWcuY2FjaGUpIHRoaXMuX2NoaWxkQ2FjaGUuc2V0KHByb3BTdHIsIGNoaWxkUHJveHkpO1xuXHRcdFx0cmV0dXJuIGNoaWxkUHJveHk7XG5cdFx0fVxuXHRcdC8qKiBTZXQgcHJvcGVydHkgKi9cblx0XHRzZXQodGFyZ2V0LCBwcm9wLCB2YWx1ZSwgcmVjZWl2ZXIpIHtcblx0XHRcdGlmICh0eXBlb2YgcHJvcCA9PT0gXCJzeW1ib2xcIikgcmV0dXJuIHRydWU7XG5cdFx0XHR0aGlzLl9pbnZva2VyKFdSZWZsZWN0QWN0aW9uLlNFVCwgWy4uLnRoaXMuX2NvbmZpZy5iYXNlUGF0aCwgU3RyaW5nKHByb3ApXSwgW3ZhbHVlXSk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdFx0LyoqIEFwcGx5IGZ1bmN0aW9uICovXG5cdFx0YXBwbHkodGFyZ2V0LCB0aGlzQXJnLCBhcmdzKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW52b2tlcihXUmVmbGVjdEFjdGlvbi5BUFBMWSwgdGhpcy5fY29uZmlnLmJhc2VQYXRoLCBbYXJnc10pO1xuXHRcdH1cblx0XHQvKiogQ29uc3RydWN0IG5ldyBpbnN0YW5jZSAqL1xuXHRcdGNvbnN0cnVjdCh0YXJnZXQsIGFyZ3MsIG5ld1RhcmdldCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2ludm9rZXIoV1JlZmxlY3RBY3Rpb24uQ09OU1RSVUNULCB0aGlzLl9jb25maWcuYmFzZVBhdGgsIFthcmdzXSk7XG5cdFx0fVxuXHRcdC8qKiBDaGVjayBpZiBwcm9wZXJ0eSBleGlzdHMgKi9cblx0XHRoYXModGFyZ2V0LCBwcm9wKSB7XG5cdFx0XHRpZiAodHlwZW9mIHByb3AgPT09IFwic3ltYm9sXCIpIHJldHVybiBmYWxzZTtcblx0XHRcdHJldHVybiB0aGlzLl9pbnZva2VyKFdSZWZsZWN0QWN0aW9uLkhBUywgdGhpcy5fY29uZmlnLmJhc2VQYXRoLCBbcHJvcF0pO1xuXHRcdH1cblx0XHQvKiogRGVsZXRlIHByb3BlcnR5ICovXG5cdFx0ZGVsZXRlUHJvcGVydHkodGFyZ2V0LCBwcm9wKSB7XG5cdFx0XHRpZiAodHlwZW9mIHByb3AgPT09IFwic3ltYm9sXCIpIHJldHVybiB0cnVlO1xuXHRcdFx0cmV0dXJuIHRoaXMuX2ludm9rZXIoV1JlZmxlY3RBY3Rpb24uREVMRVRFX1BST1BFUlRZLCBbLi4udGhpcy5fY29uZmlnLmJhc2VQYXRoLCBTdHJpbmcocHJvcCldLCBbXSk7XG5cdFx0fVxuXHRcdC8qKiBHZXQgb3duIGtleXMgKi9cblx0XHRvd25LZXlzKHRhcmdldCkge1xuXHRcdFx0cmV0dXJuIFtdO1xuXHRcdH1cblx0XHQvKiogR2V0IHByb3BlcnR5IGRlc2NyaXB0b3IgKi9cblx0XHRnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IodGFyZ2V0LCBwcm9wKSB7XG5cdFx0XHRyZXR1cm4ge1xuXHRcdFx0XHRjb25maWd1cmFibGU6IHRydWUsXG5cdFx0XHRcdGVudW1lcmFibGU6IHRydWUsXG5cdFx0XHRcdHdyaXRhYmxlOiB0cnVlXG5cdFx0XHR9O1xuXHRcdH1cblx0XHQvKiogR2V0IHByb3RvdHlwZSAqL1xuXHRcdGdldFByb3RvdHlwZU9mKHRhcmdldCkge1xuXHRcdFx0cmV0dXJuIEZ1bmN0aW9uLnByb3RvdHlwZTtcblx0XHR9XG5cdFx0LyoqIFNldCBwcm90b3R5cGUgKi9cblx0XHRzZXRQcm90b3R5cGVPZih0YXJnZXQsIHByb3RvKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW52b2tlcihXUmVmbGVjdEFjdGlvbi5TRVRfUFJPVE9UWVBFX09GLCB0aGlzLl9jb25maWcuYmFzZVBhdGgsIFtwcm90b10pO1xuXHRcdH1cblx0XHQvKiogQ2hlY2sgaWYgZXh0ZW5zaWJsZSAqL1xuXHRcdGlzRXh0ZW5zaWJsZSh0YXJnZXQpIHtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH1cblx0XHQvKiogUHJldmVudCBleHRlbnNpb25zICovXG5cdFx0cHJldmVudEV4dGVuc2lvbnModGFyZ2V0KSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW52b2tlcihXUmVmbGVjdEFjdGlvbi5QUkVWRU5UX0VYVEVOU0lPTlMsIHRoaXMuX2NvbmZpZy5iYXNlUGF0aCwgW10pO1xuXHRcdH1cblx0XHQvKiogR2V0IGRlc2NyaXB0b3IgZm9yIHRoaXMgcHJveHkgKi9cblx0XHRfZ2V0RGVzY3JpcHRvcigpIHtcblx0XHRcdHJldHVybiB7XG5cdFx0XHRcdHBhdGg6IHRoaXMuX2NvbmZpZy5iYXNlUGF0aCxcblx0XHRcdFx0Y2hhbm5lbDogdGhpcy5fY29uZmlnLmNoYW5uZWwsXG5cdFx0XHRcdHByaW1pdGl2ZTogZmFsc2Vcblx0XHRcdH07XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBDcmVhdGUgYSByZW1vdGUgcHJveHkgZm9yIHRyYW5zcGFyZW50IFJQQ1xuXHQqXG5cdCogQHBhcmFtIGludm9rZXIgLSBGdW5jdGlvbiB0byBpbnZva2UgcmVtb3RlIG9wZXJhdGlvbnNcblx0KiBAcGFyYW0gY29uZmlnIC0gUHJveHkgY29uZmlndXJhdGlvblxuXHQqIEByZXR1cm5zIFByb3h5IG9iamVjdCB0aGF0IGZvcndhcmRzIGFsbCBvcGVyYXRpb25zIHRvIHJlbW90ZVxuXHQqXG5cdCogQGV4YW1wbGVcblx0KiBjb25zdCBwcm94eSA9IGNyZWF0ZVJlbW90ZVByb3h5KFxuXHQqICAgICAoYWN0aW9uLCBwYXRoLCBhcmdzKSA9PiBjaGFubmVsLmludm9rZSh0YXJnZXRDaGFubmVsLCBhY3Rpb24sIHBhdGgsIGFyZ3MpLFxuXHQqICAgICB7IGNoYW5uZWw6IFwid29ya2VyXCIgfVxuXHQqICk7XG5cdCpcblx0KiAvLyBBbGwgb3BlcmF0aW9ucyBhcmUgZm9yd2FyZGVkXG5cdCogYXdhaXQgcHJveHkubWF0aC5hZGQoMSwgMik7XG5cdCogYXdhaXQgcHJveHkudXNlci5uYW1lO1xuXHQqIHByb3h5LmNvbmZpZy5kZWJ1ZyA9IHRydWU7XG5cdCovXG5cdGZ1bmN0aW9uIGNyZWF0ZVJlbW90ZVByb3h5KGludm9rZXIsIGNvbmZpZykge1xuXHRcdGNvbnN0IGZuID0gZnVuY3Rpb24oKSB7fTtcblx0XHRjb25zdCBoYW5kbGVyID0gbmV3IFJlbW90ZVByb3h5SGFuZGxlcihpbnZva2VyLCBjb25maWcpO1xuXHRcdHJldHVybiBuZXcgUHJveHkoZm4sIGhhbmRsZXIpO1xuXHR9XG5cdC8qKlxuXHQqIENyZWF0ZSBwcm94eSBmcm9tIGRlc2NyaXB0b3Jcblx0KlxuXHQqIFdyYXBzIGEgV1JlZmxlY3REZXNjcmlwdG9yIGludG8gYSB1c2FibGUgcHJveHkgb2JqZWN0LlxuXHQqXG5cdCogQHBhcmFtIGRlc2NyaXB0b3IgLSBSZW1vdGUgb2JqZWN0IGRlc2NyaXB0b3Jcblx0KiBAcGFyYW0gaW52b2tlciAtIEZ1bmN0aW9uIHRvIGludm9rZSByZW1vdGUgb3BlcmF0aW9uc1xuXHQqIEBwYXJhbSB0YXJnZXRDaGFubmVsIC0gT3ZlcnJpZGUgY2hhbm5lbCBmcm9tIGRlc2NyaXB0b3Jcblx0Ki9cblx0ZnVuY3Rpb24gd3JhcERlc2NyaXB0b3IoZGVzY3JpcHRvciwgaW52b2tlciwgdGFyZ2V0Q2hhbm5lbCkge1xuXHRcdGlmICghZGVzY3JpcHRvciB8fCB0eXBlb2YgZGVzY3JpcHRvciAhPT0gXCJvYmplY3RcIikgcmV0dXJuIGRlc2NyaXB0b3I7XG5cdFx0aWYgKGRlc2NyaXB0b3IucHJpbWl0aXZlKSByZXR1cm4gZGVzY3JpcHRvcjtcblx0XHRjb25zdCBjYWNoZWQgPSBkZXNjTWFwLmdldChkZXNjcmlwdG9yKTtcblx0XHRpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuXHRcdGNvbnN0IHByb3h5ID0gY3JlYXRlUmVtb3RlUHJveHkoaW52b2tlciwge1xuXHRcdFx0Y2hhbm5lbDogdGFyZ2V0Q2hhbm5lbCA/PyBkZXNjcmlwdG9yLmNoYW5uZWwgPz8gXCJ1bmtub3duXCIsXG5cdFx0XHRiYXNlUGF0aDogZGVzY3JpcHRvci5wYXRoID8/IFtdXG5cdFx0fSk7XG5cdFx0ZGVzY01hcC5zZXQoZGVzY3JpcHRvciwgcHJveHkpO1xuXHRcdHdyYXBNYXAuc2V0KHByb3h5LCBkZXNjcmlwdG9yKTtcblx0XHRyZXR1cm4gcHJveHk7XG5cdH1cblx0LyoqXG5cdCogQ3JlYXRlIGFuIGV4cG9zZSBoYW5kbGVyIGZvciBhbiBvYmplY3Rcblx0KlxuXHQqIFVzZXMgdGhlIHVuaWZpZWQgUmVxdWVzdEhhbmRsZXIgZm9yIGNvbnNpc3RlbnQgYmVoYXZpb3IuXG5cdCpcblx0KiBAcGFyYW0gdGFyZ2V0IC0gT2JqZWN0IHRvIGV4cG9zZVxuXHQqIEBwYXJhbSByZWZsZWN0IC0gT3B0aW9uYWwgY3VzdG9tIFJlZmxlY3QgaW1wbGVtZW50YXRpb25cblx0KiBAcmV0dXJucyBIYW5kbGVyIGZ1bmN0aW9uIGZvciBpbmNvbWluZyByZXF1ZXN0c1xuXHQqL1xuXHRmdW5jdGlvbiBjcmVhdGVFeHBvc2VIYW5kbGVyKHRhcmdldCwgcmVmbGVjdCkge1xuXHRcdHJldHVybiBjcmVhdGVPYmplY3RIYW5kbGVyKHRhcmdldCwgcmVmbGVjdCk7XG5cdH1cblx0LyoqXG5cdCogQ3JlYXRlIGEgcHJveHkgZm9yIHJlbW90ZSBvYmplY3Qgb3ZlciBhIHNlbmRlciAoTWVzc2FnZVBvcnQsIGV0Yy4pXG5cdCpcblx0KiBAcGFyYW0gc2VuZGVyIC0gT2JqZWN0IHdpdGggcmVxdWVzdCgpIG1ldGhvZFxuXHQqIEBwYXJhbSBiYXNlUGF0aCAtIEJhc2UgcGF0aCBmb3IgcHJvcGVydHkgYWNjZXNzXG5cdCovXG5cdGZ1bmN0aW9uIGNyZWF0ZVNlbmRlclByb3h5KHNlbmRlciwgYmFzZVBhdGggPSBbXSkge1xuXHRcdGNvbnN0IGludm9rZXIgPSAoYWN0aW9uLCBwYXRoLCBhcmdzKSA9PiB7XG5cdFx0XHRyZXR1cm4gc2VuZGVyLnJlcXVlc3Qoe1xuXHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdGNoYW5uZWw6IHNlbmRlci5jaGFubmVsTmFtZSxcblx0XHRcdFx0c2VuZGVyOiBzZW5kZXIuc2VuZGVySWQgPz8gXCJwcm94eVwiLFxuXHRcdFx0XHR0eXBlOiBcInJlcXVlc3RcIixcblx0XHRcdFx0cGF5bG9hZDoge1xuXHRcdFx0XHRcdGFjdGlvbixcblx0XHRcdFx0XHRwYXRoLFxuXHRcdFx0XHRcdGFyZ3Ncblx0XHRcdFx0fVxuXHRcdFx0fSk7XG5cdFx0fTtcblx0XHRyZXR1cm4gY3JlYXRlUmVtb3RlUHJveHkoaW52b2tlciwge1xuXHRcdFx0Y2hhbm5lbDogc2VuZGVyLmNoYW5uZWxOYW1lLFxuXHRcdFx0YmFzZVBhdGhcblx0XHR9KTtcblx0fVxuXHQvKiogQGRlcHJlY2F0ZWQgVXNlIHdyYXBEZXNjcmlwdG9yICovXG5cdGNvbnN0IG1ha2VSZXF1ZXN0UHJveHkgPSB3cmFwRGVzY3JpcHRvcjtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9jaGFubmVsL2ludGVybmFsL0Nvbm5lY3Rpb25Nb2RlbC50c1xuXHRmdW5jdGlvbiBjcmVhdGVDb25uZWN0aW9uS2V5KHBhcmFtcykge1xuXHRcdHJldHVybiBbXG5cdFx0XHRwYXJhbXMubG9jYWxDaGFubmVsLFxuXHRcdFx0cGFyYW1zLnJlbW90ZUNoYW5uZWwsXG5cdFx0XHRwYXJhbXMuc2VuZGVyLFxuXHRcdFx0cGFyYW1zLnRyYW5zcG9ydFR5cGUsXG5cdFx0XHRwYXJhbXMuZGlyZWN0aW9uXG5cdFx0XS5qb2luKFwiOjpcIik7XG5cdH1cblx0ZnVuY3Rpb24gcXVlcnlDb25uZWN0aW9ucyhjb25uZWN0aW9ucywgcXVlcnkgPSB7fSkge1xuXHRcdGNvbnN0IGluY2x1ZGVDbG9zZWQgPSBxdWVyeS5pbmNsdWRlQ2xvc2VkID8/IGZhbHNlO1xuXHRcdGNvbnN0IGRlc2lyZWRTdGF0dXMgPSBxdWVyeS5zdGF0dXMgPz8gKGluY2x1ZGVDbG9zZWQgPyB2b2lkIDAgOiBcImFjdGl2ZVwiKTtcblx0XHRyZXR1cm4gWy4uLmNvbm5lY3Rpb25zXS5maWx0ZXIoKGNvbm5lY3Rpb24pID0+IHtcblx0XHRcdGlmIChkZXNpcmVkU3RhdHVzICYmIGNvbm5lY3Rpb24uc3RhdHVzICE9PSBkZXNpcmVkU3RhdHVzKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRpZiAocXVlcnkuY2hhbm5lbCAmJiBjb25uZWN0aW9uLmxvY2FsQ2hhbm5lbCAhPT0gcXVlcnkuY2hhbm5lbCAmJiBjb25uZWN0aW9uLnJlbW90ZUNoYW5uZWwgIT09IHF1ZXJ5LmNoYW5uZWwpIHJldHVybiBmYWxzZTtcblx0XHRcdGlmIChxdWVyeS5sb2NhbENoYW5uZWwgJiYgY29ubmVjdGlvbi5sb2NhbENoYW5uZWwgIT09IHF1ZXJ5LmxvY2FsQ2hhbm5lbCkgcmV0dXJuIGZhbHNlO1xuXHRcdFx0aWYgKHF1ZXJ5LnJlbW90ZUNoYW5uZWwgJiYgY29ubmVjdGlvbi5yZW1vdGVDaGFubmVsICE9PSBxdWVyeS5yZW1vdGVDaGFubmVsKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRpZiAocXVlcnkuc2VuZGVyICYmIGNvbm5lY3Rpb24uc2VuZGVyICE9PSBxdWVyeS5zZW5kZXIpIHJldHVybiBmYWxzZTtcblx0XHRcdGlmIChxdWVyeS50cmFuc3BvcnRUeXBlICYmIGNvbm5lY3Rpb24udHJhbnNwb3J0VHlwZSAhPT0gcXVlcnkudHJhbnNwb3J0VHlwZSkgcmV0dXJuIGZhbHNlO1xuXHRcdFx0aWYgKHF1ZXJ5LmRpcmVjdGlvbiAmJiBjb25uZWN0aW9uLmRpcmVjdGlvbiAhPT0gcXVlcnkuZGlyZWN0aW9uKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9KS5zb3J0KChhLCBiKSA9PiBiLnVwZGF0ZWRBdCAtIGEudXBkYXRlZEF0KTtcblx0fVxuXHR2YXIgQ29ubmVjdGlvblJlZ2lzdHJ5ID0gY2xhc3Mge1xuXHRcdF9jcmVhdGVJZDtcblx0XHRfZW1pdEV2ZW50O1xuXHRcdF9jb25uZWN0aW9ucyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0Y29uc3RydWN0b3IoX2NyZWF0ZUlkLCBfZW1pdEV2ZW50KSB7XG5cdFx0XHR0aGlzLl9jcmVhdGVJZCA9IF9jcmVhdGVJZDtcblx0XHRcdHRoaXMuX2VtaXRFdmVudCA9IF9lbWl0RXZlbnQ7XG5cdFx0fVxuXHRcdHJlZ2lzdGVyKHBhcmFtcykge1xuXHRcdFx0Y29uc3Qga2V5ID0gY3JlYXRlQ29ubmVjdGlvbktleShwYXJhbXMpO1xuXHRcdFx0Y29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcblx0XHRcdGNvbnN0IGV4aXN0aW5nID0gdGhpcy5fY29ubmVjdGlvbnMuZ2V0KGtleSk7XG5cdFx0XHRpZiAoZXhpc3RpbmcpIHtcblx0XHRcdFx0ZXhpc3RpbmcudXBkYXRlZEF0ID0gbm93O1xuXHRcdFx0XHRleGlzdGluZy5zdGF0dXMgPSBcImFjdGl2ZVwiO1xuXHRcdFx0XHRleGlzdGluZy5tZXRhZGF0YSA9IHtcblx0XHRcdFx0XHQuLi5leGlzdGluZy5tZXRhZGF0YSxcblx0XHRcdFx0XHQuLi5wYXJhbXMubWV0YWRhdGFcblx0XHRcdFx0fTtcblx0XHRcdFx0cmV0dXJuIGV4aXN0aW5nO1xuXHRcdFx0fVxuXHRcdFx0Y29uc3QgY29ubmVjdGlvbiA9IHtcblx0XHRcdFx0aWQ6IHRoaXMuX2NyZWF0ZUlkKCksXG5cdFx0XHRcdGxvY2FsQ2hhbm5lbDogcGFyYW1zLmxvY2FsQ2hhbm5lbCxcblx0XHRcdFx0cmVtb3RlQ2hhbm5lbDogcGFyYW1zLnJlbW90ZUNoYW5uZWwsXG5cdFx0XHRcdHNlbmRlcjogcGFyYW1zLnNlbmRlcixcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogcGFyYW1zLnRyYW5zcG9ydFR5cGUsXG5cdFx0XHRcdGRpcmVjdGlvbjogcGFyYW1zLmRpcmVjdGlvbixcblx0XHRcdFx0c3RhdHVzOiBcImFjdGl2ZVwiLFxuXHRcdFx0XHRjcmVhdGVkQXQ6IG5vdyxcblx0XHRcdFx0dXBkYXRlZEF0OiBub3csXG5cdFx0XHRcdG1ldGFkYXRhOiBwYXJhbXMubWV0YWRhdGFcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9ucy5zZXQoa2V5LCBjb25uZWN0aW9uKTtcblx0XHRcdHRoaXMuX2VtaXRFdmVudD8uKHtcblx0XHRcdFx0dHlwZTogXCJjb25uZWN0ZWRcIixcblx0XHRcdFx0Y29ubmVjdGlvbixcblx0XHRcdFx0dGltZXN0YW1wOiBub3dcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIGNvbm5lY3Rpb247XG5cdFx0fVxuXHRcdG1hcmtOb3RpZmllZChjb25uZWN0aW9uLCBwYXlsb2FkKSB7XG5cdFx0XHRjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuXHRcdFx0Y29ubmVjdGlvbi5sYXN0Tm90aWZ5QXQgPSBub3c7XG5cdFx0XHRjb25uZWN0aW9uLnVwZGF0ZWRBdCA9IG5vdztcblx0XHRcdHRoaXMuX2VtaXRFdmVudD8uKHtcblx0XHRcdFx0dHlwZTogXCJub3RpZmllZFwiLFxuXHRcdFx0XHRjb25uZWN0aW9uLFxuXHRcdFx0XHR0aW1lc3RhbXA6IG5vdyxcblx0XHRcdFx0cGF5bG9hZFxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGNsb3NlQnlDaGFubmVsKGNoYW5uZWwpIHtcblx0XHRcdGNvbnN0IG5vdyA9IERhdGUubm93KCk7XG5cdFx0XHRmb3IgKGNvbnN0IGNvbm5lY3Rpb24gb2YgdGhpcy5fY29ubmVjdGlvbnMudmFsdWVzKCkpIHtcblx0XHRcdFx0aWYgKGNvbm5lY3Rpb24ubG9jYWxDaGFubmVsICE9PSBjaGFubmVsICYmIGNvbm5lY3Rpb24ucmVtb3RlQ2hhbm5lbCAhPT0gY2hhbm5lbCkgY29udGludWU7XG5cdFx0XHRcdGlmIChjb25uZWN0aW9uLnN0YXR1cyA9PT0gXCJjbG9zZWRcIikgY29udGludWU7XG5cdFx0XHRcdGNvbm5lY3Rpb24uc3RhdHVzID0gXCJjbG9zZWRcIjtcblx0XHRcdFx0Y29ubmVjdGlvbi51cGRhdGVkQXQgPSBub3c7XG5cdFx0XHRcdHRoaXMuX2VtaXRFdmVudD8uKHtcblx0XHRcdFx0XHR0eXBlOiBcImRpc2Nvbm5lY3RlZFwiLFxuXHRcdFx0XHRcdGNvbm5lY3Rpb24sXG5cdFx0XHRcdFx0dGltZXN0YW1wOiBub3dcblx0XHRcdFx0fSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGNsb3NlQWxsKCkge1xuXHRcdFx0Y29uc3Qgbm93ID0gRGF0ZS5ub3coKTtcblx0XHRcdGZvciAoY29uc3QgY29ubmVjdGlvbiBvZiB0aGlzLl9jb25uZWN0aW9ucy52YWx1ZXMoKSkge1xuXHRcdFx0XHRpZiAoY29ubmVjdGlvbi5zdGF0dXMgPT09IFwiY2xvc2VkXCIpIGNvbnRpbnVlO1xuXHRcdFx0XHRjb25uZWN0aW9uLnN0YXR1cyA9IFwiY2xvc2VkXCI7XG5cdFx0XHRcdGNvbm5lY3Rpb24udXBkYXRlZEF0ID0gbm93O1xuXHRcdFx0XHR0aGlzLl9lbWl0RXZlbnQ/Lih7XG5cdFx0XHRcdFx0dHlwZTogXCJkaXNjb25uZWN0ZWRcIixcblx0XHRcdFx0XHRjb25uZWN0aW9uLFxuXHRcdFx0XHRcdHRpbWVzdGFtcDogbm93XG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRxdWVyeShxdWVyeSA9IHt9KSB7XG5cdFx0XHRyZXR1cm4gcXVlcnlDb25uZWN0aW9ucyh0aGlzLl9jb25uZWN0aW9ucy52YWx1ZXMoKSwgcXVlcnkpO1xuXHRcdH1cblx0XHR2YWx1ZXMoKSB7XG5cdFx0XHRyZXR1cm4gWy4uLnRoaXMuX2Nvbm5lY3Rpb25zLnZhbHVlcygpXTtcblx0XHR9XG5cdFx0Y2xlYXIoKSB7XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9ucy5jbGVhcigpO1xuXHRcdH1cblx0fTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9jaGFubmVsL1VuaWZpZWRDaGFubmVsLnRzXG4vKipcblx0KiBVbmlmaWVkIENoYW5uZWwgU3lzdGVtXG5cdCpcblx0KiBNZXJnZXMgYW5kIHVuaWZpZXM6XG5cdCogLSBSZXF1ZXN0UHJveHkgKHByb3h5IGNyZWF0aW9uIGFuZCBkaXNwYXRjaClcblx0KiAtIEludm9rZXIgKFJlcXVlc3Rvci9SZXNwb25kZXIgYWJzdHJhY3Rpb24pXG5cdCogLSBDaGFubmVsQ29udGV4dCAobXVsdGktY2hhbm5lbCBtYW5hZ2VtZW50KVxuXHQqIC0gT2JzZXJ2YWJsZUNoYW5uZWxzIChPYnNlcnZhYmxlLWJhc2VkIG1lc3NhZ2luZylcblx0KlxuXHQqIFNpbmdsZSBlbnRyeSBwb2ludCBmb3IgYWxsIGNoYW5uZWwgY29tbXVuaWNhdGlvbiBwYXR0ZXJuczpcblx0KiAtIGBjcmVhdGVDaGFubmVsKClgIC0gQ3JlYXRlIGEgdW5pZmllZCBjaGFubmVsXG5cdCogLSBgY2hhbm5lbC5leHBvc2UoKWAgLSBFeHBvc2Ugb2JqZWN0cyBmb3IgcmVtb3RlIGludm9jYXRpb25cblx0KiAtIGBjaGFubmVsLmltcG9ydCgpYCAtIEltcG9ydCByZW1vdGUgbW9kdWxlc1xuXHQqIC0gYGNoYW5uZWwucHJveHkoKWAgLSBDcmVhdGUgdHJhbnNwYXJlbnQgcHJveHkgdG8gcmVtb3RlXG5cdCogLSBgY2hhbm5lbC5jb25uZWN0KClgIC0gQ29ubmVjdCB0byB0cmFuc3BvcnRcblx0Ki9cblx0LyoqXG5cdCogVW5pZmllZENoYW5uZWwgLSBTaW5nbGUgZW50cnkgcG9pbnQgZm9yIGFsbCBjaGFubmVsIGNvbW11bmljYXRpb25cblx0KlxuXHQqIENvbWJpbmVzOlxuXHQqIC0gUmVxdWVzdG9yIGZ1bmN0aW9uYWxpdHkgKGludm9rZSByZW1vdGUgbWV0aG9kcylcblx0KiAtIFJlc3BvbmRlciBmdW5jdGlvbmFsaXR5IChoYW5kbGUgaW5jb21pbmcgcmVxdWVzdHMpXG5cdCogLSBQcm94eSBjcmVhdGlvbiAodHJhbnNwYXJlbnQgcmVtb3RlIGFjY2Vzcylcblx0KiAtIE9ic2VydmFibGUgbWVzc2FnaW5nIChzdWJzY3JpYmUvbmV4dCBwYXR0ZXJuKVxuXHQqIC0gTXVsdGktdHJhbnNwb3J0IHN1cHBvcnQgKFdvcmtlciwgUG9ydCwgQnJvYWRjYXN0LCBXZWJTb2NrZXQsIENocm9tZSlcblx0Ki9cblx0dmFyIFVuaWZpZWRDaGFubmVsID0gY2xhc3Mge1xuXHRcdF9uYW1lO1xuXHRcdF9jb250ZXh0VHlwZTtcblx0XHRfY29uZmlnO1xuXHRcdF90cmFuc3BvcnRzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRfZGVmYXVsdFRyYW5zcG9ydCA9IG51bGw7XG5cdFx0X2Nvbm5lY3Rpb25FdmVudHMgPSBuZXcgQ2hhbm5lbFN1YmplY3QoeyBidWZmZXJTaXplOiAyMDAgfSk7XG5cdFx0X2Nvbm5lY3Rpb25SZWdpc3RyeSA9IG5ldyBDb25uZWN0aW9uUmVnaXN0cnkoKCkgPT4gVVVJRHY0KCksIChldmVudCkgPT4gdGhpcy5fY29ubmVjdGlvbkV2ZW50cy5uZXh0KGV2ZW50KSk7XG5cdFx0X3BlbmRpbmcgPSAvKiBAX19QVVJFX18gKi8gbmV3IE1hcCgpO1xuXHRcdF9zdWJzY3JpcHRpb25zID0gW107XG5cdFx0X2luYm91bmQgPSBuZXcgQ2hhbm5lbFN1YmplY3QoeyBidWZmZXJTaXplOiAxMDAgfSk7XG5cdFx0X291dGJvdW5kID0gbmV3IENoYW5uZWxTdWJqZWN0KHsgYnVmZmVyU2l6ZTogMTAwIH0pO1xuXHRcdF9pbnZvY2F0aW9ucyA9IG5ldyBDaGFubmVsU3ViamVjdCh7IGJ1ZmZlclNpemU6IDEwMCB9KTtcblx0XHRfcmVzcG9uc2VzID0gbmV3IENoYW5uZWxTdWJqZWN0KHsgYnVmZmVyU2l6ZTogMTAwIH0pO1xuXHRcdF9leHBvc2VkID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRfcHJveHlDYWNoZSA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRcdF9fZ2V0UHJpdmF0ZShrZXkpIHtcblx0XHRcdHJldHVybiB0aGlzW2tleV07XG5cdFx0fVxuXHRcdF9fc2V0UHJpdmF0ZShrZXksIHZhbHVlKSB7XG5cdFx0XHR0aGlzW2tleV0gPSB2YWx1ZTtcblx0XHR9XG5cdFx0Y29uc3RydWN0b3IoY29uZmlnKSB7XG5cdFx0XHRjb25zdCBjZmcgPSB0eXBlb2YgY29uZmlnID09PSBcInN0cmluZ1wiID8geyBuYW1lOiBjb25maWcgfSA6IGNvbmZpZztcblx0XHRcdHRoaXMuX25hbWUgPSBjZmcubmFtZTtcblx0XHRcdHRoaXMuX2NvbnRleHRUeXBlID0gY2ZnLmF1dG9EZXRlY3QgIT09IGZhbHNlID8gZGV0ZWN0Q29udGV4dFR5cGUoKSA6IFwidW5rbm93blwiO1xuXHRcdFx0dGhpcy5fY29uZmlnID0ge1xuXHRcdFx0XHRuYW1lOiBjZmcubmFtZSxcblx0XHRcdFx0YXV0b0RldGVjdDogY2ZnLmF1dG9EZXRlY3QgPz8gdHJ1ZSxcblx0XHRcdFx0dGltZW91dDogY2ZnLnRpbWVvdXQgPz8gM2U0LFxuXHRcdFx0XHRyZWZsZWN0OiBjZmcucmVmbGVjdCA/PyBEZWZhdWx0UmVmbGVjdCxcblx0XHRcdFx0YnVmZmVyU2l6ZTogY2ZnLmJ1ZmZlclNpemUgPz8gMTAwLFxuXHRcdFx0XHRhdXRvTGlzdGVuOiBjZmcuYXV0b0xpc3RlbiA/PyB0cnVlXG5cdFx0XHR9O1xuXHRcdFx0aWYgKHRoaXMuX2NvbmZpZy5hdXRvTGlzdGVuICYmIHRoaXMuX2lzV29ya2VyQ29udGV4dCgpKSB0aGlzLmxpc3RlbihzZWxmKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDb25uZWN0IHRvIGEgdHJhbnNwb3J0IGZvciBzZW5kaW5nIHJlcXVlc3RzXG5cdFx0KlxuXHRcdCogQHBhcmFtIHRhcmdldCAtIFdvcmtlciwgTWVzc2FnZVBvcnQsIEJyb2FkY2FzdENoYW5uZWwsIFdlYlNvY2tldCwgb3Igc3RyaW5nIGlkZW50aWZpZXJcblx0XHQqIEBwYXJhbSBvcHRpb25zIC0gQ29ubmVjdGlvbiBvcHRpb25zXG5cdFx0Ki9cblx0XHRjb25uZWN0KHRhcmdldCwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCB0cmFuc3BvcnRUeXBlID0gZGV0ZWN0VHJhbnNwb3J0VHlwZSh0YXJnZXQpO1xuXHRcdFx0Y29uc3QgdGFyZ2V0Q2hhbm5lbCA9IG9wdGlvbnMudGFyZ2V0Q2hhbm5lbCA/PyB0aGlzLl9pbmZlclRhcmdldENoYW5uZWwodGFyZ2V0LCB0cmFuc3BvcnRUeXBlKTtcblx0XHRcdGNvbnN0IGJpbmRpbmcgPSB0aGlzLl9jcmVhdGVUcmFuc3BvcnRCaW5kaW5nKHRhcmdldCwgdHJhbnNwb3J0VHlwZSwgdGFyZ2V0Q2hhbm5lbCwgb3B0aW9ucyk7XG5cdFx0XHR0aGlzLl90cmFuc3BvcnRzLnNldCh0YXJnZXRDaGFubmVsLCBiaW5kaW5nKTtcblx0XHRcdGlmICghdGhpcy5fZGVmYXVsdFRyYW5zcG9ydCkgdGhpcy5fZGVmYXVsdFRyYW5zcG9ydCA9IGJpbmRpbmc7XG5cdFx0XHRjb25zdCBjb25uZWN0aW9uID0gdGhpcy5fcmVnaXN0ZXJDb25uZWN0aW9uKHtcblx0XHRcdFx0bG9jYWxDaGFubmVsOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHRyZW1vdGVDaGFubmVsOiB0YXJnZXRDaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGUsXG5cdFx0XHRcdGRpcmVjdGlvbjogXCJvdXRnb2luZ1wiLFxuXHRcdFx0XHRtZXRhZGF0YTogeyBwaGFzZTogXCJjb25uZWN0XCIgfVxuXHRcdFx0fSk7XG5cdFx0XHR0aGlzLl9lbWl0Q29ubmVjdGlvblNpZ25hbChiaW5kaW5nLCBcImNvbm5lY3RcIiwge1xuXHRcdFx0XHRjb25uZWN0aW9uSWQ6IGNvbm5lY3Rpb24uaWQsXG5cdFx0XHRcdGZyb206IHRoaXMuX25hbWUsXG5cdFx0XHRcdHRvOiB0YXJnZXRDaGFubmVsXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiB0aGlzO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIExpc3RlbiBvbiBhIHRyYW5zcG9ydCBmb3IgaW5jb21pbmcgcmVxdWVzdHNcblx0XHQqXG5cdFx0KiBAcGFyYW0gc291cmNlIC0gVHJhbnNwb3J0IHNvdXJjZSB0byBsaXN0ZW4gb25cblx0XHQqIEBwYXJhbSBvcHRpb25zIC0gQ29ubmVjdGlvbiBvcHRpb25zXG5cdFx0Ki9cblx0XHRsaXN0ZW4oc291cmNlLCBvcHRpb25zID0ge30pIHtcblx0XHRcdGNvbnN0IHRyYW5zcG9ydFR5cGUgPSBkZXRlY3RUcmFuc3BvcnRUeXBlKHNvdXJjZSk7XG5cdFx0XHRjb25zdCBzb3VyY2VDaGFubmVsID0gb3B0aW9ucy50YXJnZXRDaGFubmVsID8/IHRoaXMuX2luZmVyVGFyZ2V0Q2hhbm5lbChzb3VyY2UsIHRyYW5zcG9ydFR5cGUpO1xuXHRcdFx0Y29uc3QgaGFuZGxlciA9IChkYXRhKSA9PiB0aGlzLl9oYW5kbGVJbmNvbWluZyhkYXRhKTtcblx0XHRcdGNvbnN0IGNvbm5lY3Rpb24gPSB0aGlzLl9yZWdpc3RlckNvbm5lY3Rpb24oe1xuXHRcdFx0XHRsb2NhbENoYW5uZWw6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHJlbW90ZUNoYW5uZWw6IHNvdXJjZUNoYW5uZWwsXG5cdFx0XHRcdHNlbmRlcjogc291cmNlQ2hhbm5lbCxcblx0XHRcdFx0dHJhbnNwb3J0VHlwZSxcblx0XHRcdFx0ZGlyZWN0aW9uOiBcImluY29taW5nXCIsXG5cdFx0XHRcdG1ldGFkYXRhOiB7IHBoYXNlOiBcImxpc3RlblwiIH1cblx0XHRcdH0pO1xuXHRcdFx0c3dpdGNoICh0cmFuc3BvcnRUeXBlKSB7XG5cdFx0XHRcdGNhc2UgXCJ3b3JrZXJcIjpcblx0XHRcdFx0Y2FzZSBcIm1lc3NhZ2UtcG9ydFwiOlxuXHRcdFx0XHRjYXNlIFwiYnJvYWRjYXN0XCI6XG5cdFx0XHRcdFx0aWYgKG9wdGlvbnMuYXV0b1N0YXJ0ICE9PSBmYWxzZSAmJiBzb3VyY2Uuc3RhcnQpIHNvdXJjZS5zdGFydCgpO1xuXHRcdFx0XHRcdHNvdXJjZS5hZGRFdmVudExpc3RlbmVyPy4oXCJtZXNzYWdlXCIsICgoZSkgPT4gaGFuZGxlcihlLmRhdGEpKSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJ3ZWJzb2NrZXRcIjpcblx0XHRcdFx0XHRzb3VyY2UuYWRkRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCAoKGUpID0+IHtcblx0XHRcdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0XHRcdGhhbmRsZXIoSlNPTi5wYXJzZShlLmRhdGEpKTtcblx0XHRcdFx0XHRcdH0gY2F0Y2gge31cblx0XHRcdFx0XHR9KSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJjaHJvbWUtcnVudGltZVwiOlxuXHRcdFx0XHRcdGNocm9tZS5ydW50aW1lLm9uTWVzc2FnZT8uYWRkTGlzdGVuZXI/LigobXNnLCBzZW5kZXIsIHNlbmRSZXNwb25zZSkgPT4ge1xuXHRcdFx0XHRcdFx0aGFuZGxlcihtc2cpO1xuXHRcdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJjaHJvbWUtdGFic1wiOlxuXHRcdFx0XHRcdGNocm9tZS5ydW50aW1lLm9uTWVzc2FnZT8uYWRkTGlzdGVuZXI/LigobXNnLCBzZW5kZXIpID0+IHtcblx0XHRcdFx0XHRcdGlmIChvcHRpb25zLnRhYklkICE9IG51bGwgJiYgc2VuZGVyPy50YWI/LmlkICE9PSBvcHRpb25zLnRhYklkKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0XHRoYW5kbGVyKG1zZyk7XG5cdFx0XHRcdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSBcImNocm9tZS1wb3J0XCI6XG5cdFx0XHRcdFx0c291cmNlPy5vbk1lc3NhZ2U/LmFkZExpc3RlbmVyPy4oKG1zZykgPT4ge1xuXHRcdFx0XHRcdFx0aGFuZGxlcihtc2cpO1xuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiY2hyb21lLWV4dGVybmFsXCI6XG5cdFx0XHRcdFx0Y2hyb21lLnJ1bnRpbWUub25NZXNzYWdlRXh0ZXJuYWw/LmFkZExpc3RlbmVyPy4oKG1zZykgPT4ge1xuXHRcdFx0XHRcdFx0aGFuZGxlcihtc2cpO1xuXHRcdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJzZWxmXCI6XG5cdFx0XHRcdFx0YWRkRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCAoKGUpID0+IGhhbmRsZXIoZS5kYXRhKSkpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRkZWZhdWx0OiBpZiAob3B0aW9ucy5vbk1lc3NhZ2UpIG9wdGlvbnMub25NZXNzYWdlKGhhbmRsZXIpO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy5fc2VuZFNpZ25hbFRvVGFyZ2V0KHNvdXJjZSwgdHJhbnNwb3J0VHlwZSwge1xuXHRcdFx0XHRjb25uZWN0aW9uSWQ6IGNvbm5lY3Rpb24uaWQsXG5cdFx0XHRcdGZyb206IHRoaXMuX25hbWUsXG5cdFx0XHRcdHRvOiBzb3VyY2VDaGFubmVsLFxuXHRcdFx0XHR0YWJJZDogb3B0aW9ucy50YWJJZCxcblx0XHRcdFx0ZXh0ZXJuYWxJZDogb3B0aW9ucy5leHRlcm5hbElkXG5cdFx0XHR9LCBcIm5vdGlmeVwiKTtcblx0XHRcdHJldHVybiB0aGlzO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENvbm5lY3QgYW5kIGxpc3RlbiBvbiB0aGUgc2FtZSB0cmFuc3BvcnQgKGJpZGlyZWN0aW9uYWwpXG5cdFx0Ki9cblx0XHRhdHRhY2godGFyZ2V0LCBvcHRpb25zID0ge30pIHtcblx0XHRcdHJldHVybiB0aGlzLmNvbm5lY3QodGFyZ2V0LCBvcHRpb25zKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBFeHBvc2UgYW4gb2JqZWN0IGZvciByZW1vdGUgaW52b2NhdGlvblxuXHRcdCpcblx0XHQqIEBwYXJhbSBuYW1lIC0gUGF0aCBuYW1lIGZvciB0aGUgZXhwb3NlZCBvYmplY3Rcblx0XHQqIEBwYXJhbSBvYmogLSBPYmplY3QgdG8gZXhwb3NlXG5cdFx0Ki9cblx0XHRleHBvc2UobmFtZSwgb2JqKSB7XG5cdFx0XHRjb25zdCBwYXRoID0gW25hbWVdO1xuXHRcdFx0d3JpdGVCeVBhdGgocGF0aCwgb2JqKTtcblx0XHRcdHRoaXMuX2V4cG9zZWQuc2V0KG5hbWUsIHtcblx0XHRcdFx0bmFtZSxcblx0XHRcdFx0b2JqLFxuXHRcdFx0XHRwYXRoXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiB0aGlzO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEV4cG9zZSBtdWx0aXBsZSBvYmplY3RzIGF0IG9uY2Vcblx0XHQqL1xuXHRcdGV4cG9zZUFsbChlbnRyaWVzKSB7XG5cdFx0XHRmb3IgKGNvbnN0IFtuYW1lLCBvYmpdIG9mIE9iamVjdC5lbnRyaWVzKGVudHJpZXMpKSB0aGlzLmV4cG9zZShuYW1lLCBvYmopO1xuXHRcdFx0cmV0dXJuIHRoaXM7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogSW1wb3J0IGEgbW9kdWxlIGZyb20gYSByZW1vdGUgY2hhbm5lbFxuXHRcdCpcblx0XHQqIEBwYXJhbSB1cmwgLSBNb2R1bGUgVVJMIHRvIGltcG9ydFxuXHRcdCogQHBhcmFtIHRhcmdldENoYW5uZWwgLSBUYXJnZXQgY2hhbm5lbCAoZGVmYXVsdHMgdG8gZmlyc3QgY29ubmVjdGVkKVxuXHRcdCovXG5cdFx0YXN5bmMgaW1wb3J0KHVybCwgdGFyZ2V0Q2hhbm5lbCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuaW52b2tlKHRhcmdldENoYW5uZWwgPz8gdGhpcy5fZ2V0RGVmYXVsdFRhcmdldCgpLCBXUmVmbGVjdEFjdGlvbi5JTVBPUlQsIFtdLCBbdXJsXSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogSW52b2tlIGEgbWV0aG9kIG9uIGEgcmVtb3RlIG9iamVjdFxuXHRcdCpcblx0XHQqIEBwYXJhbSB0YXJnZXRDaGFubmVsIC0gVGFyZ2V0IGNoYW5uZWwgbmFtZVxuXHRcdCogQHBhcmFtIGFjdGlvbiAtIFJlZmxlY3QgYWN0aW9uXG5cdFx0KiBAcGFyYW0gcGF0aCAtIE9iamVjdCBwYXRoXG5cdFx0KiBAcGFyYW0gYXJncyAtIEFyZ3VtZW50c1xuXHRcdCovXG5cdFx0aW52b2tlKHRhcmdldENoYW5uZWwsIGFjdGlvbiwgcGF0aCwgYXJncyA9IFtdKSB7XG5cdFx0XHRjb25zdCBpZCA9IFVVSUR2NCgpO1xuXHRcdFx0Y29uc3QgcmVzb2x2ZXJzID0gUHJvbWlzZS53aXRoUmVzb2x2ZXJzKCk7XG5cdFx0XHR0aGlzLl9wZW5kaW5nLnNldChpZCwgcmVzb2x2ZXJzKTtcblx0XHRcdGNvbnN0IHRpbWVvdXQgPSBzZXRUaW1lb3V0KCgpID0+IHtcblx0XHRcdFx0aWYgKHRoaXMuX3BlbmRpbmcuaGFzKGlkKSkge1xuXHRcdFx0XHRcdHRoaXMuX3BlbmRpbmcuZGVsZXRlKGlkKTtcblx0XHRcdFx0XHRyZXNvbHZlcnMucmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoYFJlcXVlc3QgdGltZW91dDogJHthY3Rpb259IG9uICR7cGF0aC5qb2luKFwiLlwiKX1gKSk7XG5cdFx0XHRcdH1cblx0XHRcdH0sIHRoaXMuX2NvbmZpZy50aW1lb3V0KTtcblx0XHRcdGNvbnN0IG1lc3NhZ2UgPSB7XG5cdFx0XHRcdGlkLFxuXHRcdFx0XHRjaGFubmVsOiB0YXJnZXRDaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHR5cGU6IFwicmVxdWVzdFwiLFxuXHRcdFx0XHRwYXlsb2FkOiB7XG5cdFx0XHRcdFx0Y2hhbm5lbDogdGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0XHRzZW5kZXI6IHRoaXMuX25hbWUsXG5cdFx0XHRcdFx0YWN0aW9uLFxuXHRcdFx0XHRcdHBhdGgsXG5cdFx0XHRcdFx0YXJnc1xuXHRcdFx0XHR9LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9zZW5kKHRhcmdldENoYW5uZWwsIG1lc3NhZ2UpO1xuXHRcdFx0dGhpcy5fb3V0Ym91bmQubmV4dChtZXNzYWdlKTtcblx0XHRcdHJldHVybiByZXNvbHZlcnMucHJvbWlzZS5maW5hbGx5KCgpID0+IGNsZWFyVGltZW91dCh0aW1lb3V0KSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IHByb3BlcnR5IGZyb20gcmVtb3RlIG9iamVjdFxuXHRcdCovXG5cdFx0Z2V0KHRhcmdldENoYW5uZWwsIHBhdGgsIHByb3ApIHtcblx0XHRcdHJldHVybiB0aGlzLmludm9rZSh0YXJnZXRDaGFubmVsLCBXUmVmbGVjdEFjdGlvbi5HRVQsIHBhdGgsIFtwcm9wXSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogU2V0IHByb3BlcnR5IG9uIHJlbW90ZSBvYmplY3Rcblx0XHQqL1xuXHRcdHNldCh0YXJnZXRDaGFubmVsLCBwYXRoLCBwcm9wLCB2YWx1ZSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuaW52b2tlKHRhcmdldENoYW5uZWwsIFdSZWZsZWN0QWN0aW9uLlNFVCwgcGF0aCwgW3Byb3AsIHZhbHVlXSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2FsbCBtZXRob2Qgb24gcmVtb3RlIG9iamVjdFxuXHRcdCovXG5cdFx0Y2FsbCh0YXJnZXRDaGFubmVsLCBwYXRoLCBhcmdzID0gW10pIHtcblx0XHRcdHJldHVybiB0aGlzLmludm9rZSh0YXJnZXRDaGFubmVsLCBXUmVmbGVjdEFjdGlvbi5BUFBMWSwgcGF0aCwgW2FyZ3NdKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDb25zdHJ1Y3QgbmV3IGluc3RhbmNlIG9uIHJlbW90ZVxuXHRcdCovXG5cdFx0Y29uc3RydWN0KHRhcmdldENoYW5uZWwsIHBhdGgsIGFyZ3MgPSBbXSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuaW52b2tlKHRhcmdldENoYW5uZWwsIFdSZWZsZWN0QWN0aW9uLkNPTlNUUlVDVCwgcGF0aCwgW2FyZ3NdKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDcmVhdGUgYSB0cmFuc3BhcmVudCBwcm94eSB0byBhIHJlbW90ZSBjaGFubmVsXG5cdFx0KlxuXHRcdCogQWxsIG9wZXJhdGlvbnMgb24gdGhlIHByb3h5IGFyZSBmb3J3YXJkZWQgdG8gdGhlIHJlbW90ZS5cblx0XHQqXG5cdFx0KiBAcGFyYW0gdGFyZ2V0Q2hhbm5lbCAtIFRhcmdldCBjaGFubmVsIG5hbWVcblx0XHQqIEBwYXJhbSBiYXNlUGF0aCAtIEJhc2UgcGF0aCBmb3IgdGhlIHByb3h5XG5cdFx0Ki9cblx0XHRwcm94eSh0YXJnZXRDaGFubmVsLCBiYXNlUGF0aCA9IFtdKSB7XG5cdFx0XHRjb25zdCB0YXJnZXQgPSB0YXJnZXRDaGFubmVsID8/IHRoaXMuX2dldERlZmF1bHRUYXJnZXQoKTtcblx0XHRcdHJldHVybiB0aGlzLl9jcmVhdGVQcm94eSh0YXJnZXQsIGJhc2VQYXRoKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDcmVhdGUgcHJveHkgZm9yIGEgc3BlY2lmaWMgZXhwb3NlZCBtb2R1bGUgb24gcmVtb3RlXG5cdFx0KlxuXHRcdCogQHBhcmFtIG1vZHVsZU5hbWUgLSBOYW1lIG9mIHRoZSBleHBvc2VkIG1vZHVsZVxuXHRcdCogQHBhcmFtIHRhcmdldENoYW5uZWwgLSBUYXJnZXQgY2hhbm5lbFxuXHRcdCovXG5cdFx0cmVtb3RlKG1vZHVsZU5hbWUsIHRhcmdldENoYW5uZWwpIHtcblx0XHRcdHJldHVybiB0aGlzLnByb3h5KHRhcmdldENoYW5uZWwsIFttb2R1bGVOYW1lXSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogV3JhcCBhIGRlc2NyaXB0b3IgYXMgYSBwcm94eVxuXHRcdCovXG5cdFx0d3JhcERlc2NyaXB0b3IoZGVzY3JpcHRvciwgdGFyZ2V0Q2hhbm5lbCkge1xuXHRcdFx0Y29uc3QgaW52b2tlciA9IChhY3Rpb24sIHBhdGgsIGFyZ3MpID0+IHtcblx0XHRcdFx0Y29uc3QgY2hhbm5lbCA9IHRhcmdldENoYW5uZWwgPz8gZGVzY3JpcHRvcj8uY2hhbm5lbCA/PyB0aGlzLl9nZXREZWZhdWx0VGFyZ2V0KCk7XG5cdFx0XHRcdHJldHVybiB0aGlzLmludm9rZShjaGFubmVsLCBhY3Rpb24sIHBhdGgsIGFyZ3MpO1xuXHRcdFx0fTtcblx0XHRcdHJldHVybiB3cmFwRGVzY3JpcHRvcihkZXNjcmlwdG9yLCBpbnZva2VyLCB0YXJnZXRDaGFubmVsID8/IGRlc2NyaXB0b3I/LmNoYW5uZWwgPz8gdGhpcy5fZ2V0RGVmYXVsdFRhcmdldCgpKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBTdWJzY3JpYmUgdG8gaW5jb21pbmcgbWVzc2FnZXNcblx0XHQqL1xuXHRcdHN1YnNjcmliZShoYW5kbGVyKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW5ib3VuZC5zdWJzY3JpYmUoaGFuZGxlcik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogU2VuZCBhIG1lc3NhZ2UgKGZpcmUtYW5kLWZvcmdldClcblx0XHQqL1xuXHRcdG5leHQobWVzc2FnZSkge1xuXHRcdFx0dGhpcy5fc2VuZChtZXNzYWdlLmNoYW5uZWwsIG1lc3NhZ2UpO1xuXHRcdFx0dGhpcy5fb3V0Ym91bmQubmV4dChtZXNzYWdlKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBFbWl0IGFuIGV2ZW50IHRvIGEgY2hhbm5lbFxuXHRcdCovXG5cdFx0ZW1pdCh0YXJnZXRDaGFubmVsLCBldmVudFR5cGUsIGRhdGEpIHtcblx0XHRcdGNvbnN0IG1lc3NhZ2UgPSB7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0Y2hhbm5lbDogdGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHR0eXBlOiBcImV2ZW50XCIsXG5cdFx0XHRcdHBheWxvYWQ6IHtcblx0XHRcdFx0XHR0eXBlOiBldmVudFR5cGUsXG5cdFx0XHRcdFx0ZGF0YVxuXHRcdFx0XHR9LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH07XG5cdFx0XHR0aGlzLm5leHQobWVzc2FnZSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogRW1pdCBjb25uZWN0aW9uLWxldmVsIHNpZ25hbCB0byBhIHNwZWNpZmljIGNvbm5lY3RlZCBjaGFubmVsLlxuXHRcdCogVGhpcyBpcyB0aGUgY2Fub25pY2FsIG5vdGlmeS9jb25uZWN0IEFQSSBmb3IgZmFjYWRlIGxheWVycy5cblx0XHQqL1xuXHRcdG5vdGlmeSh0YXJnZXRDaGFubmVsLCBwYXlsb2FkID0ge30sIHR5cGUgPSBcIm5vdGlmeVwiKSB7XG5cdFx0XHRjb25zdCBiaW5kaW5nID0gdGhpcy5fdHJhbnNwb3J0cy5nZXQodGFyZ2V0Q2hhbm5lbCk7XG5cdFx0XHRpZiAoIWJpbmRpbmcpIHJldHVybiBmYWxzZTtcblx0XHRcdHRoaXMuX2VtaXRDb25uZWN0aW9uU2lnbmFsKGJpbmRpbmcsIHR5cGUsIHtcblx0XHRcdFx0ZnJvbTogdGhpcy5fbmFtZSxcblx0XHRcdFx0dG86IHRhcmdldENoYW5uZWwsXG5cdFx0XHRcdC4uLnBheWxvYWRcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHRcdC8qKiBPYnNlcnZhYmxlOiBJbmNvbWluZyBtZXNzYWdlcyAqL1xuXHRcdGdldCBvbk1lc3NhZ2UoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW5ib3VuZDtcblx0XHR9XG5cdFx0LyoqIE9ic2VydmFibGU6IE91dGdvaW5nIG1lc3NhZ2VzICovXG5cdFx0Z2V0IG9uT3V0Ym91bmQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fb3V0Ym91bmQ7XG5cdFx0fVxuXHRcdC8qKiBPYnNlcnZhYmxlOiBJbmNvbWluZyBpbnZvY2F0aW9ucyAqL1xuXHRcdGdldCBvbkludm9jYXRpb24oKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW52b2NhdGlvbnM7XG5cdFx0fVxuXHRcdC8qKiBPYnNlcnZhYmxlOiBPdXRnb2luZyByZXNwb25zZXMgKi9cblx0XHRnZXQgb25SZXNwb25zZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9yZXNwb25zZXM7XG5cdFx0fVxuXHRcdC8qKiBPYnNlcnZhYmxlOiBDb25uZWN0aW9uIGV2ZW50cyAoY29ubmVjdGVkL25vdGlmaWVkL2Rpc2Nvbm5lY3RlZCkgKi9cblx0XHRnZXQgb25Db25uZWN0aW9uKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2Nvbm5lY3Rpb25FdmVudHM7XG5cdFx0fVxuXHRcdHN1YnNjcmliZUNvbm5lY3Rpb25zKGhhbmRsZXIpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb25uZWN0aW9uRXZlbnRzLnN1YnNjcmliZShoYW5kbGVyKTtcblx0XHR9XG5cdFx0cXVlcnlDb25uZWN0aW9ucyhxdWVyeSA9IHt9KSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LnF1ZXJ5KHF1ZXJ5KTtcblx0XHR9XG5cdFx0bm90aWZ5Q29ubmVjdGlvbnMocGF5bG9hZCA9IHt9LCBxdWVyeSA9IHt9KSB7XG5cdFx0XHRsZXQgc2VudCA9IDA7XG5cdFx0XHRjb25zdCB0YXJnZXRzID0gdGhpcy5xdWVyeUNvbm5lY3Rpb25zKHtcblx0XHRcdFx0Li4ucXVlcnksXG5cdFx0XHRcdHN0YXR1czogXCJhY3RpdmVcIixcblx0XHRcdFx0aW5jbHVkZUNsb3NlZDogZmFsc2Vcblx0XHRcdH0pO1xuXHRcdFx0Zm9yIChjb25zdCBjb25uZWN0aW9uIG9mIHRhcmdldHMpIHtcblx0XHRcdFx0Y29uc3QgYmluZGluZyA9IHRoaXMuX3RyYW5zcG9ydHMuZ2V0KGNvbm5lY3Rpb24ucmVtb3RlQ2hhbm5lbCk7XG5cdFx0XHRcdGlmICghYmluZGluZykgY29udGludWU7XG5cdFx0XHRcdHRoaXMuX2VtaXRDb25uZWN0aW9uU2lnbmFsKGJpbmRpbmcsIFwibm90aWZ5XCIsIHtcblx0XHRcdFx0XHRjb25uZWN0aW9uSWQ6IGNvbm5lY3Rpb24uaWQsXG5cdFx0XHRcdFx0ZnJvbTogdGhpcy5fbmFtZSxcblx0XHRcdFx0XHR0bzogY29ubmVjdGlvbi5yZW1vdGVDaGFubmVsLFxuXHRcdFx0XHRcdC4uLnBheWxvYWRcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHNlbnQrKztcblx0XHRcdH1cblx0XHRcdHJldHVybiBzZW50O1xuXHRcdH1cblx0XHQvKiogQ2hhbm5lbCBuYW1lICovXG5cdFx0Z2V0IG5hbWUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fbmFtZTtcblx0XHR9XG5cdFx0LyoqIERldGVjdGVkIGNvbnRleHQgdHlwZSAqL1xuXHRcdGdldCBjb250ZXh0VHlwZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb250ZXh0VHlwZTtcblx0XHR9XG5cdFx0LyoqIENvbmZpZ3VyYXRpb24gKi9cblx0XHRnZXQgY29uZmlnKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NvbmZpZztcblx0XHR9XG5cdFx0LyoqIENvbm5lY3RlZCB0cmFuc3BvcnQgbmFtZXMgKi9cblx0XHRnZXQgY29ubmVjdGVkQ2hhbm5lbHMoKSB7XG5cdFx0XHRyZXR1cm4gWy4uLnRoaXMuX3RyYW5zcG9ydHMua2V5cygpXTtcblx0XHR9XG5cdFx0LyoqIEV4cG9zZWQgbW9kdWxlIG5hbWVzICovXG5cdFx0Z2V0IGV4cG9zZWRNb2R1bGVzKCkge1xuXHRcdFx0cmV0dXJuIFsuLi50aGlzLl9leHBvc2VkLmtleXMoKV07XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2xvc2UgYWxsIGNvbm5lY3Rpb25zIGFuZCBjbGVhbnVwXG5cdFx0Ki9cblx0XHRjbG9zZSgpIHtcblx0XHRcdHRoaXMuX3N1YnNjcmlwdGlvbnMuZm9yRWFjaCgocykgPT4gcy51bnN1YnNjcmliZSgpKTtcblx0XHRcdHRoaXMuX3N1YnNjcmlwdGlvbnMgPSBbXTtcblx0XHRcdHRoaXMuX3BlbmRpbmcuY2xlYXIoKTtcblx0XHRcdHRoaXMuX21hcmtBbGxDb25uZWN0aW9uc0Nsb3NlZCgpO1xuXHRcdFx0Zm9yIChjb25zdCBiaW5kaW5nIG9mIHRoaXMuX3RyYW5zcG9ydHMudmFsdWVzKCkpIHtcblx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRiaW5kaW5nLmNsZWFudXA/LigpO1xuXHRcdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRcdGlmIChiaW5kaW5nLnRyYW5zcG9ydFR5cGUgPT09IFwibWVzc2FnZS1wb3J0XCIgfHwgYmluZGluZy50cmFuc3BvcnRUeXBlID09PSBcImJyb2FkY2FzdFwiKSB0cnkge1xuXHRcdFx0XHRcdGJpbmRpbmcudGFyZ2V0Py5jbG9zZT8uKCk7XG5cdFx0XHRcdH0gY2F0Y2gge31cblx0XHRcdH1cblx0XHRcdHRoaXMuX3RyYW5zcG9ydHMuY2xlYXIoKTtcblx0XHRcdHRoaXMuX2RlZmF1bHRUcmFuc3BvcnQgPSBudWxsO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LmNsZWFyKCk7XG5cdFx0XHR0aGlzLl9pbmJvdW5kLmNvbXBsZXRlKCk7XG5cdFx0XHR0aGlzLl9vdXRib3VuZC5jb21wbGV0ZSgpO1xuXHRcdFx0dGhpcy5faW52b2NhdGlvbnMuY29tcGxldGUoKTtcblx0XHRcdHRoaXMuX3Jlc3BvbnNlcy5jb21wbGV0ZSgpO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvbkV2ZW50cy5jb21wbGV0ZSgpO1xuXHRcdH1cblx0XHRfaGFuZGxlSW5jb21pbmcoZGF0YSkge1xuXHRcdFx0aWYgKCFkYXRhIHx8IHR5cGVvZiBkYXRhICE9PSBcIm9iamVjdFwiKSByZXR1cm47XG5cdFx0XHR0aGlzLl9pbmJvdW5kLm5leHQoZGF0YSk7XG5cdFx0XHRzd2l0Y2ggKGRhdGEudHlwZSkge1xuXHRcdFx0XHRjYXNlIFwicmVxdWVzdFwiOlxuXHRcdFx0XHRcdGlmIChkYXRhLmNoYW5uZWwgPT09IHRoaXMuX25hbWUpIHRoaXMuX2hhbmRsZVJlcXVlc3QoZGF0YSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJyZXNwb25zZVwiOlxuXHRcdFx0XHRcdHRoaXMuX2hhbmRsZVJlc3BvbnNlKGRhdGEpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiZXZlbnRcIjogYnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJzaWduYWxcIjogdGhpcy5faGFuZGxlU2lnbmFsKGRhdGEpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRfaGFuZGxlUmVzcG9uc2UoZGF0YSkge1xuXHRcdFx0Y29uc3QgaWQgPSBkYXRhLnJlcUlkID8/IGRhdGEuaWQ7XG5cdFx0XHRjb25zdCByZXNvbHZlcnMgPSB0aGlzLl9wZW5kaW5nLmdldChpZCk7XG5cdFx0XHRpZiAocmVzb2x2ZXJzKSB7XG5cdFx0XHRcdHRoaXMuX3BlbmRpbmcuZGVsZXRlKGlkKTtcblx0XHRcdFx0aWYgKGRhdGEucGF5bG9hZD8uZXJyb3IpIHJlc29sdmVycy5yZWplY3QobmV3IEVycm9yKGRhdGEucGF5bG9hZC5lcnJvcikpO1xuXHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRjb25zdCByZXN1bHQgPSBkYXRhLnBheWxvYWQ/LnJlc3VsdDtcblx0XHRcdFx0XHRjb25zdCBkZXNjcmlwdG9yID0gZGF0YS5wYXlsb2FkPy5kZXNjcmlwdG9yO1xuXHRcdFx0XHRcdGlmIChyZXN1bHQgIT09IG51bGwgJiYgcmVzdWx0ICE9PSB2b2lkIDApIHJlc29sdmVycy5yZXNvbHZlKHJlc3VsdCk7XG5cdFx0XHRcdFx0ZWxzZSBpZiAoZGVzY3JpcHRvcikgcmVzb2x2ZXJzLnJlc29sdmUodGhpcy53cmFwRGVzY3JpcHRvcihkZXNjcmlwdG9yLCBkYXRhLnNlbmRlcikpO1xuXHRcdFx0XHRcdGVsc2UgcmVzb2x2ZXJzLnJlc29sdmUodm9pZCAwKTtcblx0XHRcdFx0fVxuXHRcdFx0XHR0aGlzLl9yZXNwb25zZXMubmV4dCh7XG5cdFx0XHRcdFx0aWQsXG5cdFx0XHRcdFx0Y2hhbm5lbDogZGF0YS5jaGFubmVsLFxuXHRcdFx0XHRcdHNlbmRlcjogZGF0YS5zZW5kZXIsXG5cdFx0XHRcdFx0cmVzdWx0OiBkYXRhLnBheWxvYWQ/LnJlc3VsdCxcblx0XHRcdFx0XHRkZXNjcmlwdG9yOiBkYXRhLnBheWxvYWQ/LmRlc2NyaXB0b3IsXG5cdFx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpXG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRhc3luYyBfaGFuZGxlUmVxdWVzdChkYXRhKSB7XG5cdFx0XHRjb25zdCBwYXlsb2FkID0gZGF0YS5wYXlsb2FkO1xuXHRcdFx0aWYgKCFwYXlsb2FkKSByZXR1cm47XG5cdFx0XHRjb25zdCB7IGFjdGlvbiwgcGF0aCwgYXJncywgc2VuZGVyIH0gPSBwYXlsb2FkO1xuXHRcdFx0Y29uc3QgcmVxSWQgPSBkYXRhLnJlcUlkID8/IGRhdGEuaWQ7XG5cdFx0XHR0aGlzLl9pbnZvY2F0aW9ucy5uZXh0KHtcblx0XHRcdFx0aWQ6IHJlcUlkLFxuXHRcdFx0XHRjaGFubmVsOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHRzZW5kZXIsXG5cdFx0XHRcdGFjdGlvbixcblx0XHRcdFx0cGF0aCxcblx0XHRcdFx0YXJnczogYXJncyA/PyBbXSxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpLFxuXHRcdFx0XHRjb250ZXh0VHlwZTogZGV0ZWN0SW5jb21pbmdDb250ZXh0VHlwZShkYXRhKVxuXHRcdFx0fSk7XG5cdFx0XHRjb25zdCB7IHJlc3VsdCwgdG9UcmFuc2ZlciwgbmV3UGF0aCB9ID0gYXdhaXQgdGhpcy5fZXhlY3V0ZUFjdGlvbihhY3Rpb24sIHBhdGgsIGFyZ3MgPz8gW10sIHNlbmRlcik7XG5cdFx0XHRhd2FpdCB0aGlzLl9zZW5kUmVzcG9uc2UocmVxSWQsIGFjdGlvbiwgc2VuZGVyLCBuZXdQYXRoLCByZXN1bHQsIHRvVHJhbnNmZXIpO1xuXHRcdH1cblx0XHRhc3luYyBfZXhlY3V0ZUFjdGlvbihhY3Rpb24sIHBhdGgsIGFyZ3MsIHNlbmRlcikge1xuXHRcdFx0Y29uc3QgeyByZXN1bHQsIHRvVHJhbnNmZXIsIHBhdGg6IG5ld1BhdGggfSA9IGV4ZWN1dGVBY3Rpb24oYWN0aW9uLCBwYXRoLCBhcmdzLCB7XG5cdFx0XHRcdGNoYW5uZWw6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHNlbmRlcixcblx0XHRcdFx0cmVmbGVjdDogdGhpcy5fY29uZmlnLnJlZmxlY3Rcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0cmVzdWx0OiBhd2FpdCByZXN1bHQsXG5cdFx0XHRcdHRvVHJhbnNmZXIsXG5cdFx0XHRcdG5ld1BhdGhcblx0XHRcdH07XG5cdFx0fVxuXHRcdGFzeW5jIF9zZW5kUmVzcG9uc2UocmVxSWQsIGFjdGlvbiwgc2VuZGVyLCBwYXRoLCByYXdSZXN1bHQsIHRvVHJhbnNmZXIpIHtcblx0XHRcdGNvbnN0IHsgcmVzcG9uc2U6IGNvcmVSZXNwb25zZSwgdHJhbnNmZXIgfSA9IGF3YWl0IGJ1aWxkUmVzcG9uc2UocmVxSWQsIGFjdGlvbiwgdGhpcy5fbmFtZSwgc2VuZGVyLCBwYXRoLCByYXdSZXN1bHQsIHRvVHJhbnNmZXIpO1xuXHRcdFx0Y29uc3QgcmVzcG9uc2UgPSB7XG5cdFx0XHRcdGlkOiByZXFJZCxcblx0XHRcdFx0Li4uY29yZVJlc3BvbnNlLFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KCksXG5cdFx0XHRcdHRyYW5zZmVyYWJsZTogdHJhbnNmZXJcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9zZW5kKHNlbmRlciwgcmVzcG9uc2UsIHRyYW5zZmVyKTtcblx0XHR9XG5cdFx0X2hhbmRsZVNpZ25hbChkYXRhKSB7XG5cdFx0XHRjb25zdCBwYXlsb2FkID0gZGF0YT8ucGF5bG9hZCA/PyB7fTtcblx0XHRcdGNvbnN0IHJlbW90ZUNoYW5uZWwgPSBwYXlsb2FkLmZyb20gPz8gZGF0YS5zZW5kZXIgPz8gXCJ1bmtub3duXCI7XG5cdFx0XHRjb25zdCB0cmFuc3BvcnRUeXBlID0gZGF0YS50cmFuc3BvcnRUeXBlID8/IHRoaXMuX3RyYW5zcG9ydHMuZ2V0KGRhdGEuY2hhbm5lbCk/LnRyYW5zcG9ydFR5cGUgPz8gXCJpbnRlcm5hbFwiO1xuXHRcdFx0Y29uc3QgY29ubmVjdGlvbiA9IHRoaXMuX3JlZ2lzdGVyQ29ubmVjdGlvbih7XG5cdFx0XHRcdGxvY2FsQ2hhbm5lbDogdGhpcy5fbmFtZSxcblx0XHRcdFx0cmVtb3RlQ2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiBkYXRhLnNlbmRlciA/PyByZW1vdGVDaGFubmVsLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlLFxuXHRcdFx0XHRkaXJlY3Rpb246IFwiaW5jb21pbmdcIlxuXHRcdFx0fSk7XG5cdFx0XHR0aGlzLl9tYXJrQ29ubmVjdGlvbk5vdGlmaWVkKGNvbm5lY3Rpb24sIHBheWxvYWQpO1xuXHRcdH1cblx0XHRfcmVnaXN0ZXJDb25uZWN0aW9uKHBhcmFtcykge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2Nvbm5lY3Rpb25SZWdpc3RyeS5yZWdpc3RlcihwYXJhbXMpO1xuXHRcdH1cblx0XHRfbWFya0Nvbm5lY3Rpb25Ob3RpZmllZChjb25uZWN0aW9uLCBwYXlsb2FkKSB7XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9uUmVnaXN0cnkubWFya05vdGlmaWVkKGNvbm5lY3Rpb24sIHBheWxvYWQpO1xuXHRcdH1cblx0XHRfZW1pdENvbm5lY3Rpb25TaWduYWwoYmluZGluZywgc2lnbmFsVHlwZSwgcGF5bG9hZCA9IHt9KSB7XG5cdFx0XHRjb25zdCBtZXNzYWdlID0ge1xuXHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdHR5cGU6IFwic2lnbmFsXCIsXG5cdFx0XHRcdGNoYW5uZWw6IGJpbmRpbmcudGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiB0aGlzLl9uYW1lLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBiaW5kaW5nLnRyYW5zcG9ydFR5cGUsXG5cdFx0XHRcdHBheWxvYWQ6IHtcblx0XHRcdFx0XHR0eXBlOiBzaWduYWxUeXBlLFxuXHRcdFx0XHRcdGZyb206IHRoaXMuX25hbWUsXG5cdFx0XHRcdFx0dG86IGJpbmRpbmcudGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0XHQuLi5wYXlsb2FkXG5cdFx0XHRcdH0sXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fTtcblx0XHRcdChiaW5kaW5nPy5zZW5kZXIgPz8gYmluZGluZz8ucG9zdE1lc3NhZ2UpPy5jYWxsKGJpbmRpbmcsIG1lc3NhZ2UpO1xuXHRcdFx0Y29uc3QgY29ubmVjdGlvbiA9IHRoaXMuX3JlZ2lzdGVyQ29ubmVjdGlvbih7XG5cdFx0XHRcdGxvY2FsQ2hhbm5lbDogdGhpcy5fbmFtZSxcblx0XHRcdFx0cmVtb3RlQ2hhbm5lbDogYmluZGluZy50YXJnZXRDaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGU6IGJpbmRpbmcudHJhbnNwb3J0VHlwZSxcblx0XHRcdFx0ZGlyZWN0aW9uOiBcIm91dGdvaW5nXCJcblx0XHRcdH0pO1xuXHRcdFx0dGhpcy5fbWFya0Nvbm5lY3Rpb25Ob3RpZmllZChjb25uZWN0aW9uLCBtZXNzYWdlLnBheWxvYWQpO1xuXHRcdH1cblx0XHRfc2VuZFNpZ25hbFRvVGFyZ2V0KHRhcmdldCwgdHJhbnNwb3J0VHlwZSwgcGF5bG9hZCwgc2lnbmFsVHlwZSkge1xuXHRcdFx0Y29uc3QgbWVzc2FnZSA9IHtcblx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHR0eXBlOiBcInNpZ25hbFwiLFxuXHRcdFx0XHRjaGFubmVsOiBwYXlsb2FkLnRvID8/IHRoaXMuX25hbWUsXG5cdFx0XHRcdHNlbmRlcjogdGhpcy5fbmFtZSxcblx0XHRcdFx0dHJhbnNwb3J0VHlwZSxcblx0XHRcdFx0cGF5bG9hZDoge1xuXHRcdFx0XHRcdHR5cGU6IHNpZ25hbFR5cGUsXG5cdFx0XHRcdFx0Li4ucGF5bG9hZFxuXHRcdFx0XHR9LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH07XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRpZiAodHJhbnNwb3J0VHlwZSA9PT0gXCJ3ZWJzb2NrZXRcIikge1xuXHRcdFx0XHRcdHRhcmdldD8uc2VuZD8uKEpTT04uc3RyaW5naWZ5KG1lc3NhZ2UpKTtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKHRyYW5zcG9ydFR5cGUgPT09IFwiY2hyb21lLXJ1bnRpbWVcIikge1xuXHRcdFx0XHRcdGNocm9tZS5ydW50aW1lPy5zZW5kTWVzc2FnZT8uKG1lc3NhZ2UpO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAodHJhbnNwb3J0VHlwZSA9PT0gXCJjaHJvbWUtdGFic1wiKSB7XG5cdFx0XHRcdFx0Y29uc3QgdGFiSWQgPSBwYXlsb2FkLnRhYklkO1xuXHRcdFx0XHRcdGlmICh0YWJJZCAhPSBudWxsKSBjaHJvbWUudGFicz8uc2VuZE1lc3NhZ2U/Lih0YWJJZCwgbWVzc2FnZSk7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmICh0cmFuc3BvcnRUeXBlID09PSBcImNocm9tZS1wb3J0XCIpIHtcblx0XHRcdFx0XHR0YXJnZXQ/LnBvc3RNZXNzYWdlPy4obWVzc2FnZSk7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmICh0cmFuc3BvcnRUeXBlID09PSBcImNocm9tZS1leHRlcm5hbFwiKSB7XG5cdFx0XHRcdFx0aWYgKHBheWxvYWQuZXh0ZXJuYWxJZCkgY2hyb21lLnJ1bnRpbWU/LnNlbmRNZXNzYWdlPy4ocGF5bG9hZC5leHRlcm5hbElkLCBtZXNzYWdlKTtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblx0XHRcdFx0dGFyZ2V0Py5wb3N0TWVzc2FnZT8uKG1lc3NhZ2UsIHsgdHJhbnNmZXI6IFtdIH0pO1xuXHRcdFx0fSBjYXRjaCB7fVxuXHRcdH1cblx0XHRfbWFya0FsbENvbm5lY3Rpb25zQ2xvc2VkKCkge1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LmNsb3NlQWxsKCk7XG5cdFx0fVxuXHRcdF9jcmVhdGVUcmFuc3BvcnRCaW5kaW5nKHRhcmdldCwgdHJhbnNwb3J0VHlwZSwgdGFyZ2V0Q2hhbm5lbCwgb3B0aW9ucykge1xuXHRcdFx0bGV0IHNlbmRlcjtcblx0XHRcdGxldCBjbGVhbnVwO1xuXHRcdFx0c3dpdGNoICh0cmFuc3BvcnRUeXBlKSB7XG5cdFx0XHRcdGNhc2UgXCJ3b3JrZXJcIjpcblx0XHRcdFx0Y2FzZSBcIm1lc3NhZ2UtcG9ydFwiOlxuXHRcdFx0XHRjYXNlIFwiYnJvYWRjYXN0XCI6XG5cdFx0XHRcdFx0aWYgKG9wdGlvbnMuYXV0b1N0YXJ0ICE9PSBmYWxzZSAmJiB0YXJnZXQuc3RhcnQpIHRhcmdldC5zdGFydCgpO1xuXHRcdFx0XHRcdHNlbmRlciA9IChtc2csIHRyYW5zZmVyKSA9PiB0YXJnZXQucG9zdE1lc3NhZ2UobXNnLCB7IHRyYW5zZmVyIH0pO1xuXHRcdFx0XHRcdHtcblx0XHRcdFx0XHRcdGNvbnN0IGxpc3RlbmVyID0gKChlKSA9PiB0aGlzLl9oYW5kbGVJbmNvbWluZyhlLmRhdGEpKTtcblx0XHRcdFx0XHRcdHRhcmdldC5hZGRFdmVudExpc3RlbmVyPy4oXCJtZXNzYWdlXCIsIGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiB0YXJnZXQucmVtb3ZlRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCBsaXN0ZW5lcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwid2Vic29ja2V0XCI6XG5cdFx0XHRcdFx0c2VuZGVyID0gKG1zZykgPT4gdGFyZ2V0LnNlbmQoSlNPTi5zdHJpbmdpZnkobXNnKSk7XG5cdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0Y29uc3QgbGlzdGVuZXIgPSAoKGUpID0+IHtcblx0XHRcdFx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRcdFx0XHR0aGlzLl9oYW5kbGVJbmNvbWluZyhKU09OLnBhcnNlKGUuZGF0YSkpO1xuXHRcdFx0XHRcdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRcdHRhcmdldC5hZGRFdmVudExpc3RlbmVyPy4oXCJtZXNzYWdlXCIsIGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiB0YXJnZXQucmVtb3ZlRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCBsaXN0ZW5lcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiY2hyb21lLXJ1bnRpbWVcIjpcblx0XHRcdFx0XHRzZW5kZXIgPSAobXNnKSA9PiBjaHJvbWUucnVudGltZS5zZW5kTWVzc2FnZShtc2cpO1xuXHRcdFx0XHRcdHtcblx0XHRcdFx0XHRcdGNvbnN0IGxpc3RlbmVyID0gKG1zZykgPT4gdGhpcy5faGFuZGxlSW5jb21pbmcobXNnKTtcblx0XHRcdFx0XHRcdGNocm9tZS5ydW50aW1lLm9uTWVzc2FnZT8uYWRkTGlzdGVuZXI/LihsaXN0ZW5lcik7XG5cdFx0XHRcdFx0XHRjbGVhbnVwID0gKCkgPT4gY2hyb21lLnJ1bnRpbWUub25NZXNzYWdlPy5yZW1vdmVMaXN0ZW5lcj8uKGxpc3RlbmVyKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJjaHJvbWUtdGFic1wiOlxuXHRcdFx0XHRcdHNlbmRlciA9IChtc2cpID0+IHtcblx0XHRcdFx0XHRcdGlmIChvcHRpb25zLnRhYklkICE9IG51bGwpIGNocm9tZS50YWJzPy5zZW5kTWVzc2FnZT8uKG9wdGlvbnMudGFiSWQsIG1zZyk7XG5cdFx0XHRcdFx0fTtcblx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRjb25zdCBsaXN0ZW5lciA9IChtc2csIHNlbmRlck1ldGEpID0+IHtcblx0XHRcdFx0XHRcdFx0aWYgKG9wdGlvbnMudGFiSWQgIT0gbnVsbCAmJiBzZW5kZXJNZXRhPy50YWI/LmlkICE9PSBvcHRpb25zLnRhYklkKSByZXR1cm4gZmFsc2U7XG5cdFx0XHRcdFx0XHRcdHRoaXMuX2hhbmRsZUluY29taW5nKG1zZyk7XG5cdFx0XHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRcdGNocm9tZS5ydW50aW1lLm9uTWVzc2FnZT8uYWRkTGlzdGVuZXI/LihsaXN0ZW5lcik7XG5cdFx0XHRcdFx0XHRjbGVhbnVwID0gKCkgPT4gY2hyb21lLnJ1bnRpbWUub25NZXNzYWdlPy5yZW1vdmVMaXN0ZW5lcj8uKGxpc3RlbmVyKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJjaHJvbWUtcG9ydFwiOlxuXHRcdFx0XHRcdGlmICh0YXJnZXQ/LnBvc3RNZXNzYWdlICYmIHRhcmdldD8ub25NZXNzYWdlPy5hZGRMaXN0ZW5lcikge1xuXHRcdFx0XHRcdFx0c2VuZGVyID0gKG1zZykgPT4gdGFyZ2V0LnBvc3RNZXNzYWdlKG1zZyk7XG5cdFx0XHRcdFx0XHRjb25zdCBsaXN0ZW5lciA9IChtc2cpID0+IHRoaXMuX2hhbmRsZUluY29taW5nKG1zZyk7XG5cdFx0XHRcdFx0XHR0YXJnZXQub25NZXNzYWdlLmFkZExpc3RlbmVyKGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0XHRcdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0XHRcdFx0dGFyZ2V0Lm9uTWVzc2FnZS5yZW1vdmVMaXN0ZW5lcihsaXN0ZW5lcik7XG5cdFx0XHRcdFx0XHRcdH0gY2F0Y2gge31cblx0XHRcdFx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRcdFx0XHR0YXJnZXQuZGlzY29ubmVjdD8uKCk7XG5cdFx0XHRcdFx0XHRcdH0gY2F0Y2gge31cblx0XHRcdFx0XHRcdH07XG5cdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdGNvbnN0IHBvcnROYW1lID0gb3B0aW9ucy5wb3J0TmFtZSA/PyB0YXJnZXRDaGFubmVsO1xuXHRcdFx0XHRcdFx0Y29uc3QgcG9ydCA9IG9wdGlvbnMudGFiSWQgIT0gbnVsbCAmJiBjaHJvbWUudGFicz8uY29ubmVjdCA/IGNocm9tZS50YWJzLmNvbm5lY3Qob3B0aW9ucy50YWJJZCwgeyBuYW1lOiBwb3J0TmFtZSB9KSA6IGNocm9tZS5ydW50aW1lLmNvbm5lY3QoeyBuYW1lOiBwb3J0TmFtZSB9KTtcblx0XHRcdFx0XHRcdHNlbmRlciA9IChtc2cpID0+IHBvcnQucG9zdE1lc3NhZ2UobXNnKTtcblx0XHRcdFx0XHRcdGNvbnN0IGxpc3RlbmVyID0gKG1zZykgPT4gdGhpcy5faGFuZGxlSW5jb21pbmcobXNnKTtcblx0XHRcdFx0XHRcdHBvcnQub25NZXNzYWdlLmFkZExpc3RlbmVyKGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiB7XG5cdFx0XHRcdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0XHRcdFx0cG9ydC5vbk1lc3NhZ2UucmVtb3ZlTGlzdGVuZXIobGlzdGVuZXIpO1xuXHRcdFx0XHRcdFx0XHR9IGNhdGNoIHt9XG5cdFx0XHRcdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0XHRcdFx0cG9ydC5kaXNjb25uZWN0KCk7XG5cdFx0XHRcdFx0XHRcdH0gY2F0Y2gge31cblx0XHRcdFx0XHRcdH07XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiY2hyb21lLWV4dGVybmFsXCI6XG5cdFx0XHRcdFx0c2VuZGVyID0gKG1zZykgPT4ge1xuXHRcdFx0XHRcdFx0aWYgKG9wdGlvbnMuZXh0ZXJuYWxJZCkgY2hyb21lLnJ1bnRpbWUuc2VuZE1lc3NhZ2Uob3B0aW9ucy5leHRlcm5hbElkLCBtc2cpO1xuXHRcdFx0XHRcdH07XG5cdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0Y29uc3QgbGlzdGVuZXIgPSAobXNnKSA9PiB7XG5cdFx0XHRcdFx0XHRcdHRoaXMuX2hhbmRsZUluY29taW5nKG1zZyk7XG5cdFx0XHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHRcdFx0fTtcblx0XHRcdFx0XHRcdGNocm9tZS5ydW50aW1lLm9uTWVzc2FnZUV4dGVybmFsPy5hZGRMaXN0ZW5lcj8uKGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdGNsZWFudXAgPSAoKSA9PiBjaHJvbWUucnVudGltZS5vbk1lc3NhZ2VFeHRlcm5hbD8ucmVtb3ZlTGlzdGVuZXI/LihsaXN0ZW5lcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwic2VsZlwiOlxuXHRcdFx0XHRcdHNlbmRlciA9IChtc2csIHRyYW5zZmVyKSA9PiBnbG9iYWxUaGlzLnBvc3RNZXNzYWdlPy4obXNnLCB7IHRyYW5zZmVyOiB0cmFuc2ZlciA/PyBbXSB9KTtcblx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRjb25zdCBsaXN0ZW5lciA9ICgoZSkgPT4gdGhpcy5faGFuZGxlSW5jb21pbmcoZS5kYXRhKSk7XG5cdFx0XHRcdFx0XHRnbG9iYWxUaGlzLmFkZEV2ZW50TGlzdGVuZXI/LihcIm1lc3NhZ2VcIiwgbGlzdGVuZXIpO1xuXHRcdFx0XHRcdFx0Y2xlYW51cCA9ICgpID0+IGdsb2JhbFRoaXMucmVtb3ZlRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCBsaXN0ZW5lcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRcdGlmIChvcHRpb25zLm9uTWVzc2FnZSkgY2xlYW51cCA9IG9wdGlvbnMub25NZXNzYWdlKChtc2cpID0+IHRoaXMuX2hhbmRsZUluY29taW5nKG1zZykpO1xuXHRcdFx0XHRcdHNlbmRlciA9IChtc2cpID0+IHRhcmdldD8ucG9zdE1lc3NhZ2U/Lihtc2cpO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0dGFyZ2V0LFxuXHRcdFx0XHR0YXJnZXRDaGFubmVsLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlLFxuXHRcdFx0XHRzZW5kZXIsXG5cdFx0XHRcdGNsZWFudXAsXG5cdFx0XHRcdHBvc3RNZXNzYWdlOiAobWVzc2FnZSwgb3B0aW9ucykgPT4gc2VuZGVyPy4obWVzc2FnZSwgb3B0aW9ucyksXG5cdFx0XHRcdHN0YXJ0OiAoKSA9PiB0YXJnZXQ/LnN0YXJ0Py4oKSxcblx0XHRcdFx0Y2xvc2U6ICgpID0+IHRhcmdldD8uY2xvc2U/LigpXG5cdFx0XHR9O1xuXHRcdH1cblx0XHRfc2VuZCh0YXJnZXRDaGFubmVsLCBtZXNzYWdlLCB0cmFuc2Zlcikge1xuXHRcdFx0Y29uc3QgYmluZGluZyA9IHRoaXMuX3RyYW5zcG9ydHMuZ2V0KHRhcmdldENoYW5uZWwpID8/IHRoaXMuX2RlZmF1bHRUcmFuc3BvcnQ7XG5cdFx0XHQoYmluZGluZz8uc2VuZGVyID8/IGJpbmRpbmc/LnBvc3RNZXNzYWdlKT8uY2FsbChiaW5kaW5nLCBtZXNzYWdlLCB0cmFuc2Zlcik7XG5cdFx0fVxuXHRcdF9nZXREZWZhdWx0VGFyZ2V0KCkge1xuXHRcdFx0aWYgKHRoaXMuX2RlZmF1bHRUcmFuc3BvcnQpIHJldHVybiB0aGlzLl9kZWZhdWx0VHJhbnNwb3J0LnRhcmdldENoYW5uZWw7XG5cdFx0XHRyZXR1cm4gXCJ3b3JrZXJcIjtcblx0XHR9XG5cdFx0X2luZmVyVGFyZ2V0Q2hhbm5lbCh0YXJnZXQsIHRyYW5zcG9ydFR5cGUpIHtcblx0XHRcdGlmICh0cmFuc3BvcnRUeXBlID09PSBcIndvcmtlclwiKSByZXR1cm4gXCJ3b3JrZXJcIjtcblx0XHRcdGlmICh0cmFuc3BvcnRUeXBlID09PSBcImJyb2FkY2FzdFwiICYmIHRhcmdldC5uYW1lKSByZXR1cm4gdGFyZ2V0Lm5hbWU7XG5cdFx0XHRpZiAodHJhbnNwb3J0VHlwZSA9PT0gXCJzZWxmXCIpIHJldHVybiBcInNlbGZcIjtcblx0XHRcdHJldHVybiBgJHt0cmFuc3BvcnRUeXBlfS0ke1VVSUR2NCgpLnNsaWNlKDAsIDgpfWA7XG5cdFx0fVxuXHRcdF9jcmVhdGVQcm94eSh0YXJnZXRDaGFubmVsLCBiYXNlUGF0aCkge1xuXHRcdFx0Y29uc3QgaW52b2tlciA9IChhY3Rpb24sIHBhdGgsIGFyZ3MpID0+IHtcblx0XHRcdFx0cmV0dXJuIHRoaXMuaW52b2tlKHRhcmdldENoYW5uZWwsIGFjdGlvbiwgcGF0aCwgYXJncyk7XG5cdFx0XHR9O1xuXHRcdFx0cmV0dXJuIGNyZWF0ZVJlbW90ZVByb3h5KGludm9rZXIsIHtcblx0XHRcdFx0Y2hhbm5lbDogdGFyZ2V0Q2hhbm5lbCxcblx0XHRcdFx0YmFzZVBhdGgsXG5cdFx0XHRcdGNhY2hlOiB0cnVlLFxuXHRcdFx0XHR0aW1lb3V0OiB0aGlzLl9jb25maWcudGltZW91dFxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdF9pc1dvcmtlckNvbnRleHQoKSB7XG5cdFx0XHRyZXR1cm4gW1xuXHRcdFx0XHRcIndvcmtlclwiLFxuXHRcdFx0XHRcInNoYXJlZC13b3JrZXJcIixcblx0XHRcdFx0XCJzZXJ2aWNlLXdvcmtlclwiXG5cdFx0XHRdLmluY2x1ZGVzKHRoaXMuX2NvbnRleHRUeXBlKTtcblx0XHR9XG5cdH07XG5cdC8qKlxuXHQqIENyZWF0ZSBhIHVuaWZpZWQgY2hhbm5lbFxuXHQqXG5cdCogQGV4YW1wbGVcblx0KiAvLyBJbiB3b3JrZXJcblx0KiBjb25zdCBjaGFubmVsID0gY3JlYXRlVW5pZmllZENoYW5uZWwoXCJ3b3JrZXJcIik7XG5cdCogY2hhbm5lbC5leHBvc2UoXCJjYWxjXCIsIHsgYWRkOiAoYSwgYikgPT4gYSArIGIgfSk7XG5cdCpcblx0KiAvLyBJbiBob3N0XG5cdCogY29uc3QgY2hhbm5lbCA9IGNyZWF0ZVVuaWZpZWRDaGFubmVsKFwiaG9zdFwiKTtcblx0KiBjaGFubmVsLmNvbm5lY3Qod29ya2VyKTtcblx0KiBjb25zdCBjYWxjID0gY2hhbm5lbC5wcm94eShcIndvcmtlclwiLCBbXCJjYWxjXCJdKTtcblx0KiBhd2FpdCBjYWxjLmFkZCgyLCAzKTsgLy8gNVxuXHQqL1xuXHRmdW5jdGlvbiBjcmVhdGVVbmlmaWVkQ2hhbm5lbChjb25maWcpIHtcblx0XHRyZXR1cm4gbmV3IFVuaWZpZWRDaGFubmVsKGNvbmZpZyk7XG5cdH1cblx0bGV0IFdPUktFUl9DSEFOTkVMID0gbnVsbDtcblx0LyoqXG5cdCogR2V0IHRoZSB3b3JrZXIncyB1bmlmaWVkIGNoYW5uZWwgKGF1dG8tY3JlYXRlZCBpbiB3b3JrZXIgY29udGV4dClcblx0Ki9cblx0ZnVuY3Rpb24gZ2V0V29ya2VyQ2hhbm5lbCgpIHtcblx0XHRpZiAoIVdPUktFUl9DSEFOTkVMKSB7XG5cdFx0XHRjb25zdCBjb250ZXh0VHlwZSA9IGRldGVjdENvbnRleHRUeXBlKCk7XG5cdFx0XHRpZiAoW1xuXHRcdFx0XHRcIndvcmtlclwiLFxuXHRcdFx0XHRcInNoYXJlZC13b3JrZXJcIixcblx0XHRcdFx0XCJzZXJ2aWNlLXdvcmtlclwiXG5cdFx0XHRdLmluY2x1ZGVzKGNvbnRleHRUeXBlKSkgV09SS0VSX0NIQU5ORUwgPSBjcmVhdGVVbmlmaWVkQ2hhbm5lbCh7XG5cdFx0XHRcdG5hbWU6IFwid29ya2VyXCIsXG5cdFx0XHRcdGF1dG9MaXN0ZW46IHRydWVcblx0XHRcdH0pO1xuXHRcdFx0ZWxzZSBXT1JLRVJfQ0hBTk5FTCA9IGNyZWF0ZVVuaWZpZWRDaGFubmVsKHtcblx0XHRcdFx0bmFtZTogXCJob3N0XCIsXG5cdFx0XHRcdGF1dG9MaXN0ZW46IGZhbHNlXG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0cmV0dXJuIFdPUktFUl9DSEFOTkVMO1xuXHR9XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL2NvcmUvQWxpYXMudHNcblx0Y29uc3QgVFMgPSB7XG5cdFx0cmpiOiBcInJlamVjdEJ5XCIsXG5cdFx0cnZiOiBcInJlc29sdmVCeVwiLFxuXHRcdHJqOiBcInJlamVjdFwiLFxuXHRcdHJ2OiBcInJlc29sdmVcIixcblx0XHRjcjogXCJjcmVhdGVcIixcblx0XHRjczogXCJjcmVhdGVTeW5jXCIsXG5cdFx0YTogXCJhcnJheVwiLFxuXHRcdHRhOiBcInR5cGVkYXJyYXlcIixcblx0XHR1ZGY6IFwidW5kZWZpbmVkXCJcblx0fTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvY29yZS9Vc2VmdWwudHNcblx0Y29uc3QgVHJhbnNmZXJhYmxlID0gW1xuXHRcdHR5cGVvZiBBcnJheUJ1ZmZlciAhPSBUUy51ZGYgPyBBcnJheUJ1ZmZlciA6IG51bGwsXG5cdFx0dHlwZW9mIE1lc3NhZ2VQb3J0ICE9IFRTLnVkZiA/IE1lc3NhZ2VQb3J0IDogbnVsbCxcblx0XHR0eXBlb2YgUmVhZGFibGVTdHJlYW0gIT0gVFMudWRmID8gUmVhZGFibGVTdHJlYW0gOiBudWxsLFxuXHRcdHR5cGVvZiBXcml0YWJsZVN0cmVhbSAhPSBUUy51ZGYgPyBXcml0YWJsZVN0cmVhbSA6IG51bGwsXG5cdFx0dHlwZW9mIFRyYW5zZm9ybVN0cmVhbSAhPSBUUy51ZGYgPyBUcmFuc2Zvcm1TdHJlYW0gOiBudWxsLFxuXHRcdHR5cGVvZiBXZWJUcmFuc3BvcnRSZWNlaXZlU3RyZWFtICE9IFRTLnVkZiA/IFdlYlRyYW5zcG9ydFJlY2VpdmVTdHJlYW0gOiBudWxsLFxuXHRcdHR5cGVvZiBXZWJUcmFuc3BvcnRTZW5kU3RyZWFtICE9IFRTLnVkZiA/IFdlYlRyYW5zcG9ydFNlbmRTdHJlYW0gOiBudWxsLFxuXHRcdHR5cGVvZiBBdWRpb0RhdGEgIT0gVFMudWRmID8gQXVkaW9EYXRhIDogbnVsbCxcblx0XHR0eXBlb2YgSW1hZ2VCaXRtYXAgIT0gVFMudWRmID8gSW1hZ2VCaXRtYXAgOiBudWxsLFxuXHRcdHR5cGVvZiBWaWRlb0ZyYW1lICE9IFRTLnVkZiA/IFZpZGVvRnJhbWUgOiBudWxsLFxuXHRcdHR5cGVvZiBPZmZzY3JlZW5DYW52YXMgIT0gVFMudWRmID8gT2Zmc2NyZWVuQ2FudmFzIDogbnVsbCxcblx0XHR0eXBlb2YgUlRDRGF0YUNoYW5uZWwgIT0gVFMudWRmID8gUlRDRGF0YUNoYW5uZWwgOiBudWxsXG5cdF0uZmlsdGVyKChFKSA9PiBFICE9IG51bGwpO1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L3V0aWxzL0Vudi50c1xuLyoqXG5cdCogQmFzZSBVUkwgZm9yIGBuZXcgVVJMKHdvcmtlclBhdGgsIGJhc2UpYCB3aGVuIHNwYXduaW5nIHdvcmtlcnMgZnJvbSBhIHN0cmluZyBzcGVjaWZpZXIuXG5cdCpcblx0KiBQcmVmZXIgYFdvcmtlckdsb2JhbFNjb3BlYCAvIGB3aW5kb3dgIFVSTHMgc28gdGhpcyBtb2R1bGUgc3RheXMgKipgaW1wb3J0Lm1ldGFgLWZyZWUqKi5cblx0KiBJbmNsdWRpbmcgYGltcG9ydC5tZXRhLnVybGAgYW55d2hlcmUgaW4gdGhlIHVuaWZvcm0gZ3JhcGggdHJpcHMgUm9sbGRvd24ncyBgRU1QVFlfSU1QT1JUX01FVEFgXG5cdCogd2hlbiB0aGUgUFdBIHNlcnZpY2Ugd29ya2VyIGlzIGJ1aWx0IGFzIElJRkUgKGB2aXRlLXBsdWdpbi1wd2FgIGluamVjdE1hbmlmZXN0KS5cblx0KlxuXHQqIERlZGljYXRlZCB3b3JrZXIgdGhyZWFkcyBleHBvc2UgYGdsb2JhbFRoaXMubG9jYXRpb25gIGF0IHRoZSB3b3JrZXIgc2NyaXB0IFVSTDsgTVYzIFNXIGV4cG9zZXMgdGhlXG5cdCovXG5cdGZ1bmN0aW9uIGdldFdvcmtlclJlc29sdmVCYXNlVXJsKCkge1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBocmVmID0gZ2xvYmFsVGhpcy5sb2NhdGlvbj8uaHJlZjtcblx0XHRcdGlmICh0eXBlb2YgaHJlZiA9PT0gXCJzdHJpbmdcIiAmJiBocmVmLmxlbmd0aCA+IDApIHJldHVybiBocmVmO1xuXHRcdH0gY2F0Y2gge31cblx0XHR0cnkge1xuXHRcdFx0aWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gXCJ1bmRlZmluZWRcIiAmJiB0eXBlb2YgZG9jdW1lbnQuYmFzZVVSSSA9PT0gXCJzdHJpbmdcIiAmJiBkb2N1bWVudC5iYXNlVVJJLmxlbmd0aCA+IDApIHJldHVybiBkb2N1bWVudC5iYXNlVVJJO1xuXHRcdH0gY2F0Y2gge31cblx0XHRyZXR1cm4gXCJcIjtcblx0fVxuXHQvKiogUmVzb2x2ZWQgYWJzb2x1dGUgaHJlZiBmb3IgYC4veGAvYC94YC9hYnNvbHV0ZSB3b3JrZXIgc3BlY2lmaWVycyAoZGVsZWdhdGVzIHRyYWlsaW5nIGAvYCBub3JtYWxpemF0aW9uIHRvIGNhbGxlcnMpLiAqL1xuXHRmdW5jdGlvbiByZXNvbHZlV29ya2VyU3BlY2lmaWVySHJlZihzcGVjKSB7XG5cdFx0Y29uc3QgYmFzZSA9IGdldFdvcmtlclJlc29sdmVCYXNlVXJsKCk7XG5cdFx0aWYgKCFiYXNlLmxlbmd0aCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIlt1bmlmb3JtXSBObyBiYXNlIFVSTCBmb3Igd29ya2VyIHJlc29sdXRpb24gKG1pc3NpbmcgbG9jYXRpb24gLyBkb2N1bWVudC5iYXNlVVJJKVwiKTtcblx0XHRjb25zdCBub3JtYWxpemVkID0gc3BlYy5zdGFydHNXaXRoKFwiL1wiKSA/IHNwZWMucmVwbGFjZSgvXlxcLy8sIFwiLi9cIikgOiBzcGVjO1xuXHRcdHJldHVybiBuZXcgVVJMKG5vcm1hbGl6ZWQsIGJhc2UpLmhyZWY7XG5cdH1cblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9jaGFubmVsL0NoYW5uZWxzLnRzXG5cdGNvbnN0IFNFTEZfQ0hBTk5FTCA9IHtcblx0XHRuYW1lOiBcInVua25vd25cIixcblx0XHRpbnN0YW5jZTogbnVsbFxuXHR9O1xuXHRjb25zdCBDSEFOTkVMX01BUCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdGNvbnN0IGlzUmVmbGVjdEFjdGlvbiQxID0gKGFjdGlvbikgPT4gWy4uLk9iamVjdC52YWx1ZXMoV1JlZmxlY3RBY3Rpb24pXS5pbmNsdWRlcyhhY3Rpb24pO1xuXHQvKiogQGRlcHJlY2F0ZWQgVXNlIFVuaWZpZWRDaGFubmVsLnJlbW90ZSgpIGluc3RlYWQgKi9cblx0dmFyIFJlbW90ZUNoYW5uZWxIZWxwZXIkMSA9IGNsYXNzIHtcblx0XHRjaGFubmVsTmFtZTtcblx0XHRvcHRpb25zO1xuXHRcdF9jaGFubmVsO1xuXHRcdGNvbnN0cnVjdG9yKGNoYW5uZWxOYW1lLCBvcHRpb25zID0ge30pIHtcblx0XHRcdHRoaXMuY2hhbm5lbE5hbWUgPSBjaGFubmVsTmFtZTtcblx0XHRcdHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG5cdFx0XHR0aGlzLl9jaGFubmVsID0gZ2V0V29ya2VyQ2hhbm5lbCgpO1xuXHRcdH1cblx0XHRyZXF1ZXN0KHBhdGgsIGFjdGlvbiwgYXJncywgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRpZiAodHlwZW9mIHBhdGggPT09IFwic3RyaW5nXCIpIHBhdGggPSBbcGF0aF07XG5cdFx0XHRpZiAoQXJyYXkuaXNBcnJheShhY3Rpb24pICYmIGlzUmVmbGVjdEFjdGlvbiQxKHBhdGgpKSB7XG5cdFx0XHRcdG9wdGlvbnMgPSBhcmdzO1xuXHRcdFx0XHRhcmdzID0gYWN0aW9uO1xuXHRcdFx0XHRhY3Rpb24gPSBwYXRoO1xuXHRcdFx0XHRwYXRoID0gW107XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbC5pbnZva2UodGhpcy5jaGFubmVsTmFtZSwgYWN0aW9uLCBwYXRoLCBhcmdzKTtcblx0XHR9XG5cdFx0ZG9JbXBvcnRNb2R1bGUodXJsLCBvcHRpb25zKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbC5pbXBvcnQodXJsLCB0aGlzLmNoYW5uZWxOYW1lKTtcblx0XHR9XG5cdH07XG5cdC8qKiBAZGVwcmVjYXRlZCBVc2UgVW5pZmllZENoYW5uZWwgaW5zdGVhZCAqL1xuXHR2YXIgQ2hhbm5lbEhhbmRsZXIkMSA9IGNsYXNzIHtcblx0XHRjaGFubmVsO1xuXHRcdG9wdGlvbnM7XG5cdFx0X3VuaWZpZWQ7XG5cdFx0YnJvYWRjYXN0cyA9IHt9O1xuXHRcdGNvbnN0cnVjdG9yKGNoYW5uZWwsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0dGhpcy5jaGFubmVsID0gY2hhbm5lbDtcblx0XHRcdHRoaXMub3B0aW9ucyA9IG9wdGlvbnM7XG5cdFx0XHR0aGlzLl91bmlmaWVkID0gY3JlYXRlVW5pZmllZENoYW5uZWwoe1xuXHRcdFx0XHRuYW1lOiBjaGFubmVsLFxuXHRcdFx0XHRhdXRvTGlzdGVuOiBmYWxzZVxuXHRcdFx0fSk7XG5cdFx0XHRTRUxGX0NIQU5ORUwubmFtZSA9IGNoYW5uZWw7XG5cdFx0XHRTRUxGX0NIQU5ORUwuaW5zdGFuY2UgPSB0aGlzO1xuXHRcdH1cblx0XHRjcmVhdGVSZW1vdGVDaGFubmVsKGNoYW5uZWwsIG9wdGlvbnMgPSB7fSwgYnJvYWRjYXN0KSB7XG5cdFx0XHRpZiAoYnJvYWRjYXN0KSB7XG5cdFx0XHRcdHRoaXMuX3VuaWZpZWQuYXR0YWNoKGJyb2FkY2FzdCwgeyB0YXJnZXRDaGFubmVsOiBjaGFubmVsIH0pO1xuXHRcdFx0XHR0aGlzLmJyb2FkY2FzdHNbY2hhbm5lbF0gPSBicm9hZGNhc3Q7XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gUHJvbWlzZS5yZXNvbHZlKG5ldyBSZW1vdGVDaGFubmVsSGVscGVyJDEoY2hhbm5lbCwgb3B0aW9ucykpO1xuXHRcdH1cblx0XHRnZXRDaGFubmVsKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuY2hhbm5lbDtcblx0XHR9XG5cdFx0cmVxdWVzdChwYXRoLCBhY3Rpb24sIGFyZ3MsIG9wdGlvbnMgPSB7fSwgdG9DaGFubmVsID0gXCJ3b3JrZXJcIikge1xuXHRcdFx0aWYgKHR5cGVvZiBwYXRoID09PSBcInN0cmluZ1wiKSBwYXRoID0gW3BhdGhdO1xuXHRcdFx0aWYgKEFycmF5LmlzQXJyYXkoYWN0aW9uKSAmJiBpc1JlZmxlY3RBY3Rpb24kMShwYXRoKSkge1xuXHRcdFx0XHR0b0NoYW5uZWwgPSBvcHRpb25zO1xuXHRcdFx0XHRvcHRpb25zID0gYXJncztcblx0XHRcdFx0YXJncyA9IGFjdGlvbjtcblx0XHRcdFx0YWN0aW9uID0gcGF0aDtcblx0XHRcdFx0cGF0aCA9IFtdO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHRoaXMuX3VuaWZpZWQuaW52b2tlKHRvQ2hhbm5lbCwgYWN0aW9uLCBwYXRoLCBhcmdzKTtcblx0XHR9XG5cdFx0cmVzb2x2ZVJlc3BvbnNlKHJlcUlkLCByZXN1bHQpIHtcblx0XHRcdHJldHVybiBQcm9taXNlLnJlc29sdmUocmVzdWx0KTtcblx0XHR9XG5cdFx0YXN5bmMgaGFuZGxlQW5kUmVzcG9uc2UocmVxdWVzdCwgcmVxSWQsIHJlc3BvbnNlRm4pIHtcblx0XHRcdGNvbnN0IHJlc3VsdCA9IGF3YWl0IGhhbmRsZVJlcXVlc3QocmVxdWVzdCwgcmVxSWQsIHRoaXMuY2hhbm5lbCk7XG5cdFx0XHRpZiAoIXJlc3VsdCkgcmV0dXJuO1xuXHRcdFx0cmVzcG9uc2VGbj8uKHJlc3VsdC5yZXNwb25zZSwgcmVzdWx0LnRyYW5zZmVyKTtcblx0XHR9XG5cdFx0Y2xvc2UoKSB7XG5cdFx0XHR0aGlzLl91bmlmaWVkLmNsb3NlKCk7XG5cdFx0fVxuXHR9O1xuXHQvKiogQGRlcHJlY2F0ZWQgVXNlIGNyZWF0ZVVuaWZpZWRDaGFubmVsIGluc3RlYWQgKi9cblx0Y29uc3QgaW5pdENoYW5uZWxIYW5kbGVyID0gKGNoYW5uZWwgPSBcIiRob3N0JFwiKSA9PiB7XG5cdFx0aWYgKFNFTEZfQ0hBTk5FTD8uaW5zdGFuY2UgJiYgY2hhbm5lbCA9PT0gXCIkaG9zdCRcIikgcmV0dXJuIFNFTEZfQ0hBTk5FTC5pbnN0YW5jZTtcblx0XHRpZiAoQ0hBTk5FTF9NQVAuaGFzKGNoYW5uZWwpKSByZXR1cm4gQ0hBTk5FTF9NQVAuZ2V0KGNoYW5uZWwpID8/IG51bGw7XG5cdFx0Y29uc3QgJGNoYW5uZWwgPSBuZXcgQ2hhbm5lbEhhbmRsZXIkMShjaGFubmVsKTtcblx0XHRpZiAoY2hhbm5lbCA9PT0gXCIkaG9zdCRcIikge1xuXHRcdFx0U0VMRl9DSEFOTkVMLm5hbWUgPSBjaGFubmVsO1xuXHRcdFx0U0VMRl9DSEFOTkVMLmluc3RhbmNlID0gJGNoYW5uZWw7XG5cdFx0fVxuXHRcdENIQU5ORUxfTUFQLnNldChjaGFubmVsLCAkY2hhbm5lbCk7XG5cdFx0cmV0dXJuICRjaGFubmVsO1xuXHR9O1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L3N0b3JhZ2UvRGF0YUJhc2UudHNcblx0Y29uc3QgaGFuZE1hcCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCB3cmFwTWFwID0gLyogQF9fUFVSRV9fICovIG5ldyBXZWFrTWFwKCk7XG5cdGNvbnN0IGRlc2NNYXAgPSAvKiBAX19QVVJFX18gKi8gbmV3IFdlYWtNYXAoKTtcblx0Y29uc3Qgb2JqZWN0VG9SZWYgPSAob2JqLCBjaGFubmVsID0gU0VMRl9DSEFOTkVMPy5uYW1lLCB0b1RyYW5zZmVyKSA9PiB7XG5cdFx0aWYgKHR5cGVvZiBvYmogPT0gXCJvYmplY3RcIiAmJiBvYmogIT0gbnVsbCB8fCB0eXBlb2Ygb2JqID09IFwiZnVuY3Rpb25cIiAmJiBvYmogIT0gbnVsbCkge1xuXHRcdFx0aWYgKHdyYXBNYXAuaGFzKG9iaikpIHJldHVybiB3cmFwTWFwLmdldChvYmopO1xuXHRcdFx0aWYgKGhhbmRNYXAuaGFzKG9iaikpIHJldHVybiBoYW5kTWFwLmdldChvYmopO1xuXHRcdFx0aWYgKGlzTm90Q29tcGxleEFycmF5KG9iaikpIHJldHVybiBvYmo7XG5cdFx0XHRpZiAodG9UcmFuc2Zlcj8uaW5jbHVkZXM/LihvYmopKSByZXR1cm4gb2JqO1xuXHRcdFx0aWYgKGNoYW5uZWwgPT0gU0VMRl9DSEFOTkVMPy5uYW1lKSByZXR1cm4gb2JqO1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0JGlzRGVzY3JpcHRvcjogdHJ1ZSxcblx0XHRcdFx0cGF0aDogcmVnaXN0ZXJlZEluUGF0aC5nZXQob2JqKSA/PyAoKCkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IHBhdGggPSBbVVVJRHY0KCldO1xuXHRcdFx0XHRcdHdyaXRlQnlQYXRoKHBhdGgsIG9iaik7XG5cdFx0XHRcdFx0cmV0dXJuIHBhdGg7XG5cdFx0XHRcdH0pKCksXG5cdFx0XHRcdG93bmVyOiBTRUxGX0NIQU5ORUw/Lm5hbWUsXG5cdFx0XHRcdGNoYW5uZWwsXG5cdFx0XHRcdHByaW1pdGl2ZTogaXNQcmltaXRpdmUob2JqKSxcblx0XHRcdFx0d3JpdGFibGU6IHRydWUsXG5cdFx0XHRcdGVudW1lcmFibGU6IHRydWUsXG5cdFx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZSxcblx0XHRcdFx0YXJndW1lbnRDb3VudDogb2JqIGluc3RhbmNlb2YgRnVuY3Rpb24gPyBvYmoubGVuZ3RoIDogLTFcblx0XHRcdH07XG5cdFx0fVxuXHRcdHJldHVybiBpc0Nhbkp1c3RSZXR1cm4ob2JqKSA/IG9iaiA6IG51bGw7XG5cdH07XG5cdGNvbnN0ICRyZXF1ZXN0SGFuZGxlciA9IFN5bWJvbC5mb3IoXCJAcmVxdWVzdEhhbmRsZXJcIik7XG5cdGNvbnN0ICRkZXNjcmlwdG9yID0gU3ltYm9sLmZvcihcIkBkZXNjcmlwdG9yXCIpO1xuXHRjb25zdCBub3JtYWxpemVSZWYgPSAodikgPT4ge1xuXHRcdGlmIChpc0Nhbkp1c3RSZXR1cm4odikpIHJldHVybiB2O1xuXHRcdGlmICh2Py5bJGRlc2NyaXB0b3JdKSByZXR1cm4gdjtcblx0XHRpZiAodj8uJGlzRGVzY3JpcHRvcikgcmV0dXJuIG1ha2VSZXF1ZXN0UHJveHkodiwgYXN5bmMgKCkgPT4gdm9pZCAwKTtcblx0XHRpZiAoaXNOb3RDb21wbGV4QXJyYXkodikpIHJldHVybiB2O1xuXHRcdHJldHVybiBudWxsO1xuXHR9O1xuXHRjb25zdCBzdG9yZWREYXRhID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0Y29uc3QgcmVnaXN0ZXJlZEluUGF0aCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xuXHRjb25zdCB0cmF2ZXJzZUJ5UGF0aCA9IChvYmosIHBhdGgpID0+IHtcblx0XHRpZiAocGF0aCAhPSBudWxsICYmICFBcnJheS5pc0FycmF5KHBhdGgpKSBwYXRoID0gW3BhdGhdO1xuXHRcdGlmIChwYXRoID09IG51bGwgfHwgcGF0aD8ubGVuZ3RoIDwgMSkgcmV0dXJuIG9iajtcblx0XHRjb25zdCAkZGVzYyA9IG9iaj8uWyRkZXNjcmlwdG9yXSA/PyAob2JqPy4kaXNEZXNjcmlwdG9yID8gb2JqIDogbnVsbCk7XG5cdFx0aWYgKCRkZXNjICYmICRkZXNjPy5vd25lciA9PSBTRUxGX0NIQU5ORUw/Lm5hbWUpIG9iaiA9IHJlYWRCeVBhdGgoJGRlc2M/LnBhdGgpID8/IG9iajtcblx0XHRpZiAoaXNQcmltaXRpdmUob2JqKSkgcmV0dXJuIG9iajtcblx0XHRmb3IgKGNvbnN0IGtleSBvZiBwYXRoKSB7XG5cdFx0XHRvYmogPSBvYmo/LltrZXldO1xuXHRcdFx0aWYgKG9iaiA9PSBudWxsKSByZXR1cm4gb2JqO1xuXHRcdH1cblx0XHRyZXR1cm4gb2JqO1xuXHR9O1xuXHRjb25zdCByZWFkQnlQYXRoID0gKHBhdGgpID0+IHtcblx0XHRpZiAocGF0aCAhPSBudWxsICYmICFBcnJheS5pc0FycmF5KHBhdGgpKSBwYXRoID0gW3BhdGhdO1xuXHRcdGlmIChwYXRoID09IG51bGwgfHwgcGF0aD8ubGVuZ3RoIDwgMSkgcmV0dXJuIG51bGw7XG5cdFx0Y29uc3Qgcm9vdCA9IHN0b3JlZERhdGE/LmdldD8uKHBhdGg/LlswXSkgPz8gbnVsbDtcblx0XHRyZXR1cm4gcm9vdCAhPSBudWxsID8gdHJhdmVyc2VCeVBhdGgocm9vdCwgcGF0aD8uc2xpY2U/LigxKSkgOiBudWxsO1xuXHR9O1xuXHRjb25zdCB3cml0ZUJ5UGF0aCA9IChwYXRoLCBkYXRhKSA9PiB7XG5cdFx0Y29uc3QgJGRlc2MgPSBkYXRhPy5bJGRlc2NyaXB0b3JdID8/IChkYXRhPy4kaXNEZXNjcmlwdG9yID8gZGF0YSA6IG51bGwpO1xuXHRcdGlmICgkZGVzYyAmJiAkZGVzYz8ub3duZXIgPT0gU0VMRl9DSEFOTkVMPy5uYW1lKSBkYXRhID0gcmVhZEJ5UGF0aCgkZGVzYz8ucGF0aCkgPz8gZGF0YTtcblx0XHRpZiAocGF0aCAhPSBudWxsICYmICFBcnJheS5pc0FycmF5KHBhdGgpKSBwYXRoID0gW3BhdGhdO1xuXHRcdGlmIChwYXRoID09IG51bGwgfHwgcGF0aD8ubGVuZ3RoIDwgMSkgcmV0dXJuIG51bGw7XG5cdFx0Y29uc3Qgcm9vdCA9IHN0b3JlZERhdGE/LmdldD8uKHBhdGg/LlswXSkgPz8gbnVsbDtcblx0XHRpZiAocGF0aD8ubGVuZ3RoID4gMSkgdHJhdmVyc2VCeVBhdGgocm9vdCwgcGF0aD8uc2xpY2U/LigxLCAtMSkpW3BhdGg/LltwYXRoPy5sZW5ndGggLSAxXV0gPSBkYXRhO1xuXHRcdGVsc2Ugc3RvcmVkRGF0YT8uc2V0Py4ocGF0aD8uWzBdLCBkYXRhKTtcblx0XHRpZiAodHlwZW9mIGRhdGEgPT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgZGF0YSA9PSBcImZ1bmN0aW9uXCIpIHJlZ2lzdGVyZWRJblBhdGg/LnNldD8uKGRhdGEsIHBhdGgpO1xuXHRcdHJldHVybiBkYXRhO1xuXHR9O1xuXHRjb25zdCByZW1vdmVCeVBhdGggPSAocGF0aCkgPT4ge1xuXHRcdGlmIChwYXRoICE9IG51bGwgJiYgIUFycmF5LmlzQXJyYXkocGF0aCkpIHBhdGggPSBbcGF0aF07XG5cdFx0aWYgKHBhdGggPT0gbnVsbCB8fCBwYXRoPy5sZW5ndGggPCAxKSByZXR1cm4gZmFsc2U7XG5cdFx0aWYgKCEoc3RvcmVkRGF0YT8uZ2V0Py4ocGF0aD8uWzBdKSA/PyBudWxsKSAmJiBwYXRoPy5sZW5ndGggPD0gMSkge1xuXHRcdFx0c3RvcmVkRGF0YT8uZGVsZXRlPy4ocGF0aD8uWzBdKTtcblx0XHRcdHJldHVybiB0cnVlO1xuXHRcdH0gZWxzZSByZXR1cm4gZmFsc2U7XG5cdH07XG5cdGNvbnN0IHJlbW92ZUJ5RGF0YSA9IChkYXRhKSA9PiB7XG5cdFx0Y29uc3QgJGRlc2MgPSBkYXRhPy5bJGRlc2NyaXB0b3JdID8/IChkYXRhPy4kaXNEZXNjcmlwdG9yID8gZGF0YSA6IG51bGwpO1xuXHRcdGlmICgkZGVzYyAmJiAkZGVzYz8ub3duZXIgPT0gU0VMRl9DSEFOTkVMPy5uYW1lKSBkYXRhID0gcmVhZEJ5UGF0aCgkZGVzYz8ucGF0aCkgPz8gZGF0YTtcblx0XHRjb25zdCBwYXRoID0gcmVnaXN0ZXJlZEluUGF0aD8uZ2V0Py4oZGF0YSkgPz8gJGRlc2M/LnBhdGg7XG5cdFx0aWYgKHBhdGggPT0gbnVsbCB8fCBwYXRoPy5sZW5ndGggPCAxKSByZXR1cm4gZmFsc2U7XG5cdFx0cmVtb3ZlQnlQYXRoKHBhdGgpO1xuXHRcdGlmICh0eXBlb2YgZGF0YSA9PSBcIm9iamVjdFwiIHx8IHR5cGVvZiBkYXRhID09IFwiZnVuY3Rpb25cIikgcmVnaXN0ZXJlZEluUGF0aD8uZGVsZXRlPy4oZGF0YSk7XG5cdFx0cmV0dXJuIHRydWU7XG5cdH07XG5cdGNvbnN0IGhhc05vUGF0aCA9IChkYXRhKSA9PiB7XG5cdFx0Y29uc3QgJGRlc2MgPSBkYXRhPy5bJGRlc2NyaXB0b3JdID8/IChkYXRhPy4kaXNEZXNjcmlwdG9yID8gZGF0YSA6IG51bGwpO1xuXHRcdHJldHVybiAocmVnaXN0ZXJlZEluUGF0aD8uZ2V0Py4oZGF0YSkgPz8gJGRlc2M/LnBhdGgpID09IG51bGw7XG5cdH07XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL2NvcmUvUmVxdWVzdEhhbmRsZXIudHNcbi8qKlxuXHQqIFJlcXVlc3QgSGFuZGxlciBDb3JlIC0gVW5pZmllZCBSZWZsZWN0IEFjdGlvbiBIYW5kbGluZ1xuXHQqXG5cdCogU2luZ2xlIHNvdXJjZSBvZiB0cnV0aCBmb3IgYWxsIGFjdGlvbiBleGVjdXRpb246XG5cdCogLSBVbmlmaWVkQ2hhbm5lbCwgQ2hhbm5lbENvbnRleHQsIFByb3h5IG1vZHVsZVxuXHQqIC0gU3VwcG9ydHMgYm90aCBEYXRhQmFzZS1iYWNrZWQgYW5kIGRpcmVjdCBvYmplY3QgdGFyZ2V0c1xuXHQqIC0gU3VwcG9ydHMgY3VzdG9tIFJlZmxlY3QgaW1wbGVtZW50YXRpb25zXG5cdCovXG5cdGNvbnN0IGlzT2JqZWN0ID0gKG9iaikgPT4gKHR5cGVvZiBvYmogPT09IFwib2JqZWN0XCIgfHwgdHlwZW9mIG9iaiA9PT0gXCJmdW5jdGlvblwiKSAmJiBvYmogIT0gbnVsbDtcblx0Y29uc3QgZGVmYXVsdFJlZmxlY3QgPSB7XG5cdFx0Z2V0OiAodCwgcCkgPT4gdD8uW3BdLFxuXHRcdHNldDogKHQsIHAsIHYpID0+IHtcblx0XHRcdHRbcF0gPSB2O1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fSxcblx0XHRoYXM6ICh0LCBwKSA9PiBwIGluIHQsXG5cdFx0YXBwbHk6ICh0LCBjdHgsIGFyZ3MpID0+IHQuYXBwbHkoY3R4LCBhcmdzKSxcblx0XHRjb25zdHJ1Y3Q6ICh0LCBhcmdzKSA9PiBuZXcgdCguLi5hcmdzKSxcblx0XHRkZWxldGVQcm9wZXJ0eTogKHQsIHApID0+IGRlbGV0ZSB0W3BdLFxuXHRcdG93bktleXM6ICh0KSA9PiBPYmplY3Qua2V5cyh0KSxcblx0XHRnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I6ICh0LCBwKSA9PiBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHQsIHApLFxuXHRcdGdldFByb3RvdHlwZU9mOiAodCkgPT4gT2JqZWN0LmdldFByb3RvdHlwZU9mKHQpLFxuXHRcdHNldFByb3RvdHlwZU9mOiAodCwgcCkgPT4gT2JqZWN0LnNldFByb3RvdHlwZU9mKHQsIHApLFxuXHRcdGlzRXh0ZW5zaWJsZTogKHQpID0+IE9iamVjdC5pc0V4dGVuc2libGUodCksXG5cdFx0cHJldmVudEV4dGVuc2lvbnM6ICh0KSA9PiBPYmplY3QucHJldmVudEV4dGVuc2lvbnModClcblx0fTtcblx0LyoqXG5cdCogRXhlY3V0ZSBhIHJlZmxlY3QgYWN0aW9uXG5cdCpcblx0KiBVbmlmaWVkIGltcGxlbWVudGF0aW9uIHVzZWQgYnkgYWxsIGNoYW5uZWwvcHJveHkgaGFuZGxlcnMuXG5cdCogU3VwcG9ydHMgYm90aCBEYXRhQmFzZS1iYWNrZWQgcGF0aHMgYW5kIGRpcmVjdCBvYmplY3QgdGFyZ2V0cy5cblx0KlxuXHQqIEBwYXJhbSBhY3Rpb24gLSBBY3Rpb24gdG8gZXhlY3V0ZSAoV1JlZmxlY3RBY3Rpb24gb3Igc3RyaW5nKVxuXHQqIEBwYXJhbSBwYXRoIC0gT2JqZWN0IHBhdGhcblx0KiBAcGFyYW0gYXJncyAtIEFjdGlvbiBhcmd1bWVudHNcblx0KiBAcGFyYW0gb3B0aW9ucyAtIEV4ZWN1dGlvbiBvcHRpb25zXG5cdCovXG5cdGZ1bmN0aW9uIGV4ZWN1dGVBY3Rpb24oYWN0aW9uLCBwYXRoLCBhcmdzLCBvcHRpb25zID0ge30pIHtcblx0XHRjb25zdCB7IGNoYW5uZWwgPSBcIlwiLCBzZW5kZXIgPSBcIlwiLCByZWZsZWN0ID0gZGVmYXVsdFJlZmxlY3QgfSA9IG9wdGlvbnM7XG5cdFx0Y29uc3Qgb2JqID0gb3B0aW9ucy50YXJnZXQgPz8gcmVhZEJ5UGF0aChwYXRoKTtcblx0XHRjb25zdCB0b1RyYW5zZmVyID0gW107XG5cdFx0bGV0IHJlc3VsdCA9IG51bGw7XG5cdFx0bGV0IG5ld1BhdGggPSBwYXRoO1xuXHRcdHN3aXRjaCAoU3RyaW5nKGFjdGlvbikudG9Mb3dlckNhc2UoKSkge1xuXHRcdFx0Y2FzZSBcImltcG9ydFwiOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5JTVBPUlQ6XG5cdFx0XHRcdHJlc3VsdCA9IGltcG9ydChcblx0XHRcdFx0XHQvKiBAdml0ZS1pZ25vcmUgKi9cblx0XHRcdFx0XHRhcmdzPy5bMF1cbik7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSBcInRyYW5zZmVyXCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLlRSQU5TRkVSOlxuXHRcdFx0XHRpZiAoaXNDYW5UcmFuc2ZlcihvYmopICYmIGNoYW5uZWwgIT09IHNlbmRlcikgdG9UcmFuc2Zlci5wdXNoKG9iaik7XG5cdFx0XHRcdHJlc3VsdCA9IG9iajtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlIFwiZ2V0XCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkdFVDoge1xuXHRcdFx0XHRjb25zdCBwcm9wID0gYXJncz8uWzBdO1xuXHRcdFx0XHRjb25zdCBnb3QgPSByZWZsZWN0LmdldD8uKG9iaiwgcHJvcCkgPz8gb2JqPy5bcHJvcF07XG5cdFx0XHRcdHJlc3VsdCA9IHR5cGVvZiBnb3QgPT09IFwiZnVuY3Rpb25cIiAmJiBvYmogIT0gbnVsbCA/IGdvdC5iaW5kKG9iaikgOiBnb3Q7XG5cdFx0XHRcdG5ld1BhdGggPSBbLi4ucGF0aCwgU3RyaW5nKHByb3ApXTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHR9XG5cdFx0XHRjYXNlIFwic2V0XCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLlNFVDoge1xuXHRcdFx0XHRjb25zdCBbcHJvcCwgdmFsdWVdID0gYXJncztcblx0XHRcdFx0Y29uc3Qgbm9ybWFsaXplZFZhbHVlID0gZGVlcE9wZXJhdGVBbmRDbG9uZSh2YWx1ZSwgbm9ybWFsaXplUmVmKTtcblx0XHRcdFx0aWYgKG9wdGlvbnMudGFyZ2V0KSByZXN1bHQgPSByZWZsZWN0LnNldD8uKG9iaiwgcHJvcCwgbm9ybWFsaXplZFZhbHVlKSA/PyAob2JqW3Byb3BdID0gbm9ybWFsaXplZFZhbHVlLCB0cnVlKTtcblx0XHRcdFx0ZWxzZSByZXN1bHQgPSByZWZsZWN0LnNldD8uKG9iaiwgcHJvcCwgbm9ybWFsaXplZFZhbHVlKSA/PyB3cml0ZUJ5UGF0aChbLi4ucGF0aCwgU3RyaW5nKHByb3ApXSwgbm9ybWFsaXplZFZhbHVlKTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHR9XG5cdFx0XHRjYXNlIFwiYXBwbHlcIjpcblx0XHRcdGNhc2UgXCJjYWxsXCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkFQUExZOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5DQUxMOlxuXHRcdFx0XHRpZiAodHlwZW9mIG9iaiA9PT0gXCJmdW5jdGlvblwiKSB7XG5cdFx0XHRcdFx0Y29uc3QgY3R4ID0gb3B0aW9ucy5jb250ZXh0ID8/IChvcHRpb25zLnRhcmdldCA/IHZvaWQgMCA6IHJlYWRCeVBhdGgocGF0aC5zbGljZSgwLCAtMSkpKTtcblx0XHRcdFx0XHRjb25zdCBub3JtYWxpemVkQXJncyA9IGRlZXBPcGVyYXRlQW5kQ2xvbmUoYXJncz8uWzBdID8/IGFyZ3MgPz8gW10sIG5vcm1hbGl6ZVJlZik7XG5cdFx0XHRcdFx0cmVzdWx0ID0gcmVmbGVjdC5hcHBseT8uKG9iaiwgY3R4LCBub3JtYWxpemVkQXJncykgPz8gb2JqLmFwcGx5KGN0eCwgbm9ybWFsaXplZEFyZ3MpO1xuXHRcdFx0XHRcdGlmIChpc0NhblRyYW5zZmVyKHJlc3VsdCkgJiYgcGF0aD8uYXQoLTEpID09PSBcInRyYW5zZmVyXCIgJiYgY2hhbm5lbCAhPT0gc2VuZGVyKSB0b1RyYW5zZmVyLnB1c2gocmVzdWx0KTtcblx0XHRcdFx0fVxuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgXCJjb25zdHJ1Y3RcIjpcblx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uQ09OU1RSVUNUOlxuXHRcdFx0XHRpZiAodHlwZW9mIG9iaiA9PT0gXCJmdW5jdGlvblwiKSB7XG5cdFx0XHRcdFx0Y29uc3Qgbm9ybWFsaXplZEFyZ3MgPSBkZWVwT3BlcmF0ZUFuZENsb25lKGFyZ3M/LlswXSA/PyBhcmdzID8/IFtdLCBub3JtYWxpemVSZWYpO1xuXHRcdFx0XHRcdHJlc3VsdCA9IHJlZmxlY3QuY29uc3RydWN0Py4ob2JqLCBub3JtYWxpemVkQXJncykgPz8gbmV3IG9iaiguLi5ub3JtYWxpemVkQXJncyk7XG5cdFx0XHRcdH1cblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlIFwiZGVsZXRlXCI6XG5cdFx0XHRjYXNlIFwiZGVsZXRlcHJvcGVydHlcIjpcblx0XHRcdGNhc2UgXCJkaXNwb3NlXCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkRFTEVURTpcblx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uREVMRVRFX1BST1BFUlRZOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5ESVNQT1NFOlxuXHRcdFx0XHRpZiAob3B0aW9ucy50YXJnZXQpIHtcblx0XHRcdFx0XHRjb25zdCBwcm9wID0gcGF0aFtwYXRoLmxlbmd0aCAtIDFdO1xuXHRcdFx0XHRcdHJlc3VsdCA9IHJlZmxlY3QuZGVsZXRlUHJvcGVydHk/LihvYmosIHByb3ApID8/IGRlbGV0ZSBvYmpbcHJvcF07XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0cmVzdWx0ID0gcGF0aD8ubGVuZ3RoID4gMCA/IHJlbW92ZUJ5UGF0aChwYXRoKSA6IHJlbW92ZUJ5RGF0YShvYmopO1xuXHRcdFx0XHRcdGlmIChyZXN1bHQpIG5ld1BhdGggPSByZWdpc3RlcmVkSW5QYXRoLmdldChvYmopID8/IFtdO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSBcImhhc1wiOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5IQVM6XG5cdFx0XHRcdHJlc3VsdCA9IHJlZmxlY3QuaGFzPy4ob2JqLCBhcmdzPy5bMF0pID8/IChpc09iamVjdChvYmopID8gYXJncz8uWzBdIGluIG9iaiA6IGZhbHNlKTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlIFwib3dua2V5c1wiOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5PV05fS0VZUzpcblx0XHRcdFx0cmVzdWx0ID0gcmVmbGVjdC5vd25LZXlzPy4ob2JqKSA/PyAoaXNPYmplY3Qob2JqKSA/IE9iamVjdC5rZXlzKG9iaikgOiBbXSk7XG5cdFx0XHRcdGJyZWFrO1xuXHRcdFx0Y2FzZSBcImdldG93bnByb3BlcnR5ZGVzY3JpcHRvclwiOlxuXHRcdFx0Y2FzZSBcImdldHByb3BlcnR5ZGVzY3JpcHRvclwiOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5HRVRfT1dOX1BST1BFUlRZX0RFU0NSSVBUT1I6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkdFVF9QUk9QRVJUWV9ERVNDUklQVE9SOlxuXHRcdFx0XHRyZXN1bHQgPSByZWZsZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcj8uKG9iaiwgYXJncz8uWzBdID8/IHBhdGg/LmF0KC0xKSA/PyBcIlwiKSA/PyAoaXNPYmplY3Qob2JqKSA/IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3Iob2JqLCBhcmdzPy5bMF0gPz8gcGF0aD8uYXQoLTEpID8/IFwiXCIpIDogdm9pZCAwKTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlIFwiZ2V0cHJvdG90eXBlb2ZcIjpcblx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uR0VUX1BST1RPVFlQRV9PRjpcblx0XHRcdFx0cmVzdWx0ID0gcmVmbGVjdC5nZXRQcm90b3R5cGVPZj8uKG9iaikgPz8gKGlzT2JqZWN0KG9iaikgPyBPYmplY3QuZ2V0UHJvdG90eXBlT2Yob2JqKSA6IG51bGwpO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgXCJzZXRwcm90b3R5cGVvZlwiOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5TRVRfUFJPVE9UWVBFX09GOlxuXHRcdFx0XHRyZXN1bHQgPSByZWZsZWN0LnNldFByb3RvdHlwZU9mPy4ob2JqLCBhcmdzPy5bMF0pID8/IChpc09iamVjdChvYmopID8gT2JqZWN0LnNldFByb3RvdHlwZU9mKG9iaiwgYXJncz8uWzBdKSA6IGZhbHNlKTtcblx0XHRcdFx0YnJlYWs7XG5cdFx0XHRjYXNlIFwiaXNleHRlbnNpYmxlXCI6XG5cdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLklTX0VYVEVOU0lCTEU6XG5cdFx0XHRcdHJlc3VsdCA9IHJlZmxlY3QuaXNFeHRlbnNpYmxlPy4ob2JqKSA/PyAoaXNPYmplY3Qob2JqKSA/IE9iamVjdC5pc0V4dGVuc2libGUob2JqKSA6IHRydWUpO1xuXHRcdFx0XHRicmVhaztcblx0XHRcdGNhc2UgXCJwcmV2ZW50ZXh0ZW5zaW9uc1wiOlxuXHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5QUkVWRU5UX0VYVEVOU0lPTlM6IHJlc3VsdCA9IHJlZmxlY3QucHJldmVudEV4dGVuc2lvbnM/LihvYmopID8/IChpc09iamVjdChvYmopID8gT2JqZWN0LnByZXZlbnRFeHRlbnNpb25zKG9iaikgOiBmYWxzZSk7XG5cdFx0fVxuXHRcdHJldHVybiB7XG5cdFx0XHRyZXN1bHQsXG5cdFx0XHR0b1RyYW5zZmVyLFxuXHRcdFx0cGF0aDogbmV3UGF0aFxuXHRcdH07XG5cdH1cblx0LyoqXG5cdCogQnVpbGQgcmVzcG9uc2Ugb2JqZWN0IHdpdGggZGVzY3JpcHRvclxuXHQqL1xuXHRhc3luYyBmdW5jdGlvbiBidWlsZFJlc3BvbnNlKHJlcUlkLCBhY3Rpb24sIGNoYW5uZWwsIHNlbmRlciwgcGF0aCwgcmF3UmVzdWx0LCB0b1RyYW5zZmVyKSB7XG5cdFx0Y29uc3QgcmVzdWx0ID0gYXdhaXQgcmF3UmVzdWx0O1xuXHRcdGNvbnN0IGNhbkJlUmV0dXJuID0gaXNDYW5UcmFuc2ZlcihyZXN1bHQpICYmIHRvVHJhbnNmZXIuaW5jbHVkZXMocmVzdWx0KSB8fCBpc0Nhbkp1c3RSZXR1cm4ocmVzdWx0KTtcblx0XHRsZXQgZmluYWxQYXRoID0gcGF0aDtcblx0XHRpZiAoIWNhbkJlUmV0dXJuICYmIGFjdGlvbiAhPT0gXCJnZXRcIiAmJiBhY3Rpb24gIT09IFdSZWZsZWN0QWN0aW9uLkdFVCAmJiAodHlwZW9mIHJlc3VsdCA9PT0gXCJvYmplY3RcIiB8fCB0eXBlb2YgcmVzdWx0ID09PSBcImZ1bmN0aW9uXCIpKSB7XG5cdFx0XHRpZiAoaGFzTm9QYXRoKHJlc3VsdCkpIHtcblx0XHRcdFx0ZmluYWxQYXRoID0gW1VVSUR2NCgpXTtcblx0XHRcdFx0d3JpdGVCeVBhdGgoZmluYWxQYXRoLCByZXN1bHQpO1xuXHRcdFx0fSBlbHNlIGZpbmFsUGF0aCA9IHJlZ2lzdGVyZWRJblBhdGguZ2V0KHJlc3VsdCkgPz8gW107XG5cdFx0fVxuXHRcdGNvbnN0IGN0eCA9IHJlYWRCeVBhdGgoZmluYWxQYXRoKTtcblx0XHRjb25zdCBjdHhLZXkgPSBhY3Rpb24gPT09IFwiZ2V0XCIgfHwgYWN0aW9uID09PSBXUmVmbGVjdEFjdGlvbi5HRVQgPyBmaW5hbFBhdGg/LmF0KC0xKSA6IHZvaWQgMDtcblx0XHRjb25zdCBvYmogPSByZWFkQnlQYXRoKHBhdGgpO1xuXHRcdGNvbnN0IHBheWxvYWQgPSBkZWVwT3BlcmF0ZUFuZENsb25lKHJlc3VsdCwgKGVsKSA9PiBvYmplY3RUb1JlZihlbCwgY2hhbm5lbCwgdG9UcmFuc2ZlcikpID8/IHJlc3VsdDtcblx0XHRyZXR1cm4ge1xuXHRcdFx0cmVzcG9uc2U6IHtcblx0XHRcdFx0Y2hhbm5lbDogc2VuZGVyLFxuXHRcdFx0XHRzZW5kZXI6IGNoYW5uZWwsXG5cdFx0XHRcdHJlcUlkLFxuXHRcdFx0XHRhY3Rpb24sXG5cdFx0XHRcdHR5cGU6IFwicmVzcG9uc2VcIixcblx0XHRcdFx0cGF5bG9hZDoge1xuXHRcdFx0XHRcdHJlc3VsdDogY2FuQmVSZXR1cm4gPyBwYXlsb2FkIDogbnVsbCxcblx0XHRcdFx0XHR0eXBlOiB0eXBlb2YgcmVzdWx0LFxuXHRcdFx0XHRcdGNoYW5uZWw6IHNlbmRlcixcblx0XHRcdFx0XHRzZW5kZXI6IGNoYW5uZWwsXG5cdFx0XHRcdFx0ZGVzY3JpcHRvcjoge1xuXHRcdFx0XHRcdFx0JGlzRGVzY3JpcHRvcjogdHJ1ZSxcblx0XHRcdFx0XHRcdHBhdGg6IGZpbmFsUGF0aCxcblx0XHRcdFx0XHRcdG93bmVyOiBjaGFubmVsLFxuXHRcdFx0XHRcdFx0Y2hhbm5lbCxcblx0XHRcdFx0XHRcdHByaW1pdGl2ZTogaXNQcmltaXRpdmUocmVzdWx0KSxcblx0XHRcdFx0XHRcdHdyaXRhYmxlOiB0cnVlLFxuXHRcdFx0XHRcdFx0ZW51bWVyYWJsZTogdHJ1ZSxcblx0XHRcdFx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZSxcblx0XHRcdFx0XHRcdGFyZ3VtZW50Q291bnQ6IG9iaiBpbnN0YW5jZW9mIEZ1bmN0aW9uID8gb2JqLmxlbmd0aCA6IC0xLFxuXHRcdFx0XHRcdFx0Li4uaXNPYmplY3QoY3R4KSAmJiBjdHhLZXkgIT0gbnVsbCA/IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoY3R4LCBjdHhLZXkpIDoge31cblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH0sXG5cdFx0XHR0cmFuc2ZlcjogdG9UcmFuc2ZlclxuXHRcdH07XG5cdH1cblx0LyoqXG5cdCogSGFuZGxlIHJlcXVlc3QgYW5kIHJldHVybiByZXNwb25zZSAodW5pZmllZCBoYW5kbGVyKVxuXHQqL1xuXHRhc3luYyBmdW5jdGlvbiBoYW5kbGVSZXF1ZXN0KHJlcXVlc3QsIHJlcUlkLCBjaGFubmVsTmFtZSwgb3B0aW9ucykge1xuXHRcdGNvbnN0IHsgY2hhbm5lbCwgc2VuZGVyLCBwYXRoLCBhY3Rpb24sIGFyZ3MgfSA9IHJlcXVlc3Q7XG5cdFx0aWYgKGNoYW5uZWwgIT09IGNoYW5uZWxOYW1lKSByZXR1cm4gbnVsbDtcblx0XHRjb25zdCB7IHJlc3VsdCwgdG9UcmFuc2ZlciwgcGF0aDogbmV3UGF0aCB9ID0gZXhlY3V0ZUFjdGlvbihhY3Rpb24sIHBhdGgsIGFyZ3MsIHtcblx0XHRcdGNoYW5uZWwsXG5cdFx0XHRzZW5kZXIsXG5cdFx0XHQuLi5vcHRpb25zXG5cdFx0fSk7XG5cdFx0cmV0dXJuIGJ1aWxkUmVzcG9uc2UocmVxSWQsIGFjdGlvbiwgY2hhbm5lbE5hbWUsIHNlbmRlciwgbmV3UGF0aCwgcmVzdWx0LCB0b1RyYW5zZmVyKTtcblx0fVxuXHQvKipcblx0KiBDcmVhdGUgYSBzaW1wbGUgZXhwb3NlIGhhbmRsZXIgZm9yIGFuIG9iamVjdFxuXHQqXG5cdCogVW5saWtlIHRoZSBmdWxsIGV4ZWN1dGVBY3Rpb24sIHRoaXMgd29ya3MgZGlyZWN0bHkgb24gdGhlIHRhcmdldFxuXHQqIHdpdGhvdXQgRGF0YUJhc2UgaW50ZWdyYXRpb24uIFVzZWQgYnkgUHJveHkudHMgY3JlYXRlRXhwb3NlSGFuZGxlci5cblx0KlxuXHQqIEBwYXJhbSB0YXJnZXQgLSBPYmplY3QgdG8gZXhwb3NlXG5cdCogQHBhcmFtIHJlZmxlY3QgLSBPcHRpb25hbCBjdXN0b20gUmVmbGVjdCBpbXBsZW1lbnRhdGlvblxuXHQqL1xuXHRmdW5jdGlvbiBjcmVhdGVPYmplY3RIYW5kbGVyKHRhcmdldCwgcmVmbGVjdCA9IGRlZmF1bHRSZWZsZWN0KSB7XG5cdFx0cmV0dXJuIGFzeW5jIChhY3Rpb24sIHBhdGgsIGFyZ3MpID0+IHtcblx0XHRcdGxldCBwYXJlbnQgPSB0YXJnZXQ7XG5cdFx0XHRsZXQgY3VycmVudCA9IHRhcmdldDtcblx0XHRcdGZvciAobGV0IGkgPSAwOyBpIDwgcGF0aC5sZW5ndGg7IGkrKykge1xuXHRcdFx0XHRwYXJlbnQgPSBjdXJyZW50O1xuXHRcdFx0XHRjdXJyZW50ID0gY3VycmVudD8uW3BhdGhbaV1dO1xuXHRcdFx0XHRpZiAoY3VycmVudCA9PT0gdm9pZCAwICYmIGkgPCBwYXRoLmxlbmd0aCAtIDEpIHRocm93IG5ldyBFcnJvcihgUGF0aCBzZWdtZW50ICcke3BhdGhbaV19JyBub3QgZm91bmRgKTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IHByb3AgPSBwYXRoW3BhdGgubGVuZ3RoIC0gMV07XG5cdFx0XHRzd2l0Y2ggKFN0cmluZyhhY3Rpb24pLnRvTG93ZXJDYXNlKCkpIHtcblx0XHRcdFx0Y2FzZSBcImdldFwiOlxuXHRcdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkdFVDogcmV0dXJuIGN1cnJlbnQ7XG5cdFx0XHRcdGNhc2UgXCJzZXRcIjpcblx0XHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5TRVQ6XG5cdFx0XHRcdFx0cGFyZW50W3Byb3BdID0gYXJnc1swXTtcblx0XHRcdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHRcdFx0Y2FzZSBcImNhbGxcIjpcblx0XHRcdFx0Y2FzZSBcImFwcGx5XCI6XG5cdFx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uQVBQTFk6XG5cdFx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uQ0FMTDpcblx0XHRcdFx0XHRpZiAodHlwZW9mIGN1cnJlbnQgPT09IFwiZnVuY3Rpb25cIikge1xuXHRcdFx0XHRcdFx0Y29uc3QgY2FsbEFyZ3MgPSBBcnJheS5pc0FycmF5KGFyZ3NbMF0pID8gYXJnc1swXSA6IGFyZ3M7XG5cdFx0XHRcdFx0XHRyZXR1cm4gYXdhaXQgY3VycmVudC5hcHBseShwYXJlbnQsIGNhbGxBcmdzKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0dGhyb3cgbmV3IEVycm9yKGAnJHtwcm9wfScgaXMgbm90IGEgZnVuY3Rpb25gKTtcblx0XHRcdFx0Y2FzZSBcImNvbnN0cnVjdFwiOlxuXHRcdFx0XHRjYXNlIFdSZWZsZWN0QWN0aW9uLkNPTlNUUlVDVDpcblx0XHRcdFx0XHRpZiAodHlwZW9mIGN1cnJlbnQgPT09IFwiZnVuY3Rpb25cIikge1xuXHRcdFx0XHRcdFx0Y29uc3QgY3RvckFyZ3MgPSBBcnJheS5pc0FycmF5KGFyZ3NbMF0pID8gYXJnc1swXSA6IGFyZ3M7XG5cdFx0XHRcdFx0XHRyZXR1cm4gbmV3IGN1cnJlbnQoLi4uY3RvckFyZ3MpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHR0aHJvdyBuZXcgRXJyb3IoYCcke3Byb3B9JyBpcyBub3QgYSBjb25zdHJ1Y3RvcmApO1xuXHRcdFx0XHRjYXNlIFwiaGFzXCI6XG5cdFx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uSEFTOiByZXR1cm4gcHJvcCBpbiBwYXJlbnQ7XG5cdFx0XHRcdGNhc2UgXCJkZWxldGVcIjpcblx0XHRcdFx0Y2FzZSBcImRlbGV0ZXByb3BlcnR5XCI6XG5cdFx0XHRcdGNhc2UgV1JlZmxlY3RBY3Rpb24uREVMRVRFX1BST1BFUlRZOiByZXR1cm4gZGVsZXRlIHBhcmVudFtwcm9wXTtcblx0XHRcdFx0Y2FzZSBcIm93bmtleXNcIjpcblx0XHRcdFx0Y2FzZSBXUmVmbGVjdEFjdGlvbi5PV05fS0VZUzogcmV0dXJuIE9iamVjdC5rZXlzKGN1cnJlbnQgPz8gcGFyZW50KTtcblx0XHRcdFx0ZGVmYXVsdDogcmV0dXJuIGN1cnJlbnQ7XG5cdFx0XHR9XG5cdFx0fTtcblx0fVxuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L2NoYW5uZWwvQ29ubmVjdGlvbi50c1xuLyoqXG5cdCogQ2hhbm5lbCBDb25uZWN0aW9uIC0gQ29ubmVjdGlvbiBhYnN0cmFjdGlvbiBsYXllclxuXHQqXG5cdCogUHJvdmlkZXMgY29ubmVjdGlvbiBwb29saW5nLCBzdGF0ZSBtYW5hZ2VtZW50LCBhbmQgbWVzc2FnZSByb3V0aW5nLlxuXHQqL1xuXHR2YXIgQ2hhbm5lbENvbm5lY3Rpb24gPSBjbGFzcyB7XG5cdFx0X25hbWU7XG5cdFx0X3RyYW5zcG9ydFR5cGU7XG5cdFx0X2lkID0gVVVJRHY0KCk7XG5cdFx0X3N0YXRlID0gXCJkaXNjb25uZWN0ZWRcIjtcblx0XHRfaW5ib3VuZCA9IG5ldyBDaGFubmVsU3ViamVjdCh7IGJ1ZmZlclNpemU6IDFlMyB9KTtcblx0XHRfb3V0Ym91bmQgPSBuZXcgQ2hhbm5lbFN1YmplY3QoeyBidWZmZXJTaXplOiAxZTMgfSk7XG5cdFx0X3N0YXRlQ2hhbmdlcyA9IG5ldyBDaGFubmVsU3ViamVjdCgpO1xuXHRcdF9jb25uZWN0ZWRQZWVycyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X3N1YnMgPSBbXTtcblx0XHRfc3RhdHMgPSB7XG5cdFx0XHRtZXNzYWdlc1NlbnQ6IDAsXG5cdFx0XHRtZXNzYWdlc1JlY2VpdmVkOiAwLFxuXHRcdFx0Ynl0ZXNUcmFuc2ZlcnJlZDogMCxcblx0XHRcdGxhdGVuY3lNczogMCxcblx0XHRcdHVwdGltZTogMCxcblx0XHRcdHJlY29ubmVjdENvdW50OiAwXG5cdFx0fTtcblx0XHRfc3RhcnRUaW1lID0gMDtcblx0XHRfcGVuZGluZyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X2J1ZmZlciA9IFtdO1xuXHRcdF9vcHRzO1xuXHRcdGNvbnN0cnVjdG9yKF9uYW1lLCBfdHJhbnNwb3J0VHlwZSA9IFwiaW50ZXJuYWxcIiwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHR0aGlzLl9uYW1lID0gX25hbWU7XG5cdFx0XHR0aGlzLl90cmFuc3BvcnRUeXBlID0gX3RyYW5zcG9ydFR5cGU7XG5cdFx0XHR0aGlzLl9vcHRzID0ge1xuXHRcdFx0XHR0aW1lb3V0OiAzZTQsXG5cdFx0XHRcdGF1dG9SZWNvbm5lY3Q6IHRydWUsXG5cdFx0XHRcdHJlY29ubmVjdEludGVydmFsOiAxZTMsXG5cdFx0XHRcdG1heFJlY29ubmVjdEF0dGVtcHRzOiA1LFxuXHRcdFx0XHRidWZmZXJNZXNzYWdlczogdHJ1ZSxcblx0XHRcdFx0YnVmZmVyU2l6ZTogMWUzLFxuXHRcdFx0XHRtZXRhZGF0YToge30sXG5cdFx0XHRcdC4uLm9wdGlvbnNcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9zZXR1cFN1YnNjcmlwdGlvbnMoKTtcblx0XHR9XG5cdFx0c3Vic2NyaWJlKG9ic2VydmVyLCBmcm9tQ2hhbm5lbCkge1xuXHRcdFx0cmV0dXJuIChmcm9tQ2hhbm5lbCA/IGZpbHRlcigobSkgPT4gbS5zZW5kZXIgPT09IGZyb21DaGFubmVsKSh0aGlzLl9pbmJvdW5kKSA6IHRoaXMuX2luYm91bmQpLnN1YnNjcmliZSh0eXBlb2Ygb2JzZXJ2ZXIgPT09IFwiZnVuY3Rpb25cIiA/IHsgbmV4dDogb2JzZXJ2ZXIgfSA6IG9ic2VydmVyKTtcblx0XHR9XG5cdFx0bmV4dChtZXNzYWdlKSB7XG5cdFx0XHRpZiAodGhpcy5fc3RhdGUgIT09IFwiY29ubmVjdGVkXCIpIHtcblx0XHRcdFx0aWYgKHRoaXMuX29wdHMuYnVmZmVyTWVzc2FnZXMgJiYgdGhpcy5fYnVmZmVyLmxlbmd0aCA8IHRoaXMuX29wdHMuYnVmZmVyU2l6ZSkgdGhpcy5fYnVmZmVyLnB1c2gobWVzc2FnZSk7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdHRoaXMuX291dGJvdW5kLm5leHQobWVzc2FnZSk7XG5cdFx0XHR0aGlzLl9zdGF0cy5tZXNzYWdlc1NlbnQrKztcblx0XHR9XG5cdFx0YXN5bmMgcmVxdWVzdCh0b0NoYW5uZWwsIHBheWxvYWQsIG9wdHMgPSB7fSkge1xuXHRcdFx0Y29uc3QgcmVxSWQgPSBVVUlEdjQoKTtcblx0XHRcdGNvbnN0IHJlc29sdmVycyA9IFByb21pc2Uud2l0aFJlc29sdmVycygpO1xuXHRcdFx0dGhpcy5fcGVuZGluZy5zZXQocmVxSWQsIHJlc29sdmVycyk7XG5cdFx0XHRjb25zdCB0aW1lb3V0ID0gc2V0VGltZW91dCgoKSA9PiB7XG5cdFx0XHRcdGlmICh0aGlzLl9wZW5kaW5nLmhhcyhyZXFJZCkpIHtcblx0XHRcdFx0XHR0aGlzLl9wZW5kaW5nLmRlbGV0ZShyZXFJZCk7XG5cdFx0XHRcdFx0cmVzb2x2ZXJzLnJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKGBSZXF1ZXN0IHRpbWVvdXRgKSk7XG5cdFx0XHRcdH1cblx0XHRcdH0sIG9wdHMudGltZW91dCA/PyB0aGlzLl9vcHRzLnRpbWVvdXQpO1xuXHRcdFx0dGhpcy5uZXh0KHtcblx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHRjaGFubmVsOiB0b0NoYW5uZWwsXG5cdFx0XHRcdHNlbmRlcjogdGhpcy5fbmFtZSxcblx0XHRcdFx0dHlwZTogXCJyZXF1ZXN0XCIsXG5cdFx0XHRcdHJlcUlkLFxuXHRcdFx0XHRwYXlsb2FkOiB7XG5cdFx0XHRcdFx0Li4ucGF5bG9hZCxcblx0XHRcdFx0XHRhY3Rpb246IG9wdHMuYWN0aW9uLFxuXHRcdFx0XHRcdHBhdGg6IG9wdHMucGF0aFxuXHRcdFx0XHR9LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KClcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIHJlc29sdmVycy5wcm9taXNlLmZpbmFsbHkoKCkgPT4gY2xlYXJUaW1lb3V0KHRpbWVvdXQpKTtcblx0XHR9XG5cdFx0cmVzcG9uZChvcmlnaW5hbCwgcGF5bG9hZCkge1xuXHRcdFx0dGhpcy5uZXh0KHtcblx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHRjaGFubmVsOiBvcmlnaW5hbC5zZW5kZXIsXG5cdFx0XHRcdHNlbmRlcjogdGhpcy5fbmFtZSxcblx0XHRcdFx0dHlwZTogXCJyZXNwb25zZVwiLFxuXHRcdFx0XHRyZXFJZDogb3JpZ2luYWwucmVxSWQsXG5cdFx0XHRcdHBheWxvYWQsXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGVtaXQodG9DaGFubmVsLCBldmVudFR5cGUsIGRhdGEpIHtcblx0XHRcdHRoaXMubmV4dCh7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0Y2hhbm5lbDogdG9DaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHRoaXMuX25hbWUsXG5cdFx0XHRcdHR5cGU6IFwiZXZlbnRcIixcblx0XHRcdFx0cGF5bG9hZDoge1xuXHRcdFx0XHRcdHR5cGU6IGV2ZW50VHlwZSxcblx0XHRcdFx0XHRkYXRhXG5cdFx0XHRcdH0sXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdHN1YnNjcmliZU91dGJvdW5kKG9ic2VydmVyKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fb3V0Ym91bmQuc3Vic2NyaWJlKHR5cGVvZiBvYnNlcnZlciA9PT0gXCJmdW5jdGlvblwiID8geyBuZXh0OiBvYnNlcnZlciB9IDogb2JzZXJ2ZXIpO1xuXHRcdH1cblx0XHRwdXNoSW5ib3VuZChtZXNzYWdlKSB7XG5cdFx0XHR0aGlzLl9zdGF0cy5tZXNzYWdlc1JlY2VpdmVkKys7XG5cdFx0XHRpZiAobWVzc2FnZS50eXBlID09PSBcInJlc3BvbnNlXCIgJiYgbWVzc2FnZS5yZXFJZCkge1xuXHRcdFx0XHRjb25zdCByID0gdGhpcy5fcGVuZGluZy5nZXQobWVzc2FnZS5yZXFJZCk7XG5cdFx0XHRcdGlmIChyKSB7XG5cdFx0XHRcdFx0dGhpcy5fcGVuZGluZy5kZWxldGUobWVzc2FnZS5yZXFJZCk7XG5cdFx0XHRcdFx0ci5yZXNvbHZlKG1lc3NhZ2UucGF5bG9hZCk7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHR0aGlzLl9pbmJvdW5kLm5leHQobWVzc2FnZSk7XG5cdFx0fVxuXHRcdGFzeW5jIGNvbm5lY3QoKSB7XG5cdFx0XHRpZiAodGhpcy5fc3RhdGUgPT09IFwiY29ubmVjdGVkXCIpIHJldHVybjtcblx0XHRcdHRoaXMuX3NldFN0YXRlKFwiY29ubmVjdGluZ1wiKTtcblx0XHRcdHRoaXMuX3N0YXJ0VGltZSA9IERhdGUubm93KCk7XG5cdFx0XHR0aGlzLl9zZXRTdGF0ZShcImNvbm5lY3RlZFwiKTtcblx0XHRcdHRoaXMuX2ZsdXNoQnVmZmVyKCk7XG5cdFx0fVxuXHRcdGRpc2Nvbm5lY3QoKSB7XG5cdFx0XHRpZiAodGhpcy5fc3RhdGUgPT09IFwiZGlzY29ubmVjdGVkXCIgfHwgdGhpcy5fc3RhdGUgPT09IFwiY2xvc2VkXCIpIHJldHVybjtcblx0XHRcdHRoaXMuX3NldFN0YXRlKFwiZGlzY29ubmVjdGVkXCIpO1xuXHRcdFx0dGhpcy5fc3Vicy5mb3JFYWNoKChzKSA9PiBzLnVuc3Vic2NyaWJlKCkpO1xuXHRcdFx0dGhpcy5fc3VicyA9IFtdO1xuXHRcdH1cblx0XHRjbG9zZSgpIHtcblx0XHRcdHRoaXMuZGlzY29ubmVjdCgpO1xuXHRcdFx0dGhpcy5fc2V0U3RhdGUoXCJjbG9zZWRcIik7XG5cdFx0XHR0aGlzLl9pbmJvdW5kLmNvbXBsZXRlKCk7XG5cdFx0XHR0aGlzLl9vdXRib3VuZC5jb21wbGV0ZSgpO1xuXHRcdFx0dGhpcy5fc3RhdGVDaGFuZ2VzLmNvbXBsZXRlKCk7XG5cdFx0fVxuXHRcdG1hcmtDb25uZWN0ZWQoKSB7XG5cdFx0XHR0aGlzLl9zZXRTdGF0ZShcImNvbm5lY3RlZFwiKTtcblx0XHRcdHRoaXMuX2ZsdXNoQnVmZmVyKCk7XG5cdFx0fVxuXHRcdG1hcmtEaXNjb25uZWN0ZWQoKSB7XG5cdFx0XHR0aGlzLl9zZXRTdGF0ZShcImRpc2Nvbm5lY3RlZFwiKTtcblx0XHR9XG5cdFx0X3NldFN0YXRlKHN0YXRlKSB7XG5cdFx0XHRpZiAodGhpcy5fc3RhdGUgIT09IHN0YXRlKSB7XG5cdFx0XHRcdHRoaXMuX3N0YXRlID0gc3RhdGU7XG5cdFx0XHRcdHRoaXMuX3N0YXRlQ2hhbmdlcy5uZXh0KHN0YXRlKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0X2ZsdXNoQnVmZmVyKCkge1xuXHRcdFx0Zm9yIChjb25zdCBtc2cgb2YgdGhpcy5fYnVmZmVyKSB0aGlzLl9vdXRib3VuZC5uZXh0KG1zZyk7XG5cdFx0XHR0aGlzLl9idWZmZXIgPSBbXTtcblx0XHR9XG5cdFx0X3NldHVwU3Vic2NyaXB0aW9ucygpIHtcblx0XHRcdHRoaXMuX3N1YnMucHVzaCh0aGlzLl9pbmJvdW5kLnN1YnNjcmliZSh7IG5leHQ6IChtc2cpID0+IHtcblx0XHRcdFx0aWYgKG1zZy50eXBlID09PSBcInNpZ25hbFwiICYmIG1zZy5wYXlsb2FkPy50eXBlID09PSBcImNvbm5lY3RcIikgdGhpcy5fY29ubmVjdGVkUGVlcnMuc2V0KG1zZy5zZW5kZXIsIHtcblx0XHRcdFx0XHRuYW1lOiBtc2cuc2VuZGVyLFxuXHRcdFx0XHRcdHN0YXRlOiBcImNvbm5lY3RlZFwiLFxuXHRcdFx0XHRcdGlzSG9zdDogZmFsc2Vcblx0XHRcdFx0fSk7XG5cdFx0XHR9IH0pKTtcblx0XHR9XG5cdFx0Z2V0IGlkKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2lkO1xuXHRcdH1cblx0XHRnZXQgbmFtZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9uYW1lO1xuXHRcdH1cblx0XHRnZXQgc3RhdGUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fc3RhdGU7XG5cdFx0fVxuXHRcdGdldCB0cmFuc3BvcnRUeXBlKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3RyYW5zcG9ydFR5cGU7XG5cdFx0fVxuXHRcdGdldCBzdGF0cygpIHtcblx0XHRcdHJldHVybiB7XG5cdFx0XHRcdC4uLnRoaXMuX3N0YXRzLFxuXHRcdFx0XHR1cHRpbWU6IHRoaXMuX3N0YXJ0VGltZSA/IERhdGUubm93KCkgLSB0aGlzLl9zdGFydFRpbWUgOiAwXG5cdFx0XHR9O1xuXHRcdH1cblx0XHRnZXQgc3RhdGVDaGFuZ2VzKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3N0YXRlQ2hhbmdlcztcblx0XHR9XG5cdFx0Z2V0IGNvbm5lY3RlZFBlZXJzKCkge1xuXHRcdFx0cmV0dXJuIFsuLi50aGlzLl9jb25uZWN0ZWRQZWVycy5rZXlzKCldO1xuXHRcdH1cblx0XHRnZXQgbWV0YSgpIHtcblx0XHRcdHJldHVybiB7XG5cdFx0XHRcdGlkOiB0aGlzLl9pZCxcblx0XHRcdFx0bmFtZTogdGhpcy5fbmFtZSxcblx0XHRcdFx0c3RhdGU6IHRoaXMuX3N0YXRlLFxuXHRcdFx0XHRpc0hvc3Q6IGZhbHNlLFxuXHRcdFx0XHRjb25uZWN0ZWRDaGFubmVsczogbmV3IFNldCh0aGlzLl9jb25uZWN0ZWRQZWVycy5rZXlzKCkpXG5cdFx0XHR9O1xuXHRcdH1cblx0fTtcblx0dmFyIENvbm5lY3Rpb25Qb29sID0gY2xhc3MgQ29ubmVjdGlvblBvb2wge1xuXHRcdF9jb25uZWN0aW9ucyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0c3RhdGljIF9pbnN0YW5jZSA9IG51bGw7XG5cdFx0c3RhdGljIGdldEluc3RhbmNlKCkge1xuXHRcdFx0aWYgKCFDb25uZWN0aW9uUG9vbC5faW5zdGFuY2UpIENvbm5lY3Rpb25Qb29sLl9pbnN0YW5jZSA9IG5ldyBDb25uZWN0aW9uUG9vbCgpO1xuXHRcdFx0cmV0dXJuIENvbm5lY3Rpb25Qb29sLl9pbnN0YW5jZTtcblx0XHR9XG5cdFx0Z2V0T3JDcmVhdGUobmFtZSwgdHJhbnNwb3J0VHlwZSA9IFwiaW50ZXJuYWxcIiwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRpZiAoIXRoaXMuX2Nvbm5lY3Rpb25zLmhhcyhuYW1lKSkgdGhpcy5fY29ubmVjdGlvbnMuc2V0KG5hbWUsIG5ldyBDaGFubmVsQ29ubmVjdGlvbihuYW1lLCB0cmFuc3BvcnRUeXBlLCBvcHRpb25zKSk7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvbnMuZ2V0KG5hbWUpO1xuXHRcdH1cblx0XHRnZXQobmFtZSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2Nvbm5lY3Rpb25zLmdldChuYW1lKTtcblx0XHR9XG5cdFx0aGFzKG5hbWUpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb25uZWN0aW9ucy5oYXMobmFtZSk7XG5cdFx0fVxuXHRcdGRlbGV0ZShuYW1lKSB7XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9ucy5nZXQobmFtZSk/LmNsb3NlKCk7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvbnMuZGVsZXRlKG5hbWUpO1xuXHRcdH1cblx0XHRjbGVhcigpIHtcblx0XHRcdHRoaXMuX2Nvbm5lY3Rpb25zLmZvckVhY2goKGMpID0+IGMuY2xvc2UoKSk7XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9ucy5jbGVhcigpO1xuXHRcdH1cblx0XHRnZXQgc2l6ZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb25uZWN0aW9ucy5zaXplO1xuXHRcdH1cblx0XHRnZXQgbmFtZXMoKSB7XG5cdFx0XHRyZXR1cm4gWy4uLnRoaXMuX2Nvbm5lY3Rpb25zLmtleXMoKV07XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBnZXRDb25uZWN0aW9uUG9vbCA9ICgpID0+IENvbm5lY3Rpb25Qb29sLmdldEluc3RhbmNlKCk7XG5cdGNvbnN0IGdldENvbm5lY3Rpb24gPSAobmFtZSwgdHJhbnNwb3J0VHlwZSwgb3B0aW9ucykgPT4gZ2V0Q29ubmVjdGlvblBvb2woKS5nZXRPckNyZWF0ZShuYW1lLCB0cmFuc3BvcnRUeXBlLCBvcHRpb25zKTtcblxuLy8gLi4vdW5pZm9ybS50cy9zcmMvbmV3ZXIvbmV4dC9zdG9yYWdlL1N0b3JhZ2UudHNcbi8qKlxuXHQqIEluZGV4ZWREQiBJbnRlZ3JhdGlvbiBmb3IgQ2hhbm5lbCBTeXN0ZW1cblx0KlxuXHQqIFByb3ZpZGVzIHBlcnNpc3RlbnQgc3RvcmFnZSBjYXBhYmlsaXRpZXMgZm9yIGNoYW5uZWwgY29tbXVuaWNhdGlvbjpcblx0KiAtIERlZmVyOiBRdWV1ZSBtZXNzYWdlcyBmb3IgbGF0ZXIgZGVsaXZlcnlcblx0KiAtIFBlbmRpbmc6IFRyYWNrIHBlbmRpbmcgb3BlcmF0aW9uc1xuXHQqIC0gTWFpbGJveC9JbmJveDogU3RvcmUgbWVzc2FnZXMgcGVyIGNoYW5uZWxcblx0KiAtIFRyYW5zYWN0aW9uczogQmF0Y2ggb3BlcmF0aW9ucyB3aXRoIHJvbGxiYWNrXG5cdCogLSBFeGNoYW5nZTogQ29vcmRpbmF0ZSBkYXRhIGJldHdlZW4gY29udGV4dHNcblx0Ki9cblx0Y29uc3QgREJfTkFNRSA9IFwidW5pZm9ybV9jaGFubmVsc1wiO1xuXHRjb25zdCBEQl9WRVJTSU9OID0gMTtcblx0Y29uc3QgU1RPUkVTID0ge1xuXHRcdE1FU1NBR0VTOiBcIm1lc3NhZ2VzXCIsXG5cdFx0TUFJTEJPWDogXCJtYWlsYm94XCIsXG5cdFx0UEVORElORzogXCJwZW5kaW5nXCIsXG5cdFx0RVhDSEFOR0U6IFwiZXhjaGFuZ2VcIixcblx0XHRUUkFOU0FDVElPTlM6IFwidHJhbnNhY3Rpb25zXCJcblx0fTtcblx0LyoqXG5cdCogSW5kZXhlZERCIG1hbmFnZXIgZm9yIGNoYW5uZWwgc3RvcmFnZVxuXHQqL1xuXHR2YXIgQ2hhbm5lbFN0b3JhZ2UgPSBjbGFzcyB7XG5cdFx0X2RiID0gbnVsbDtcblx0XHRfaXNPcGVuID0gZmFsc2U7XG5cdFx0X29wZW5Qcm9taXNlID0gbnVsbDtcblx0XHRfY2hhbm5lbE5hbWU7XG5cdFx0X21lc3NhZ2VVcGRhdGVzID0gbmV3IENoYW5uZWxTdWJqZWN0KCk7XG5cdFx0X2V4Y2hhbmdlVXBkYXRlcyA9IG5ldyBDaGFubmVsU3ViamVjdCgpO1xuXHRcdGNvbnN0cnVjdG9yKGNoYW5uZWxOYW1lKSB7XG5cdFx0XHR0aGlzLl9jaGFubmVsTmFtZSA9IGNoYW5uZWxOYW1lO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIE9wZW4gZGF0YWJhc2UgY29ubmVjdGlvblxuXHRcdCovXG5cdFx0YXN5bmMgb3BlbigpIHtcblx0XHRcdGlmICh0aGlzLl9kYiAmJiB0aGlzLl9pc09wZW4pIHJldHVybiB0aGlzLl9kYjtcblx0XHRcdGlmICh0aGlzLl9vcGVuUHJvbWlzZSkgcmV0dXJuIHRoaXMuX29wZW5Qcm9taXNlO1xuXHRcdFx0dGhpcy5fb3BlblByb21pc2UgPSBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHJlcXVlc3QgPSBpbmRleGVkREIub3BlbihEQl9OQU1FLCBEQl9WRVJTSU9OKTtcblx0XHRcdFx0cmVxdWVzdC5vbmVycm9yID0gKCkgPT4ge1xuXHRcdFx0XHRcdHRoaXMuX29wZW5Qcm9taXNlID0gbnVsbDtcblx0XHRcdFx0XHRyZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBvcGVuIEluZGV4ZWREQlwiKSk7XG5cdFx0XHRcdH07XG5cdFx0XHRcdHJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4ge1xuXHRcdFx0XHRcdHRoaXMuX2RiID0gcmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0dGhpcy5faXNPcGVuID0gdHJ1ZTtcblx0XHRcdFx0XHR0aGlzLl9vcGVuUHJvbWlzZSA9IG51bGw7XG5cdFx0XHRcdFx0cmVzb2x2ZSh0aGlzLl9kYik7XG5cdFx0XHRcdH07XG5cdFx0XHRcdHJlcXVlc3Qub251cGdyYWRlbmVlZGVkID0gKGV2ZW50KSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgZGIgPSBldmVudC50YXJnZXQucmVzdWx0O1xuXHRcdFx0XHRcdHRoaXMuX2NyZWF0ZVN0b3JlcyhkYik7XG5cdFx0XHRcdH07XG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiB0aGlzLl9vcGVuUHJvbWlzZTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDbG9zZSBkYXRhYmFzZSBjb25uZWN0aW9uXG5cdFx0Ki9cblx0XHRjbG9zZSgpIHtcblx0XHRcdGlmICh0aGlzLl9kYikge1xuXHRcdFx0XHR0aGlzLl9kYi5jbG9zZSgpO1xuXHRcdFx0XHR0aGlzLl9kYiA9IG51bGw7XG5cdFx0XHRcdHRoaXMuX2lzT3BlbiA9IGZhbHNlO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRfY3JlYXRlU3RvcmVzKGRiKSB7XG5cdFx0XHRpZiAoIWRiLm9iamVjdFN0b3JlTmFtZXMuY29udGFpbnMoU1RPUkVTLk1FU1NBR0VTKSkge1xuXHRcdFx0XHRjb25zdCBtZXNzYWdlc1N0b3JlID0gZGIuY3JlYXRlT2JqZWN0U3RvcmUoU1RPUkVTLk1FU1NBR0VTLCB7IGtleVBhdGg6IFwiaWRcIiB9KTtcblx0XHRcdFx0bWVzc2FnZXNTdG9yZS5jcmVhdGVJbmRleChcImNoYW5uZWxcIiwgXCJjaGFubmVsXCIsIHsgdW5pcXVlOiBmYWxzZSB9KTtcblx0XHRcdFx0bWVzc2FnZXNTdG9yZS5jcmVhdGVJbmRleChcInN0YXR1c1wiLCBcInN0YXR1c1wiLCB7IHVuaXF1ZTogZmFsc2UgfSk7XG5cdFx0XHRcdG1lc3NhZ2VzU3RvcmUuY3JlYXRlSW5kZXgoXCJyZWNpcGllbnRcIiwgXCJyZWNpcGllbnRcIiwgeyB1bmlxdWU6IGZhbHNlIH0pO1xuXHRcdFx0XHRtZXNzYWdlc1N0b3JlLmNyZWF0ZUluZGV4KFwiY3JlYXRlZEF0XCIsIFwiY3JlYXRlZEF0XCIsIHsgdW5pcXVlOiBmYWxzZSB9KTtcblx0XHRcdFx0bWVzc2FnZXNTdG9yZS5jcmVhdGVJbmRleChcImNoYW5uZWxfc3RhdHVzXCIsIFtcImNoYW5uZWxcIiwgXCJzdGF0dXNcIl0sIHsgdW5pcXVlOiBmYWxzZSB9KTtcblx0XHRcdH1cblx0XHRcdGlmICghZGIub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucyhTVE9SRVMuTUFJTEJPWCkpIHtcblx0XHRcdFx0Y29uc3QgbWFpbGJveFN0b3JlID0gZGIuY3JlYXRlT2JqZWN0U3RvcmUoU1RPUkVTLk1BSUxCT1gsIHsga2V5UGF0aDogXCJpZFwiIH0pO1xuXHRcdFx0XHRtYWlsYm94U3RvcmUuY3JlYXRlSW5kZXgoXCJjaGFubmVsXCIsIFwiY2hhbm5lbFwiLCB7IHVuaXF1ZTogZmFsc2UgfSk7XG5cdFx0XHRcdG1haWxib3hTdG9yZS5jcmVhdGVJbmRleChcInByaW9yaXR5XCIsIFwicHJpb3JpdHlcIiwgeyB1bmlxdWU6IGZhbHNlIH0pO1xuXHRcdFx0XHRtYWlsYm94U3RvcmUuY3JlYXRlSW5kZXgoXCJleHBpcmVzQXRcIiwgXCJleHBpcmVzQXRcIiwgeyB1bmlxdWU6IGZhbHNlIH0pO1xuXHRcdFx0fVxuXHRcdFx0aWYgKCFkYi5vYmplY3RTdG9yZU5hbWVzLmNvbnRhaW5zKFNUT1JFUy5QRU5ESU5HKSkge1xuXHRcdFx0XHRjb25zdCBwZW5kaW5nU3RvcmUgPSBkYi5jcmVhdGVPYmplY3RTdG9yZShTVE9SRVMuUEVORElORywgeyBrZXlQYXRoOiBcImlkXCIgfSk7XG5cdFx0XHRcdHBlbmRpbmdTdG9yZS5jcmVhdGVJbmRleChcImNoYW5uZWxcIiwgXCJjaGFubmVsXCIsIHsgdW5pcXVlOiBmYWxzZSB9KTtcblx0XHRcdFx0cGVuZGluZ1N0b3JlLmNyZWF0ZUluZGV4KFwiY3JlYXRlZEF0XCIsIFwiY3JlYXRlZEF0XCIsIHsgdW5pcXVlOiBmYWxzZSB9KTtcblx0XHRcdH1cblx0XHRcdGlmICghZGIub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucyhTVE9SRVMuRVhDSEFOR0UpKSB7XG5cdFx0XHRcdGNvbnN0IGV4Y2hhbmdlU3RvcmUgPSBkYi5jcmVhdGVPYmplY3RTdG9yZShTVE9SRVMuRVhDSEFOR0UsIHsga2V5UGF0aDogXCJpZFwiIH0pO1xuXHRcdFx0XHRleGNoYW5nZVN0b3JlLmNyZWF0ZUluZGV4KFwia2V5XCIsIFwia2V5XCIsIHsgdW5pcXVlOiB0cnVlIH0pO1xuXHRcdFx0XHRleGNoYW5nZVN0b3JlLmNyZWF0ZUluZGV4KFwib3duZXJcIiwgXCJvd25lclwiLCB7IHVuaXF1ZTogZmFsc2UgfSk7XG5cdFx0XHR9XG5cdFx0XHRpZiAoIWRiLm9iamVjdFN0b3JlTmFtZXMuY29udGFpbnMoU1RPUkVTLlRSQU5TQUNUSU9OUykpIGRiLmNyZWF0ZU9iamVjdFN0b3JlKFNUT1JFUy5UUkFOU0FDVElPTlMsIHsga2V5UGF0aDogXCJpZFwiIH0pLmNyZWF0ZUluZGV4KFwiY3JlYXRlZEF0XCIsIFwiY3JlYXRlZEF0XCIsIHsgdW5pcXVlOiBmYWxzZSB9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBEZWZlciBhIG1lc3NhZ2UgZm9yIGxhdGVyIGRlbGl2ZXJ5XG5cdFx0Ki9cblx0XHRhc3luYyBkZWZlcihtZXNzYWdlLCBvcHRpb25zID0ge30pIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRjb25zdCBzdG9yZWRNZXNzYWdlID0ge1xuXHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdGNoYW5uZWw6IG1lc3NhZ2UuY2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiBtZXNzYWdlLnNlbmRlciA/PyB0aGlzLl9jaGFubmVsTmFtZSxcblx0XHRcdFx0cmVjaXBpZW50OiBtZXNzYWdlLmNoYW5uZWwsXG5cdFx0XHRcdHR5cGU6IG1lc3NhZ2UudHlwZSxcblx0XHRcdFx0cGF5bG9hZDogbWVzc2FnZS5wYXlsb2FkLFxuXHRcdFx0XHRzdGF0dXM6IFwicGVuZGluZ1wiLFxuXHRcdFx0XHRwcmlvcml0eTogb3B0aW9ucy5wcmlvcml0eSA/PyAwLFxuXHRcdFx0XHRjcmVhdGVkQXQ6IERhdGUubm93KCksXG5cdFx0XHRcdHVwZGF0ZWRBdDogRGF0ZS5ub3coKSxcblx0XHRcdFx0ZXhwaXJlc0F0OiBvcHRpb25zLmV4cGlyZXNJbiA/IERhdGUubm93KCkgKyBvcHRpb25zLmV4cGlyZXNJbiA6IG51bGwsXG5cdFx0XHRcdHJldHJ5Q291bnQ6IDAsXG5cdFx0XHRcdG1heFJldHJpZXM6IG9wdGlvbnMubWF4UmV0cmllcyA/PyAzLFxuXHRcdFx0XHRtZXRhZGF0YTogb3B0aW9ucy5tZXRhZGF0YVxuXHRcdFx0fTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHR4ID0gZGIudHJhbnNhY3Rpb24oW1NUT1JFUy5NRVNTQUdFUywgU1RPUkVTLk1BSUxCT1hdLCBcInJlYWR3cml0ZVwiKTtcblx0XHRcdFx0Y29uc3QgbWVzc2FnZXNTdG9yZSA9IHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5NRVNTQUdFUyk7XG5cdFx0XHRcdGNvbnN0IG1haWxib3hTdG9yZSA9IHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5NQUlMQk9YKTtcblx0XHRcdFx0bWVzc2FnZXNTdG9yZS5hZGQoc3RvcmVkTWVzc2FnZSk7XG5cdFx0XHRcdG1haWxib3hTdG9yZS5hZGQoc3RvcmVkTWVzc2FnZSk7XG5cdFx0XHRcdHR4Lm9uY29tcGxldGUgPSAoKSA9PiB7XG5cdFx0XHRcdFx0dGhpcy5fbWVzc2FnZVVwZGF0ZXMubmV4dChzdG9yZWRNZXNzYWdlKTtcblx0XHRcdFx0XHRyZXNvbHZlKHN0b3JlZE1lc3NhZ2UuaWQpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHR0eC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gZGVmZXIgbWVzc2FnZVwiKSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgZGVmZXJyZWQgbWVzc2FnZXMgZm9yIGEgY2hhbm5lbFxuXHRcdCovXG5cdFx0YXN5bmMgZ2V0RGVmZXJyZWRNZXNzYWdlcyhjaGFubmVsLCBvcHRpb25zID0ge30pIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCBzdG9yZSA9IGRiLnRyYW5zYWN0aW9uKFNUT1JFUy5NRVNTQUdFUywgXCJyZWFkb25seVwiKS5vYmplY3RTdG9yZShTVE9SRVMuTUVTU0FHRVMpO1xuXHRcdFx0XHRjb25zdCBpbmRleCA9IG9wdGlvbnMuc3RhdHVzID8gc3RvcmUuaW5kZXgoXCJjaGFubmVsX3N0YXR1c1wiKSA6IHN0b3JlLmluZGV4KFwiY2hhbm5lbFwiKTtcblx0XHRcdFx0Y29uc3QgcXVlcnkgPSBvcHRpb25zLnN0YXR1cyA/IElEQktleVJhbmdlLm9ubHkoW2NoYW5uZWwsIG9wdGlvbnMuc3RhdHVzXSkgOiBJREJLZXlSYW5nZS5vbmx5KGNoYW5uZWwpO1xuXHRcdFx0XHRjb25zdCByZXF1ZXN0ID0gaW5kZXguZ2V0QWxsKHF1ZXJ5LCBvcHRpb25zLmxpbWl0KTtcblx0XHRcdFx0cmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0bGV0IHJlc3VsdHMgPSByZXF1ZXN0LnJlc3VsdDtcblx0XHRcdFx0XHRpZiAob3B0aW9ucy5vZmZzZXQpIHJlc3VsdHMgPSByZXN1bHRzLnNsaWNlKG9wdGlvbnMub2Zmc2V0KTtcblx0XHRcdFx0XHRyZXNvbHZlKHJlc3VsdHMpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHRyZXF1ZXN0Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBnZXQgZGVmZXJyZWQgbWVzc2FnZXNcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogUHJvY2VzcyBuZXh0IHBlbmRpbmcgbWVzc2FnZVxuXHRcdCovXG5cdFx0YXN5bmMgcHJvY2Vzc05leHRQZW5kaW5nKGNoYW5uZWwpIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCByZXF1ZXN0ID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLk1FU1NBR0VTLCBcInJlYWR3cml0ZVwiKS5vYmplY3RTdG9yZShTVE9SRVMuTUVTU0FHRVMpLmluZGV4KFwiY2hhbm5lbF9zdGF0dXNcIikub3BlbkN1cnNvcihJREJLZXlSYW5nZS5vbmx5KFtjaGFubmVsLCBcInBlbmRpbmdcIl0pKTtcblx0XHRcdFx0cmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgY3Vyc29yID0gcmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKGN1cnNvcikge1xuXHRcdFx0XHRcdFx0Y29uc3QgbWVzc2FnZSA9IGN1cnNvci52YWx1ZTtcblx0XHRcdFx0XHRcdG1lc3NhZ2Uuc3RhdHVzID0gXCJwcm9jZXNzaW5nXCI7XG5cdFx0XHRcdFx0XHRtZXNzYWdlLnVwZGF0ZWRBdCA9IERhdGUubm93KCk7XG5cdFx0XHRcdFx0XHRjdXJzb3IudXBkYXRlKG1lc3NhZ2UpO1xuXHRcdFx0XHRcdFx0dGhpcy5fbWVzc2FnZVVwZGF0ZXMubmV4dChtZXNzYWdlKTtcblx0XHRcdFx0XHRcdHJlc29sdmUobWVzc2FnZSk7XG5cdFx0XHRcdFx0fSBlbHNlIHJlc29sdmUobnVsbCk7XG5cdFx0XHRcdH07XG5cdFx0XHRcdHJlcXVlc3Qub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIHByb2Nlc3MgcGVuZGluZyBtZXNzYWdlXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIE1hcmsgbWVzc2FnZSBhcyBkZWxpdmVyZWRcblx0XHQqL1xuXHRcdGFzeW5jIG1hcmtEZWxpdmVyZWQobWVzc2FnZUlkKSB7XG5cdFx0XHRhd2FpdCB0aGlzLl91cGRhdGVNZXNzYWdlU3RhdHVzKG1lc3NhZ2VJZCwgXCJkZWxpdmVyZWRcIik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogTWFyayBtZXNzYWdlIGFzIGZhaWxlZCBhbmQgcmV0cnkgaWYgcG9zc2libGVcblx0XHQqL1xuXHRcdGFzeW5jIG1hcmtGYWlsZWQobWVzc2FnZUlkKSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3Qgc3RvcmUgPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuTUVTU0FHRVMsIFwicmVhZHdyaXRlXCIpLm9iamVjdFN0b3JlKFNUT1JFUy5NRVNTQUdFUyk7XG5cdFx0XHRcdGNvbnN0IHJlcXVlc3QgPSBzdG9yZS5nZXQobWVzc2FnZUlkKTtcblx0XHRcdFx0cmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgbWVzc2FnZSA9IHJlcXVlc3QucmVzdWx0O1xuXHRcdFx0XHRcdGlmICghbWVzc2FnZSkge1xuXHRcdFx0XHRcdFx0cmVzb2x2ZShmYWxzZSk7XG5cdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdG1lc3NhZ2UucmV0cnlDb3VudCsrO1xuXHRcdFx0XHRcdG1lc3NhZ2UudXBkYXRlZEF0ID0gRGF0ZS5ub3coKTtcblx0XHRcdFx0XHRpZiAobWVzc2FnZS5yZXRyeUNvdW50IDwgbWVzc2FnZS5tYXhSZXRyaWVzKSBtZXNzYWdlLnN0YXR1cyA9IFwicGVuZGluZ1wiO1xuXHRcdFx0XHRcdGVsc2UgbWVzc2FnZS5zdGF0dXMgPSBcImZhaWxlZFwiO1xuXHRcdFx0XHRcdHN0b3JlLnB1dChtZXNzYWdlKTtcblx0XHRcdFx0XHR0aGlzLl9tZXNzYWdlVXBkYXRlcy5uZXh0KG1lc3NhZ2UpO1xuXHRcdFx0XHRcdHJlc29sdmUobWVzc2FnZS5zdGF0dXMgPT09IFwicGVuZGluZ1wiKTtcblx0XHRcdFx0fTtcblx0XHRcdFx0cmVxdWVzdC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gbWFyayBtZXNzYWdlIGFzIGZhaWxlZFwiKSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0YXN5bmMgX3VwZGF0ZU1lc3NhZ2VTdGF0dXMobWVzc2FnZUlkLCBzdGF0dXMpIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCBzdG9yZSA9IGRiLnRyYW5zYWN0aW9uKFNUT1JFUy5NRVNTQUdFUywgXCJyZWFkd3JpdGVcIikub2JqZWN0U3RvcmUoU1RPUkVTLk1FU1NBR0VTKTtcblx0XHRcdFx0Y29uc3QgcmVxdWVzdCA9IHN0b3JlLmdldChtZXNzYWdlSWQpO1xuXHRcdFx0XHRyZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHRjb25zdCBtZXNzYWdlID0gcmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKG1lc3NhZ2UpIHtcblx0XHRcdFx0XHRcdG1lc3NhZ2Uuc3RhdHVzID0gc3RhdHVzO1xuXHRcdFx0XHRcdFx0bWVzc2FnZS51cGRhdGVkQXQgPSBEYXRlLm5vdygpO1xuXHRcdFx0XHRcdFx0c3RvcmUucHV0KG1lc3NhZ2UpO1xuXHRcdFx0XHRcdFx0dGhpcy5fbWVzc2FnZVVwZGF0ZXMubmV4dChtZXNzYWdlKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0cmVzb2x2ZSgpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHRyZXF1ZXN0Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byB1cGRhdGUgbWVzc2FnZSBzdGF0dXNcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IG1haWxib3ggZm9yIGEgY2hhbm5lbFxuXHRcdCovXG5cdFx0YXN5bmMgZ2V0TWFpbGJveChjaGFubmVsLCBvcHRpb25zID0ge30pIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCByZXF1ZXN0ID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLk1BSUxCT1gsIFwicmVhZG9ubHlcIikub2JqZWN0U3RvcmUoU1RPUkVTLk1BSUxCT1gpLmluZGV4KFwiY2hhbm5lbFwiKS5nZXRBbGwoSURCS2V5UmFuZ2Uub25seShjaGFubmVsKSwgb3B0aW9ucy5saW1pdCk7XG5cdFx0XHRcdHJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4ge1xuXHRcdFx0XHRcdGxldCByZXN1bHRzID0gcmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKG9wdGlvbnMuc29ydEJ5ID09PSBcInByaW9yaXR5XCIpIHJlc3VsdHMuc29ydCgoYSwgYikgPT4gYi5wcmlvcml0eSAtIGEucHJpb3JpdHkpO1xuXHRcdFx0XHRcdGVsc2UgcmVzdWx0cy5zb3J0KChhLCBiKSA9PiBiLmNyZWF0ZWRBdCAtIGEuY3JlYXRlZEF0KTtcblx0XHRcdFx0XHRyZXNvbHZlKHJlc3VsdHMpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHRyZXF1ZXN0Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBnZXQgbWFpbGJveFwiKSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgbWFpbGJveCBzdGF0aXN0aWNzXG5cdFx0Ki9cblx0XHRhc3luYyBnZXRNYWlsYm94U3RhdHMoY2hhbm5lbCkge1xuXHRcdFx0Y29uc3QgbWVzc2FnZXMgPSBhd2FpdCB0aGlzLmdldERlZmVycmVkTWVzc2FnZXMoY2hhbm5lbCk7XG5cdFx0XHRjb25zdCBzdGF0cyA9IHtcblx0XHRcdFx0dG90YWw6IG1lc3NhZ2VzLmxlbmd0aCxcblx0XHRcdFx0cGVuZGluZzogMCxcblx0XHRcdFx0cHJvY2Vzc2luZzogMCxcblx0XHRcdFx0ZGVsaXZlcmVkOiAwLFxuXHRcdFx0XHRmYWlsZWQ6IDAsXG5cdFx0XHRcdGV4cGlyZWQ6IDBcblx0XHRcdH07XG5cdFx0XHRjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuXHRcdFx0Zm9yIChjb25zdCBtc2cgb2YgbWVzc2FnZXMpIGlmIChtc2cuZXhwaXJlc0F0ICYmIG1zZy5leHBpcmVzQXQgPCBub3cpIHN0YXRzLmV4cGlyZWQrKztcblx0XHRcdGVsc2Ugc3RhdHNbbXNnLnN0YXR1c10rKztcblx0XHRcdHJldHVybiBzdGF0cztcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDbGVhciBtYWlsYm94IGZvciBhIGNoYW5uZWxcblx0XHQqL1xuXHRcdGFzeW5jIGNsZWFyTWFpbGJveChjaGFubmVsKSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdHggPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuTUFJTEJPWCwgXCJyZWFkd3JpdGVcIik7XG5cdFx0XHRcdGNvbnN0IGluZGV4ID0gdHgub2JqZWN0U3RvcmUoU1RPUkVTLk1BSUxCT1gpLmluZGV4KFwiY2hhbm5lbFwiKTtcblx0XHRcdFx0bGV0IGRlbGV0ZWRDb3VudCA9IDA7XG5cdFx0XHRcdGNvbnN0IHJlcXVlc3QgPSBpbmRleC5vcGVuQ3Vyc29yKElEQktleVJhbmdlLm9ubHkoY2hhbm5lbCkpO1xuXHRcdFx0XHRyZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHRjb25zdCBjdXJzb3IgPSByZXF1ZXN0LnJlc3VsdDtcblx0XHRcdFx0XHRpZiAoY3Vyc29yKSB7XG5cdFx0XHRcdFx0XHRjdXJzb3IuZGVsZXRlKCk7XG5cdFx0XHRcdFx0XHRkZWxldGVkQ291bnQrKztcblx0XHRcdFx0XHRcdGN1cnNvci5jb250aW51ZSgpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fTtcblx0XHRcdFx0dHgub25jb21wbGV0ZSA9ICgpID0+IHJlc29sdmUoZGVsZXRlZENvdW50KTtcblx0XHRcdFx0dHgub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIGNsZWFyIG1haWxib3hcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogUmVnaXN0ZXIgYSBwZW5kaW5nIG9wZXJhdGlvblxuXHRcdCovXG5cdFx0YXN5bmMgcmVnaXN0ZXJQZW5kaW5nKG9wZXJhdGlvbikge1xuXHRcdFx0Y29uc3QgZGIgPSBhd2FpdCB0aGlzLm9wZW4oKTtcblx0XHRcdGNvbnN0IHBlbmRpbmcgPSB7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0Y2hhbm5lbDogdGhpcy5fY2hhbm5lbE5hbWUsXG5cdFx0XHRcdHR5cGU6IG9wZXJhdGlvbi50eXBlLFxuXHRcdFx0XHRkYXRhOiBvcGVyYXRpb24uZGF0YSxcblx0XHRcdFx0bWV0YWRhdGE6IG9wZXJhdGlvbi5tZXRhZGF0YSxcblx0XHRcdFx0Y3JlYXRlZEF0OiBEYXRlLm5vdygpLFxuXHRcdFx0XHRzdGF0dXM6IFwicGVuZGluZ1wiXG5cdFx0XHR9O1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdHggPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuUEVORElORywgXCJyZWFkd3JpdGVcIik7XG5cdFx0XHRcdHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5QRU5ESU5HKS5hZGQocGVuZGluZyk7XG5cdFx0XHRcdHR4Lm9uY29tcGxldGUgPSAoKSA9PiByZXNvbHZlKHBlbmRpbmcuaWQpO1xuXHRcdFx0XHR0eC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gcmVnaXN0ZXIgcGVuZGluZyBvcGVyYXRpb25cIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IGFsbCBwZW5kaW5nIG9wZXJhdGlvbnMgZm9yIGNoYW5uZWxcblx0XHQqL1xuXHRcdGFzeW5jIGdldFBlbmRpbmdPcGVyYXRpb25zKCkge1xuXHRcdFx0Y29uc3QgZGIgPSBhd2FpdCB0aGlzLm9wZW4oKTtcblx0XHRcdHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG5cdFx0XHRcdGNvbnN0IHJlcXVlc3QgPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuUEVORElORywgXCJyZWFkb25seVwiKS5vYmplY3RTdG9yZShTVE9SRVMuUEVORElORykuaW5kZXgoXCJjaGFubmVsXCIpLmdldEFsbChJREJLZXlSYW5nZS5vbmx5KHRoaXMuX2NoYW5uZWxOYW1lKSk7XG5cdFx0XHRcdHJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4gcmVzb2x2ZShyZXF1ZXN0LnJlc3VsdCk7XG5cdFx0XHRcdHJlcXVlc3Qub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIGdldCBwZW5kaW5nIG9wZXJhdGlvbnNcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ29tcGxldGUgYSBwZW5kaW5nIG9wZXJhdGlvblxuXHRcdCovXG5cdFx0YXN5bmMgY29tcGxldGVQZW5kaW5nKG9wZXJhdGlvbklkKSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdHggPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuUEVORElORywgXCJyZWFkd3JpdGVcIik7XG5cdFx0XHRcdHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5QRU5ESU5HKS5kZWxldGUob3BlcmF0aW9uSWQpO1xuXHRcdFx0XHR0eC5vbmNvbXBsZXRlID0gKCkgPT4gcmVzb2x2ZSgpO1xuXHRcdFx0XHR0eC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gY29tcGxldGUgcGVuZGluZyBvcGVyYXRpb25cIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQXdhaXQgYSBwZW5kaW5nIG9wZXJhdGlvbiAocG9sbCB1bnRpbCBjb21wbGV0ZSBvciB0aW1lb3V0KVxuXHRcdCovXG5cdFx0YXN5bmMgYXdhaXRQZW5kaW5nKG9wZXJhdGlvbklkLCBvcHRpb25zID0ge30pIHtcblx0XHRcdGNvbnN0IHRpbWVvdXQgPSBvcHRpb25zLnRpbWVvdXQgPz8gM2U0O1xuXHRcdFx0Y29uc3QgcG9sbEludGVydmFsID0gb3B0aW9ucy5wb2xsSW50ZXJ2YWwgPz8gMTAwO1xuXHRcdFx0Y29uc3Qgc3RhcnRUaW1lID0gRGF0ZS5ub3coKTtcblx0XHRcdHdoaWxlIChEYXRlLm5vdygpIC0gc3RhcnRUaW1lIDwgdGltZW91dCkge1xuXHRcdFx0XHRjb25zdCBwZW5kaW5nID0gYXdhaXQgdGhpcy5fZ2V0UGVuZGluZ0J5SWQob3BlcmF0aW9uSWQpO1xuXHRcdFx0XHRpZiAoIXBlbmRpbmcpIHJldHVybiBudWxsO1xuXHRcdFx0XHRpZiAocGVuZGluZy5zdGF0dXMgPT09IFwiY29tcGxldGVkXCIpIHtcblx0XHRcdFx0XHRhd2FpdCB0aGlzLmNvbXBsZXRlUGVuZGluZyhvcGVyYXRpb25JZCk7XG5cdFx0XHRcdFx0cmV0dXJuIHBlbmRpbmcucmVzdWx0O1xuXHRcdFx0XHR9XG5cdFx0XHRcdGF3YWl0IG5ldyBQcm9taXNlKChyKSA9PiBzZXRUaW1lb3V0KHIsIHBvbGxJbnRlcnZhbCkpO1xuXHRcdFx0fVxuXHRcdFx0dGhyb3cgbmV3IEVycm9yKGBQZW5kaW5nIG9wZXJhdGlvbiAke29wZXJhdGlvbklkfSB0aW1lZCBvdXRgKTtcblx0XHR9XG5cdFx0YXN5bmMgX2dldFBlbmRpbmdCeUlkKGlkKSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgcmVxdWVzdCA9IGRiLnRyYW5zYWN0aW9uKFNUT1JFUy5QRU5ESU5HLCBcInJlYWRvbmx5XCIpLm9iamVjdFN0b3JlKFNUT1JFUy5QRU5ESU5HKS5nZXQoaWQpO1xuXHRcdFx0XHRyZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHJlc29sdmUocmVxdWVzdC5yZXN1bHQgPz8gbnVsbCk7XG5cdFx0XHRcdHJlcXVlc3Qub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIGdldCBwZW5kaW5nIG9wZXJhdGlvblwiKSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBQdXQgZGF0YSBpbiBleGNoYW5nZSAoc2hhcmVkIHN0b3JhZ2UpXG5cdFx0Ki9cblx0XHRhc3luYyBleGNoYW5nZVB1dChrZXksIHZhbHVlLCBvcHRpb25zID0ge30pIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRjb25zdCByZWNvcmQgPSB7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0a2V5LFxuXHRcdFx0XHR2YWx1ZSxcblx0XHRcdFx0b3duZXI6IHRoaXMuX2NoYW5uZWxOYW1lLFxuXHRcdFx0XHRzaGFyZWRXaXRoOiBvcHRpb25zLnNoYXJlZFdpdGggPz8gW1wiKlwiXSxcblx0XHRcdFx0dmVyc2lvbjogMSxcblx0XHRcdFx0Y3JlYXRlZEF0OiBEYXRlLm5vdygpLFxuXHRcdFx0XHR1cGRhdGVkQXQ6IERhdGUubm93KClcblx0XHRcdH07XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCB0eCA9IGRiLnRyYW5zYWN0aW9uKFNUT1JFUy5FWENIQU5HRSwgXCJyZWFkd3JpdGVcIik7XG5cdFx0XHRcdGNvbnN0IHN0b3JlID0gdHgub2JqZWN0U3RvcmUoU1RPUkVTLkVYQ0hBTkdFKTtcblx0XHRcdFx0Y29uc3QgZ2V0UmVxdWVzdCA9IHN0b3JlLmluZGV4KFwia2V5XCIpLmdldChrZXkpO1xuXHRcdFx0XHRnZXRSZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHRjb25zdCBleGlzdGluZyA9IGdldFJlcXVlc3QucmVzdWx0O1xuXHRcdFx0XHRcdGlmIChleGlzdGluZykge1xuXHRcdFx0XHRcdFx0cmVjb3JkLmlkID0gZXhpc3RpbmcuaWQ7XG5cdFx0XHRcdFx0XHRyZWNvcmQudmVyc2lvbiA9IGV4aXN0aW5nLnZlcnNpb24gKyAxO1xuXHRcdFx0XHRcdFx0cmVjb3JkLmNyZWF0ZWRBdCA9IGV4aXN0aW5nLmNyZWF0ZWRBdDtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0c3RvcmUucHV0KHJlY29yZCk7XG5cdFx0XHRcdH07XG5cdFx0XHRcdHR4Lm9uY29tcGxldGUgPSAoKSA9PiB7XG5cdFx0XHRcdFx0dGhpcy5fZXhjaGFuZ2VVcGRhdGVzLm5leHQocmVjb3JkKTtcblx0XHRcdFx0XHRyZXNvbHZlKHJlY29yZC5pZCk7XG5cdFx0XHRcdH07XG5cdFx0XHRcdHR4Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBwdXQgZXhjaGFuZ2UgZGF0YVwiKSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgZGF0YSBmcm9tIGV4Y2hhbmdlXG5cdFx0Ki9cblx0XHRhc3luYyBleGNoYW5nZUdldChrZXkpIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCByZXF1ZXN0ID0gZGIudHJhbnNhY3Rpb24oU1RPUkVTLkVYQ0hBTkdFLCBcInJlYWRvbmx5XCIpLm9iamVjdFN0b3JlKFNUT1JFUy5FWENIQU5HRSkuaW5kZXgoXCJrZXlcIikuZ2V0KGtleSk7XG5cdFx0XHRcdHJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IHJlY29yZCA9IHJlcXVlc3QucmVzdWx0O1xuXHRcdFx0XHRcdGlmICghcmVjb3JkKSB7XG5cdFx0XHRcdFx0XHRyZXNvbHZlKG51bGwpO1xuXHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRpZiAoIXRoaXMuX2NhbkFjY2Vzc0V4Y2hhbmdlKHJlY29yZCkpIHtcblx0XHRcdFx0XHRcdHJlc29sdmUobnVsbCk7XG5cdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHJlc29sdmUocmVjb3JkLnZhbHVlKTtcblx0XHRcdFx0fTtcblx0XHRcdFx0cmVxdWVzdC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJGYWlsZWQgdG8gZ2V0IGV4Y2hhbmdlIGRhdGFcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogRGVsZXRlIGRhdGEgZnJvbSBleGNoYW5nZVxuXHRcdCovXG5cdFx0YXN5bmMgZXhjaGFuZ2VEZWxldGUoa2V5KSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdHggPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuRVhDSEFOR0UsIFwicmVhZHdyaXRlXCIpO1xuXHRcdFx0XHRjb25zdCBzdG9yZSA9IHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5FWENIQU5HRSk7XG5cdFx0XHRcdGNvbnN0IGdldFJlcXVlc3QgPSBzdG9yZS5pbmRleChcImtleVwiKS5nZXQoa2V5KTtcblx0XHRcdFx0Z2V0UmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgcmVjb3JkID0gZ2V0UmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKCFyZWNvcmQpIHtcblx0XHRcdFx0XHRcdHJlc29sdmUoZmFsc2UpO1xuXHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRpZiAocmVjb3JkLm93bmVyICE9PSB0aGlzLl9jaGFubmVsTmFtZSkge1xuXHRcdFx0XHRcdFx0cmVzb2x2ZShmYWxzZSk7XG5cdFx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHN0b3JlLmRlbGV0ZShyZWNvcmQuaWQpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHR0eC5vbmNvbXBsZXRlID0gKCkgPT4gcmVzb2x2ZSh0cnVlKTtcblx0XHRcdFx0dHgub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIGRlbGV0ZSBleGNoYW5nZSBkYXRhXCIpKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEFjcXVpcmUgbG9jayBvbiBleGNoYW5nZSBrZXlcblx0XHQqL1xuXHRcdGFzeW5jIGV4Y2hhbmdlTG9jayhrZXksIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0Y29uc3QgZGIgPSBhd2FpdCB0aGlzLm9wZW4oKTtcblx0XHRcdGNvbnN0IHRpbWVvdXQgPSBvcHRpb25zLnRpbWVvdXQgPz8gM2U0O1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdHggPSBkYi50cmFuc2FjdGlvbihTVE9SRVMuRVhDSEFOR0UsIFwicmVhZHdyaXRlXCIpO1xuXHRcdFx0XHRjb25zdCBzdG9yZSA9IHR4Lm9iamVjdFN0b3JlKFNUT1JFUy5FWENIQU5HRSk7XG5cdFx0XHRcdGNvbnN0IHJlcXVlc3QgPSBzdG9yZS5pbmRleChcImtleVwiKS5nZXQoa2V5KTtcblx0XHRcdFx0cmVxdWVzdC5vbnN1Y2Nlc3MgPSAoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3QgcmVjb3JkID0gcmVxdWVzdC5yZXN1bHQ7XG5cdFx0XHRcdFx0aWYgKCFyZWNvcmQpIHtcblx0XHRcdFx0XHRcdHJlc29sdmUoZmFsc2UpO1xuXHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRpZiAocmVjb3JkLmxvY2sgJiYgcmVjb3JkLmxvY2suaG9sZGVyICE9PSB0aGlzLl9jaGFubmVsTmFtZSkge1xuXHRcdFx0XHRcdFx0aWYgKHJlY29yZC5sb2NrLmV4cGlyZXNBdCA+IERhdGUubm93KCkpIHtcblx0XHRcdFx0XHRcdFx0cmVzb2x2ZShmYWxzZSk7XG5cdFx0XHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0cmVjb3JkLmxvY2sgPSB7XG5cdFx0XHRcdFx0XHRob2xkZXI6IHRoaXMuX2NoYW5uZWxOYW1lLFxuXHRcdFx0XHRcdFx0YWNxdWlyZWRBdDogRGF0ZS5ub3coKSxcblx0XHRcdFx0XHRcdGV4cGlyZXNBdDogRGF0ZS5ub3coKSArIHRpbWVvdXRcblx0XHRcdFx0XHR9O1xuXHRcdFx0XHRcdHJlY29yZC51cGRhdGVkQXQgPSBEYXRlLm5vdygpO1xuXHRcdFx0XHRcdHN0b3JlLnB1dChyZWNvcmQpO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHR0eC5vbmNvbXBsZXRlID0gKCkgPT4gcmVzb2x2ZSh0cnVlKTtcblx0XHRcdFx0dHgub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIGFjcXVpcmUgbG9ja1wiKSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBSZWxlYXNlIGxvY2sgb24gZXhjaGFuZ2Uga2V5XG5cdFx0Ki9cblx0XHRhc3luYyBleGNoYW5nZVVubG9jayhrZXkpIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCB0eCA9IGRiLnRyYW5zYWN0aW9uKFNUT1JFUy5FWENIQU5HRSwgXCJyZWFkd3JpdGVcIik7XG5cdFx0XHRcdGNvbnN0IHN0b3JlID0gdHgub2JqZWN0U3RvcmUoU1RPUkVTLkVYQ0hBTkdFKTtcblx0XHRcdFx0Y29uc3QgcmVxdWVzdCA9IHN0b3JlLmluZGV4KFwia2V5XCIpLmdldChrZXkpO1xuXHRcdFx0XHRyZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHRjb25zdCByZWNvcmQgPSByZXF1ZXN0LnJlc3VsdDtcblx0XHRcdFx0XHRpZiAocmVjb3JkICYmIHJlY29yZC5sb2NrPy5ob2xkZXIgPT09IHRoaXMuX2NoYW5uZWxOYW1lKSB7XG5cdFx0XHRcdFx0XHRkZWxldGUgcmVjb3JkLmxvY2s7XG5cdFx0XHRcdFx0XHRyZWNvcmQudXBkYXRlZEF0ID0gRGF0ZS5ub3coKTtcblx0XHRcdFx0XHRcdHN0b3JlLnB1dChyZWNvcmQpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fTtcblx0XHRcdFx0dHgub25jb21wbGV0ZSA9ICgpID0+IHJlc29sdmUoKTtcblx0XHRcdFx0dHgub25lcnJvciA9ICgpID0+IHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiRmFpbGVkIHRvIHJlbGVhc2UgbG9ja1wiKSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0X2NhbkFjY2Vzc0V4Y2hhbmdlKHJlY29yZCkge1xuXHRcdFx0aWYgKHJlY29yZC5vd25lciA9PT0gdGhpcy5fY2hhbm5lbE5hbWUpIHJldHVybiB0cnVlO1xuXHRcdFx0aWYgKHJlY29yZC5zaGFyZWRXaXRoLmluY2x1ZGVzKFwiKlwiKSkgcmV0dXJuIHRydWU7XG5cdFx0XHRyZXR1cm4gcmVjb3JkLnNoYXJlZFdpdGguaW5jbHVkZXModGhpcy5fY2hhbm5lbE5hbWUpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEJlZ2luIGEgdHJhbnNhY3Rpb24gZm9yIGJhdGNoIG9wZXJhdGlvbnNcblx0XHQqL1xuXHRcdGFzeW5jIGJlZ2luVHJhbnNhY3Rpb24oKSB7XG5cdFx0XHRyZXR1cm4gbmV3IENoYW5uZWxUcmFuc2FjdGlvbih0aGlzKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBFeGVjdXRlIG9wZXJhdGlvbnMgaW4gdHJhbnNhY3Rpb25cblx0XHQqL1xuXHRcdGFzeW5jIGV4ZWN1dGVUcmFuc2FjdGlvbihvcGVyYXRpb25zKSB7XG5cdFx0XHRjb25zdCBkYiA9IGF3YWl0IHRoaXMub3BlbigpO1xuXHRcdFx0Y29uc3Qgc3RvcmVOYW1lcyA9IG5ldyBTZXQob3BlcmF0aW9ucy5tYXAoKG9wKSA9PiBvcC5zdG9yZSkpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdHggPSBkYi50cmFuc2FjdGlvbihBcnJheS5mcm9tKHN0b3JlTmFtZXMpLCBcInJlYWR3cml0ZVwiKTtcblx0XHRcdFx0Zm9yIChjb25zdCBvcCBvZiBvcGVyYXRpb25zKSB7XG5cdFx0XHRcdFx0Y29uc3Qgc3RvcmUgPSB0eC5vYmplY3RTdG9yZShvcC5zdG9yZSk7XG5cdFx0XHRcdFx0c3dpdGNoIChvcC50eXBlKSB7XG5cdFx0XHRcdFx0XHRjYXNlIFwicHV0XCI6XG5cdFx0XHRcdFx0XHRcdGlmIChvcC52YWx1ZSAhPT0gdm9pZCAwKSBzdG9yZS5wdXQob3AudmFsdWUpO1xuXHRcdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRcdGNhc2UgXCJkZWxldGVcIjpcblx0XHRcdFx0XHRcdFx0aWYgKG9wLmtleSAhPT0gdm9pZCAwKSBzdG9yZS5kZWxldGUob3Aua2V5KTtcblx0XHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0XHRjYXNlIFwidXBkYXRlXCI6IGlmIChvcC5rZXkgIT09IHZvaWQgMCkge1xuXHRcdFx0XHRcdFx0XHRjb25zdCBnZXRSZXEgPSBzdG9yZS5nZXQob3Aua2V5KTtcblx0XHRcdFx0XHRcdFx0Z2V0UmVxLm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHRcdFx0XHRpZiAoZ2V0UmVxLnJlc3VsdCAmJiBvcC52YWx1ZSkgc3RvcmUucHV0KHtcblx0XHRcdFx0XHRcdFx0XHRcdC4uLmdldFJlcS5yZXN1bHQsXG5cdFx0XHRcdFx0XHRcdFx0XHQuLi5vcC52YWx1ZVxuXHRcdFx0XHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdFx0XHR9O1xuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHR0eC5vbmNvbXBsZXRlID0gKCkgPT4gcmVzb2x2ZSgpO1xuXHRcdFx0XHR0eC5vbmVycm9yID0gKCkgPT4gcmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoXCJUcmFuc2FjdGlvbiBmYWlsZWRcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogU3Vic2NyaWJlIHRvIG1lc3NhZ2UgdXBkYXRlc1xuXHRcdCovXG5cdFx0b25NZXNzYWdlVXBkYXRlKGhhbmRsZXIpIHtcblx0XHRcdHJldHVybiB0aGlzLl9tZXNzYWdlVXBkYXRlcy5zdWJzY3JpYmUoeyBuZXh0OiBoYW5kbGVyIH0pO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFN1YnNjcmliZSB0byBleGNoYW5nZSB1cGRhdGVzXG5cdFx0Ki9cblx0XHRvbkV4Y2hhbmdlVXBkYXRlKGhhbmRsZXIpIHtcblx0XHRcdHJldHVybiB0aGlzLl9leGNoYW5nZVVwZGF0ZXMuc3Vic2NyaWJlKHsgbmV4dDogaGFuZGxlciB9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDbGVhbiB1cCBleHBpcmVkIG1lc3NhZ2VzXG5cdFx0Ki9cblx0XHRhc3luYyBjbGVhbnVwRXhwaXJlZCgpIHtcblx0XHRcdGNvbnN0IGRiID0gYXdhaXQgdGhpcy5vcGVuKCk7XG5cdFx0XHRjb25zdCBub3cgPSBEYXRlLm5vdygpO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdHggPSBkYi50cmFuc2FjdGlvbihbU1RPUkVTLk1FU1NBR0VTLCBTVE9SRVMuTUFJTEJPWF0sIFwicmVhZHdyaXRlXCIpO1xuXHRcdFx0XHRjb25zdCBtZXNzYWdlc1N0b3JlID0gdHgub2JqZWN0U3RvcmUoU1RPUkVTLk1FU1NBR0VTKTtcblx0XHRcdFx0Y29uc3QgbWFpbGJveFN0b3JlID0gdHgub2JqZWN0U3RvcmUoU1RPUkVTLk1BSUxCT1gpO1xuXHRcdFx0XHRsZXQgZGVsZXRlZENvdW50ID0gMDtcblx0XHRcdFx0Y29uc3QgbXNnUmVxdWVzdCA9IG1lc3NhZ2VzU3RvcmUub3BlbkN1cnNvcigpO1xuXHRcdFx0XHRtc2dSZXF1ZXN0Lm9uc3VjY2VzcyA9ICgpID0+IHtcblx0XHRcdFx0XHRjb25zdCBjdXJzb3IgPSBtc2dSZXF1ZXN0LnJlc3VsdDtcblx0XHRcdFx0XHRpZiAoY3Vyc29yKSB7XG5cdFx0XHRcdFx0XHRjb25zdCBtc2cgPSBjdXJzb3IudmFsdWU7XG5cdFx0XHRcdFx0XHRpZiAobXNnLmV4cGlyZXNBdCAmJiBtc2cuZXhwaXJlc0F0IDwgbm93KSB7XG5cdFx0XHRcdFx0XHRcdGN1cnNvci5kZWxldGUoKTtcblx0XHRcdFx0XHRcdFx0ZGVsZXRlZENvdW50Kys7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRjdXJzb3IuY29udGludWUoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH07XG5cdFx0XHRcdGNvbnN0IG1haWxSZXF1ZXN0ID0gbWFpbGJveFN0b3JlLm9wZW5DdXJzb3IoKTtcblx0XHRcdFx0bWFpbFJlcXVlc3Qub25zdWNjZXNzID0gKCkgPT4ge1xuXHRcdFx0XHRcdGNvbnN0IGN1cnNvciA9IG1haWxSZXF1ZXN0LnJlc3VsdDtcblx0XHRcdFx0XHRpZiAoY3Vyc29yKSB7XG5cdFx0XHRcdFx0XHRjb25zdCBtc2cgPSBjdXJzb3IudmFsdWU7XG5cdFx0XHRcdFx0XHRpZiAobXNnLmV4cGlyZXNBdCAmJiBtc2cuZXhwaXJlc0F0IDwgbm93KSB7XG5cdFx0XHRcdFx0XHRcdGN1cnNvci5kZWxldGUoKTtcblx0XHRcdFx0XHRcdFx0ZGVsZXRlZENvdW50Kys7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRjdXJzb3IuY29udGludWUoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH07XG5cdFx0XHRcdHR4Lm9uY29tcGxldGUgPSAoKSA9PiByZXNvbHZlKGRlbGV0ZWRDb3VudCk7XG5cdFx0XHRcdHR4Lm9uZXJyb3IgPSAoKSA9PiByZWplY3QoLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIkZhaWxlZCB0byBjbGVhbnVwIGV4cGlyZWRcIikpO1xuXHRcdFx0fSk7XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBIZWxwZXIgY2xhc3MgZm9yIGJhdGNoIG9wZXJhdGlvbnMgd2l0aCByb2xsYmFjayBzdXBwb3J0XG5cdCovXG5cdHZhciBDaGFubmVsVHJhbnNhY3Rpb24gPSBjbGFzcyB7XG5cdFx0X3N0b3JhZ2U7XG5cdFx0X29wZXJhdGlvbnMgPSBbXTtcblx0XHRfaXNDb21taXR0ZWQgPSBmYWxzZTtcblx0XHRfaXNSb2xsZWRCYWNrID0gZmFsc2U7XG5cdFx0Y29uc3RydWN0b3IoX3N0b3JhZ2UpIHtcblx0XHRcdHRoaXMuX3N0b3JhZ2UgPSBfc3RvcmFnZTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBBZGQgcHV0IG9wZXJhdGlvblxuXHRcdCovXG5cdFx0cHV0KHN0b3JlLCB2YWx1ZSkge1xuXHRcdFx0dGhpcy5fY2hlY2tTdGF0ZSgpO1xuXHRcdFx0dGhpcy5fb3BlcmF0aW9ucy5wdXNoKHtcblx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHR0eXBlOiBcInB1dFwiLFxuXHRcdFx0XHRzdG9yZSxcblx0XHRcdFx0dmFsdWUsXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gdGhpcztcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBBZGQgZGVsZXRlIG9wZXJhdGlvblxuXHRcdCovXG5cdFx0ZGVsZXRlKHN0b3JlLCBrZXkpIHtcblx0XHRcdHRoaXMuX2NoZWNrU3RhdGUoKTtcblx0XHRcdHRoaXMuX29wZXJhdGlvbnMucHVzaCh7XG5cdFx0XHRcdGlkOiBVVUlEdjQoKSxcblx0XHRcdFx0dHlwZTogXCJkZWxldGVcIixcblx0XHRcdFx0c3RvcmUsXG5cdFx0XHRcdGtleSxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiB0aGlzO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEFkZCB1cGRhdGUgb3BlcmF0aW9uXG5cdFx0Ki9cblx0XHR1cGRhdGUoc3RvcmUsIGtleSwgdXBkYXRlcykge1xuXHRcdFx0dGhpcy5fY2hlY2tTdGF0ZSgpO1xuXHRcdFx0dGhpcy5fb3BlcmF0aW9ucy5wdXNoKHtcblx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHR0eXBlOiBcInVwZGF0ZVwiLFxuXHRcdFx0XHRzdG9yZSxcblx0XHRcdFx0a2V5LFxuXHRcdFx0XHR2YWx1ZTogdXBkYXRlcyxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiB0aGlzO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENvbW1pdCB0cmFuc2FjdGlvblxuXHRcdCovXG5cdFx0YXN5bmMgY29tbWl0KCkge1xuXHRcdFx0dGhpcy5fY2hlY2tTdGF0ZSgpO1xuXHRcdFx0aWYgKHRoaXMuX29wZXJhdGlvbnMubGVuZ3RoID09PSAwKSB7XG5cdFx0XHRcdHRoaXMuX2lzQ29tbWl0dGVkID0gdHJ1ZTtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0YXdhaXQgdGhpcy5fc3RvcmFnZS5leGVjdXRlVHJhbnNhY3Rpb24odGhpcy5fb3BlcmF0aW9ucyk7XG5cdFx0XHR0aGlzLl9pc0NvbW1pdHRlZCA9IHRydWU7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogUm9sbGJhY2sgdHJhbnNhY3Rpb24gKGp1c3QgY2xlYXIgb3BlcmF0aW9ucywgZG9uJ3QgZXhlY3V0ZSlcblx0XHQqL1xuXHRcdHJvbGxiYWNrKCkge1xuXHRcdFx0dGhpcy5fb3BlcmF0aW9ucyA9IFtdO1xuXHRcdFx0dGhpcy5faXNSb2xsZWRCYWNrID0gdHJ1ZTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgb3BlcmF0aW9uIGNvdW50XG5cdFx0Ki9cblx0XHRnZXQgb3BlcmF0aW9uQ291bnQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fb3BlcmF0aW9ucy5sZW5ndGg7XG5cdFx0fVxuXHRcdF9jaGVja1N0YXRlKCkge1xuXHRcdFx0aWYgKHRoaXMuX2lzQ29tbWl0dGVkKSB0aHJvdyBuZXcgRXJyb3IoXCJUcmFuc2FjdGlvbiBhbHJlYWR5IGNvbW1pdHRlZFwiKTtcblx0XHRcdGlmICh0aGlzLl9pc1JvbGxlZEJhY2spIHRocm93IG5ldyBFcnJvcihcIlRyYW5zYWN0aW9uIGFscmVhZHkgcm9sbGVkIGJhY2tcIik7XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBfc3RvcmFnZUluc3RhbmNlcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdC8qKlxuXHQqIEdldCBzdG9yYWdlIGluc3RhbmNlIGZvciBjaGFubmVsXG5cdCovXG5cdGZ1bmN0aW9uIGdldENoYW5uZWxTdG9yYWdlKGNoYW5uZWxOYW1lKSB7XG5cdFx0aWYgKCFfc3RvcmFnZUluc3RhbmNlcy5oYXMoY2hhbm5lbE5hbWUpKSBfc3RvcmFnZUluc3RhbmNlcy5zZXQoY2hhbm5lbE5hbWUsIG5ldyBDaGFubmVsU3RvcmFnZShjaGFubmVsTmFtZSkpO1xuXHRcdHJldHVybiBfc3RvcmFnZUluc3RhbmNlcy5nZXQoY2hhbm5lbE5hbWUpO1xuXHR9XG5cbi8vIC4uL3VuaWZvcm0udHMvc3JjL25ld2VyL25leHQvY2hhbm5lbC9DaGFubmVsQ29udGV4dC50c1xuLyoqXG5cdCogQ2hhbm5lbCBDb250ZXh0IC0gTXVsdGktQ2hhbm5lbCBTdXBwb3J0XG5cdCpcblx0KiBQcm92aWRlcyBhIHdheSB0byBjcmVhdGUgbXVsdGlwbGUgaW5kZXBlbmRlbnQgY2hhbm5lbCBlbmRwb2ludHMvcG9ydHNcblx0KiBpbiB0aGUgc2FtZSBjb250ZXh0LiBTdWl0YWJsZSBmb3I6XG5cdCogLSBMYXp5LWxvYWRlZCBjb21wb25lbnRzXG5cdCogLSBNdWx0aXBsZSBET00gY29tcG9uZW50cyB3aXRoIGlzb2xhdGVkIGNvbW11bmljYXRpb25cblx0KiAtIE1pY3JvLWZyb250ZW5kIGFyY2hpdGVjdHVyZXNcblx0KiAtIENvbXBvbmVudC1sZXZlbCBjaGFubmVsIGlzb2xhdGlvblxuXHQqXG5cdCogdk5leHQgYXJjaGl0ZWN0dXJlIG5vdGU6XG5cdCogLSBDaGFubmVsQ29udGV4dCBjb21wb3NlcyBVbmlmaWVkQ2hhbm5lbCBpbnN0YW5jZXMgcGVyIGVuZHBvaW50LlxuXHQqIC0gVW5pZmllZENoYW5uZWwgaXMgdGhlIGNhbm9uaWNhbCB0cmFuc3BvcnQvaW52b2NhdGlvbiBydW50aW1lIGVuZ2luZS5cblx0Ki9cblx0Y29uc3Qgd29ya2VyQmFzZSA9IGdldFdvcmtlclJlc29sdmVCYXNlVXJsKCk7XG5cdGNvbnN0IHdvcmtlckNvZGUgPSB3b3JrZXJCYXNlLmxlbmd0aCA+IDAgPyBuZXcgVVJMKFwiLi4vdHJhbnNwb3J0L1dvcmtlci50c1wiLCB3b3JrZXJCYXNlKSA6IFwiXCI7XG5cdHZhciBSZW1vdGVDaGFubmVsSGVscGVyID0gY2xhc3Mge1xuXHRcdF9jaGFubmVsO1xuXHRcdF9jb250ZXh0O1xuXHRcdF9vcHRpb25zO1xuXHRcdF9jb25uZWN0aW9uO1xuXHRcdF9zdG9yYWdlO1xuXHRcdGNvbnN0cnVjdG9yKF9jaGFubmVsLCBfY29udGV4dCwgX29wdGlvbnMgPSB7fSkge1xuXHRcdFx0dGhpcy5fY2hhbm5lbCA9IF9jaGFubmVsO1xuXHRcdFx0dGhpcy5fY29udGV4dCA9IF9jb250ZXh0O1xuXHRcdFx0dGhpcy5fb3B0aW9ucyA9IF9vcHRpb25zO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvbiA9IGdldENvbm5lY3Rpb24oX2NoYW5uZWwpO1xuXHRcdFx0dGhpcy5fc3RvcmFnZSA9IGdldENoYW5uZWxTdG9yYWdlKF9jaGFubmVsKTtcblx0XHR9XG5cdFx0YXN5bmMgcmVxdWVzdChwYXRoLCBhY3Rpb24sIGFyZ3MsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0bGV0IG5vcm1hbGl6ZWRQYXRoID0gdHlwZW9mIHBhdGggPT09IFwic3RyaW5nXCIgPyBbcGF0aF0gOiBwYXRoO1xuXHRcdFx0bGV0IG5vcm1hbGl6ZWRBY3Rpb24gPSBhY3Rpb247XG5cdFx0XHRsZXQgbm9ybWFsaXplZEFyZ3MgPSBhcmdzO1xuXHRcdFx0aWYgKEFycmF5LmlzQXJyYXkoYWN0aW9uKSAmJiBpc1JlZmxlY3RBY3Rpb24ocGF0aCkpIHtcblx0XHRcdFx0b3B0aW9ucyA9IGFyZ3M7XG5cdFx0XHRcdG5vcm1hbGl6ZWRBcmdzID0gYWN0aW9uO1xuXHRcdFx0XHRub3JtYWxpemVkQWN0aW9uID0gcGF0aDtcblx0XHRcdFx0bm9ybWFsaXplZFBhdGggPSBbXTtcblx0XHRcdH1cblx0XHRcdHJldHVybiB0aGlzLl9jb250ZXh0LmdldEhvc3QoKT8ucmVxdWVzdChub3JtYWxpemVkUGF0aCwgbm9ybWFsaXplZEFjdGlvbiwgbm9ybWFsaXplZEFyZ3MsIG9wdGlvbnMsIHRoaXMuX2NoYW5uZWwpO1xuXHRcdH1cblx0XHRhc3luYyBkb0ltcG9ydE1vZHVsZSh1cmwsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0cmV0dXJuIHRoaXMucmVxdWVzdChbXSwgV1JlZmxlY3RBY3Rpb24uSU1QT1JULCBbdXJsXSwgb3B0aW9ucyk7XG5cdFx0fVxuXHRcdGFzeW5jIGRlZmVyTWVzc2FnZShwYXlsb2FkLCBvcHRpb25zID0ge30pIHtcblx0XHRcdHJldHVybiB0aGlzLl9zdG9yYWdlLmRlZmVyKHtcblx0XHRcdFx0Y2hhbm5lbDogdGhpcy5fY2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyOiB0aGlzLl9jb250ZXh0Lmhvc3ROYW1lLFxuXHRcdFx0XHR0eXBlOiBcInJlcXVlc3RcIixcblx0XHRcdFx0cGF5bG9hZFxuXHRcdFx0fSwgb3B0aW9ucyk7XG5cdFx0fVxuXHRcdGFzeW5jIGdldFBlbmRpbmdNZXNzYWdlcygpIHtcblx0XHRcdHJldHVybiB0aGlzLl9zdG9yYWdlLmdldERlZmVycmVkTWVzc2FnZXModGhpcy5fY2hhbm5lbCwgeyBzdGF0dXM6IFwicGVuZGluZ1wiIH0pO1xuXHRcdH1cblx0XHRnZXQgY29ubmVjdGlvbigpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb25uZWN0aW9uO1xuXHRcdH1cblx0XHRnZXQgY2hhbm5lbE5hbWUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbDtcblx0XHR9XG5cdFx0Z2V0IGNvbnRleHQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29udGV4dDtcblx0XHR9XG5cdH07XG5cdHZhciBDaGFubmVsSGFuZGxlciA9IGNsYXNzIHtcblx0XHRfY2hhbm5lbDtcblx0XHRfY29udGV4dDtcblx0XHRfb3B0aW9ucztcblx0XHRfY29ubmVjdGlvbjtcblx0XHRfdW5pZmllZDtcblx0XHRnZXQgX2ZvclJlc29sdmVzKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3VuaWZpZWQuX19nZXRQcml2YXRlKFwiX3BlbmRpbmdcIik7XG5cdFx0fVxuXHRcdGdldCBfc3Vic2NyaXB0aW9ucygpIHtcblx0XHRcdHJldHVybiB0aGlzLl91bmlmaWVkLl9fZ2V0UHJpdmF0ZShcIl9zdWJzY3JpcHRpb25zXCIpO1xuXHRcdH1cblx0XHRnZXQgX2Jyb2FkY2FzdHMoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fdW5pZmllZC5fX2dldFByaXZhdGUoXCJfdHJhbnNwb3J0c1wiKTtcblx0XHR9XG5cdFx0Y29uc3RydWN0b3IoX2NoYW5uZWwsIF9jb250ZXh0LCBfb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHR0aGlzLl9jaGFubmVsID0gX2NoYW5uZWw7XG5cdFx0XHR0aGlzLl9jb250ZXh0ID0gX2NvbnRleHQ7XG5cdFx0XHR0aGlzLl9vcHRpb25zID0gX29wdGlvbnM7XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9uID0gZ2V0Q29ubmVjdGlvblBvb2woKS5nZXRPckNyZWF0ZShfY2hhbm5lbCwgXCJpbnRlcm5hbFwiLCBfb3B0aW9ucyk7XG5cdFx0XHR0aGlzLl91bmlmaWVkID0gbmV3IFVuaWZpZWRDaGFubmVsKHtcblx0XHRcdFx0bmFtZTogX2NoYW5uZWwsXG5cdFx0XHRcdGF1dG9MaXN0ZW46IGZhbHNlLFxuXHRcdFx0XHR0aW1lb3V0OiBfb3B0aW9ucz8udGltZW91dFxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdGNyZWF0ZVJlbW90ZUNoYW5uZWwoY2hhbm5lbCwgb3B0aW9ucyA9IHt9LCBicm9hZGNhc3QpIHtcblx0XHRcdGNvbnN0IHRyYW5zcG9ydCA9IG5vcm1hbGl6ZVRyYW5zcG9ydEJpbmRpbmcoYnJvYWRjYXN0ID8/IHRoaXMuX2NvbnRleHQuJGNyZWF0ZU9yVXNlRXhpc3RpbmdSZW1vdGUoY2hhbm5lbCwgb3B0aW9ucywgYnJvYWRjYXN0ID8/IG51bGwpPy5tZXNzYWdlQ2hhbm5lbD8ucG9ydDEpO1xuXHRcdFx0Y29uc3QgdHJhbnNwb3J0VHlwZSA9IGdldER5bmFtaWNUcmFuc3BvcnRUeXBlKHRyYW5zcG9ydD8udGFyZ2V0ID8/IHRyYW5zcG9ydCk7XG5cdFx0XHR0aGlzLl91bmlmaWVkLmxpc3Rlbih0cmFuc3BvcnQ/LnRhcmdldCwgeyB0YXJnZXRDaGFubmVsOiBjaGFubmVsIH0pO1xuXHRcdFx0aWYgKHRyYW5zcG9ydCkge1xuXHRcdFx0XHR0aGlzLl9icm9hZGNhc3RzPy5zZXQ/LihjaGFubmVsLCB0cmFuc3BvcnQpO1xuXHRcdFx0XHRpZiAoISh0cmFuc3BvcnRUeXBlID09PSBcInNlbGZcIiAmJiB0eXBlb2YgcG9zdE1lc3NhZ2UgPT09IFwidW5kZWZpbmVkXCIpKSB0aGlzLl91bmlmaWVkLmNvbm5lY3QodHJhbnNwb3J0LCB7IHRhcmdldENoYW5uZWw6IGNoYW5uZWwgfSk7XG5cdFx0XHRcdHRoaXMuX2NvbnRleHQuJHJlZ2lzdGVyQ29ubmVjdGlvbih7XG5cdFx0XHRcdFx0bG9jYWxDaGFubmVsOiB0aGlzLl9jaGFubmVsLFxuXHRcdFx0XHRcdHJlbW90ZUNoYW5uZWw6IGNoYW5uZWwsXG5cdFx0XHRcdFx0c2VuZGVyOiB0aGlzLl9jaGFubmVsLFxuXHRcdFx0XHRcdGRpcmVjdGlvbjogXCJvdXRnb2luZ1wiLFxuXHRcdFx0XHRcdHRyYW5zcG9ydFR5cGVcblx0XHRcdFx0fSk7XG5cdFx0XHRcdHRoaXMubm90aWZ5Q2hhbm5lbChjaGFubmVsLCB7XG5cdFx0XHRcdFx0Y29udGV4dElkOiB0aGlzLl9jb250ZXh0LmlkLFxuXHRcdFx0XHRcdGNvbnRleHROYW1lOiB0aGlzLl9jb250ZXh0Lmhvc3ROYW1lXG5cdFx0XHRcdH0sIFwiY29ubmVjdFwiKTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBuZXcgUmVtb3RlQ2hhbm5lbEhlbHBlcihjaGFubmVsLCB0aGlzLl9jb250ZXh0LCBvcHRpb25zKTtcblx0XHR9XG5cdFx0Z2V0Q2hhbm5lbCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jaGFubmVsO1xuXHRcdH1cblx0XHRnZXQgY29ubmVjdGlvbigpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb25uZWN0aW9uO1xuXHRcdH1cblx0XHRyZXF1ZXN0KHBhdGgsIGFjdGlvbiwgYXJncywgb3B0aW9ucyA9IHt9LCB0b0NoYW5uZWwgPSBcIndvcmtlclwiKSB7XG5cdFx0XHRsZXQgbm9ybWFsaXplZFBhdGggPSB0eXBlb2YgcGF0aCA9PT0gXCJzdHJpbmdcIiA/IFtwYXRoXSA6IHBhdGg7XG5cdFx0XHRsZXQgbm9ybWFsaXplZEFyZ3MgPSBhcmdzO1xuXHRcdFx0aWYgKEFycmF5LmlzQXJyYXkoYWN0aW9uKSAmJiBpc1JlZmxlY3RBY3Rpb24ocGF0aCkpIHtcblx0XHRcdFx0dG9DaGFubmVsID0gb3B0aW9ucztcblx0XHRcdFx0b3B0aW9ucyA9IGFyZ3M7XG5cdFx0XHRcdG5vcm1hbGl6ZWRBcmdzID0gYWN0aW9uO1xuXHRcdFx0XHRhY3Rpb24gPSBwYXRoO1xuXHRcdFx0XHRub3JtYWxpemVkUGF0aCA9IFtdO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIHRoaXMuX3VuaWZpZWQuaW52b2tlKHRvQ2hhbm5lbCwgYWN0aW9uLCBub3JtYWxpemVkUGF0aCA/PyBbXSwgQXJyYXkuaXNBcnJheShub3JtYWxpemVkQXJncykgPyBub3JtYWxpemVkQXJncyA6IFtub3JtYWxpemVkQXJnc10pO1xuXHRcdH1cblx0XHRyZXNvbHZlUmVzcG9uc2UocmVxSWQsIHJlc3VsdCkge1xuXHRcdFx0dGhpcy5fZm9yUmVzb2x2ZXMuZ2V0KHJlcUlkKT8ucmVzb2x2ZT8uKHJlc3VsdCk7XG5cdFx0XHRjb25zdCBwcm9taXNlID0gdGhpcy5fZm9yUmVzb2x2ZXMuZ2V0KHJlcUlkKT8ucHJvbWlzZTtcblx0XHRcdHRoaXMuX2ZvclJlc29sdmVzLmRlbGV0ZShyZXFJZCk7XG5cdFx0XHRyZXR1cm4gcHJvbWlzZTtcblx0XHR9XG5cdFx0YXN5bmMgaGFuZGxlQW5kUmVzcG9uc2UocmVxdWVzdCwgcmVxSWQsIHJlc3BvbnNlRm4pIHt9XG5cdFx0bm90aWZ5Q2hhbm5lbCh0YXJnZXRDaGFubmVsLCBwYXlsb2FkID0ge30sIHR5cGUgPSBcIm5vdGlmeVwiKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fdW5pZmllZC5ub3RpZnkodGFyZ2V0Q2hhbm5lbCwge1xuXHRcdFx0XHQuLi5wYXlsb2FkLFxuXHRcdFx0XHRmcm9tOiB0aGlzLl9jaGFubmVsLFxuXHRcdFx0XHR0bzogdGFyZ2V0Q2hhbm5lbFxuXHRcdFx0fSwgdHlwZSk7XG5cdFx0fVxuXHRcdGdldENvbm5lY3RlZENoYW5uZWxzKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3VuaWZpZWQuY29ubmVjdGVkQ2hhbm5lbHM7XG5cdFx0fVxuXHRcdGNsb3NlKCkge1xuXHRcdFx0dGhpcy5fc3Vic2NyaXB0aW9ucy5mb3JFYWNoKChzKSA9PiBzLnVuc3Vic2NyaWJlKCkpO1xuXHRcdFx0dGhpcy5fZm9yUmVzb2x2ZXMuY2xlYXIoKTtcblx0XHRcdHRoaXMuX2Jyb2FkY2FzdHM/LnZhbHVlcz8uKCk/LmZvckVhY2goKHRyYW5zcG9ydCkgPT4gdHJhbnNwb3J0LmNsb3NlPy4oKSk7XG5cdFx0XHR0aGlzLl9icm9hZGNhc3RzPy5jbGVhcj8uKCk7XG5cdFx0XHR0aGlzLl91bmlmaWVkLmNsb3NlKCk7XG5cdFx0fVxuXHRcdGdldCB1bmlmaWVkKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3VuaWZpZWQ7XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBDaGFubmVsIENvbnRleHQgLSBNYW5hZ2VzIG11bHRpcGxlIGNoYW5uZWxzIGluIGEgc2luZ2xlIGNvbnRleHRcblx0KlxuXHQqIFVzZSB0aGlzIHdoZW4geW91IG5lZWQgbXVsdGlwbGUgaW5kZXBlbmRlbnQgY2hhbm5lbHMgaW4gdGhlIHNhbWVcblx0KiBKYXZhU2NyaXB0IGNvbnRleHQgKHNhbWUgd2luZG93LCBpZnJhbWUsIHdvcmtlciwgZXRjLilcblx0KlxuXHQqIFN1cHBvcnRzOlxuXHQqIC0gQ3JlYXRpbmcgbXVsdGlwbGUgY2hhbm5lbHMgYXQgb25jZSBvciBkZWZlcnJlZFxuXHQqIC0gRHluYW1pYyB0cmFuc3BvcnQgYWRkaXRpb24gKHdvcmtlcnMsIHBvcnRzLCBzb2NrZXRzLCBldGMuKVxuXHQqIC0gR2xvYmFsIHNlbGYvZ2xvYmFsVGhpcyBhcyBkZWZhdWx0IHRhcmdldFxuXHQqL1xuXHR2YXIgQ2hhbm5lbENvbnRleHQgPSBjbGFzcyB7XG5cdFx0X29wdGlvbnM7XG5cdFx0X2lkID0gVVVJRHY0KCk7XG5cdFx0X2hvc3ROYW1lO1xuXHRcdF9ob3N0ID0gbnVsbDtcblx0XHRfZW5kcG9pbnRzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRfdW5pZmllZEJ5Q2hhbm5lbCA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X3VuaWZpZWRDb25uZWN0aW9uU3VicyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X3JlbW90ZUNoYW5uZWxzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRfZGVmZXJyZWRDaGFubmVscyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0X2Nvbm5lY3Rpb25FdmVudHMgPSBuZXcgQ2hhbm5lbFN1YmplY3QoeyBidWZmZXJTaXplOiAyMDAgfSk7XG5cdFx0X2Nvbm5lY3Rpb25SZWdpc3RyeSA9IG5ldyBDb25uZWN0aW9uUmVnaXN0cnkoKCkgPT4gVVVJRHY0KCksIChldmVudCkgPT4gdGhpcy5fZW1pdENvbm5lY3Rpb25FdmVudChldmVudCkpO1xuXHRcdF9jbG9zZWQgPSBmYWxzZTtcblx0XHRfZ2xvYmFsU2VsZiA9IG51bGw7XG5cdFx0Y29uc3RydWN0b3IoX29wdGlvbnMgPSB7fSkge1xuXHRcdFx0dGhpcy5fb3B0aW9ucyA9IF9vcHRpb25zO1xuXHRcdFx0dGhpcy5faG9zdE5hbWUgPSBfb3B0aW9ucy5uYW1lID8/IGBjdHgtJHt0aGlzLl9pZC5zbGljZSgwLCA4KX1gO1xuXHRcdFx0aWYgKF9vcHRpb25zLnVzZUdsb2JhbFNlbGYgIT09IGZhbHNlKSB0aGlzLl9nbG9iYWxTZWxmID0gdHlwZW9mIGdsb2JhbFRoaXMgIT09IFwidW5kZWZpbmVkXCIgPyBnbG9iYWxUaGlzIDogdHlwZW9mIHNlbGYgIT09IFwidW5kZWZpbmVkXCIgPyBzZWxmIDogbnVsbDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBJbml0aWFsaXplL2dldCB0aGUgaG9zdCBjaGFubmVsIGZvciB0aGlzIGNvbnRleHRcblx0XHQqL1xuXHRcdGluaXRIb3N0KG5hbWUpIHtcblx0XHRcdGlmICh0aGlzLl9ob3N0ICYmICFuYW1lKSByZXR1cm4gdGhpcy5faG9zdDtcblx0XHRcdGNvbnN0IGhvc3ROYW1lID0gbmFtZSA/PyB0aGlzLl9ob3N0TmFtZTtcblx0XHRcdHRoaXMuX2hvc3ROYW1lID0gaG9zdE5hbWU7XG5cdFx0XHRpZiAodGhpcy5fZW5kcG9pbnRzLmhhcyhob3N0TmFtZSkpIHtcblx0XHRcdFx0dGhpcy5faG9zdCA9IHRoaXMuX2VuZHBvaW50cy5nZXQoaG9zdE5hbWUpLmhhbmRsZXI7XG5cdFx0XHRcdHJldHVybiB0aGlzLl9ob3N0O1xuXHRcdFx0fVxuXHRcdFx0dGhpcy5faG9zdCA9IG5ldyBDaGFubmVsSGFuZGxlcihob3N0TmFtZSwgdGhpcywgdGhpcy5fb3B0aW9ucy5kZWZhdWx0T3B0aW9ucyk7XG5cdFx0XHRjb25zdCBlbmRwb2ludCA9IHtcblx0XHRcdFx0bmFtZTogaG9zdE5hbWUsXG5cdFx0XHRcdGhhbmRsZXI6IHRoaXMuX2hvc3QsXG5cdFx0XHRcdGNvbm5lY3Rpb246IHRoaXMuX2hvc3QuY29ubmVjdGlvbixcblx0XHRcdFx0c3Vic2NyaXB0aW9uczogW10sXG5cdFx0XHRcdHJlYWR5OiBQcm9taXNlLnJlc29sdmUobnVsbCksXG5cdFx0XHRcdHVuaWZpZWQ6IHRoaXMuX2hvc3QudW5pZmllZFxuXHRcdFx0fTtcblx0XHRcdHRoaXMuX2VuZHBvaW50cy5zZXQoaG9zdE5hbWUsIGVuZHBvaW50KTtcblx0XHRcdHRoaXMuX3JlZ2lzdGVyVW5pZmllZENoYW5uZWwoaG9zdE5hbWUsIHRoaXMuX2hvc3QudW5pZmllZCk7XG5cdFx0XHRyZXR1cm4gdGhpcy5faG9zdDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgdGhlIGhvc3QgY2hhbm5lbFxuXHRcdCovXG5cdFx0Z2V0SG9zdCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9ob3N0ID8/IHRoaXMuaW5pdEhvc3QoKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgaG9zdCBuYW1lXG5cdFx0Ki9cblx0XHRnZXQgaG9zdE5hbWUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faG9zdE5hbWU7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IGNvbnRleHQgSURcblx0XHQqL1xuXHRcdGdldCBpZCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9pZDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBPYnNlcnZhYmxlOiBjb25uZWN0aW9uIGV2ZW50cyBpbiB0aGlzIGNvbnRleHRcblx0XHQqL1xuXHRcdGdldCBvbkNvbm5lY3Rpb24oKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvbkV2ZW50cztcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBTdWJzY3JpYmUgdG8gY29ubmVjdGlvbiBldmVudHNcblx0XHQqL1xuXHRcdHN1YnNjcmliZUNvbm5lY3Rpb25zKGhhbmRsZXIpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb25uZWN0aW9uRXZlbnRzLnN1YnNjcmliZShoYW5kbGVyKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBOb3RpZnkgYWxsIGN1cnJlbnRseSBrbm93biBhY3RpdmUgY29ubmVjdGlvbnMuXG5cdFx0KiBVc2VmdWwgZm9yIHNlcnZpY2Ugd29ya2VyIC8gY3Jvc3MtdGFiIGhhbmRzaGFrZXMuXG5cdFx0Ki9cblx0XHRub3RpZnlDb25uZWN0aW9ucyhwYXlsb2FkID0ge30sIHF1ZXJ5ID0ge30pIHtcblx0XHRcdGxldCBzZW50ID0gMDtcblx0XHRcdGZvciAoY29uc3QgZW5kcG9pbnQgb2YgdGhpcy5fZW5kcG9pbnRzLnZhbHVlcygpKSB7XG5cdFx0XHRcdGNvbnN0IGNvbm5lY3RlZFRhcmdldHMgPSBlbmRwb2ludC5oYW5kbGVyLmdldENvbm5lY3RlZENoYW5uZWxzKCk7XG5cdFx0XHRcdGZvciAoY29uc3QgcmVtb3RlQ2hhbm5lbCBvZiBjb25uZWN0ZWRUYXJnZXRzKSB7XG5cdFx0XHRcdFx0aWYgKHF1ZXJ5LmxvY2FsQ2hhbm5lbCAmJiBxdWVyeS5sb2NhbENoYW5uZWwgIT09IGVuZHBvaW50Lm5hbWUpIGNvbnRpbnVlO1xuXHRcdFx0XHRcdGlmIChxdWVyeS5yZW1vdGVDaGFubmVsICYmIHF1ZXJ5LnJlbW90ZUNoYW5uZWwgIT09IHJlbW90ZUNoYW5uZWwpIGNvbnRpbnVlO1xuXHRcdFx0XHRcdGNvbnN0IGV4aXN0aW5nID0gdGhpcy5xdWVyeUNvbm5lY3Rpb25zKHtcblx0XHRcdFx0XHRcdGxvY2FsQ2hhbm5lbDogZW5kcG9pbnQubmFtZSxcblx0XHRcdFx0XHRcdHJlbW90ZUNoYW5uZWwsXG5cdFx0XHRcdFx0XHRzdGF0dXM6IFwiYWN0aXZlXCJcblx0XHRcdFx0XHR9KVswXTtcblx0XHRcdFx0XHRpZiAocXVlcnkuc2VuZGVyICYmIGV4aXN0aW5nPy5zZW5kZXIgIT09IHF1ZXJ5LnNlbmRlcikgY29udGludWU7XG5cdFx0XHRcdFx0aWYgKHF1ZXJ5LnRyYW5zcG9ydFR5cGUgJiYgZXhpc3Rpbmc/LnRyYW5zcG9ydFR5cGUgIT09IHF1ZXJ5LnRyYW5zcG9ydFR5cGUpIGNvbnRpbnVlO1xuXHRcdFx0XHRcdGlmIChxdWVyeS5jaGFubmVsICYmIHF1ZXJ5LmNoYW5uZWwgIT09IGVuZHBvaW50Lm5hbWUgJiYgcXVlcnkuY2hhbm5lbCAhPT0gcmVtb3RlQ2hhbm5lbCkgY29udGludWU7XG5cdFx0XHRcdFx0aWYgKGVuZHBvaW50LmhhbmRsZXIubm90aWZ5Q2hhbm5lbChyZW1vdGVDaGFubmVsLCBwYXlsb2FkLCBcIm5vdGlmeVwiKSkgc2VudCsrO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gc2VudDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBRdWVyeSB0cmFja2VkIGNvbm5lY3Rpb25zIHdpdGggZmlsdGVyc1xuXHRcdCovXG5cdFx0cXVlcnlDb25uZWN0aW9ucyhxdWVyeSA9IHt9KSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LnF1ZXJ5KHF1ZXJ5KS5tYXAoKGNvbm5lY3Rpb24pID0+ICh7XG5cdFx0XHRcdC4uLmNvbm5lY3Rpb24sXG5cdFx0XHRcdGNvbnRleHRJZDogdGhpcy5faWRcblx0XHRcdH0pKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDcmVhdGUgYSBuZXcgY2hhbm5lbCBlbmRwb2ludCBpbiB0aGlzIGNvbnRleHRcblx0XHQqXG5cdFx0KiBAcGFyYW0gbmFtZSAtIENoYW5uZWwgbmFtZVxuXHRcdCogQHBhcmFtIG9wdGlvbnMgLSBDb25uZWN0aW9uIG9wdGlvbnNcblx0XHQqIEByZXR1cm5zIENoYW5uZWxFbmRwb2ludCB3aXRoIGhhbmRsZXIgYW5kIGNvbm5lY3Rpb25cblx0XHQqL1xuXHRcdGNyZWF0ZUNoYW5uZWwobmFtZSwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRpZiAodGhpcy5fZW5kcG9pbnRzLmhhcyhuYW1lKSkgcmV0dXJuIHRoaXMuX2VuZHBvaW50cy5nZXQobmFtZSk7XG5cdFx0XHRjb25zdCBoYW5kbGVyID0gbmV3IENoYW5uZWxIYW5kbGVyKG5hbWUsIHRoaXMsIHtcblx0XHRcdFx0Li4udGhpcy5fb3B0aW9ucy5kZWZhdWx0T3B0aW9ucyxcblx0XHRcdFx0Li4ub3B0aW9uc1xuXHRcdFx0fSk7XG5cdFx0XHRjb25zdCBlbmRwb2ludCA9IHtcblx0XHRcdFx0bmFtZSxcblx0XHRcdFx0aGFuZGxlcixcblx0XHRcdFx0Y29ubmVjdGlvbjogaGFuZGxlci5jb25uZWN0aW9uLFxuXHRcdFx0XHRzdWJzY3JpcHRpb25zOiBbXSxcblx0XHRcdFx0cmVhZHk6IFByb21pc2UucmVzb2x2ZShudWxsKSxcblx0XHRcdFx0dW5pZmllZDogaGFuZGxlci51bmlmaWVkXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fZW5kcG9pbnRzLnNldChuYW1lLCBlbmRwb2ludCk7XG5cdFx0XHR0aGlzLl9yZWdpc3RlclVuaWZpZWRDaGFubmVsKG5hbWUsIGhhbmRsZXIudW5pZmllZCk7XG5cdFx0XHRyZXR1cm4gZW5kcG9pbnQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ3JlYXRlIG11bHRpcGxlIGNoYW5uZWwgZW5kcG9pbnRzIGF0IG9uY2Vcblx0XHQqXG5cdFx0KiBAcGFyYW0gbmFtZXMgLSBBcnJheSBvZiBjaGFubmVsIG5hbWVzXG5cdFx0KiBAcGFyYW0gb3B0aW9ucyAtIFNoYXJlZCBjb25uZWN0aW9uIG9wdGlvbnNcblx0XHQqIEByZXR1cm5zIE1hcCBvZiBjaGFubmVsIG5hbWVzIHRvIGVuZHBvaW50c1xuXHRcdCovXG5cdFx0Y3JlYXRlQ2hhbm5lbHMobmFtZXMsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0Y29uc3QgcmVzdWx0ID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRcdGZvciAoY29uc3QgbmFtZSBvZiBuYW1lcykgcmVzdWx0LnNldChuYW1lLCB0aGlzLmNyZWF0ZUNoYW5uZWwobmFtZSwgb3B0aW9ucykpO1xuXHRcdFx0cmV0dXJuIHJlc3VsdDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgYW4gZXhpc3RpbmcgY2hhbm5lbCBlbmRwb2ludFxuXHRcdCovXG5cdFx0Z2V0Q2hhbm5lbChuYW1lKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fZW5kcG9pbnRzLmdldChuYW1lKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgb3IgY3JlYXRlIGEgY2hhbm5lbCBlbmRwb2ludFxuXHRcdCovXG5cdFx0Z2V0T3JDcmVhdGVDaGFubmVsKG5hbWUsIG9wdGlvbnMgPSB7fSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2VuZHBvaW50cy5nZXQobmFtZSkgPz8gdGhpcy5jcmVhdGVDaGFubmVsKG5hbWUsIG9wdGlvbnMpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENoZWNrIGlmIGNoYW5uZWwgZXhpc3RzIGluIHRoaXMgY29udGV4dFxuXHRcdCovXG5cdFx0aGFzQ2hhbm5lbChuYW1lKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fZW5kcG9pbnRzLmhhcyhuYW1lKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgYWxsIGNoYW5uZWwgbmFtZXMgaW4gdGhpcyBjb250ZXh0XG5cdFx0Ki9cblx0XHRnZXRDaGFubmVsTmFtZXMoKSB7XG5cdFx0XHRyZXR1cm4gWy4uLnRoaXMuX2VuZHBvaW50cy5rZXlzKCldO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCB0b3RhbCBudW1iZXIgb2YgY2hhbm5lbHNcblx0XHQqL1xuXHRcdGdldCBzaXplKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2VuZHBvaW50cy5zaXplO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFJlZ2lzdGVyIGEgZGVmZXJyZWQgY2hhbm5lbCB0aGF0IHdpbGwgYmUgaW5pdGlhbGl6ZWQgb24gZmlyc3QgdXNlXG5cdFx0KlxuXHRcdCogQHBhcmFtIG5hbWUgLSBDaGFubmVsIG5hbWVcblx0XHQqIEBwYXJhbSBpbml0Rm4gLSBGdW5jdGlvbiB0byBpbml0aWFsaXplIHRoZSBjaGFubmVsXG5cdFx0Ki9cblx0XHRkZWZlcihuYW1lLCBpbml0Rm4pIHtcblx0XHRcdHRoaXMuX2RlZmVycmVkQ2hhbm5lbHMuc2V0KG5hbWUsIGluaXRGbik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogSW5pdGlhbGl6ZSBhIHByZXZpb3VzbHkgZGVmZXJyZWQgY2hhbm5lbFxuXHRcdCovXG5cdFx0YXN5bmMgaW5pdERlZmVycmVkKG5hbWUpIHtcblx0XHRcdGNvbnN0IGluaXRGbiA9IHRoaXMuX2RlZmVycmVkQ2hhbm5lbHMuZ2V0KG5hbWUpO1xuXHRcdFx0aWYgKCFpbml0Rm4pIHJldHVybiBudWxsO1xuXHRcdFx0Y29uc3QgZW5kcG9pbnQgPSBhd2FpdCBpbml0Rm4oKTtcblx0XHRcdHRoaXMuX2VuZHBvaW50cy5zZXQobmFtZSwgZW5kcG9pbnQpO1xuXHRcdFx0dGhpcy5fZGVmZXJyZWRDaGFubmVscy5kZWxldGUobmFtZSk7XG5cdFx0XHRyZXR1cm4gZW5kcG9pbnQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2hlY2sgaWYgY2hhbm5lbCBpcyBkZWZlcnJlZCAobm90IHlldCBpbml0aWFsaXplZClcblx0XHQqL1xuXHRcdGlzRGVmZXJyZWQobmFtZSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2RlZmVycmVkQ2hhbm5lbHMuaGFzKG5hbWUpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCBjaGFubmVsLCBpbml0aWFsaXppbmcgZGVmZXJyZWQgaWYgbmVlZGVkXG5cdFx0Ki9cblx0XHRhc3luYyBnZXRDaGFubmVsQXN5bmMobmFtZSkge1xuXHRcdFx0aWYgKHRoaXMuX2VuZHBvaW50cy5oYXMobmFtZSkpIHJldHVybiB0aGlzLl9lbmRwb2ludHMuZ2V0KG5hbWUpO1xuXHRcdFx0aWYgKHRoaXMuX2RlZmVycmVkQ2hhbm5lbHMuaGFzKG5hbWUpKSByZXR1cm4gdGhpcy5pbml0RGVmZXJyZWQobmFtZSk7XG5cdFx0XHRyZXR1cm4gbnVsbDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBBZGQgYSBXb3JrZXIgY2hhbm5lbCBkeW5hbWljYWxseVxuXHRcdCpcblx0XHQqIEBwYXJhbSBuYW1lIC0gQ2hhbm5lbCBuYW1lXG5cdFx0KiBAcGFyYW0gd29ya2VyIC0gV29ya2VyIGluc3RhbmNlLCBVUkwsIG9yIGNvZGUgc3RyaW5nXG5cdFx0KiBAcGFyYW0gb3B0aW9ucyAtIENvbm5lY3Rpb24gb3B0aW9uc1xuXHRcdCovXG5cdFx0YXN5bmMgYWRkV29ya2VyKG5hbWUsIHdvcmtlciwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCB3b3JrZXJJbnN0YW5jZSA9IGxvYWRXb3JrZXIod29ya2VyKTtcblx0XHRcdGlmICghd29ya2VySW5zdGFuY2UpIHRocm93IG5ldyBFcnJvcihgRmFpbGVkIHRvIGNyZWF0ZSB3b3JrZXIgZm9yIGNoYW5uZWw6ICR7bmFtZX1gKTtcblx0XHRcdGNvbnN0IGhhbmRsZXIgPSBuZXcgQ2hhbm5lbEhhbmRsZXIobmFtZSwgdGhpcywge1xuXHRcdFx0XHQuLi50aGlzLl9vcHRpb25zLmRlZmF1bHRPcHRpb25zLFxuXHRcdFx0XHQuLi5vcHRpb25zXG5cdFx0XHR9KTtcblx0XHRcdGNvbnN0IHJlYWR5ID0gaGFuZGxlci5jcmVhdGVSZW1vdGVDaGFubmVsKG5hbWUsIG9wdGlvbnMsIHdvcmtlckluc3RhbmNlKTtcblx0XHRcdGNvbnN0IGVuZHBvaW50ID0ge1xuXHRcdFx0XHRuYW1lLFxuXHRcdFx0XHRoYW5kbGVyLFxuXHRcdFx0XHRjb25uZWN0aW9uOiBoYW5kbGVyLmNvbm5lY3Rpb24sXG5cdFx0XHRcdHN1YnNjcmlwdGlvbnM6IFtdLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBcIndvcmtlclwiLFxuXHRcdFx0XHRyZWFkeTogUHJvbWlzZS5yZXNvbHZlKHJlYWR5KSxcblx0XHRcdFx0dW5pZmllZDogaGFuZGxlci51bmlmaWVkXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fZW5kcG9pbnRzLnNldChuYW1lLCBlbmRwb2ludCk7XG5cdFx0XHR0aGlzLl9yZWdpc3RlclVuaWZpZWRDaGFubmVsKG5hbWUsIGhhbmRsZXIudW5pZmllZCk7XG5cdFx0XHR0aGlzLl9yZW1vdGVDaGFubmVscy5zZXQobmFtZSwge1xuXHRcdFx0XHRjaGFubmVsOiBuYW1lLFxuXHRcdFx0XHRjb250ZXh0OiB0aGlzLFxuXHRcdFx0XHRyZW1vdGU6IFByb21pc2UucmVzb2x2ZShyZWFkeSksXG5cdFx0XHRcdHRyYW5zcG9ydDogd29ya2VySW5zdGFuY2UsXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGU6IFwid29ya2VyXCJcblx0XHRcdH0pO1xuXHRcdFx0cmV0dXJuIGVuZHBvaW50O1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEFkZCBhIE1lc3NhZ2VQb3J0IGNoYW5uZWwgZHluYW1pY2FsbHlcblx0XHQqXG5cdFx0KiBAcGFyYW0gbmFtZSAtIENoYW5uZWwgbmFtZVxuXHRcdCogQHBhcmFtIHBvcnQgLSBNZXNzYWdlUG9ydCBpbnN0YW5jZVxuXHRcdCogQHBhcmFtIG9wdGlvbnMgLSBDb25uZWN0aW9uIG9wdGlvbnNcblx0XHQqL1xuXHRcdGFzeW5jIGFkZFBvcnQobmFtZSwgcG9ydCwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCBoYW5kbGVyID0gbmV3IENoYW5uZWxIYW5kbGVyKG5hbWUsIHRoaXMsIHtcblx0XHRcdFx0Li4udGhpcy5fb3B0aW9ucy5kZWZhdWx0T3B0aW9ucyxcblx0XHRcdFx0Li4ub3B0aW9uc1xuXHRcdFx0fSk7XG5cdFx0XHRwb3J0LnN0YXJ0Py4oKTtcblx0XHRcdGNvbnN0IHJlYWR5ID0gaGFuZGxlci5jcmVhdGVSZW1vdGVDaGFubmVsKG5hbWUsIG9wdGlvbnMsIHBvcnQpO1xuXHRcdFx0Y29uc3QgZW5kcG9pbnQgPSB7XG5cdFx0XHRcdG5hbWUsXG5cdFx0XHRcdGhhbmRsZXIsXG5cdFx0XHRcdGNvbm5lY3Rpb246IGhhbmRsZXIuY29ubmVjdGlvbixcblx0XHRcdFx0c3Vic2NyaXB0aW9uczogW10sXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGU6IFwibWVzc2FnZS1wb3J0XCIsXG5cdFx0XHRcdHJlYWR5OiBQcm9taXNlLnJlc29sdmUocmVhZHkpLFxuXHRcdFx0XHR1bmlmaWVkOiBoYW5kbGVyLnVuaWZpZWRcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9lbmRwb2ludHMuc2V0KG5hbWUsIGVuZHBvaW50KTtcblx0XHRcdHRoaXMuX3JlZ2lzdGVyVW5pZmllZENoYW5uZWwobmFtZSwgaGFuZGxlci51bmlmaWVkKTtcblx0XHRcdHRoaXMuX3JlbW90ZUNoYW5uZWxzLnNldChuYW1lLCB7XG5cdFx0XHRcdGNoYW5uZWw6IG5hbWUsXG5cdFx0XHRcdGNvbnRleHQ6IHRoaXMsXG5cdFx0XHRcdHJlbW90ZTogUHJvbWlzZS5yZXNvbHZlKHJlYWR5KSxcblx0XHRcdFx0dHJhbnNwb3J0OiBwb3J0LFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBcIm1lc3NhZ2UtcG9ydFwiXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiBlbmRwb2ludDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBBZGQgYSBCcm9hZGNhc3RDaGFubmVsIGR5bmFtaWNhbGx5XG5cdFx0KlxuXHRcdCogQHBhcmFtIG5hbWUgLSBDaGFubmVsIG5hbWUgKGFsc28gdXNlZCBhcyBCcm9hZGNhc3RDaGFubmVsIG5hbWUgaWYgbm90IHByb3ZpZGVkKVxuXHRcdCogQHBhcmFtIGJyb2FkY2FzdE5hbWUgLSBPcHRpb25hbCBCcm9hZGNhc3RDaGFubmVsIG5hbWUgKGRlZmF1bHRzIHRvIGNoYW5uZWwgbmFtZSlcblx0XHQqIEBwYXJhbSBvcHRpb25zIC0gQ29ubmVjdGlvbiBvcHRpb25zXG5cdFx0Ki9cblx0XHRhc3luYyBhZGRCcm9hZGNhc3QobmFtZSwgYnJvYWRjYXN0TmFtZSwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCBiYyA9IG5ldyBCcm9hZGNhc3RDaGFubmVsKGJyb2FkY2FzdE5hbWUgPz8gbmFtZSk7XG5cdFx0XHRjb25zdCBoYW5kbGVyID0gbmV3IENoYW5uZWxIYW5kbGVyKG5hbWUsIHRoaXMsIHtcblx0XHRcdFx0Li4udGhpcy5fb3B0aW9ucy5kZWZhdWx0T3B0aW9ucyxcblx0XHRcdFx0Li4ub3B0aW9uc1xuXHRcdFx0fSk7XG5cdFx0XHRjb25zdCByZWFkeSA9IGhhbmRsZXIuY3JlYXRlUmVtb3RlQ2hhbm5lbChuYW1lLCBvcHRpb25zLCBiYyk7XG5cdFx0XHRjb25zdCBlbmRwb2ludCA9IHtcblx0XHRcdFx0bmFtZSxcblx0XHRcdFx0aGFuZGxlcixcblx0XHRcdFx0Y29ubmVjdGlvbjogaGFuZGxlci5jb25uZWN0aW9uLFxuXHRcdFx0XHRzdWJzY3JpcHRpb25zOiBbXSxcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogXCJicm9hZGNhc3RcIixcblx0XHRcdFx0cmVhZHk6IFByb21pc2UucmVzb2x2ZShyZWFkeSksXG5cdFx0XHRcdHVuaWZpZWQ6IGhhbmRsZXIudW5pZmllZFxuXHRcdFx0fTtcblx0XHRcdHRoaXMuX2VuZHBvaW50cy5zZXQobmFtZSwgZW5kcG9pbnQpO1xuXHRcdFx0dGhpcy5fcmVnaXN0ZXJVbmlmaWVkQ2hhbm5lbChuYW1lLCBoYW5kbGVyLnVuaWZpZWQpO1xuXHRcdFx0dGhpcy5fcmVtb3RlQ2hhbm5lbHMuc2V0KG5hbWUsIHtcblx0XHRcdFx0Y2hhbm5lbDogbmFtZSxcblx0XHRcdFx0Y29udGV4dDogdGhpcyxcblx0XHRcdFx0cmVtb3RlOiBQcm9taXNlLnJlc29sdmUocmVhZHkpLFxuXHRcdFx0XHR0cmFuc3BvcnQ6IGJjLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBcImJyb2FkY2FzdFwiXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiBlbmRwb2ludDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBBZGQgYSBjaGFubmVsIHVzaW5nIHNlbGYvZ2xvYmFsVGhpcyAoZm9yIHNhbWUtY29udGV4dCBjb21tdW5pY2F0aW9uKVxuXHRcdCpcblx0XHQqIEBwYXJhbSBuYW1lIC0gQ2hhbm5lbCBuYW1lXG5cdFx0KiBAcGFyYW0gb3B0aW9ucyAtIENvbm5lY3Rpb24gb3B0aW9uc1xuXHRcdCovXG5cdFx0YWRkU2VsZkNoYW5uZWwobmFtZSwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCBoYW5kbGVyID0gbmV3IENoYW5uZWxIYW5kbGVyKG5hbWUsIHRoaXMsIHtcblx0XHRcdFx0Li4udGhpcy5fb3B0aW9ucy5kZWZhdWx0T3B0aW9ucyxcblx0XHRcdFx0Li4ub3B0aW9uc1xuXHRcdFx0fSk7XG5cdFx0XHRjb25zdCBzZWxmVGFyZ2V0ID0gdGhpcy5fZ2xvYmFsU2VsZiA/PyAodHlwZW9mIHNlbGYgIT09IFwidW5kZWZpbmVkXCIgPyBzZWxmIDogbnVsbCk7XG5cdFx0XHRjb25zdCBlbmRwb2ludCA9IHtcblx0XHRcdFx0bmFtZSxcblx0XHRcdFx0aGFuZGxlcixcblx0XHRcdFx0Y29ubmVjdGlvbjogaGFuZGxlci5jb25uZWN0aW9uLFxuXHRcdFx0XHRzdWJzY3JpcHRpb25zOiBbXSxcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogXCJzZWxmXCIsXG5cdFx0XHRcdHJlYWR5OiBQcm9taXNlLnJlc29sdmUoc2VsZlRhcmdldCA/IGhhbmRsZXIuY3JlYXRlUmVtb3RlQ2hhbm5lbChuYW1lLCBvcHRpb25zLCBzZWxmVGFyZ2V0KSA6IG51bGwpLFxuXHRcdFx0XHR1bmlmaWVkOiBoYW5kbGVyLnVuaWZpZWRcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9lbmRwb2ludHMuc2V0KG5hbWUsIGVuZHBvaW50KTtcblx0XHRcdHRoaXMuX3JlZ2lzdGVyVW5pZmllZENoYW5uZWwobmFtZSwgaGFuZGxlci51bmlmaWVkKTtcblx0XHRcdHJldHVybiBlbmRwb2ludDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBBZGQgY2hhbm5lbCB3aXRoIGR5bmFtaWMgdHJhbnNwb3J0IGNvbmZpZ3VyYXRpb25cblx0XHQqXG5cdFx0KiBAcGFyYW0gbmFtZSAtIENoYW5uZWwgbmFtZVxuXHRcdCogQHBhcmFtIGNvbmZpZyAtIFRyYW5zcG9ydCBjb25maWd1cmF0aW9uXG5cdFx0Ki9cblx0XHRhc3luYyBhZGRUcmFuc3BvcnQobmFtZSwgY29uZmlnKSB7XG5cdFx0XHRjb25zdCBvcHRpb25zID0gY29uZmlnLm9wdGlvbnMgPz8ge307XG5cdFx0XHRzd2l0Y2ggKGNvbmZpZy50eXBlKSB7XG5cdFx0XHRcdGNhc2UgXCJ3b3JrZXJcIjpcblx0XHRcdFx0XHRpZiAoIWNvbmZpZy53b3JrZXIpIHRocm93IG5ldyBFcnJvcihcIldvcmtlciByZXF1aXJlZCBmb3Igd29ya2VyIHRyYW5zcG9ydFwiKTtcblx0XHRcdFx0XHRyZXR1cm4gdGhpcy5hZGRXb3JrZXIobmFtZSwgY29uZmlnLndvcmtlciwgb3B0aW9ucyk7XG5cdFx0XHRcdGNhc2UgXCJtZXNzYWdlLXBvcnRcIjpcblx0XHRcdFx0XHRpZiAoIWNvbmZpZy5wb3J0KSB0aHJvdyBuZXcgRXJyb3IoXCJQb3J0IHJlcXVpcmVkIGZvciBtZXNzYWdlLXBvcnQgdHJhbnNwb3J0XCIpO1xuXHRcdFx0XHRcdHJldHVybiB0aGlzLmFkZFBvcnQobmFtZSwgY29uZmlnLnBvcnQsIG9wdGlvbnMpO1xuXHRcdFx0XHRjYXNlIFwiYnJvYWRjYXN0XCI6XG5cdFx0XHRcdFx0Y29uc3QgYmNOYW1lID0gdHlwZW9mIGNvbmZpZy5icm9hZGNhc3QgPT09IFwic3RyaW5nXCIgPyBjb25maWcuYnJvYWRjYXN0IDogdm9pZCAwO1xuXHRcdFx0XHRcdHJldHVybiB0aGlzLmFkZEJyb2FkY2FzdChuYW1lLCBiY05hbWUsIG9wdGlvbnMpO1xuXHRcdFx0XHRjYXNlIFwic2VsZlwiOiByZXR1cm4gdGhpcy5hZGRTZWxmQ2hhbm5lbChuYW1lLCBvcHRpb25zKTtcblx0XHRcdFx0ZGVmYXVsdDogcmV0dXJuIHRoaXMuY3JlYXRlQ2hhbm5lbChuYW1lLCBvcHRpb25zKTtcblx0XHRcdH1cblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDcmVhdGUgYSBNZXNzYWdlQ2hhbm5lbCBwYWlyIGZvciBiaWRpcmVjdGlvbmFsIGNvbW11bmljYXRpb25cblx0XHQqXG5cdFx0KiBAcGFyYW0gbmFtZTEgLSBGaXJzdCBjaGFubmVsIG5hbWVcblx0XHQqIEBwYXJhbSBuYW1lMiAtIFNlY29uZCBjaGFubmVsIG5hbWVcblx0XHQqIEByZXR1cm5zIEJvdGggZW5kcG9pbnRzIGNvbm5lY3RlZCB2aWEgTWVzc2FnZUNoYW5uZWxcblx0XHQqL1xuXHRcdGNyZWF0ZUNoYW5uZWxQYWlyKG5hbWUxLCBuYW1lMiwgb3B0aW9ucyA9IHt9KSB7XG5cdFx0XHRjb25zdCBtYyA9IG5ldyBNZXNzYWdlQ2hhbm5lbCgpO1xuXHRcdFx0Y29uc3QgaGFuZGxlcjEgPSBuZXcgQ2hhbm5lbEhhbmRsZXIobmFtZTEsIHRoaXMsIHtcblx0XHRcdFx0Li4udGhpcy5fb3B0aW9ucy5kZWZhdWx0T3B0aW9ucyxcblx0XHRcdFx0Li4ub3B0aW9uc1xuXHRcdFx0fSk7XG5cdFx0XHRjb25zdCBoYW5kbGVyMiA9IG5ldyBDaGFubmVsSGFuZGxlcihuYW1lMiwgdGhpcywge1xuXHRcdFx0XHQuLi50aGlzLl9vcHRpb25zLmRlZmF1bHRPcHRpb25zLFxuXHRcdFx0XHQuLi5vcHRpb25zXG5cdFx0XHR9KTtcblx0XHRcdG1jLnBvcnQxLnN0YXJ0KCk7XG5cdFx0XHRtYy5wb3J0Mi5zdGFydCgpO1xuXHRcdFx0Y29uc3QgcmVhZHkxID0gUHJvbWlzZS5yZXNvbHZlKGhhbmRsZXIxLmNyZWF0ZVJlbW90ZUNoYW5uZWwobmFtZTIsIG9wdGlvbnMsIG1jLnBvcnQxKSk7XG5cdFx0XHRjb25zdCByZWFkeTIgPSBQcm9taXNlLnJlc29sdmUoaGFuZGxlcjIuY3JlYXRlUmVtb3RlQ2hhbm5lbChuYW1lMSwgb3B0aW9ucywgbWMucG9ydDIpKTtcblx0XHRcdGNvbnN0IGNoYW5uZWwxID0ge1xuXHRcdFx0XHRuYW1lOiBuYW1lMSxcblx0XHRcdFx0aGFuZGxlcjogaGFuZGxlcjEsXG5cdFx0XHRcdGNvbm5lY3Rpb246IGhhbmRsZXIxLmNvbm5lY3Rpb24sXG5cdFx0XHRcdHN1YnNjcmlwdGlvbnM6IFtdLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBcIm1lc3NhZ2UtcG9ydFwiLFxuXHRcdFx0XHRyZWFkeTogcmVhZHkxLFxuXHRcdFx0XHR1bmlmaWVkOiBoYW5kbGVyMS51bmlmaWVkXG5cdFx0XHR9O1xuXHRcdFx0Y29uc3QgY2hhbm5lbDIgPSB7XG5cdFx0XHRcdG5hbWU6IG5hbWUyLFxuXHRcdFx0XHRoYW5kbGVyOiBoYW5kbGVyMixcblx0XHRcdFx0Y29ubmVjdGlvbjogaGFuZGxlcjIuY29ubmVjdGlvbixcblx0XHRcdFx0c3Vic2NyaXB0aW9uczogW10sXG5cdFx0XHRcdHRyYW5zcG9ydFR5cGU6IFwibWVzc2FnZS1wb3J0XCIsXG5cdFx0XHRcdHJlYWR5OiByZWFkeTIsXG5cdFx0XHRcdHVuaWZpZWQ6IGhhbmRsZXIyLnVuaWZpZWRcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9lbmRwb2ludHMuc2V0KG5hbWUxLCBjaGFubmVsMSk7XG5cdFx0XHR0aGlzLl9lbmRwb2ludHMuc2V0KG5hbWUyLCBjaGFubmVsMik7XG5cdFx0XHR0aGlzLl9yZWdpc3RlclVuaWZpZWRDaGFubmVsKG5hbWUxLCBoYW5kbGVyMS51bmlmaWVkKTtcblx0XHRcdHRoaXMuX3JlZ2lzdGVyVW5pZmllZENoYW5uZWwobmFtZTIsIGhhbmRsZXIyLnVuaWZpZWQpO1xuXHRcdFx0cmV0dXJuIHtcblx0XHRcdFx0Y2hhbm5lbDEsXG5cdFx0XHRcdGNoYW5uZWwyLFxuXHRcdFx0XHRtZXNzYWdlQ2hhbm5lbDogbWNcblx0XHRcdH07XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IHRoZSBnbG9iYWwgc2VsZiByZWZlcmVuY2Vcblx0XHQqL1xuXHRcdGdldCBnbG9iYWxTZWxmKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2dsb2JhbFNlbGY7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ29ubmVjdCB0byBhIHJlbW90ZSBjaGFubmVsIChlLmcuLCBpbiBhIFdvcmtlcilcblx0XHQqL1xuXHRcdGFzeW5jIGNvbm5lY3RSZW1vdGUoY2hhbm5lbE5hbWUsIG9wdGlvbnMgPSB7fSwgYnJvYWRjYXN0KSB7XG5cdFx0XHR0aGlzLmluaXRIb3N0KCk7XG5cdFx0XHRyZXR1cm4gdGhpcy5faG9zdC5jcmVhdGVSZW1vdGVDaGFubmVsKGNoYW5uZWxOYW1lLCBvcHRpb25zLCBicm9hZGNhc3QpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEltcG9ydCBhIG1vZHVsZSBpbiBhIHJlbW90ZSBjaGFubmVsXG5cdFx0Ki9cblx0XHRhc3luYyBpbXBvcnRNb2R1bGVJbkNoYW5uZWwoY2hhbm5lbE5hbWUsIHVybCwgb3B0aW9ucyA9IHt9LCBicm9hZGNhc3QpIHtcblx0XHRcdHJldHVybiAoYXdhaXQgdGhpcy5jb25uZWN0UmVtb3RlKGNoYW5uZWxOYW1lLCBvcHRpb25zLmNoYW5uZWxPcHRpb25zLCBicm9hZGNhc3QpKT8uZG9JbXBvcnRNb2R1bGU/Lih1cmwsIG9wdGlvbnMuaW1wb3J0T3B0aW9ucyk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogSW50ZXJuYWw6IENyZWF0ZSBvciB1c2UgZXhpc3RpbmcgcmVtb3RlIGNoYW5uZWxcblx0XHQqL1xuXHRcdCRjcmVhdGVPclVzZUV4aXN0aW5nUmVtb3RlKGNoYW5uZWwsIG9wdGlvbnMgPSB7fSwgYnJvYWRjYXN0KSB7XG5cdFx0XHRpZiAoY2hhbm5lbCA9PSBudWxsIHx8IGJyb2FkY2FzdCkgcmV0dXJuIG51bGw7XG5cdFx0XHRpZiAodGhpcy5fcmVtb3RlQ2hhbm5lbHMuaGFzKGNoYW5uZWwpKSByZXR1cm4gdGhpcy5fcmVtb3RlQ2hhbm5lbHMuZ2V0KGNoYW5uZWwpO1xuXHRcdFx0Y29uc3QgbXNnQ2hhbm5lbCA9IG5ldyBNZXNzYWdlQ2hhbm5lbCgpO1xuXHRcdFx0Y29uc3QgcHJvbWlzZSA9IFByb21pc2VkKG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG5cdFx0XHRcdGNvbnN0IHdvcmtlciA9IGxvYWRXb3JrZXIod29ya2VyQ29kZSk7XG5cdFx0XHRcdHdvcmtlcj8uYWRkRXZlbnRMaXN0ZW5lcj8uKFwibWVzc2FnZVwiLCAoZXZlbnQpID0+IHtcblx0XHRcdFx0XHRpZiAoZXZlbnQuZGF0YS50eXBlID09PSBcImNoYW5uZWxDcmVhdGVkXCIpIHtcblx0XHRcdFx0XHRcdG1zZ0NoYW5uZWwucG9ydDE/LnN0YXJ0Py4oKTtcblx0XHRcdFx0XHRcdHJlc29sdmUobmV3IFJlbW90ZUNoYW5uZWxIZWxwZXIoZXZlbnQuZGF0YS5jaGFubmVsLCB0aGlzLCBvcHRpb25zKSk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9KTtcblx0XHRcdFx0d29ya2VyPy5wb3N0TWVzc2FnZT8uKHtcblx0XHRcdFx0XHR0eXBlOiBcImNyZWF0ZUNoYW5uZWxcIixcblx0XHRcdFx0XHRjaGFubmVsLFxuXHRcdFx0XHRcdHNlbmRlcjogdGhpcy5faG9zdE5hbWUsXG5cdFx0XHRcdFx0b3B0aW9ucyxcblx0XHRcdFx0XHRtZXNzYWdlUG9ydDogbXNnQ2hhbm5lbC5wb3J0MlxuXHRcdFx0XHR9LCB7IHRyYW5zZmVyOiBbbXNnQ2hhbm5lbC5wb3J0Ml0gfSk7XG5cdFx0XHR9KSk7XG5cdFx0XHRjb25zdCBpbmZvID0ge1xuXHRcdFx0XHRjaGFubmVsLFxuXHRcdFx0XHRjb250ZXh0OiB0aGlzLFxuXHRcdFx0XHRtZXNzYWdlQ2hhbm5lbDogbXNnQ2hhbm5lbCxcblx0XHRcdFx0cmVtb3RlOiBwcm9taXNlXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5fcmVtb3RlQ2hhbm5lbHMuc2V0KGNoYW5uZWwsIGluZm8pO1xuXHRcdFx0cmV0dXJuIGluZm87XG5cdFx0fVxuXHRcdCRyZWdpc3RlckNvbm5lY3Rpb24ocGFyYW1zKSB7XG5cdFx0XHRyZXR1cm4ge1xuXHRcdFx0XHQuLi50aGlzLl9jb25uZWN0aW9uUmVnaXN0cnkucmVnaXN0ZXIocGFyYW1zKSxcblx0XHRcdFx0Y29udGV4dElkOiB0aGlzLl9pZFxuXHRcdFx0fTtcblx0XHR9XG5cdFx0JG1hcmtOb3RpZmllZChwYXJhbXMpIHtcblx0XHRcdGNvbnN0IGNvbm5lY3Rpb24gPSB0aGlzLl9jb25uZWN0aW9uUmVnaXN0cnkucmVnaXN0ZXIoe1xuXHRcdFx0XHRsb2NhbENoYW5uZWw6IHBhcmFtcy5sb2NhbENoYW5uZWwsXG5cdFx0XHRcdHJlbW90ZUNoYW5uZWw6IHBhcmFtcy5yZW1vdGVDaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IHBhcmFtcy5zZW5kZXIsXG5cdFx0XHRcdGRpcmVjdGlvbjogcGFyYW1zLmRpcmVjdGlvbixcblx0XHRcdFx0dHJhbnNwb3J0VHlwZTogcGFyYW1zLnRyYW5zcG9ydFR5cGVcblx0XHRcdH0pO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5Lm1hcmtOb3RpZmllZChjb25uZWN0aW9uLCBwYXJhbXMucGF5bG9hZCk7XG5cdFx0fVxuXHRcdCRvYnNlcnZlU2lnbmFsKHBhcmFtcykge1xuXHRcdFx0Y29uc3QgZGlyZWN0aW9uID0gKHBhcmFtcy5wYXlsb2FkPy50eXBlID8/IFwibm90aWZ5XCIpID09PSBcImNvbm5lY3RcIiA/IFwiaW5jb21pbmdcIiA6IFwiaW5jb21pbmdcIjtcblx0XHRcdHRoaXMuJG1hcmtOb3RpZmllZCh7XG5cdFx0XHRcdGxvY2FsQ2hhbm5lbDogcGFyYW1zLmxvY2FsQ2hhbm5lbCxcblx0XHRcdFx0cmVtb3RlQ2hhbm5lbDogcGFyYW1zLnJlbW90ZUNoYW5uZWwsXG5cdFx0XHRcdHNlbmRlcjogcGFyYW1zLnNlbmRlcixcblx0XHRcdFx0ZGlyZWN0aW9uLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBwYXJhbXMudHJhbnNwb3J0VHlwZSxcblx0XHRcdFx0cGF5bG9hZDogcGFyYW1zLnBheWxvYWRcblx0XHRcdH0pO1xuXHRcdH1cblx0XHQkZm9yd2FyZFVuaWZpZWRDb25uZWN0aW9uRXZlbnQoY2hhbm5lbCwgZXZlbnQpIHtcblx0XHRcdGNvbnN0IG1hcHBlZFRyYW5zcG9ydFR5cGUgPSBldmVudC5jb25uZWN0aW9uLnRyYW5zcG9ydFR5cGUgPz8gXCJpbnRlcm5hbFwiO1xuXHRcdFx0Y29uc3QgY29ubmVjdGlvbiA9IHRoaXMuX2Nvbm5lY3Rpb25SZWdpc3RyeS5yZWdpc3Rlcih7XG5cdFx0XHRcdGxvY2FsQ2hhbm5lbDogZXZlbnQuY29ubmVjdGlvbi5sb2NhbENoYW5uZWwgfHwgY2hhbm5lbCxcblx0XHRcdFx0cmVtb3RlQ2hhbm5lbDogZXZlbnQuY29ubmVjdGlvbi5yZW1vdGVDaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IGV2ZW50LmNvbm5lY3Rpb24uc2VuZGVyLFxuXHRcdFx0XHRkaXJlY3Rpb246IGV2ZW50LmNvbm5lY3Rpb24uZGlyZWN0aW9uLFxuXHRcdFx0XHR0cmFuc3BvcnRUeXBlOiBtYXBwZWRUcmFuc3BvcnRUeXBlLFxuXHRcdFx0XHRtZXRhZGF0YTogZXZlbnQuY29ubmVjdGlvbi5tZXRhZGF0YVxuXHRcdFx0fSk7XG5cdFx0XHRpZiAoZXZlbnQudHlwZSA9PT0gXCJub3RpZmllZFwiKSB0aGlzLl9jb25uZWN0aW9uUmVnaXN0cnkubWFya05vdGlmaWVkKGNvbm5lY3Rpb24sIGV2ZW50LnBheWxvYWQpO1xuXHRcdFx0ZWxzZSBpZiAoZXZlbnQudHlwZSA9PT0gXCJkaXNjb25uZWN0ZWRcIikgdGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LmNsb3NlQnlDaGFubmVsKGV2ZW50LmNvbm5lY3Rpb24ubG9jYWxDaGFubmVsKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDbG9zZSBhIHNwZWNpZmljIGNoYW5uZWxcblx0XHQqL1xuXHRcdGNsb3NlQ2hhbm5lbChuYW1lKSB7XG5cdFx0XHRjb25zdCBlbmRwb2ludCA9IHRoaXMuX2VuZHBvaW50cy5nZXQobmFtZSk7XG5cdFx0XHRpZiAoIWVuZHBvaW50KSByZXR1cm4gZmFsc2U7XG5cdFx0XHRlbmRwb2ludC5zdWJzY3JpcHRpb25zLmZvckVhY2goKHMpID0+IHMudW5zdWJzY3JpYmUoKSk7XG5cdFx0XHRlbmRwb2ludC5oYW5kbGVyLmNsb3NlKCk7XG5cdFx0XHRlbmRwb2ludC50cmFuc3BvcnQ/LmRldGFjaCgpO1xuXHRcdFx0dGhpcy5fdW5pZmllZENvbm5lY3Rpb25TdWJzLmdldChuYW1lKT8udW5zdWJzY3JpYmUoKTtcblx0XHRcdHRoaXMuX3VuaWZpZWRDb25uZWN0aW9uU3Vicy5kZWxldGUobmFtZSk7XG5cdFx0XHR0aGlzLl91bmlmaWVkQnlDaGFubmVsLmRlbGV0ZShuYW1lKTtcblx0XHRcdHRoaXMuX2VuZHBvaW50cy5kZWxldGUobmFtZSk7XG5cdFx0XHRpZiAobmFtZSA9PT0gdGhpcy5faG9zdE5hbWUpIHRoaXMuX2hvc3QgPSBudWxsO1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvblJlZ2lzdHJ5LmNsb3NlQnlDaGFubmVsKG5hbWUpO1xuXHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2xvc2UgYWxsIGNoYW5uZWxzIGFuZCBjbGVhbnVwXG5cdFx0Ki9cblx0XHRjbG9zZSgpIHtcblx0XHRcdGlmICh0aGlzLl9jbG9zZWQpIHJldHVybjtcblx0XHRcdHRoaXMuX2Nsb3NlZCA9IHRydWU7XG5cdFx0XHRmb3IgKGNvbnN0IFtuYW1lXSBvZiB0aGlzLl9lbmRwb2ludHMpIHRoaXMuY2xvc2VDaGFubmVsKG5hbWUpO1xuXHRcdFx0dGhpcy5fcmVtb3RlQ2hhbm5lbHMuY2xlYXIoKTtcblx0XHRcdHRoaXMuX2hvc3QgPSBudWxsO1xuXHRcdFx0dGhpcy5fdW5pZmllZENvbm5lY3Rpb25TdWJzLmZvckVhY2goKHN1YikgPT4gc3ViLnVuc3Vic2NyaWJlKCkpO1xuXHRcdFx0dGhpcy5fdW5pZmllZENvbm5lY3Rpb25TdWJzLmNsZWFyKCk7XG5cdFx0XHR0aGlzLl91bmlmaWVkQnlDaGFubmVsLmNsZWFyKCk7XG5cdFx0XHR0aGlzLl9jb25uZWN0aW9uUmVnaXN0cnkuY2xlYXIoKTtcblx0XHRcdHRoaXMuX2Nvbm5lY3Rpb25FdmVudHMuY29tcGxldGUoKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBDaGVjayBpZiBjb250ZXh0IGlzIGNsb3NlZFxuXHRcdCovXG5cdFx0Z2V0IGNsb3NlZCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jbG9zZWQ7XG5cdFx0fVxuXHRcdF9yZWdpc3RlclVuaWZpZWRDaGFubmVsKG5hbWUsIHVuaWZpZWQpIHtcblx0XHRcdHRoaXMuX3VuaWZpZWRCeUNoYW5uZWwuc2V0KG5hbWUsIHVuaWZpZWQpO1xuXHRcdFx0dGhpcy5fdW5pZmllZENvbm5lY3Rpb25TdWJzLmdldChuYW1lKT8udW5zdWJzY3JpYmUoKTtcblx0XHRcdGNvbnN0IHN1YnNjcmlwdGlvbiA9IHVuaWZpZWQuc3Vic2NyaWJlQ29ubmVjdGlvbnMoKGV2ZW50KSA9PiB7XG5cdFx0XHRcdHRoaXMuJGZvcndhcmRVbmlmaWVkQ29ubmVjdGlvbkV2ZW50KG5hbWUsIGV2ZW50KTtcblx0XHRcdH0pO1xuXHRcdFx0dGhpcy5fdW5pZmllZENvbm5lY3Rpb25TdWJzLnNldChuYW1lLCBzdWJzY3JpcHRpb24pO1xuXHRcdH1cblx0XHRfZW1pdENvbm5lY3Rpb25FdmVudChldmVudCkge1xuXHRcdFx0dGhpcy5fY29ubmVjdGlvbkV2ZW50cy5uZXh0KHtcblx0XHRcdFx0Li4uZXZlbnQsXG5cdFx0XHRcdGNvbm5lY3Rpb246IHtcblx0XHRcdFx0XHQuLi5ldmVudC5jb25uZWN0aW9uLFxuXHRcdFx0XHRcdGNvbnRleHRJZDogdGhpcy5faWRcblx0XHRcdFx0fVxuXHRcdFx0fSk7XG5cdFx0fVxuXHR9O1xuXHRmdW5jdGlvbiBpc1JlZmxlY3RBY3Rpb24oYWN0aW9uKSB7XG5cdFx0cmV0dXJuIFsuLi5PYmplY3QudmFsdWVzKFdSZWZsZWN0QWN0aW9uKV0uaW5jbHVkZXMoYWN0aW9uKTtcblx0fVxuXHRmdW5jdGlvbiBub3JtYWxpemVUcmFuc3BvcnRCaW5kaW5nKHRhcmdldCkge1xuXHRcdGlmICghdGFyZ2V0KSByZXR1cm4gbnVsbDtcblx0XHRpZiAoaXNUcmFuc3BvcnRCaW5kaW5nKHRhcmdldCkpIHJldHVybiB0YXJnZXQ7XG5cdFx0Y29uc3QgbmF0aXZlVGFyZ2V0ID0gdGFyZ2V0O1xuXHRcdGNvbnN0IHRyYW5zcG9ydFR5cGUgPSBnZXREeW5hbWljVHJhbnNwb3J0VHlwZShuYXRpdmVUYXJnZXQpO1xuXHRcdHJldHVybiB7XG5cdFx0XHR0YXJnZXQ6IG5hdGl2ZVRhcmdldCxcblx0XHRcdHRhcmdldENoYW5uZWw6IFwidW5rbm93blwiLFxuXHRcdFx0dHJhbnNwb3J0VHlwZTogdHJhbnNwb3J0VHlwZSA9PT0gXCJpbnRlcm5hbFwiID8gXCJzZWxmXCIgOiB0cmFuc3BvcnRUeXBlLFxuXHRcdFx0c2VuZGVyOiAobWVzc2FnZSwgdHJhbnNmZXIpID0+IHtcblx0XHRcdFx0aWYgKHR5cGVvZiBXZWJTb2NrZXQgIT09IFwidW5kZWZpbmVkXCIgJiYgbmF0aXZlVGFyZ2V0IGluc3RhbmNlb2YgV2ViU29ja2V0KSB7XG5cdFx0XHRcdFx0bmF0aXZlVGFyZ2V0LnNlbmQoSlNPTi5zdHJpbmdpZnkobWVzc2FnZSkpO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fVxuXHRcdFx0XHRuYXRpdmVUYXJnZXQucG9zdE1lc3NhZ2U/LihtZXNzYWdlLCB0cmFuc2Zlcj8ubGVuZ3RoID8geyB0cmFuc2ZlciB9IDogdm9pZCAwKTtcblx0XHRcdH0sXG5cdFx0XHRwb3N0TWVzc2FnZTogKG1lc3NhZ2UsIG9wdGlvbnMpID0+IHtcblx0XHRcdFx0bmF0aXZlVGFyZ2V0LnBvc3RNZXNzYWdlPy4obWVzc2FnZSwgb3B0aW9ucyk7XG5cdFx0XHR9LFxuXHRcdFx0YWRkRXZlbnRMaXN0ZW5lcjogbmF0aXZlVGFyZ2V0LmFkZEV2ZW50TGlzdGVuZXI/LmJpbmQobmF0aXZlVGFyZ2V0KSxcblx0XHRcdHJlbW92ZUV2ZW50TGlzdGVuZXI6IG5hdGl2ZVRhcmdldC5yZW1vdmVFdmVudExpc3RlbmVyPy5iaW5kKG5hdGl2ZVRhcmdldCksXG5cdFx0XHRzdGFydDogbmF0aXZlVGFyZ2V0LnN0YXJ0Py5iaW5kKG5hdGl2ZVRhcmdldCksXG5cdFx0XHRjbG9zZTogbmF0aXZlVGFyZ2V0LmNsb3NlPy5iaW5kKG5hdGl2ZVRhcmdldClcblx0XHR9O1xuXHR9XG5cdGZ1bmN0aW9uIGlzVHJhbnNwb3J0QmluZGluZyh2YWx1ZSkge1xuXHRcdHJldHVybiAhIXZhbHVlICYmIHR5cGVvZiB2YWx1ZSA9PT0gXCJvYmplY3RcIiAmJiBcInRhcmdldFwiIGluIHZhbHVlICYmIHR5cGVvZiB2YWx1ZS5wb3N0TWVzc2FnZSA9PT0gXCJmdW5jdGlvblwiO1xuXHR9XG5cdGZ1bmN0aW9uIGdldER5bmFtaWNUcmFuc3BvcnRUeXBlKHRhcmdldCkge1xuXHRcdGNvbnN0IGVmZmVjdGl2ZVRhcmdldCA9IGlzVHJhbnNwb3J0QmluZGluZyh0YXJnZXQpID8gdGFyZ2V0LnRhcmdldCA6IHRhcmdldDtcblx0XHRpZiAoIWVmZmVjdGl2ZVRhcmdldCkgcmV0dXJuIFwiaW50ZXJuYWxcIjtcblx0XHRpZiAoZWZmZWN0aXZlVGFyZ2V0ID09PSBcImNocm9tZS1ydW50aW1lXCIpIHJldHVybiBcImNocm9tZS1ydW50aW1lXCI7XG5cdFx0aWYgKGVmZmVjdGl2ZVRhcmdldCA9PT0gXCJjaHJvbWUtdGFic1wiKSByZXR1cm4gXCJjaHJvbWUtdGFic1wiO1xuXHRcdGlmIChlZmZlY3RpdmVUYXJnZXQgPT09IFwiY2hyb21lLXBvcnRcIikgcmV0dXJuIFwiY2hyb21lLXBvcnRcIjtcblx0XHRpZiAoZWZmZWN0aXZlVGFyZ2V0ID09PSBcImNocm9tZS1leHRlcm5hbFwiKSByZXR1cm4gXCJjaHJvbWUtZXh0ZXJuYWxcIjtcblx0XHRpZiAodHlwZW9mIE1lc3NhZ2VQb3J0ICE9PSBcInVuZGVmaW5lZFwiICYmIGVmZmVjdGl2ZVRhcmdldCBpbnN0YW5jZW9mIE1lc3NhZ2VQb3J0KSByZXR1cm4gXCJtZXNzYWdlLXBvcnRcIjtcblx0XHRpZiAodHlwZW9mIEJyb2FkY2FzdENoYW5uZWwgIT09IFwidW5kZWZpbmVkXCIgJiYgZWZmZWN0aXZlVGFyZ2V0IGluc3RhbmNlb2YgQnJvYWRjYXN0Q2hhbm5lbCkgcmV0dXJuIFwiYnJvYWRjYXN0XCI7XG5cdFx0aWYgKHR5cGVvZiBXb3JrZXIgIT09IFwidW5kZWZpbmVkXCIgJiYgZWZmZWN0aXZlVGFyZ2V0IGluc3RhbmNlb2YgV29ya2VyKSByZXR1cm4gXCJ3b3JrZXJcIjtcblx0XHRpZiAodHlwZW9mIFdlYlNvY2tldCAhPT0gXCJ1bmRlZmluZWRcIiAmJiBlZmZlY3RpdmVUYXJnZXQgaW5zdGFuY2VvZiBXZWJTb2NrZXQpIHJldHVybiBcIndlYnNvY2tldFwiO1xuXHRcdGlmICh0eXBlb2YgY2hyb21lICE9PSBcInVuZGVmaW5lZFwiICYmIHR5cGVvZiBlZmZlY3RpdmVUYXJnZXQgPT09IFwib2JqZWN0XCIgJiYgZWZmZWN0aXZlVGFyZ2V0ICYmIHR5cGVvZiBlZmZlY3RpdmVUYXJnZXQucG9zdE1lc3NhZ2UgPT09IFwiZnVuY3Rpb25cIiAmJiBlZmZlY3RpdmVUYXJnZXQub25NZXNzYWdlPy5hZGRMaXN0ZW5lcikgcmV0dXJuIFwiY2hyb21lLXBvcnRcIjtcblx0XHRpZiAodHlwZW9mIHNlbGYgIT09IFwidW5kZWZpbmVkXCIgJiYgZWZmZWN0aXZlVGFyZ2V0ID09PSBzZWxmKSByZXR1cm4gXCJzZWxmXCI7XG5cdFx0cmV0dXJuIFwiaW50ZXJuYWxcIjtcblx0fVxuXHRmdW5jdGlvbiBsb2FkV29ya2VyKFdYKSB7XG5cdFx0aWYgKFdYIGluc3RhbmNlb2YgV29ya2VyKSByZXR1cm4gV1g7XG5cdFx0aWYgKFdYIGluc3RhbmNlb2YgVVJMKSByZXR1cm4gbmV3IFdvcmtlcihXWC5ocmVmLCB7IHR5cGU6IFwibW9kdWxlXCIgfSk7XG5cdFx0aWYgKHR5cGVvZiBXWCA9PT0gXCJmdW5jdGlvblwiKSB0cnkge1xuXHRcdFx0cmV0dXJuIG5ldyBXWCh7IHR5cGU6IFwibW9kdWxlXCIgfSk7XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRyZXR1cm4gV1goeyB0eXBlOiBcIm1vZHVsZVwiIH0pO1xuXHRcdH1cblx0XHRpZiAodHlwZW9mIFdYID09PSBcInN0cmluZ1wiKSB7XG5cdFx0XHRpZiAoV1guc3RhcnRzV2l0aChcIi9cIikpIHJldHVybiBuZXcgV29ya2VyKHJlc29sdmVXb3JrZXJTcGVjaWZpZXJIcmVmKFdYLnJlcGxhY2UoL15cXC8vLCBcIi4vXCIpKSwgeyB0eXBlOiBcIm1vZHVsZVwiIH0pO1xuXHRcdFx0aWYgKFVSTC5jYW5QYXJzZShXWCkgfHwgV1guc3RhcnRzV2l0aChcIi4vXCIpKSByZXR1cm4gbmV3IFdvcmtlcihyZXNvbHZlV29ya2VyU3BlY2lmaWVySHJlZihXWCksIHsgdHlwZTogXCJtb2R1bGVcIiB9KTtcblx0XHRcdHJldHVybiBuZXcgV29ya2VyKFVSTC5jcmVhdGVPYmplY3RVUkwobmV3IEJsb2IoW1dYXSwgeyB0eXBlOiBcImFwcGxpY2F0aW9uL2phdmFzY3JpcHRcIiB9KSksIHsgdHlwZTogXCJtb2R1bGVcIiB9KTtcblx0XHR9XG5cdFx0aWYgKFdYIGluc3RhbmNlb2YgQmxvYiB8fCBXWCBpbnN0YW5jZW9mIEZpbGUpIHJldHVybiBuZXcgV29ya2VyKFVSTC5jcmVhdGVPYmplY3RVUkwoV1gpLCB7IHR5cGU6IFwibW9kdWxlXCIgfSk7XG5cdFx0cmV0dXJuIFdYID8/ICh0eXBlb2Ygc2VsZiAhPT0gXCJ1bmRlZmluZWRcIiA/IHNlbGYgOiBudWxsKTtcblx0fVxuXHQvKiogR2xvYmFsIGNvbnRleHQgcmVnaXN0cnkgZm9yIHNoYXJlZCBjb250ZXh0cyAqL1xuXHRjb25zdCBDT05URVhUX1JFR0lTVFJZID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0LyoqXG5cdCogQ3JlYXRlIGEgbmV3IGNoYW5uZWwgY29udGV4dFxuXHQqXG5cdCogVXNlIHRoaXMgZm9yIGlzb2xhdGVkIGNoYW5uZWwgbWFuYWdlbWVudCBpbiBjb21wb25lbnRzXG5cdCovXG5cdGZ1bmN0aW9uIGNyZWF0ZUNoYW5uZWxDb250ZXh0KG9wdGlvbnMgPSB7fSkge1xuXHRcdGNvbnN0IGN0eCA9IG5ldyBDaGFubmVsQ29udGV4dChvcHRpb25zKTtcblx0XHRpZiAob3B0aW9ucy5uYW1lKSBDT05URVhUX1JFR0lTVFJZLnNldChvcHRpb25zLm5hbWUsIGN0eCk7XG5cdFx0cmV0dXJuIGN0eDtcblx0fVxuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L3RyYW5zcG9ydC9Xb3JrZXIudHNcbi8qKlxuXHQqIFdvcmtlciBFbnRyeSBQb2ludCAtIE11bHRpLUNoYW5uZWwgU3VwcG9ydFxuXHQqXG5cdCogVGhpcyB3b3JrZXIgY29udGV4dCBzdXBwb3J0czpcblx0KiAtIE11bHRpcGxlIGNoYW5uZWwgY3JlYXRpb24vaW5pdGlhbGl6YXRpb25cblx0KiAtIE9ic2VydmluZyBuZXcgaW5jb21pbmcgY2hhbm5lbCBjb25uZWN0aW9uc1xuXHQqIC0gRHluYW1pYyBjaGFubmVsIGFkZGl0aW9uIGFmdGVyIGluaXRpYWxpemF0aW9uXG5cdCogLSBDb25uZWN0aW9uIGZyb20gcmVtb3RlL2hvc3QgY29udGV4dHNcblx0Ki9cblx0LyoqXG5cdCogV29ya2VyQ29udGV4dCAtIE1hbmFnZXMgY2hhbm5lbHMgd2l0aGluIGEgV29ya2VyXG5cdCpcblx0KiBTdXBwb3J0cyBvYnNlcnZpbmcgbmV3IGluY29taW5nIGNvbm5lY3Rpb25zIGZyb20gaG9zdC9yZW1vdGUgY29udGV4dHMuXG5cdCovXG5cdHZhciBXb3JrZXJDb250ZXh0ID0gY2xhc3Mge1xuXHRcdF9jb250ZXh0O1xuXHRcdF9jb25maWc7XG5cdFx0X3N1YnNjcmlwdGlvbnMgPSBbXTtcblx0XHRfaW5jb21pbmdDb25uZWN0aW9ucyA9IG5ldyBDaGFubmVsU3ViamVjdCh7IGJ1ZmZlclNpemU6IDEwMCB9KTtcblx0XHRfY2hhbm5lbENyZWF0ZWQgPSBuZXcgQ2hhbm5lbFN1YmplY3QoeyBidWZmZXJTaXplOiAxMDAgfSk7XG5cdFx0X2NoYW5uZWxDbG9zZWQgPSBuZXcgQ2hhbm5lbFN1YmplY3QoKTtcblx0XHRjb25zdHJ1Y3Rvcihjb25maWcgPSB7fSkge1xuXHRcdFx0dGhpcy5fY29uZmlnID0ge1xuXHRcdFx0XHRuYW1lOiBjb25maWcubmFtZSA/PyBcIndvcmtlclwiLFxuXHRcdFx0XHR3b3JrZXJOYW1lOiBjb25maWcud29ya2VyTmFtZSA/PyBgd29ya2VyLSR7VVVJRHY0KCkuc2xpY2UoMCwgOCl9YCxcblx0XHRcdFx0YXV0b0FjY2VwdENoYW5uZWxzOiBjb25maWcuYXV0b0FjY2VwdENoYW5uZWxzID8/IHRydWUsXG5cdFx0XHRcdGFsbG93ZWRDaGFubmVsczogY29uZmlnLmFsbG93ZWRDaGFubmVscyA/PyBbXSxcblx0XHRcdFx0bWF4Q2hhbm5lbHM6IGNvbmZpZy5tYXhDaGFubmVscyA/PyAxMDAsXG5cdFx0XHRcdGF1dG9Db25uZWN0OiBjb25maWcuYXV0b0Nvbm5lY3QgPz8gdHJ1ZSxcblx0XHRcdFx0dXNlR2xvYmFsU2VsZjogdHJ1ZSxcblx0XHRcdFx0ZGVmYXVsdE9wdGlvbnM6IGNvbmZpZy5kZWZhdWx0T3B0aW9ucyA/PyB7fSxcblx0XHRcdFx0aXNvbGF0ZWRTdG9yYWdlOiBjb25maWcuaXNvbGF0ZWRTdG9yYWdlID8/IGZhbHNlLFxuXHRcdFx0XHQuLi5jb25maWdcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9jb250ZXh0ID0gY3JlYXRlQ2hhbm5lbENvbnRleHQoe1xuXHRcdFx0XHRuYW1lOiB0aGlzLl9jb25maWcubmFtZSxcblx0XHRcdFx0dXNlR2xvYmFsU2VsZjogdHJ1ZSxcblx0XHRcdFx0ZGVmYXVsdE9wdGlvbnM6IGNvbmZpZy5kZWZhdWx0T3B0aW9uc1xuXHRcdFx0fSk7XG5cdFx0XHR0aGlzLl9zZXR1cE1lc3NhZ2VMaXN0ZW5lcigpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIE9ic2VydmFibGU6IE5ldyBpbmNvbWluZyBjb25uZWN0aW9uIHJlcXVlc3RzXG5cdFx0Ki9cblx0XHRnZXQgb25Db25uZWN0aW9uKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2luY29taW5nQ29ubmVjdGlvbnM7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogT2JzZXJ2YWJsZTogQ2hhbm5lbCBjcmVhdGVkIGV2ZW50c1xuXHRcdCovXG5cdFx0Z2V0IG9uQ2hhbm5lbENyZWF0ZWQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbENyZWF0ZWQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogT2JzZXJ2YWJsZTogQ2hhbm5lbCBjbG9zZWQgZXZlbnRzXG5cdFx0Ki9cblx0XHRnZXQgb25DaGFubmVsQ2xvc2VkKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NoYW5uZWxDbG9zZWQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogU3Vic2NyaWJlIHRvIGluY29taW5nIGNvbm5lY3Rpb25zXG5cdFx0Ki9cblx0XHRzdWJzY3JpYmVDb25uZWN0aW9ucyhoYW5kbGVyKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faW5jb21pbmdDb25uZWN0aW9ucy5zdWJzY3JpYmUoaGFuZGxlcik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogU3Vic2NyaWJlIHRvIGNoYW5uZWwgY3JlYXRpb25cblx0XHQqL1xuXHRcdHN1YnNjcmliZUNoYW5uZWxDcmVhdGVkKGhhbmRsZXIpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jaGFubmVsQ3JlYXRlZC5zdWJzY3JpYmUoaGFuZGxlcik7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQWNjZXB0IGFuIGluY29taW5nIGNvbm5lY3Rpb24gYW5kIGNyZWF0ZSB0aGUgY2hhbm5lbFxuXHRcdCovXG5cdFx0YWNjZXB0Q29ubmVjdGlvbihjb25uZWN0aW9uKSB7XG5cdFx0XHRpZiAoIXRoaXMuX2NhbkFjY2VwdENoYW5uZWwoY29ubmVjdGlvbi5jaGFubmVsKSkgcmV0dXJuIG51bGw7XG5cdFx0XHRjb25zdCBlbmRwb2ludCA9IHRoaXMuX2NvbnRleHQuY3JlYXRlQ2hhbm5lbChjb25uZWN0aW9uLmNoYW5uZWwsIGNvbm5lY3Rpb24ub3B0aW9ucyk7XG5cdFx0XHRpZiAoY29ubmVjdGlvbi5wb3J0KSB7XG5cdFx0XHRcdGNvbm5lY3Rpb24ucG9ydC5zdGFydD8uKCk7XG5cdFx0XHRcdGVuZHBvaW50LmhhbmRsZXIuY3JlYXRlUmVtb3RlQ2hhbm5lbChjb25uZWN0aW9uLnNlbmRlciwgY29ubmVjdGlvbi5vcHRpb25zLCBjb25uZWN0aW9uLnBvcnQpO1xuXHRcdFx0fVxuXHRcdFx0dGhpcy5fY2hhbm5lbENyZWF0ZWQubmV4dCh7XG5cdFx0XHRcdGNoYW5uZWw6IGNvbm5lY3Rpb24uY2hhbm5lbCxcblx0XHRcdFx0ZW5kcG9pbnQsXG5cdFx0XHRcdHNlbmRlcjogY29ubmVjdGlvbi5zZW5kZXIsXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0fSk7XG5cdFx0XHR0aGlzLl9wb3N0Q2hhbm5lbENyZWF0ZWQoY29ubmVjdGlvbi5jaGFubmVsLCBjb25uZWN0aW9uLnNlbmRlciwgY29ubmVjdGlvbi5pZCk7XG5cdFx0XHRyZXR1cm4gZW5kcG9pbnQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ3JlYXRlIGEgbmV3IGNoYW5uZWwgaW4gdGhpcyB3b3JrZXIgY29udGV4dFxuXHRcdCovXG5cdFx0Y3JlYXRlQ2hhbm5lbChuYW1lLCBvcHRpb25zKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY29udGV4dC5jcmVhdGVDaGFubmVsKG5hbWUsIG9wdGlvbnMpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIEdldCBhbiBleGlzdGluZyBjaGFubmVsXG5cdFx0Ki9cblx0XHRnZXRDaGFubmVsKG5hbWUpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb250ZXh0LmdldENoYW5uZWwobmFtZSk7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2hlY2sgaWYgY2hhbm5lbCBleGlzdHNcblx0XHQqL1xuXHRcdGhhc0NoYW5uZWwobmFtZSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NvbnRleHQuaGFzQ2hhbm5lbChuYW1lKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgYWxsIGNoYW5uZWwgbmFtZXNcblx0XHQqL1xuXHRcdGdldENoYW5uZWxOYW1lcygpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb250ZXh0LmdldENoYW5uZWxOYW1lcygpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFF1ZXJ5IGN1cnJlbnRseSB0cmFja2VkIGNoYW5uZWwgY29ubmVjdGlvbnMgaW4gdGhpcyB3b3JrZXIuXG5cdFx0Ki9cblx0XHRxdWVyeUNvbm5lY3Rpb25zKHF1ZXJ5ID0ge30pIHtcblx0XHRcdHJldHVybiB0aGlzLl9jb250ZXh0LnF1ZXJ5Q29ubmVjdGlvbnMocXVlcnkpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIE5vdGlmeSBhY3RpdmUgY29ubmVjdGlvbnMgKHVzZWZ1bCBmb3Igd29ya2VyPC0+aG9zdCBzeW5jKS5cblx0XHQqL1xuXHRcdG5vdGlmeUNvbm5lY3Rpb25zKHBheWxvYWQgPSB7fSwgcXVlcnkgPSB7fSkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NvbnRleHQubm90aWZ5Q29ubmVjdGlvbnMocGF5bG9hZCwgcXVlcnkpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIENsb3NlIGEgc3BlY2lmaWMgY2hhbm5lbFxuXHRcdCovXG5cdFx0Y2xvc2VDaGFubmVsKG5hbWUpIHtcblx0XHRcdGNvbnN0IGNsb3NlZCA9IHRoaXMuX2NvbnRleHQuY2xvc2VDaGFubmVsKG5hbWUpO1xuXHRcdFx0aWYgKGNsb3NlZCkgdGhpcy5fY2hhbm5lbENsb3NlZC5uZXh0KHtcblx0XHRcdFx0Y2hhbm5lbDogbmFtZSxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpXG5cdFx0XHR9KTtcblx0XHRcdHJldHVybiBjbG9zZWQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IHRoZSB1bmRlcmx5aW5nIGNvbnRleHRcblx0XHQqL1xuXHRcdGdldCBjb250ZXh0KCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NvbnRleHQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogR2V0IHdvcmtlciBjb25maWd1cmF0aW9uXG5cdFx0Ki9cblx0XHRnZXQgY29uZmlnKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2NvbmZpZztcblx0XHR9XG5cdFx0X3NldHVwTWVzc2FnZUxpc3RlbmVyKCkge1xuXHRcdFx0Y29uc3QgdGFyZ2V0ID0gdHlwZW9mIGdsb2JhbFRoaXMgIT09IFwidW5kZWZpbmVkXCIgPyBnbG9iYWxUaGlzIDogbnVsbDtcblx0XHRcdGlmICh0eXBlb2YgdGFyZ2V0Py5hZGRFdmVudExpc3RlbmVyICE9PSBcImZ1bmN0aW9uXCIpIHJldHVybjtcblx0XHRcdHRhcmdldC5hZGRFdmVudExpc3RlbmVyKFwibWVzc2FnZVwiLCAoKGV2ZW50KSA9PiB7XG5cdFx0XHRcdHRoaXMuX2hhbmRsZUluY29taW5nTWVzc2FnZShldmVudCk7XG5cdFx0XHR9KSk7XG5cdFx0fVxuXHRcdF9oYW5kbGVJbmNvbWluZ01lc3NhZ2UoZXZlbnQpIHtcblx0XHRcdGNvbnN0IGRhdGEgPSBldmVudC5kYXRhO1xuXHRcdFx0aWYgKCFkYXRhIHx8IHR5cGVvZiBkYXRhICE9PSBcIm9iamVjdFwiKSByZXR1cm47XG5cdFx0XHRzd2l0Y2ggKGRhdGEudHlwZSkge1xuXHRcdFx0XHRjYXNlIFwiY3JlYXRlQ2hhbm5lbFwiOlxuXHRcdFx0XHRcdHRoaXMuX2hhbmRsZUNyZWF0ZUNoYW5uZWwoZGF0YSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJjb25uZWN0Q2hhbm5lbFwiOlxuXHRcdFx0XHRcdHRoaXMuX2hhbmRsZUNvbm5lY3RDaGFubmVsKGRhdGEpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlIFwiYWRkUG9ydFwiOlxuXHRcdFx0XHRcdHRoaXMuX2hhbmRsZUFkZFBvcnQoZGF0YSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJsaXN0Q2hhbm5lbHNcIjpcblx0XHRcdFx0XHR0aGlzLl9oYW5kbGVMaXN0Q2hhbm5lbHMoZGF0YSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJjbG9zZUNoYW5uZWxcIjpcblx0XHRcdFx0XHR0aGlzLl9oYW5kbGVDbG9zZUNoYW5uZWwoZGF0YSk7XG5cdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdGNhc2UgXCJwaW5nXCI6XG5cdFx0XHRcdFx0cG9zdE1lc3NhZ2Uoe1xuXHRcdFx0XHRcdFx0dHlwZTogXCJwb25nXCIsXG5cdFx0XHRcdFx0XHRpZDogZGF0YS5pZCxcblx0XHRcdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRkZWZhdWx0OiBpZiAoZGF0YS5jaGFubmVsICYmIHRoaXMuX2NvbnRleHQuaGFzQ2hhbm5lbChkYXRhLmNoYW5uZWwpKSAodGhpcy5fY29udGV4dC5nZXRDaGFubmVsKGRhdGEuY2hhbm5lbCk/LmhhbmRsZXIpPy5oYW5kbGVBbmRSZXNwb25zZT8uKGRhdGEucGF5bG9hZCwgZGF0YS5yZXFJZCk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdF9oYW5kbGVDcmVhdGVDaGFubmVsKGRhdGEpIHtcblx0XHRcdGNvbnN0IGNvbm5lY3Rpb24gPSB7XG5cdFx0XHRcdGlkOiBkYXRhLnJlcUlkID8/IFVVSUR2NCgpLFxuXHRcdFx0XHRjaGFubmVsOiBkYXRhLmNoYW5uZWwsXG5cdFx0XHRcdHNlbmRlcjogZGF0YS5zZW5kZXIgPz8gXCJ1bmtub3duXCIsXG5cdFx0XHRcdHR5cGU6IFwiY2hhbm5lbFwiLFxuXHRcdFx0XHRwb3J0OiBkYXRhLm1lc3NhZ2VQb3J0LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KCksXG5cdFx0XHRcdG9wdGlvbnM6IGRhdGEub3B0aW9uc1xuXHRcdFx0fTtcblx0XHRcdHRoaXMuX2luY29taW5nQ29ubmVjdGlvbnMubmV4dChjb25uZWN0aW9uKTtcblx0XHRcdGlmICh0aGlzLl9jb25maWcuYXV0b0FjY2VwdENoYW5uZWxzKSB0aGlzLmFjY2VwdENvbm5lY3Rpb24oY29ubmVjdGlvbik7XG5cdFx0fVxuXHRcdF9oYW5kbGVDb25uZWN0Q2hhbm5lbChkYXRhKSB7XG5cdFx0XHRjb25zdCBjb25uZWN0aW9uID0ge1xuXHRcdFx0XHRpZDogZGF0YS5yZXFJZCA/PyBVVUlEdjQoKSxcblx0XHRcdFx0Y2hhbm5lbDogZGF0YS5jaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IGRhdGEuc2VuZGVyID8/IFwidW5rbm93blwiLFxuXHRcdFx0XHR0eXBlOiBkYXRhLnBvcnRUeXBlID8/IFwiY2hhbm5lbFwiLFxuXHRcdFx0XHRwb3J0OiBkYXRhLnBvcnQsXG5cdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKSxcblx0XHRcdFx0b3B0aW9uczogZGF0YS5vcHRpb25zXG5cdFx0XHR9O1xuXHRcdFx0dGhpcy5faW5jb21pbmdDb25uZWN0aW9ucy5uZXh0KGNvbm5lY3Rpb24pO1xuXHRcdFx0aWYgKHRoaXMuX2NvbmZpZy5hdXRvQWNjZXB0Q2hhbm5lbHMgJiYgdGhpcy5fY2FuQWNjZXB0Q2hhbm5lbChkYXRhLmNoYW5uZWwpKSB7XG5cdFx0XHRcdGNvbnN0IGVuZHBvaW50ID0gdGhpcy5fY29udGV4dC5nZXRPckNyZWF0ZUNoYW5uZWwoZGF0YS5jaGFubmVsLCBkYXRhLm9wdGlvbnMpO1xuXHRcdFx0XHRpZiAoZGF0YS5wb3J0KSB7XG5cdFx0XHRcdFx0ZGF0YS5wb3J0LnN0YXJ0Py4oKTtcblx0XHRcdFx0XHRlbmRwb2ludC5oYW5kbGVyLmNyZWF0ZVJlbW90ZUNoYW5uZWwoZGF0YS5zZW5kZXIsIGRhdGEub3B0aW9ucywgZGF0YS5wb3J0KTtcblx0XHRcdFx0fVxuXHRcdFx0XHRwb3N0TWVzc2FnZSh7XG5cdFx0XHRcdFx0dHlwZTogXCJjaGFubmVsQ29ubmVjdGVkXCIsXG5cdFx0XHRcdFx0Y2hhbm5lbDogZGF0YS5jaGFubmVsLFxuXHRcdFx0XHRcdHJlcUlkOiBkYXRhLnJlcUlkXG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRfaGFuZGxlQWRkUG9ydChkYXRhKSB7XG5cdFx0XHRpZiAoIWRhdGEucG9ydCB8fCAhZGF0YS5jaGFubmVsKSByZXR1cm47XG5cdFx0XHRjb25zdCBjb25uZWN0aW9uID0ge1xuXHRcdFx0XHRpZDogZGF0YS5yZXFJZCA/PyBVVUlEdjQoKSxcblx0XHRcdFx0Y2hhbm5lbDogZGF0YS5jaGFubmVsLFxuXHRcdFx0XHRzZW5kZXI6IGRhdGEuc2VuZGVyID8/IFwidW5rbm93blwiLFxuXHRcdFx0XHR0eXBlOiBcInBvcnRcIixcblx0XHRcdFx0cG9ydDogZGF0YS5wb3J0LFxuXHRcdFx0XHR0aW1lc3RhbXA6IERhdGUubm93KCksXG5cdFx0XHRcdG9wdGlvbnM6IGRhdGEub3B0aW9uc1xuXHRcdFx0fTtcblx0XHRcdHRoaXMuX2luY29taW5nQ29ubmVjdGlvbnMubmV4dChjb25uZWN0aW9uKTtcblx0XHRcdGlmICh0aGlzLl9jb25maWcuYXV0b0FjY2VwdENoYW5uZWxzKSB0aGlzLmFjY2VwdENvbm5lY3Rpb24oY29ubmVjdGlvbik7XG5cdFx0fVxuXHRcdF9oYW5kbGVMaXN0Q2hhbm5lbHMoZGF0YSkge1xuXHRcdFx0cG9zdE1lc3NhZ2Uoe1xuXHRcdFx0XHR0eXBlOiBcImNoYW5uZWxMaXN0XCIsXG5cdFx0XHRcdGNoYW5uZWxzOiB0aGlzLmdldENoYW5uZWxOYW1lcygpLFxuXHRcdFx0XHRyZXFJZDogZGF0YS5yZXFJZFxuXHRcdFx0fSk7XG5cdFx0fVxuXHRcdF9oYW5kbGVDbG9zZUNoYW5uZWwoZGF0YSkge1xuXHRcdFx0aWYgKGRhdGEuY2hhbm5lbCkge1xuXHRcdFx0XHR0aGlzLmNsb3NlQ2hhbm5lbChkYXRhLmNoYW5uZWwpO1xuXHRcdFx0XHRwb3N0TWVzc2FnZSh7XG5cdFx0XHRcdFx0dHlwZTogXCJjaGFubmVsQ2xvc2VkXCIsXG5cdFx0XHRcdFx0Y2hhbm5lbDogZGF0YS5jaGFubmVsLFxuXHRcdFx0XHRcdHJlcUlkOiBkYXRhLnJlcUlkXG5cdFx0XHRcdH0pO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRfY2FuQWNjZXB0Q2hhbm5lbChjaGFubmVsKSB7XG5cdFx0XHRpZiAodGhpcy5fY29udGV4dC5zaXplID49IHRoaXMuX2NvbmZpZy5tYXhDaGFubmVscykgcmV0dXJuIGZhbHNlO1xuXHRcdFx0aWYgKHRoaXMuX2NvbmZpZy5hbGxvd2VkQ2hhbm5lbHMubGVuZ3RoID4gMCkgcmV0dXJuIHRoaXMuX2NvbmZpZy5hbGxvd2VkQ2hhbm5lbHMuaW5jbHVkZXMoY2hhbm5lbCk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdFx0X3Bvc3RDaGFubmVsQ3JlYXRlZChjaGFubmVsLCBzZW5kZXIsIHJlcUlkKSB7XG5cdFx0XHRwb3N0TWVzc2FnZSh7XG5cdFx0XHRcdHR5cGU6IFwiY2hhbm5lbENyZWF0ZWRcIixcblx0XHRcdFx0Y2hhbm5lbCxcblx0XHRcdFx0c2VuZGVyLFxuXHRcdFx0XHRyZXFJZCxcblx0XHRcdFx0dGltZXN0YW1wOiBEYXRlLm5vdygpXG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0Y2xvc2UoKSB7XG5cdFx0XHR0aGlzLl9zdWJzY3JpcHRpb25zLmZvckVhY2goKHMpID0+IHMudW5zdWJzY3JpYmUoKSk7XG5cdFx0XHR0aGlzLl9zdWJzY3JpcHRpb25zID0gW107XG5cdFx0XHR0aGlzLl9pbmNvbWluZ0Nvbm5lY3Rpb25zLmNvbXBsZXRlKCk7XG5cdFx0XHR0aGlzLl9jaGFubmVsQ3JlYXRlZC5jb21wbGV0ZSgpO1xuXHRcdFx0dGhpcy5fY2hhbm5lbENsb3NlZC5jb21wbGV0ZSgpO1xuXHRcdFx0dGhpcy5fY29udGV4dC5jbG9zZSgpO1xuXHRcdH1cblx0fTtcblx0bGV0IFdPUktFUl9DT05URVhUID0gbnVsbDtcblx0LyoqXG5cdCogR2V0IG9yIGNyZWF0ZSB0aGUgd29ya2VyIGNvbnRleHQgc2luZ2xldG9uXG5cdCovXG5cdGZ1bmN0aW9uIGdldFdvcmtlckNvbnRleHQoY29uZmlnKSB7XG5cdFx0aWYgKCFXT1JLRVJfQ09OVEVYVCkgV09SS0VSX0NPTlRFWFQgPSBuZXcgV29ya2VyQ29udGV4dChjb25maWcpO1xuXHRcdHJldHVybiBXT1JLRVJfQ09OVEVYVDtcblx0fVxuXHRsZXQgd29ya2VyQ29udGV4dEluc3RhbmNlID0gbnVsbDtcblx0Y29uc3QgcmVzb2x2ZVdvcmtlckNvbnRleHQgPSAoKSA9PiB7XG5cdFx0aWYgKCF3b3JrZXJDb250ZXh0SW5zdGFuY2UpIHdvcmtlckNvbnRleHRJbnN0YW5jZSA9IGdldFdvcmtlckNvbnRleHQoeyBuYW1lOiBcIndvcmtlclwiIH0pO1xuXHRcdHJldHVybiB3b3JrZXJDb250ZXh0SW5zdGFuY2U7XG5cdH07XG5cdGNvbnN0IHdvcmtlckNvbnRleHQgPSBuZXcgUHJveHkoe30sIHtcblx0XHRnZXQoX3RhcmdldCwgcHJvcCkge1xuXHRcdFx0Y29uc3QgaW5zdGFuY2UgPSByZXNvbHZlV29ya2VyQ29udGV4dCgpO1xuXHRcdFx0Y29uc3QgdmFsdWUgPSBpbnN0YW5jZT8uW3Byb3BdO1xuXHRcdFx0cmV0dXJuIHR5cGVvZiB2YWx1ZSA9PT0gXCJmdW5jdGlvblwiID8gdmFsdWUuYmluZChpbnN0YW5jZSkgOiB2YWx1ZTtcblx0XHR9LFxuXHRcdGhhcyhfdGFyZ2V0LCBwcm9wKSB7XG5cdFx0XHRyZXR1cm4gcHJvcCBpbiByZXNvbHZlV29ya2VyQ29udGV4dCgpO1xuXHRcdH0sXG5cdFx0b3duS2V5cygpIHtcblx0XHRcdHJldHVybiBSZWZsZWN0Lm93bktleXMocmVzb2x2ZVdvcmtlckNvbnRleHQoKSk7XG5cdFx0fSxcblx0XHRnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoX3RhcmdldCwgcHJvcCkge1xuXHRcdFx0Y29uc3QgZGVzY3JpcHRvciA9IFJlZmxlY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHJlc29sdmVXb3JrZXJDb250ZXh0KCksIHByb3ApO1xuXHRcdFx0cmV0dXJuIGRlc2NyaXB0b3IgPyB7XG5cdFx0XHRcdC4uLmRlc2NyaXB0b3IsXG5cdFx0XHRcdGNvbmZpZ3VyYWJsZTogdHJ1ZVxuXHRcdFx0fSA6IHZvaWQgMDtcblx0XHR9XG5cdH0pO1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L3RyYW5zcG9ydC9Qb3J0VHJhbnNwb3J0LnRzXG4vKipcblx0KiBNZXNzYWdlUG9ydC9NZXNzYWdlQ2hhbm5lbCBFbmhhbmNlZCBUcmFuc3BvcnRcblx0KlxuXHQqIEFkdmFuY2VkIHBvcnQtYmFzZWQgY29tbXVuaWNhdGlvbiB3aXRoOlxuXHQqIC0gTWVzc2FnZUNoYW5uZWwgcGFpciBjcmVhdGlvblxuXHQqIC0gUG9ydCBwb29saW5nIGFuZCBtYW5hZ2VtZW50XG5cdCogLSBDcm9zcy1jb250ZXh0IHRyYW5zZmVyIChpZnJhbWUsIHdvcmtlciwgd2luZG93KVxuXHQqIC0gQXV0b21hdGljIHJlY29ubmVjdGlvblxuXHQqIC0gUmVxdWVzdC9yZXNwb25zZSB3aXRoIHRpbWVvdXRcblx0Ki9cblx0dmFyIFBvcnRUcmFuc3BvcnQgPSBjbGFzcyB7XG5cdFx0X2NoYW5uZWxOYW1lO1xuXHRcdF9jb25maWc7XG5cdFx0X3BvcnQ7XG5cdFx0X3N1YnMgPSAvKiBAX19QVVJFX18gKi8gbmV3IFNldCgpO1xuXHRcdF9wZW5kaW5nID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRfbGlzdGVuaW5nID0gZmFsc2U7XG5cdFx0X2NsZWFudXAgPSBudWxsO1xuXHRcdF9wb3J0SWQgPSBVVUlEdjQoKTtcblx0XHRfc3RhdGUgPSBuZXcgQ2hhbm5lbFN1YmplY3QoKTtcblx0XHRfa2VlcEFsaXZlVGltZXIgPSBudWxsO1xuXHRcdGNvbnN0cnVjdG9yKHBvcnQsIF9jaGFubmVsTmFtZSwgX2NvbmZpZyA9IHt9KSB7XG5cdFx0XHR0aGlzLl9jaGFubmVsTmFtZSA9IF9jaGFubmVsTmFtZTtcblx0XHRcdHRoaXMuX2NvbmZpZyA9IF9jb25maWc7XG5cdFx0XHR0aGlzLl9wb3J0ID0gcG9ydDtcblx0XHRcdHRoaXMuX3NldHVwUG9ydCgpO1xuXHRcdFx0aWYgKF9jb25maWcuYXV0b1N0YXJ0ICE9PSBmYWxzZSkgdGhpcy5zdGFydCgpO1xuXHRcdH1cblx0XHRfc2V0dXBQb3J0KCkge1xuXHRcdFx0Y29uc3QgbXNnSGFuZGxlciA9IChlKSA9PiB7XG5cdFx0XHRcdGNvbnN0IGRhdGEgPSBlLmRhdGE7XG5cdFx0XHRcdGlmIChkYXRhLnR5cGUgPT09IFwicmVzcG9uc2VcIiAmJiBkYXRhLnJlcUlkKSB7XG5cdFx0XHRcdFx0Y29uc3QgcCA9IHRoaXMuX3BlbmRpbmcuZ2V0KGRhdGEucmVxSWQpO1xuXHRcdFx0XHRcdGlmIChwKSB7XG5cdFx0XHRcdFx0XHR0aGlzLl9wZW5kaW5nLmRlbGV0ZShkYXRhLnJlcUlkKTtcblx0XHRcdFx0XHRcdGlmIChkYXRhLnBheWxvYWQ/LmVycm9yKSBwLnJlamVjdChuZXcgRXJyb3IoZGF0YS5wYXlsb2FkLmVycm9yKSk7XG5cdFx0XHRcdFx0XHRlbHNlIHAucmVzb2x2ZShkYXRhLnBheWxvYWQ/LnJlc3VsdCA/PyBkYXRhLnBheWxvYWQpO1xuXHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAoZGF0YS50eXBlID09PSBcInNpZ25hbFwiICYmIGRhdGEucGF5bG9hZD8uYWN0aW9uID09PSBcInBpbmdcIikge1xuXHRcdFx0XHRcdHRoaXMuc2VuZCh7XG5cdFx0XHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdFx0XHRjaGFubmVsOiB0aGlzLl9jaGFubmVsTmFtZSxcblx0XHRcdFx0XHRcdHNlbmRlcjogdGhpcy5fcG9ydElkLFxuXHRcdFx0XHRcdFx0dHlwZTogXCJzaWduYWxcIixcblx0XHRcdFx0XHRcdHBheWxvYWQ6IHsgYWN0aW9uOiBcInBvbmdcIiB9XG5cdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGRhdGEucG9ydElkID0gZGF0YS5wb3J0SWQgPz8gdGhpcy5fcG9ydElkO1xuXHRcdFx0XHRmb3IgKGNvbnN0IHMgb2YgdGhpcy5fc3VicykgdHJ5IHtcblx0XHRcdFx0XHRzLm5leHQ/LihkYXRhKTtcblx0XHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRcdHMuZXJyb3I/LihlKTtcblx0XHRcdFx0fVxuXHRcdFx0fTtcblx0XHRcdGNvbnN0IGVyckhhbmRsZXIgPSAoKSA9PiB7XG5cdFx0XHRcdHRoaXMuX3N0YXRlLm5leHQoXCJlcnJvclwiKTtcblx0XHRcdFx0Y29uc3QgZXJyID0gLyogQF9fUFVSRV9fICovIG5ldyBFcnJvcihcIlBvcnQgZXJyb3JcIik7XG5cdFx0XHRcdGZvciAoY29uc3QgcyBvZiB0aGlzLl9zdWJzKSBzLmVycm9yPy4oZXJyKTtcblx0XHRcdH07XG5cdFx0XHR0aGlzLl9wb3J0LmFkZEV2ZW50TGlzdGVuZXIoXCJtZXNzYWdlXCIsIG1zZ0hhbmRsZXIpO1xuXHRcdFx0dGhpcy5fcG9ydC5hZGRFdmVudExpc3RlbmVyKFwibWVzc2FnZWVycm9yXCIsIGVyckhhbmRsZXIpO1xuXHRcdFx0dGhpcy5fY2xlYW51cCA9ICgpID0+IHtcblx0XHRcdFx0dGhpcy5fcG9ydC5yZW1vdmVFdmVudExpc3RlbmVyKFwibWVzc2FnZVwiLCBtc2dIYW5kbGVyKTtcblx0XHRcdFx0dGhpcy5fcG9ydC5yZW1vdmVFdmVudExpc3RlbmVyKFwibWVzc2FnZWVycm9yXCIsIGVyckhhbmRsZXIpO1xuXHRcdFx0fTtcblx0XHR9XG5cdFx0c3RhcnQoKSB7XG5cdFx0XHRpZiAodGhpcy5fbGlzdGVuaW5nKSByZXR1cm47XG5cdFx0XHR0aGlzLl9wb3J0LnN0YXJ0KCk7XG5cdFx0XHR0aGlzLl9saXN0ZW5pbmcgPSB0cnVlO1xuXHRcdFx0dGhpcy5fc3RhdGUubmV4dChcInJlYWR5XCIpO1xuXHRcdFx0aWYgKHRoaXMuX2NvbmZpZy5rZWVwQWxpdmUpIHRoaXMuX3N0YXJ0S2VlcEFsaXZlKCk7XG5cdFx0fVxuXHRcdHNlbmQobXNnLCB0cmFuc2Zlcikge1xuXHRcdFx0Y29uc3QgeyB0cmFuc2ZlcmFibGUsIC4uLmRhdGEgfSA9IG1zZztcblx0XHRcdHRoaXMuX3BvcnQucG9zdE1lc3NhZ2Uoe1xuXHRcdFx0XHQuLi5kYXRhLFxuXHRcdFx0XHRwb3J0SWQ6IHRoaXMuX3BvcnRJZFxuXHRcdFx0fSwgdHJhbnNmZXIgPz8gW10pO1xuXHRcdH1cblx0XHRyZXF1ZXN0KG1zZykge1xuXHRcdFx0Y29uc3QgcmVxSWQgPSBtc2cucmVxSWQgPz8gVVVJRHY0KCk7XG5cdFx0XHRyZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuXHRcdFx0XHRjb25zdCB0aW1lb3V0ID0gc2V0VGltZW91dCgoKSA9PiB7XG5cdFx0XHRcdFx0dGhpcy5fcGVuZGluZy5kZWxldGUocmVxSWQpO1xuXHRcdFx0XHRcdHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiUmVxdWVzdCB0aW1lb3V0XCIpKTtcblx0XHRcdFx0fSwgdGhpcy5fY29uZmlnLnRpbWVvdXQgPz8gM2U0KTtcblx0XHRcdFx0dGhpcy5fcGVuZGluZy5zZXQocmVxSWQsIHtcblx0XHRcdFx0XHRyZXNvbHZlOiAodikgPT4ge1xuXHRcdFx0XHRcdFx0Y2xlYXJUaW1lb3V0KHRpbWVvdXQpO1xuXHRcdFx0XHRcdFx0cmVzb2x2ZSh2KTtcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdHJlamVjdDogKGUpID0+IHtcblx0XHRcdFx0XHRcdGNsZWFyVGltZW91dCh0aW1lb3V0KTtcblx0XHRcdFx0XHRcdHJlamVjdChlKTtcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdHRpbWVzdGFtcDogRGF0ZS5ub3coKVxuXHRcdFx0XHR9KTtcblx0XHRcdFx0dGhpcy5zZW5kKHtcblx0XHRcdFx0XHQuLi5tc2csXG5cdFx0XHRcdFx0cmVxSWQsXG5cdFx0XHRcdFx0dHlwZTogXCJyZXF1ZXN0XCJcblx0XHRcdFx0fSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0c3Vic2NyaWJlKG9ic2VydmVyKSB7XG5cdFx0XHRjb25zdCBvYnMgPSB0eXBlb2Ygb2JzZXJ2ZXIgPT09IFwiZnVuY3Rpb25cIiA/IHsgbmV4dDogb2JzZXJ2ZXIgfSA6IG9ic2VydmVyO1xuXHRcdFx0dGhpcy5fc3Vicy5hZGQob2JzKTtcblx0XHRcdHJldHVybiB7XG5cdFx0XHRcdGNsb3NlZDogZmFsc2UsXG5cdFx0XHRcdHVuc3Vic2NyaWJlOiAoKSA9PiB7XG5cdFx0XHRcdFx0dGhpcy5fc3Vicy5kZWxldGUob2JzKTtcblx0XHRcdFx0fVxuXHRcdFx0fTtcblx0XHR9XG5cdFx0X3N0YXJ0S2VlcEFsaXZlKCkge1xuXHRcdFx0dGhpcy5fa2VlcEFsaXZlVGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB7XG5cdFx0XHRcdHRoaXMuc2VuZCh7XG5cdFx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHRcdGNoYW5uZWw6IHRoaXMuX2NoYW5uZWxOYW1lLFxuXHRcdFx0XHRcdHNlbmRlcjogdGhpcy5fcG9ydElkLFxuXHRcdFx0XHRcdHR5cGU6IFwic2lnbmFsXCIsXG5cdFx0XHRcdFx0cGF5bG9hZDogeyBhY3Rpb246IFwicGluZ1wiIH1cblx0XHRcdFx0fSk7XG5cdFx0XHR9LCB0aGlzLl9jb25maWcua2VlcEFsaXZlSW50ZXJ2YWwgPz8gM2U0KTtcblx0XHR9XG5cdFx0Y2xvc2UoKSB7XG5cdFx0XHRpZiAodGhpcy5fa2VlcEFsaXZlVGltZXIpIHtcblx0XHRcdFx0Y2xlYXJJbnRlcnZhbCh0aGlzLl9rZWVwQWxpdmVUaW1lcik7XG5cdFx0XHRcdHRoaXMuX2tlZXBBbGl2ZVRpbWVyID0gbnVsbDtcblx0XHRcdH1cblx0XHRcdHRoaXMuX2NsZWFudXA/LigpO1xuXHRcdFx0dGhpcy5fc3Vicy5mb3JFYWNoKChzKSA9PiBzLmNvbXBsZXRlPy4oKSk7XG5cdFx0XHR0aGlzLl9zdWJzLmNsZWFyKCk7XG5cdFx0XHR0aGlzLl9wb3J0LmNsb3NlKCk7XG5cdFx0XHR0aGlzLl9zdGF0ZS5uZXh0KFwiY2xvc2VkXCIpO1xuXHRcdH1cblx0XHRnZXQgcG9ydCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9wb3J0O1xuXHRcdH1cblx0XHRnZXQgcG9ydElkKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3BvcnRJZDtcblx0XHR9XG5cdFx0Z2V0IGlzTGlzdGVuaW5nKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX2xpc3RlbmluZztcblx0XHR9XG5cdFx0Z2V0IHN0YXRlKCkge1xuXHRcdFx0cmV0dXJuIHRoaXMuX3N0YXRlO1xuXHRcdH1cblx0XHRnZXQgY2hhbm5lbE5hbWUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbE5hbWU7XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBDcmVhdGUgYSBNZXNzYWdlQ2hhbm5lbCBwYWlyIHdpdGggY29uZmlndXJlZCBsb2NhbCB0cmFuc3BvcnRcblx0Ki9cblx0ZnVuY3Rpb24gY3JlYXRlQ2hhbm5lbFBhaXIoY2hhbm5lbE5hbWUsIGNvbmZpZykge1xuXHRcdGNvbnN0IGNoYW5uZWwgPSBuZXcgTWVzc2FnZUNoYW5uZWwoKTtcblx0XHRyZXR1cm4ge1xuXHRcdFx0bG9jYWw6IG5ldyBQb3J0VHJhbnNwb3J0KGNoYW5uZWwucG9ydDEsIGNoYW5uZWxOYW1lLCBjb25maWcpLFxuXHRcdFx0cmVtb3RlOiBjaGFubmVsLnBvcnQyLFxuXHRcdFx0dHJhbnNmZXI6ICgpID0+IHtcblx0XHRcdFx0cmV0dXJuIGNoYW5uZWwucG9ydDI7XG5cdFx0XHR9XG5cdFx0fTtcblx0fVxuXHR2YXIgUG9ydFBvb2wgPSBjbGFzcyB7XG5cdFx0X2RlZmF1bHRDb25maWc7XG5cdFx0X2NoYW5uZWxzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRfbWFpblBvcnQgPSBudWxsO1xuXHRcdF9zdWJzID0gLyogQF9fUFVSRV9fICovIG5ldyBTZXQoKTtcblx0XHRjb25zdHJ1Y3RvcihfZGVmYXVsdENvbmZpZyA9IHt9KSB7XG5cdFx0XHR0aGlzLl9kZWZhdWx0Q29uZmlnID0gX2RlZmF1bHRDb25maWc7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ3JlYXRlIG5ldyBjaGFubmVsIGluIHBvb2xcblx0XHQqL1xuXHRcdGNyZWF0ZShjaGFubmVsTmFtZSwgY29uZmlnKSB7XG5cdFx0XHRjb25zdCByZXN1bHQgPSBjcmVhdGVDaGFubmVsUGFpcihjaGFubmVsTmFtZSwge1xuXHRcdFx0XHQuLi50aGlzLl9kZWZhdWx0Q29uZmlnLFxuXHRcdFx0XHQuLi5jb25maWdcblx0XHRcdH0pO1xuXHRcdFx0cmVzdWx0LmxvY2FsLnN1YnNjcmliZSh7IG5leHQ6IChtc2cpID0+IHtcblx0XHRcdFx0Zm9yIChjb25zdCBzIG9mIHRoaXMuX3N1YnMpIHRyeSB7XG5cdFx0XHRcdFx0cy5uZXh0Py4obXNnKTtcblx0XHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRcdHMuZXJyb3I/LihlKTtcblx0XHRcdFx0fVxuXHRcdFx0fSB9KTtcblx0XHRcdHRoaXMuX2NoYW5uZWxzLnNldChjaGFubmVsTmFtZSwgcmVzdWx0LmxvY2FsKTtcblx0XHRcdHJldHVybiByZXN1bHQ7XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQWRkIGV4aXN0aW5nIHBvcnQgdG8gcG9vbFxuXHRcdCovXG5cdFx0YWRkKGNoYW5uZWxOYW1lLCBwb3J0LCBjb25maWcpIHtcblx0XHRcdGNvbnN0IHRyYW5zcG9ydCA9IG5ldyBQb3J0VHJhbnNwb3J0KHBvcnQsIGNoYW5uZWxOYW1lLCB7XG5cdFx0XHRcdC4uLnRoaXMuX2RlZmF1bHRDb25maWcsXG5cdFx0XHRcdC4uLmNvbmZpZ1xuXHRcdFx0fSk7XG5cdFx0XHR0cmFuc3BvcnQuc3Vic2NyaWJlKHsgbmV4dDogKG1zZykgPT4ge1xuXHRcdFx0XHRmb3IgKGNvbnN0IHMgb2YgdGhpcy5fc3VicykgdHJ5IHtcblx0XHRcdFx0XHRzLm5leHQ/Lihtc2cpO1xuXHRcdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdFx0cy5lcnJvcj8uKGUpO1xuXHRcdFx0XHR9XG5cdFx0XHR9IH0pO1xuXHRcdFx0dGhpcy5fY2hhbm5lbHMuc2V0KGNoYW5uZWxOYW1lLCB0cmFuc3BvcnQpO1xuXHRcdFx0cmV0dXJuIHRyYW5zcG9ydDtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBHZXQgY2hhbm5lbCBieSBuYW1lXG5cdFx0Ki9cblx0XHRnZXQoY2hhbm5lbE5hbWUpIHtcblx0XHRcdHJldHVybiB0aGlzLl9jaGFubmVscy5nZXQoY2hhbm5lbE5hbWUpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFNlbmQgdG8gc3BlY2lmaWMgY2hhbm5lbFxuXHRcdCovXG5cdFx0c2VuZChjaGFubmVsTmFtZSwgbXNnLCB0cmFuc2Zlcikge1xuXHRcdFx0dGhpcy5fY2hhbm5lbHMuZ2V0KGNoYW5uZWxOYW1lKT8uc2VuZChtc2csIHRyYW5zZmVyKTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBCcm9hZGNhc3QgdG8gYWxsIGNoYW5uZWxzXG5cdFx0Ki9cblx0XHRicm9hZGNhc3QobXNnLCB0cmFuc2Zlcikge1xuXHRcdFx0Zm9yIChjb25zdCB0cmFuc3BvcnQgb2YgdGhpcy5fY2hhbm5lbHMudmFsdWVzKCkpIHRyYW5zcG9ydC5zZW5kKG1zZywgdHJhbnNmZXIpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFJlcXVlc3Qgb24gc3BlY2lmaWMgY2hhbm5lbFxuXHRcdCovXG5cdFx0cmVxdWVzdChjaGFubmVsTmFtZSwgbXNnKSB7XG5cdFx0XHRjb25zdCBjaGFubmVsID0gdGhpcy5fY2hhbm5lbHMuZ2V0KGNoYW5uZWxOYW1lKTtcblx0XHRcdGlmICghY2hhbm5lbCkgcmV0dXJuIFByb21pc2UucmVqZWN0KC8qIEBfX1BVUkVfXyAqLyBuZXcgRXJyb3IoYENoYW5uZWwgJHtjaGFubmVsTmFtZX0gbm90IGZvdW5kYCkpO1xuXHRcdFx0cmV0dXJuIGNoYW5uZWwucmVxdWVzdChtc2cpO1xuXHRcdH1cblx0XHQvKipcblx0XHQqIFN1YnNjcmliZSB0byBhbGwgY2hhbm5lbHNcblx0XHQqL1xuXHRcdHN1YnNjcmliZShvYnNlcnZlcikge1xuXHRcdFx0Y29uc3Qgb2JzID0gdHlwZW9mIG9ic2VydmVyID09PSBcImZ1bmN0aW9uXCIgPyB7IG5leHQ6IG9ic2VydmVyIH0gOiBvYnNlcnZlcjtcblx0XHRcdHRoaXMuX3N1YnMuYWRkKG9icyk7XG5cdFx0XHRyZXR1cm4ge1xuXHRcdFx0XHRjbG9zZWQ6IGZhbHNlLFxuXHRcdFx0XHR1bnN1YnNjcmliZTogKCkgPT4ge1xuXHRcdFx0XHRcdHRoaXMuX3N1YnMuZGVsZXRlKG9icyk7XG5cdFx0XHRcdH1cblx0XHRcdH07XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogUmVtb3ZlIGNoYW5uZWxcblx0XHQqL1xuXHRcdHJlbW92ZShjaGFubmVsTmFtZSkge1xuXHRcdFx0Y29uc3QgY2hhbm5lbCA9IHRoaXMuX2NoYW5uZWxzLmdldChjaGFubmVsTmFtZSk7XG5cdFx0XHRpZiAoY2hhbm5lbCkge1xuXHRcdFx0XHRjaGFubmVsLmNsb3NlKCk7XG5cdFx0XHRcdHRoaXMuX2NoYW5uZWxzLmRlbGV0ZShjaGFubmVsTmFtZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8qKlxuXHRcdCogQ2xvc2UgYWxsIGNoYW5uZWxzXG5cdFx0Ki9cblx0XHRjbG9zZSgpIHtcblx0XHRcdHRoaXMuX3N1YnMuZm9yRWFjaCgocykgPT4gcy5jb21wbGV0ZT8uKCkpO1xuXHRcdFx0dGhpcy5fc3Vicy5jbGVhcigpO1xuXHRcdFx0Zm9yIChjb25zdCBjaGFubmVsIG9mIHRoaXMuX2NoYW5uZWxzLnZhbHVlcygpKSBjaGFubmVsLmNsb3NlKCk7XG5cdFx0XHR0aGlzLl9jaGFubmVscy5jbGVhcigpO1xuXHRcdH1cblx0XHRnZXQgY2hhbm5lbE5hbWVzKCkge1xuXHRcdFx0cmV0dXJuIEFycmF5LmZyb20odGhpcy5fY2hhbm5lbHMua2V5cygpKTtcblx0XHR9XG5cdFx0Z2V0IHNpemUoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5fY2hhbm5lbHMuc2l6ZTtcblx0XHR9XG5cdH07XG5cdC8qKlxuXHQqIENvbm5lY3QgdG8gd2luZG93L2lmcmFtZSB2aWEgTWVzc2FnZUNoYW5uZWxcblx0Ki9cblx0dmFyIFdpbmRvd1BvcnRDb25uZWN0b3IgPSBjbGFzcyB7XG5cdFx0X3RhcmdldDtcblx0XHRfY2hhbm5lbE5hbWU7XG5cdFx0X2NvbmZpZztcblx0XHRfdHJhbnNwb3J0ID0gbnVsbDtcblx0XHRfc3RhdGUgPSBuZXcgQ2hhbm5lbFN1YmplY3QoKTtcblx0XHRfaGFuZHNoYWtlQ29tcGxldGUgPSBmYWxzZTtcblx0XHRjb25zdHJ1Y3RvcihfdGFyZ2V0LCBfY2hhbm5lbE5hbWUsIF9jb25maWcgPSB7fSkge1xuXHRcdFx0dGhpcy5fdGFyZ2V0ID0gX3RhcmdldDtcblx0XHRcdHRoaXMuX2NoYW5uZWxOYW1lID0gX2NoYW5uZWxOYW1lO1xuXHRcdFx0dGhpcy5fY29uZmlnID0gX2NvbmZpZztcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBJbml0aWF0ZSBjb25uZWN0aW9uIHRvIHRhcmdldCB3aW5kb3dcblx0XHQqL1xuXHRcdGFzeW5jIGNvbm5lY3QoKSB7XG5cdFx0XHRpZiAodGhpcy5fdHJhbnNwb3J0ICYmIHRoaXMuX2hhbmRzaGFrZUNvbXBsZXRlKSByZXR1cm4gdGhpcy5fdHJhbnNwb3J0O1xuXHRcdFx0dGhpcy5fc3RhdGUubmV4dChcImNvbm5lY3RpbmdcIik7XG5cdFx0XHRjb25zdCB7IGxvY2FsLCByZW1vdGUgfSA9IGNyZWF0ZUNoYW5uZWxQYWlyKHRoaXMuX2NoYW5uZWxOYW1lLCB0aGlzLl9jb25maWcpO1xuXHRcdFx0dGhpcy5fdGFyZ2V0LnBvc3RNZXNzYWdlKHtcblx0XHRcdFx0dHlwZTogXCJwb3J0LWNvbm5lY3RcIixcblx0XHRcdFx0Y2hhbm5lbE5hbWU6IHRoaXMuX2NoYW5uZWxOYW1lLFxuXHRcdFx0XHRwb3J0SWQ6IGxvY2FsLnBvcnRJZFxuXHRcdFx0fSwgdGhpcy5fY29uZmlnLnRhcmdldE9yaWdpbiA/PyBcIipcIiwgW3JlbW90ZV0pO1xuXHRcdFx0cmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdGltZW91dCA9IHNldFRpbWVvdXQoKCkgPT4ge1xuXHRcdFx0XHRcdHJlamVjdCgvKiBAX19QVVJFX18gKi8gbmV3IEVycm9yKFwiSGFuZHNoYWtlIHRpbWVvdXRcIikpO1xuXHRcdFx0XHRcdHRoaXMuX3N0YXRlLm5leHQoXCJlcnJvclwiKTtcblx0XHRcdFx0fSwgdGhpcy5fY29uZmlnLmhhbmRzaGFrZVRpbWVvdXQgPz8gMWU0KTtcblx0XHRcdFx0Y29uc3Qgc3ViID0gbG9jYWwuc3Vic2NyaWJlKHsgbmV4dDogKG1zZykgPT4ge1xuXHRcdFx0XHRcdGlmIChtc2cudHlwZSA9PT0gXCJzaWduYWxcIiAmJiBtc2cucGF5bG9hZD8uYWN0aW9uID09PSBcImhhbmRzaGFrZS1hY2tcIikge1xuXHRcdFx0XHRcdFx0Y2xlYXJUaW1lb3V0KHRpbWVvdXQpO1xuXHRcdFx0XHRcdFx0dGhpcy5faGFuZHNoYWtlQ29tcGxldGUgPSB0cnVlO1xuXHRcdFx0XHRcdFx0dGhpcy5fdHJhbnNwb3J0ID0gbG9jYWw7XG5cdFx0XHRcdFx0XHR0aGlzLl9zdGF0ZS5uZXh0KFwiY29ubmVjdGVkXCIpO1xuXHRcdFx0XHRcdFx0c3ViLnVuc3Vic2NyaWJlKCk7XG5cdFx0XHRcdFx0XHRyZXNvbHZlKGxvY2FsKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gfSk7XG5cdFx0XHR9KTtcblx0XHR9XG5cdFx0LyoqXG5cdFx0KiBMaXN0ZW4gZm9yIGluY29taW5nIGNvbm5lY3Rpb25zICh0YXJnZXQgc2lkZSlcblx0XHQqL1xuXHRcdHN0YXRpYyBsaXN0ZW4oY2hhbm5lbE5hbWUsIGhhbmRsZXIsIGNvbmZpZykge1xuXHRcdFx0Y29uc3QgbXNnSGFuZGxlciA9IChlKSA9PiB7XG5cdFx0XHRcdGlmIChlLmRhdGE/LnR5cGUgIT09IFwicG9ydC1jb25uZWN0XCIgfHwgZS5kYXRhPy5jaGFubmVsTmFtZSAhPT0gY2hhbm5lbE5hbWUpIHJldHVybjtcblx0XHRcdFx0aWYgKCFlLnBvcnRzWzBdKSByZXR1cm47XG5cdFx0XHRcdGNvbnN0IHRyYW5zcG9ydCA9IG5ldyBQb3J0VHJhbnNwb3J0KGUucG9ydHNbMF0sIGNoYW5uZWxOYW1lLCBjb25maWcpO1xuXHRcdFx0XHR0cmFuc3BvcnQuc2VuZCh7XG5cdFx0XHRcdFx0aWQ6IFVVSUR2NCgpLFxuXHRcdFx0XHRcdGNoYW5uZWw6IGNoYW5uZWxOYW1lLFxuXHRcdFx0XHRcdHNlbmRlcjogdHJhbnNwb3J0LnBvcnRJZCxcblx0XHRcdFx0XHR0eXBlOiBcInNpZ25hbFwiLFxuXHRcdFx0XHRcdHBheWxvYWQ6IHsgYWN0aW9uOiBcImhhbmRzaGFrZS1hY2tcIiB9XG5cdFx0XHRcdH0pO1xuXHRcdFx0XHRoYW5kbGVyKHRyYW5zcG9ydCk7XG5cdFx0XHR9O1xuXHRcdFx0Z2xvYmFsVGhpcy5hZGRFdmVudExpc3RlbmVyKFwibWVzc2FnZVwiLCBtc2dIYW5kbGVyKTtcblx0XHRcdHJldHVybiAoKSA9PiBnbG9iYWxUaGlzLnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJtZXNzYWdlXCIsIG1zZ0hhbmRsZXIpO1xuXHRcdH1cblx0XHRkaXNjb25uZWN0KCkge1xuXHRcdFx0dGhpcy5fdHJhbnNwb3J0Py5jbG9zZSgpO1xuXHRcdFx0dGhpcy5fdHJhbnNwb3J0ID0gbnVsbDtcblx0XHRcdHRoaXMuX2hhbmRzaGFrZUNvbXBsZXRlID0gZmFsc2U7XG5cdFx0XHR0aGlzLl9zdGF0ZS5uZXh0KFwiZGlzY29ubmVjdGVkXCIpO1xuXHRcdH1cblx0XHRnZXQgaXNDb25uZWN0ZWQoKSB7XG5cdFx0XHRyZXR1cm4gdGhpcy5faGFuZHNoYWtlQ29tcGxldGU7XG5cdFx0fVxuXHRcdGdldCBzdGF0ZSgpIHtcblx0XHRcdHJldHVybiB0aGlzLl9zdGF0ZTtcblx0XHR9XG5cdFx0Z2V0IHRyYW5zcG9ydCgpIHtcblx0XHRcdHJldHVybiB0aGlzLl90cmFuc3BvcnQ7XG5cdFx0fVxuXHR9O1xuXHQvKipcblx0KiBDcmVhdGUgcHJveHkgZm9yIHJlbW90ZSBvYmplY3Qgb3ZlciBQb3J0VHJhbnNwb3J0XG5cdCpcblx0KiBVc2VzIHVuaWZpZWQgUHJveHkgbW9kdWxlIGZvciBjb25zaXN0ZW50IGJlaGF2aW9yLlxuXHQqL1xuXHRmdW5jdGlvbiBjcmVhdGVQb3J0UHJveHkodHJhbnNwb3J0LCB0YXJnZXRQYXRoID0gW10pIHtcblx0XHRyZXR1cm4gY3JlYXRlU2VuZGVyUHJveHkoe1xuXHRcdFx0cmVxdWVzdDogKG1zZykgPT4gdHJhbnNwb3J0LnJlcXVlc3QobXNnKSxcblx0XHRcdGNoYW5uZWxOYW1lOiB0cmFuc3BvcnQuY2hhbm5lbE5hbWUsXG5cdFx0XHRzZW5kZXJJZDogdHJhbnNwb3J0LnBvcnRJZFxuXHRcdH0sIHRhcmdldFBhdGgpO1xuXHR9XG5cdC8qKlxuXHQqIEV4cG9zZSBvYmplY3QgbWV0aG9kcyBvdmVyIFBvcnRUcmFuc3BvcnRcblx0KlxuXHQqIFVzZXMgdW5pZmllZCBQcm94eSBtb2R1bGUncyBleHBvc2UgaGFuZGxlci5cblx0Ki9cblx0ZnVuY3Rpb24gZXhwb3NlT3ZlclBvcnQodHJhbnNwb3J0LCB0YXJnZXQpIHtcblx0XHRjb25zdCBoYW5kbGVyID0gY3JlYXRlRXhwb3NlSGFuZGxlcih0YXJnZXQpO1xuXHRcdHJldHVybiB0cmFuc3BvcnQuc3Vic2NyaWJlKHsgbmV4dDogYXN5bmMgKG1zZykgPT4ge1xuXHRcdFx0aWYgKG1zZy50eXBlICE9PSBcInJlcXVlc3RcIiB8fCAhbXNnLnBheWxvYWQ/LnBhdGgpIHJldHVybjtcblx0XHRcdGNvbnN0IHsgYWN0aW9uLCBwYXRoLCBhcmdzIH0gPSBtc2cucGF5bG9hZDtcblx0XHRcdGxldCByZXN1bHQ7XG5cdFx0XHRsZXQgZXJyb3I7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRyZXN1bHQgPSBhd2FpdCBoYW5kbGVyKGFjdGlvbiwgcGF0aCwgYXJncyA/PyBbXSk7XG5cdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdGVycm9yID0gZSBpbnN0YW5jZW9mIEVycm9yID8gZS5tZXNzYWdlIDogU3RyaW5nKGUpO1xuXHRcdFx0fVxuXHRcdFx0dHJhbnNwb3J0LnNlbmQoe1xuXHRcdFx0XHRpZDogVVVJRHY0KCksXG5cdFx0XHRcdGNoYW5uZWw6IG1zZy5zZW5kZXIsXG5cdFx0XHRcdHNlbmRlcjogdHJhbnNwb3J0LnBvcnRJZCxcblx0XHRcdFx0dHlwZTogXCJyZXNwb25zZVwiLFxuXHRcdFx0XHRyZXFJZDogbXNnLnJlcUlkLFxuXHRcdFx0XHRwYXlsb2FkOiBlcnJvciA/IHsgZXJyb3IgfSA6IHsgcmVzdWx0IH1cblx0XHRcdH0pO1xuXHRcdH0gfSk7XG5cdH1cblx0Y29uc3QgUG9ydFRyYW5zcG9ydEZhY3RvcnkgPSB7XG5cdFx0Y3JlYXRlOiAocG9ydCwgbmFtZSwgY29uZmlnKSA9PiBuZXcgUG9ydFRyYW5zcG9ydChwb3J0LCBuYW1lLCBjb25maWcpLFxuXHRcdGNyZWF0ZVBhaXI6IChuYW1lLCBjb25maWcpID0+IGNyZWF0ZUNoYW5uZWxQYWlyKG5hbWUsIGNvbmZpZyksXG5cdFx0Y3JlYXRlUG9vbDogKGNvbmZpZykgPT4gbmV3IFBvcnRQb29sKGNvbmZpZyksXG5cdFx0Y3JlYXRlV2luZG93Q29ubmVjdG9yOiAodGFyZ2V0LCBuYW1lLCBjb25maWcpID0+IG5ldyBXaW5kb3dQb3J0Q29ubmVjdG9yKHRhcmdldCwgbmFtZSwgY29uZmlnKSxcblx0XHRsaXN0ZW46IFdpbmRvd1BvcnRDb25uZWN0b3IubGlzdGVuLFxuXHRcdGNyZWF0ZVByb3h5OiBjcmVhdGVQb3J0UHJveHksXG5cdFx0ZXhwb3NlOiBleHBvc2VPdmVyUG9ydFxuXHR9O1xuXG4vLyAuLi91bmlmb3JtLnRzL3NyYy9uZXdlci9uZXh0L3N0b3JhZ2UvUXVldWVkLnRzXG4vKipcblx0KiBTaW1wbGlmaWVkIHdvcmtlciByZWdpc3RyYXRpb24gZm9yIGNvbW1vbiBwYXR0ZXJuc1xuXHQqL1xuXHRjb25zdCByZWdpc3RlcldvcmtlckFQSSA9IChhcGksIGNoYW5uZWxOYW1lID0gXCJ3b3JrZXJcIikgPT4ge1xuXHRcdGNvbnN0IGNoYW5uZWxIYW5kbGVyID0gaW5pdENoYW5uZWxIYW5kbGVyKGNoYW5uZWxOYW1lID8/IFwid29ya2VyXCIpO1xuXHRcdE9iamVjdC5rZXlzKGFwaSkuZm9yRWFjaCgobWV0aG9kTmFtZSkgPT4ge1xuXHRcdFx0aWYgKHR5cGVvZiBhcGlbbWV0aG9kTmFtZV0gPT09IFwiZnVuY3Rpb25cIikge31cblx0XHR9KTtcblx0XHRyZXR1cm4gY2hhbm5lbEhhbmRsZXI7XG5cdH07XG5cbi8vIHNyYy91dGlscy9vcGZzL09QRlMud29ya2VyLnRzXG5cdHZhciBPUEZTX3dvcmtlcl9leHBvcnRzID0gLyogQF9fUFVSRV9fICovIF9fZXhwb3J0QWxsKHtcblx0XHRnZXREaXJIYW5kbGU6ICgpID0+IGdldERpckhhbmRsZSxcblx0XHRnZXRGaWxlU3lzdGVtUm9vdDogKCkgPT4gZ2V0RmlsZVN5c3RlbVJvb3QsXG5cdFx0aGFuZGxlcnM6ICgpID0+IGhhbmRsZXJzLFxuXHRcdG5vcm1hbGl6ZVBhdGg6ICgpID0+IG5vcm1hbGl6ZVBhdGgsXG5cdFx0cmVzb2x2ZUZpbGVTeXN0ZW1IYW5kbGU6ICgpID0+IHJlc29sdmVGaWxlU3lzdGVtSGFuZGxlXG5cdH0pO1xuXHR2YXIgbWFwcGVkUm9vdHMsIGFjdGl2ZU9ic2VydmVycywgZ2V0RmlsZVN5c3RlbVJvb3QsIG5vcm1hbGl6ZVBhdGgsIHJlc29sdmVGaWxlU3lzdGVtSGFuZGxlLCBnZXREaXJIYW5kbGUsIGhhbmRsZXJzLCBTV19CUklER0VfQ0hBTk5FTF9OQU1FLCBzd0JyaWRnZUNoYW5uZWw7XG5cdHZhciBpbml0X09QRlNfd29ya2VyID0gX19lc21NaW4oKCgpID0+IHtcblx0XHRtYXBwZWRSb290cyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG5cdFx0YWN0aXZlT2JzZXJ2ZXJzID0gLyogQF9fUFVSRV9fICovIG5ldyBNYXAoKTtcblx0XHRnZXRGaWxlU3lzdGVtUm9vdCA9IGFzeW5jIChpZCA9IFwiXCIpID0+IHtcblx0XHRcdGlmIChpZCAmJiBtYXBwZWRSb290cy5oYXMoaWQpKSByZXR1cm4gbWFwcGVkUm9vdHMuZ2V0KGlkKTtcblx0XHRcdHJldHVybiBhd2FpdCBuYXZpZ2F0b3Iuc3RvcmFnZS5nZXREaXJlY3RvcnkoKTtcblx0XHR9O1xuXHRcdG5vcm1hbGl6ZVBhdGggPSAocGF0aCkgPT4ge1xuXHRcdFx0cmV0dXJuIHBhdGg/LnRyaW0/LigpPy5yZXBsYWNlKC9cXC8rL2csIFwiL1wiKSB8fCBcIi9cIjtcblx0XHR9O1xuXHRcdHJlc29sdmVGaWxlU3lzdGVtSGFuZGxlID0gYXN5bmMgKHJvb3QsIHBhdGgsIGNyZWF0ZSA9IGZhbHNlKSA9PiB7XG5cdFx0XHRjb25zdCBwYXJ0cyA9IG5vcm1hbGl6ZVBhdGgocGF0aCkuc3BsaXQoXCIvXCIpLmZpbHRlcigocCkgPT4gcCAmJiBwICE9PSBcIi5cIik7XG5cdFx0XHRsZXQgY3VycmVudCA9IHJvb3Q7XG5cdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHBhcnRzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRcdGNvbnN0IHBhcnQgPSBwYXJ0c1tpXTtcblx0XHRcdFx0aWYgKGkgPT09IHBhcnRzLmxlbmd0aCAtIDEpIHRyeSB7XG5cdFx0XHRcdFx0cmV0dXJuIGF3YWl0IGN1cnJlbnQuZ2V0RGlyZWN0b3J5SGFuZGxlKHBhcnQsIHsgY3JlYXRlIH0pO1xuXHRcdFx0XHR9IGNhdGNoIHtcblx0XHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdFx0cmV0dXJuIGF3YWl0IGN1cnJlbnQuZ2V0RmlsZUhhbmRsZShwYXJ0LCB7IGNyZWF0ZSB9KTtcblx0XHRcdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdFx0XHRpZiAoY3JlYXRlKSB0aHJvdyBlO1xuXHRcdFx0XHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdGVsc2UgY3VycmVudCA9IGF3YWl0IGN1cnJlbnQuZ2V0RGlyZWN0b3J5SGFuZGxlKHBhcnQsIHsgY3JlYXRlIH0pO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIGN1cnJlbnQ7XG5cdFx0fTtcblx0XHRnZXREaXJIYW5kbGUgPSBhc3luYyAocm9vdCwgcGF0aCwgY3JlYXRlKSA9PiB7XG5cdFx0XHRjb25zdCBwYXJ0cyA9IG5vcm1hbGl6ZVBhdGgocGF0aCkuc3BsaXQoXCIvXCIpLmZpbHRlcigocCkgPT4gcCk7XG5cdFx0XHRsZXQgY3VycmVudCA9IHJvb3Q7XG5cdFx0XHRmb3IgKGNvbnN0IHBhcnQgb2YgcGFydHMpIGN1cnJlbnQgPSBhd2FpdCBjdXJyZW50LmdldERpcmVjdG9yeUhhbmRsZShwYXJ0LCB7IGNyZWF0ZSB9KTtcblx0XHRcdHJldHVybiBjdXJyZW50O1xuXHRcdH07XG5cdFx0aGFuZGxlcnMgPSB7XG5cdFx0XHRtb3VudDogYXN5bmMgKHsgaWQsIGhhbmRsZSB9KSA9PiB7XG5cdFx0XHRcdG1hcHBlZFJvb3RzLnNldChpZCwgaGFuZGxlKTtcblx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHR9LFxuXHRcdFx0dW5tb3VudDogYXN5bmMgKHsgaWQgfSkgPT4ge1xuXHRcdFx0XHRtYXBwZWRSb290cy5kZWxldGUoaWQpO1xuXHRcdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHRcdH0sXG5cdFx0XHRyZWFkRGlyZWN0b3J5OiBhc3luYyAoeyByb290SWQsIHBhdGgsIGNyZWF0ZSB9KSA9PiB7XG5cdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0Y29uc3Qgcm9vdCA9IGF3YWl0IGdldEZpbGVTeXN0ZW1Sb290KHJvb3RJZCk7XG5cdFx0XHRcdFx0Y29uc3QgaGFuZGxlID0gYXdhaXQgZ2V0RGlySGFuZGxlKHJvb3QsIHBhdGgsIGNyZWF0ZSk7XG5cdFx0XHRcdFx0Y29uc3QgZW50cmllcyA9IFtdO1xuXHRcdFx0XHRcdGZvciBhd2FpdCAoY29uc3QgW25hbWUsIGVudHJ5XSBvZiBoYW5kbGUuZW50cmllcygpKSBlbnRyaWVzLnB1c2goW25hbWUsIGVudHJ5XSk7XG5cdFx0XHRcdFx0cmV0dXJuIGVudHJpZXM7XG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHRjb25zb2xlLndhcm4oXCJXb3JrZXIgcmVhZERpcmVjdG9yeSBlcnJvcjpcIiwgZSk7XG5cdFx0XHRcdFx0cmV0dXJuIFtdO1xuXHRcdFx0XHR9XG5cdFx0XHR9LFxuXHRcdFx0cmVhZEZpbGU6IGFzeW5jICh7IHJvb3RJZCwgcGF0aCwgdHlwZSB9KSA9PiB7XG5cdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0Y29uc3Qgcm9vdCA9IGF3YWl0IGdldEZpbGVTeXN0ZW1Sb290KHJvb3RJZCk7XG5cdFx0XHRcdFx0Y29uc3QgcGFydHMgPSBub3JtYWxpemVQYXRoKHBhdGgpLnNwbGl0KFwiL1wiKS5maWx0ZXIoKHApID0+IHApO1xuXHRcdFx0XHRcdGNvbnN0IGZpbGVuYW1lID0gcGFydHMucG9wKCk7XG5cdFx0XHRcdFx0Y29uc3QgZGlyUGF0aCA9IHBhcnRzLmpvaW4oXCIvXCIpO1xuXHRcdFx0XHRcdGNvbnN0IGZpbGUgPSBhd2FpdCAoYXdhaXQgKGF3YWl0IGdldERpckhhbmRsZShyb290LCBkaXJQYXRoLCBmYWxzZSkpLmdldEZpbGVIYW5kbGUoZmlsZW5hbWUsIHsgY3JlYXRlOiBmYWxzZSB9KSkuZ2V0RmlsZSgpO1xuXHRcdFx0XHRcdGlmICh0eXBlID09PSBcInRleHRcIikgcmV0dXJuIGF3YWl0IGZpbGUudGV4dCgpO1xuXHRcdFx0XHRcdGlmICh0eXBlID09PSBcImFycmF5QnVmZmVyXCIpIHJldHVybiBhd2FpdCBmaWxlLmFycmF5QnVmZmVyKCk7XG5cdFx0XHRcdFx0aWYgKHR5cGUgPT09IFwiYmxvYlwiKSByZXR1cm4gZmlsZTtcblx0XHRcdFx0XHRyZXR1cm4gZmlsZTtcblx0XHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHRcdGNvbnNvbGUud2FybihcIldvcmtlciByZWFkRmlsZSBlcnJvcjpcIiwgZSk7XG5cdFx0XHRcdFx0cmV0dXJuIG51bGw7XG5cdFx0XHRcdH1cblx0XHRcdH0sXG5cdFx0XHR3cml0ZUZpbGU6IGFzeW5jICh7IHJvb3RJZCwgcGF0aCwgZGF0YSB9KSA9PiB7XG5cdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0Y29uc3Qgcm9vdCA9IGF3YWl0IGdldEZpbGVTeXN0ZW1Sb290KHJvb3RJZCk7XG5cdFx0XHRcdFx0Y29uc3QgcGFydHMgPSBub3JtYWxpemVQYXRoKHBhdGgpLnNwbGl0KFwiL1wiKS5maWx0ZXIoKHApID0+IHApO1xuXHRcdFx0XHRcdGNvbnN0IGZpbGVuYW1lID0gcGFydHMucG9wKCk7XG5cdFx0XHRcdFx0Y29uc3QgZGlyUGF0aCA9IHBhcnRzLmpvaW4oXCIvXCIpO1xuXHRcdFx0XHRcdGNvbnN0IHdyaXRhYmxlID0gYXdhaXQgKGF3YWl0IChhd2FpdCBnZXREaXJIYW5kbGUocm9vdCwgZGlyUGF0aCwgdHJ1ZSkpLmdldEZpbGVIYW5kbGUoZmlsZW5hbWUsIHsgY3JlYXRlOiB0cnVlIH0pKS5jcmVhdGVXcml0YWJsZSgpO1xuXHRcdFx0XHRcdGF3YWl0IHdyaXRhYmxlLndyaXRlKGRhdGEpO1xuXHRcdFx0XHRcdGF3YWl0IHdyaXRhYmxlLmNsb3NlKCk7XG5cdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHRjb25zb2xlLndhcm4oXCJXb3JrZXIgd3JpdGVGaWxlIGVycm9yOlwiLCBlKTtcblx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdH1cblx0XHRcdH0sXG5cdFx0XHRyZW1vdmU6IGFzeW5jICh7IHJvb3RJZCwgcGF0aCwgcmVjdXJzaXZlIH0pID0+IHtcblx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRjb25zdCByb290ID0gYXdhaXQgZ2V0RmlsZVN5c3RlbVJvb3Qocm9vdElkKTtcblx0XHRcdFx0XHRjb25zdCBwYXJ0cyA9IG5vcm1hbGl6ZVBhdGgocGF0aCkuc3BsaXQoXCIvXCIpLmZpbHRlcigocCkgPT4gcCk7XG5cdFx0XHRcdFx0Y29uc3QgbmFtZSA9IHBhcnRzLnBvcCgpO1xuXHRcdFx0XHRcdGNvbnN0IGRpclBhdGggPSBwYXJ0cy5qb2luKFwiL1wiKTtcblx0XHRcdFx0XHRhd2FpdCAoYXdhaXQgZ2V0RGlySGFuZGxlKHJvb3QsIGRpclBhdGgsIGZhbHNlKSkucmVtb3ZlRW50cnkobmFtZSwgeyByZWN1cnNpdmUgfSk7XG5cdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdH1cblx0XHRcdH0sXG5cdFx0XHRvYnNlcnZlOiBhc3luYyAoeyByb290SWQsIHBhdGgsIGlkIH0pID0+IHtcblx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRpZiAoYWN0aXZlT2JzZXJ2ZXJzLmhhcyhpZCkpIHJldHVybiB0cnVlO1xuXHRcdFx0XHRcdGNvbnN0IHJvb3QgPSBhd2FpdCBnZXRGaWxlU3lzdGVtUm9vdChyb290SWQpO1xuXHRcdFx0XHRcdGNvbnN0IGhhbmRsZSA9IGF3YWl0IGdldERpckhhbmRsZShyb290LCBwYXRoLCBmYWxzZSk7XG5cdFx0XHRcdFx0aWYgKHR5cGVvZiBGaWxlU3lzdGVtT2JzZXJ2ZXIgIT09IFwidW5kZWZpbmVkXCIpIHtcblx0XHRcdFx0XHRcdGNvbnN0IG9ic2VydmVyID0gbmV3IEZpbGVTeXN0ZW1PYnNlcnZlcigocmVjb3JkcykgPT4ge1xuXHRcdFx0XHRcdFx0XHRjb25zdCBjaGFuZ2VzID0gcmVjb3Jkcy5tYXAoKHIpID0+IHtcblx0XHRcdFx0XHRcdFx0XHRjb25zdCBuYW1lID0gci5jaGFuZ2VkSGFuZGxlPy5uYW1lIHx8IHIucmVsYXRpdmVQYXRoQ29tcG9uZW50cz8uYXQoLTEpO1xuXHRcdFx0XHRcdFx0XHRcdHJldHVybiB7XG5cdFx0XHRcdFx0XHRcdFx0XHR0eXBlOiByLnR5cGUsXG5cdFx0XHRcdFx0XHRcdFx0XHRuYW1lLFxuXHRcdFx0XHRcdFx0XHRcdFx0a2luZDogci5jaGFuZ2VkSGFuZGxlPy5raW5kIHx8IChuYW1lPy5pbmNsdWRlcyhcIi5cIikgPyBcImZpbGVcIiA6IFwiZGlyZWN0b3J5XCIpLFxuXHRcdFx0XHRcdFx0XHRcdFx0aGFuZGxlOiByLmNoYW5nZWRIYW5kbGUsXG5cdFx0XHRcdFx0XHRcdFx0XHRwYXRoOiByLnJlbGF0aXZlUGF0aENvbXBvbmVudHMuam9pbihcIi9cIilcblx0XHRcdFx0XHRcdFx0XHR9O1xuXHRcdFx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRcdFx0c2VsZi5wb3N0TWVzc2FnZSh7XG5cdFx0XHRcdFx0XHRcdFx0dHlwZTogXCJvYnNlcnZhdGlvblwiLFxuXHRcdFx0XHRcdFx0XHRcdGlkLFxuXHRcdFx0XHRcdFx0XHRcdGNoYW5nZXNcblx0XHRcdFx0XHRcdFx0fSk7XG5cdFx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHRcdG9ic2VydmVyLm9ic2VydmUoaGFuZGxlKTtcblx0XHRcdFx0XHRcdGFjdGl2ZU9ic2VydmVycy5zZXQoaWQsIG9ic2VydmVyKTtcblx0XHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdH0gY2F0Y2ggKGUpIHtcblx0XHRcdFx0XHRyZXR1cm4gZmFsc2U7XG5cdFx0XHRcdH1cblx0XHRcdH0sXG5cdFx0XHR1bm9ic2VydmU6IGFzeW5jICh7IGlkIH0pID0+IHtcblx0XHRcdFx0Y29uc3Qgb2JzZXJ2ZXIgPSBhY3RpdmVPYnNlcnZlcnMuZ2V0KGlkKTtcblx0XHRcdFx0aWYgKG9ic2VydmVyKSB7XG5cdFx0XHRcdFx0b2JzZXJ2ZXIuZGlzY29ubmVjdCgpO1xuXHRcdFx0XHRcdGFjdGl2ZU9ic2VydmVycy5kZWxldGUoaWQpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0fSxcblx0XHRcdGNvcHk6IGFzeW5jICh7IGZyb20sIHRvIH0pID0+IHtcblx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRjb25zdCBjb3B5UmVjdXJzaXZlID0gYXN5bmMgKHNvdXJjZSwgZGVzdCkgPT4ge1xuXHRcdFx0XHRcdFx0aWYgKHNvdXJjZS5raW5kID09PSBcImRpcmVjdG9yeVwiKSBmb3IgYXdhaXQgKGNvbnN0IFtuYW1lLCBlbnRyeV0gb2Ygc291cmNlLmVudHJpZXMoKSkgaWYgKGVudHJ5LmtpbmQgPT09IFwiZGlyZWN0b3J5XCIpIHtcblx0XHRcdFx0XHRcdFx0Y29uc3QgbmV3RGVzdCA9IGF3YWl0IGRlc3QuZ2V0RGlyZWN0b3J5SGFuZGxlKG5hbWUsIHsgY3JlYXRlOiB0cnVlIH0pO1xuXHRcdFx0XHRcdFx0XHRhd2FpdCBjb3B5UmVjdXJzaXZlKGVudHJ5LCBuZXdEZXN0KTtcblx0XHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHRcdGNvbnN0IGZpbGUgPSBhd2FpdCBlbnRyeS5nZXRGaWxlKCk7XG5cdFx0XHRcdFx0XHRcdGNvbnN0IHdyaXRhYmxlID0gYXdhaXQgKGF3YWl0IGRlc3QuZ2V0RmlsZUhhbmRsZShuYW1lLCB7IGNyZWF0ZTogdHJ1ZSB9KSkuY3JlYXRlV3JpdGFibGUoKTtcblx0XHRcdFx0XHRcdFx0YXdhaXQgd3JpdGFibGUud3JpdGUoZmlsZSk7XG5cdFx0XHRcdFx0XHRcdGF3YWl0IHdyaXRhYmxlLmNsb3NlKCk7XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRlbHNlIHtcblx0XHRcdFx0XHRcdFx0Y29uc3QgZmlsZSA9IGF3YWl0IHNvdXJjZS5nZXRGaWxlKCk7XG5cdFx0XHRcdFx0XHRcdGNvbnN0IHdyaXRhYmxlID0gYXdhaXQgZGVzdC5jcmVhdGVXcml0YWJsZSgpO1xuXHRcdFx0XHRcdFx0XHRhd2FpdCB3cml0YWJsZS53cml0ZShmaWxlKTtcblx0XHRcdFx0XHRcdFx0YXdhaXQgd3JpdGFibGUuY2xvc2UoKTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9O1xuXHRcdFx0XHRcdGF3YWl0IGNvcHlSZWN1cnNpdmUoZnJvbSwgdG8pO1xuXHRcdFx0XHRcdHJldHVybiB0cnVlO1xuXHRcdFx0XHR9IGNhdGNoIChlKSB7XG5cdFx0XHRcdFx0Y29uc29sZS53YXJuKFwiV29ya2VyIGNvcHkgZXJyb3I6XCIsIGUpO1xuXHRcdFx0XHRcdHJldHVybiBmYWxzZTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH07XG5cdFx0U1dfQlJJREdFX0NIQU5ORUxfTkFNRSA9IFwib3Bmcy1zdy1icmlkZ2UtdjFcIjtcblx0XHRzd0JyaWRnZUNoYW5uZWwgPSBudWxsO1xuXHRcdHRyeSB7XG5cdFx0XHRpZiAodHlwZW9mIEJyb2FkY2FzdENoYW5uZWwgIT09IFwidW5kZWZpbmVkXCIpIHtcblx0XHRcdFx0c3dCcmlkZ2VDaGFubmVsID0gbmV3IEJyb2FkY2FzdENoYW5uZWwoU1dfQlJJREdFX0NIQU5ORUxfTkFNRSk7XG5cdFx0XHRcdHN3QnJpZGdlQ2hhbm5lbC5vbm1lc3NhZ2UgPSBhc3luYyAoZXZlbnQpID0+IHtcblx0XHRcdFx0XHRjb25zdCBkYXRhID0gZXZlbnQ/LmRhdGEgfHwge307XG5cdFx0XHRcdFx0aWYgKCFkYXRhIHx8IHR5cGVvZiBkYXRhICE9PSBcIm9iamVjdFwiKSByZXR1cm47XG5cdFx0XHRcdFx0aWYgKGRhdGE/LnR5cGUgIT09IFwib3Bmcy1zdy1yZXF1ZXN0XCIpIHJldHVybjtcblx0XHRcdFx0XHRjb25zdCByZXF1ZXN0SWQgPSBTdHJpbmcoZGF0YT8ucmVxdWVzdElkIHx8IFwiXCIpO1xuXHRcdFx0XHRcdGNvbnN0IGFjdGlvbiA9IFN0cmluZyhkYXRhPy5hY3Rpb24gfHwgXCJcIik7XG5cdFx0XHRcdFx0Y29uc3QgcGF5bG9hZCA9IGRhdGE/LnBheWxvYWQ7XG5cdFx0XHRcdFx0aWYgKCFyZXF1ZXN0SWQgfHwgIWFjdGlvbikgcmV0dXJuO1xuXHRcdFx0XHRcdGNvbnN0IGhhbmRsZXIgPSBoYW5kbGVyc1thY3Rpb25dO1xuXHRcdFx0XHRcdGlmICghaGFuZGxlcikge1xuXHRcdFx0XHRcdFx0c3dCcmlkZ2VDaGFubmVsPy5wb3N0TWVzc2FnZT8uKHtcblx0XHRcdFx0XHRcdFx0dHlwZTogXCJvcGZzLXN3LXJlc3BvbnNlXCIsXG5cdFx0XHRcdFx0XHRcdHJlcXVlc3RJZCxcblx0XHRcdFx0XHRcdFx0b2s6IGZhbHNlLFxuXHRcdFx0XHRcdFx0XHRlcnJvcjogYFVua25vd24gb3BlcmF0aW9uIHR5cGU6ICR7YWN0aW9ufWBcblx0XHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdFx0Y29uc3QgcmVzdWx0ID0gYXdhaXQgaGFuZGxlcihwYXlsb2FkKTtcblx0XHRcdFx0XHRcdHN3QnJpZGdlQ2hhbm5lbD8ucG9zdE1lc3NhZ2U/Lih7XG5cdFx0XHRcdFx0XHRcdHR5cGU6IFwib3Bmcy1zdy1yZXNwb25zZVwiLFxuXHRcdFx0XHRcdFx0XHRyZXF1ZXN0SWQsXG5cdFx0XHRcdFx0XHRcdG9rOiB0cnVlLFxuXHRcdFx0XHRcdFx0XHRyZXN1bHRcblx0XHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRcdFx0XHRzd0JyaWRnZUNoYW5uZWw/LnBvc3RNZXNzYWdlPy4oe1xuXHRcdFx0XHRcdFx0XHR0eXBlOiBcIm9wZnMtc3ctcmVzcG9uc2VcIixcblx0XHRcdFx0XHRcdFx0cmVxdWVzdElkLFxuXHRcdFx0XHRcdFx0XHRvazogZmFsc2UsXG5cdFx0XHRcdFx0XHRcdGVycm9yOiBlcnJvcj8ubWVzc2FnZSB8fCBTdHJpbmcoZXJyb3IpXG5cdFx0XHRcdFx0XHR9KTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH07XG5cdFx0XHR9XG5cdFx0fSBjYXRjaCB7XG5cdFx0XHRzd0JyaWRnZUNoYW5uZWwgPSBudWxsO1xuXHRcdH1cblx0XHRzZWxmLmFkZEV2ZW50TGlzdGVuZXIoXCJtZXNzYWdlXCIsIGFzeW5jIChlKSA9PiB7XG5cdFx0XHRpZiAoIWUuZGF0YSB8fCB0eXBlb2YgZS5kYXRhICE9PSBcIm9iamVjdFwiKSByZXR1cm47XG5cdFx0XHRjb25zdCB7IGlkLCB0eXBlLCBwYXlsb2FkIH0gPSBlLmRhdGE7XG5cdFx0XHRpZiAoaGFuZGxlcnNbdHlwZV0pIHRyeSB7XG5cdFx0XHRcdGNvbnN0IHJlc3VsdCA9IGF3YWl0IGhhbmRsZXJzW3R5cGVdKHBheWxvYWQpO1xuXHRcdFx0XHRzZWxmLnBvc3RNZXNzYWdlKHtcblx0XHRcdFx0XHRpZCxcblx0XHRcdFx0XHRyZXN1bHRcblx0XHRcdFx0fSk7XG5cdFx0XHR9IGNhdGNoIChlcnJvcikge1xuXHRcdFx0XHRzZWxmLnBvc3RNZXNzYWdlKHtcblx0XHRcdFx0XHRpZCxcblx0XHRcdFx0XHRlcnJvcjogZXJyb3I/Lm1lc3NhZ2UgfHwgU3RyaW5nKGVycm9yKVxuXHRcdFx0XHR9KTtcblx0XHRcdH1cblx0XHRcdGVsc2UgaWYgKGlkKSBzZWxmLnBvc3RNZXNzYWdlKHtcblx0XHRcdFx0aWQsXG5cdFx0XHRcdGVycm9yOiBgVW5rbm93biBvcGVyYXRpb24gdHlwZTogJHt0eXBlfWBcblx0XHRcdH0pO1xuXHRcdH0pO1xuXHR9KSk7XG5cbi8vIHNyYy91dGlscy9vcGZzL09QRlMudW5pZm9ybS53b3JrZXIudHNcblx0aW5pdF9PUEZTX3dvcmtlcigpO1xuXHRpZiAoaGFuZGxlcnMpIHJlZ2lzdGVyV29ya2VyQVBJKGhhbmRsZXJzKTtcblx0Y29uc3QgcHJvY2Vzc01lc3NhZ2UgPSBhc3luYyAoZW52ZWxvcGUpID0+IHtcblx0XHR0cnkge1xuXHRcdFx0aWYgKGVudmVsb3BlLnR5cGUgPT09IFwiYmF0Y2hcIikge1xuXHRcdFx0XHRjb25zdCByZXN1bHRzID0gW107XG5cdFx0XHRcdGZvciAoY29uc3QgbXNnIG9mIGVudmVsb3BlLnBheWxvYWQpIHtcblx0XHRcdFx0XHRjb25zdCByZXN1bHQgPSBhd2FpdCBwcm9jZXNzU2luZ2xlTWVzc2FnZShtc2cpO1xuXHRcdFx0XHRcdHJlc3VsdHMucHVzaChyZXN1bHQpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiByZXN1bHRzO1xuXHRcdFx0fSBlbHNlIHJldHVybiBhd2FpdCBwcm9jZXNzU2luZ2xlTWVzc2FnZShlbnZlbG9wZSk7XG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRcdGNvbnNvbGUuZXJyb3IoXCJbT1BGUyBXb3JrZXJdIE1lc3NhZ2UgcHJvY2Vzc2luZyBlcnJvcjpcIiwgZXJyb3IpO1xuXHRcdFx0dGhyb3cgZXJyb3I7XG5cdFx0fVxuXHR9O1xuXHRjb25zdCBwcm9jZXNzU2luZ2xlTWVzc2FnZSA9IGFzeW5jIChlbnZlbG9wZSkgPT4ge1xuXHRcdGNvbnN0IGhhbmRsZXIgPSBoYW5kbGVyc1tlbnZlbG9wZS50eXBlXTtcblx0XHRpZiAoIWhhbmRsZXIpIHRocm93IG5ldyBFcnJvcihgVW5rbm93biBtZXNzYWdlIHR5cGU6ICR7ZW52ZWxvcGUudHlwZX1gKTtcblx0XHRyZXR1cm4gYXdhaXQgaGFuZGxlcihlbnZlbG9wZS5wYXlsb2FkKTtcblx0fTtcblx0Z2xvYmFsVGhpcy5wcm9jZXNzTWVzc2FnZSA9IHByb2Nlc3NNZXNzYWdlO1xuXHRjb25zdCBpbml0V29ya2VyID0gYXN5bmMgKCkgPT4ge1xuXHRcdHRyeSB7XG5cdFx0XHRjb25zdCBoYW5kbGVycyA9IChhd2FpdCBQcm9taXNlLnJlc29sdmUoKS50aGVuKCgpID0+IChpbml0X09QRlNfd29ya2VyKCksIE9QRlNfd29ya2VyX2V4cG9ydHMpKSkuaGFuZGxlcnM7XG5cdFx0XHRpZiAoaGFuZGxlcnMpIHJlZ2lzdGVyV29ya2VyQVBJKGhhbmRsZXJzKTtcblx0XHRcdGNvbnNvbGUubG9nKFwiW09QRlMgV29ya2VyXSBJbml0aWFsaXplZCB3aXRoIGhhbmRsZXJzOlwiLCBPYmplY3Qua2V5cyhoYW5kbGVycyB8fCB7fSkpO1xuXHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRjb25zb2xlLmVycm9yKFwiW09QRlMgV29ya2VyXSBGYWlsZWQgdG8gaW5pdGlhbGl6ZTpcIiwgZXJyb3IpO1xuXHRcdH1cblx0fTtcblx0aW5pdFdvcmtlcigpO1xuXG59KSgpOyJdLAogICJtYXBwaW5ncyI6ICJjQUFDLFVBQVcsQ0FHWCxJQUFJQSxHQUFZLE9BQU8sZUFDbkJDLEdBQVcsQ0FBQ0MsRUFBSUMsRUFBS0MsSUFBUSxJQUFNLENBQ3RDLEdBQUlBLEVBQUssTUFBTUEsRUFBSSxDQUFDLEVBQ3BCLEdBQUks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QUksQ0FBQ2hSLEVBQVMsTUFBTSxJQUFJLE1BQU0seUJBQXlCZ1IsRUFBUyxJQUFJLEVBQUUsRUFDdEUsT0FBTyxNQUFNaFIsRUFBUWdSLEVBQVMsT0FBTyxDQUN0QyxFQUNBLFdBQVcsZUFBaUJELElBQ1QsU0FBWSxDQUM5QixHQUFJLENBQ0gsTUFBTTNCLEdBQVksTUFBTSxRQUFRLFFBQVEsRUFBRSxLQUFLLEtBQU9PLEdBQWlCLEVBQUdWLEdBQW9CLEdBQUcsU0FDN0ZHLEdBQVVQLEdBQWtCTyxDQUFRLEVBQ3hDLFFBQVEsSUFBSSwyQ0FBNEMsT0FBTyxLQUFLQSxHQUFZLENBQUMsQ0FBQyxDQUFDLENBQ3BGLE9BQVNULEVBQU8sQ0FDZixRQUFRLE1BQU0sc0NBQXVDQSxDQUFLLENBQzNELENBQ0QsR0FDVyxDQUVaLEdBQUciLAogICJuYW1lcyI6IFsiX19kZWZQcm9wIiwgIl9fZXNtTWluIiwgImZuIiwgInJlcyIsICJlcnIiLCAiZSIsICJfX2V4cG9ydEFsbCIsICJhbGwiLCAibm9fc3ltYm9scyIsICJ0YXJnZXQiLCAibmFtZSIsICJXUmVmbGVjdEFjdGlvbiIsICJUUkFOU1BPUlRfVFlQRV9BTElBU0VTIiwgIm5vcm1hbGl6ZVRyYW5zcG9ydFR5cGVBbGlhcyIsICJ0cmFuc3BvcnQiLCAicmF3IiwgImRldGVjdFRyYW5zcG9ydFR5cGUkMSIsICIkZnh5IiwgImlzUHJpbWl0aXZlIiwgIm9iaiIsICJ0cnlQYXJzZUJ5SGludCIsICJ2YWx1ZSIsICJoaW50IiwgInVud3JhcCIsICJmYWxsYmFjayIsICJmaXhGeCIsICJmeCIsICJnZXRSYW5kb21WYWx1ZXMiLCAiYXJyYXkiLCAidmFsdWVzIiwgImkiLCAiVVVJRHY0IiwgImMiLCAidW53cmFwQXJyYXkiLCAiYXJyIiwgImVsIiwgImlzTm90Q29tcGxleEFycmF5IiwgImlzQ2FuSnVzdFJldHVybiIsICJpc1R5cGVkQXJyYXkiLCAiaXNDYW5UcmFuc2ZlciIsICIkcHJvbWlzZSIsICJTS0lQX0tFWVMiLCAiaXNUaGVuYWJsZSQxIiwgInNldHRsZU9uZSIsICJ2IiwgInJlYXNvbiIsICJvd25FbnVtZXJhYmxlS2V5cyIsICJrZXkiLCAiZGVzYyIsICJoYXNQZW5kaW5nUHJvbWlzZXMiLCAic2VlbiIsICJzZWVuU2V0IiwgIml0ZW0iLCAicmVzb2x2ZWREZWVwIiwgIm1vZGUiLCAic2xvdCIsICJpdGVtcyIsICJyZWNvcmQiLCAicmVzb2x2ZWQiLCAiY2FsbGJhY2tPclZhbHVlIiwgImFyZ3MiLCAiYm91bmRDdHhTeW1ib2wiLCAiYm91bmRDdHgiLCAiZGVlcE9wZXJhdGVBbmRDbG9uZSIsICJvcGVyYXRpb24iLCAiJHByZXYiLCAiaW5kZXgiLCAiZW50cmllcyIsICJyZXNvbHZlZFN5bWJvbCIsICJoYW5kbGVkU3ltYm9sIiwgInJlc29sdmVkTWFwIiwgImhhbmRsZWRNYXAiLCAiJGV4dHJhY3RLZXkkIiwgImlzVGhlbmFibGUiLCAiYWN0V2l0aCIsICJwcm9taXNlT3JQbGFpbiIsICJjYiIsICJQcm9taXNlSGFuZGxlciIsICIjcmVzb2x2ZSIsICIjcmVqZWN0IiwgInJlc29sdmUiLCAicmVqZWN0IiwgInByb3AiLCAiZGVzY3JpcHRvciIsICJwcm90byIsICJ1d3AiLCAibmV3VGFyZ2V0IiwgImN0IiwgInJlY2VpdmVyIiwgInJlc3VsdCIsICIkdG1wIiwgIlByb21pc2VkIiwgInRoaXNBcmciLCAicHJvbWlzZSIsICJwcm9taXNlcyIsICJSRUFDVElWRV9IT09LIiwgImlzT3B0aW9uc09iamVjdCIsICJvcHRpb25zIiwgInRyaWdnZXJGaWx0ZXJBbGxvd3MiLCAidHJpZ2dlciIsICJzaG91bGRGaXJlSW1tZWRpYXRlbHkiLCAiY3VycmVudFZhbHVlT2YiLCAib2JzZXJ2YWJsZSIsICJtYWtlUmVhY3RpdmUiLCAic291cmNlIiwgImhvb2siLCAic3Vic2NyaXB0aW9uIiwgImhvc3QiLCAiQmFzZVN1YnNjcmlwdGlvbiIsICJfdW5zdWJzY3JpYmUiLCAiT2JzZXJ2YWJsZSIsICJfcHJvZHVjZXIiLCAib2JzZXJ2ZXJPck5leHQiLCAib3B0cyIsICJvYnNlcnZlciIsICJjdHJsIiwgImFjdGl2ZSIsICJjbGVhbnVwIiwgImRvQ2xlYW51cCIsICJzdWJzY3JpYmVyIiwgIm9wcyIsICJzIiwgIm9wIiwgIkNoYW5uZWxTdWJqZWN0IiwgIm9icyIsICJmaWx0ZXIiLCAicHJlZCIsICJzcmMiLCAic3ViIiwgImRldGVjdENvbnRleHRUeXBlIiwgInNlcnZpY2VXb3JrZXJTY29wZSIsICJzaGFyZWRXb3JrZXJTY29wZSIsICJkZWRpY2F0ZWRXb3JrZXJTY29wZSIsICJkZXRlY3RUcmFuc3BvcnRUeXBlIiwgImRldGVjdGVkIiwgImRldGVjdEluY29taW5nQ29udGV4dFR5cGUiLCAiZGF0YSIsICJzZW5kZXIiLCAiRGVmYXVsdFJlZmxlY3QiLCAiUFJPWFlfTUFSS0VSIiwgIlBST1hZX0lOVEVSTkFMUyIsICJSZW1vdGVQcm94eUhhbmRsZXIiLCAiX2ludm9rZXIiLCAiY29uZmlnIiwgInByb3BTdHIiLCAiJHJlcXVlc3RIYW5kbGVyIiwgIiRkZXNjcmlwdG9yIiwgImNoaWxkUGF0aCIsICJjaGlsZFByb3h5IiwgImNyZWF0ZVJlbW90ZVByb3h5IiwgImludm9rZXIiLCAiaGFuZGxlciIsICJ3cmFwRGVzY3JpcHRvciIsICJ0YXJnZXRDaGFubmVsIiwgImNhY2hlZCIsICJkZXNjTWFwIiwgInByb3h5IiwgIndyYXBNYXAiLCAiY3JlYXRlRXhwb3NlSGFuZGxlciIsICJyZWZsZWN0IiwgImNyZWF0ZU9iamVjdEhhbmRsZXIiLCAiY3JlYXRlU2VuZGVyUHJveHkiLCAiYmFzZVBhdGgiLCAiYWN0aW9uIiwgInBhdGgiLCAibWFrZVJlcXVlc3RQcm94eSIsICJjcmVhdGVDb25uZWN0aW9uS2V5IiwgInBhcmFtcyIsICJxdWVyeUNvbm5lY3Rpb25zIiwgImNvbm5lY3Rpb25zIiwgInF1ZXJ5IiwgImluY2x1ZGVDbG9zZWQiLCAiZGVzaXJlZFN0YXR1cyIsICJjb25uZWN0aW9uIiwgImEiLCAiYiIsICJDb25uZWN0aW9uUmVnaXN0cnkiLCAiX2NyZWF0ZUlkIiwgIl9lbWl0RXZlbnQiLCAibm93IiwgImV4aXN0aW5nIiwgInBheWxvYWQiLCAiY2hhbm5lbCIsICJVbmlmaWVkQ2hhbm5lbCIsICJldmVudCIsICJjZmciLCAidHJhbnNwb3J0VHlwZSIsICJiaW5kaW5nIiwgInNvdXJjZUNoYW5uZWwiLCAibXNnIiwgInNlbmRSZXNwb25zZSIsICJ3cml0ZUJ5UGF0aCIsICJ1cmwiLCAiaWQiLCAicmVzb2x2ZXJzIiwgInRpbWVvdXQiLCAibWVzc2FnZSIsICJtb2R1bGVOYW1lIiwgImV2ZW50VHlwZSIsICJ0eXBlIiwgInNlbnQiLCAidGFyZ2V0cyIsICJyZXFJZCIsICJ0b1RyYW5zZmVyIiwgIm5ld1BhdGgiLCAiZXhlY3V0ZUFjdGlvbiIsICJyYXdSZXN1bHQiLCAiY29yZVJlc3BvbnNlIiwgInRyYW5zZmVyIiwgImJ1aWxkUmVzcG9uc2UiLCAicmVzcG9uc2UiLCAicmVtb3RlQ2hhbm5lbCIsICJzaWduYWxUeXBlIiwgInRhYklkIiwgImxpc3RlbmVyIiwgInNlbmRlck1ldGEiLCAicG9ydE5hbWUiLCAicG9ydCIsICJjcmVhdGVVbmlmaWVkQ2hhbm5lbCIsICJXT1JLRVJfQ0hBTk5FTCIsICJnZXRXb3JrZXJDaGFubmVsIiwgImNvbnRleHRUeXBlIiwgIlRTIiwgIlRyYW5zZmVyYWJsZSIsICJFIiwgImdldFdvcmtlclJlc29sdmVCYXNlVXJsIiwgImhyZWYiLCAicmVzb2x2ZVdvcmtlclNwZWNpZmllckhyZWYiLCAic3BlYyIsICJiYXNlIiwgIm5vcm1hbGl6ZWQiLCAiU0VMRl9DSEFOTkVMIiwgIkNIQU5ORUxfTUFQIiwgImlzUmVmbGVjdEFjdGlvbiQxIiwgIlJlbW90ZUNoYW5uZWxIZWxwZXIkMSIsICJjaGFubmVsTmFtZSIsICJDaGFubmVsSGFuZGxlciQxIiwgImJyb2FkY2FzdCIsICJ0b0NoYW5uZWwiLCAicmVxdWVzdCIsICJyZXNwb25zZUZuIiwgImhhbmRsZVJlcXVlc3QiLCAiaW5pdENoYW5uZWxIYW5kbGVyIiwgIiRjaGFubmVsIiwgImhhbmRNYXAiLCAib2JqZWN0VG9SZWYiLCAicmVnaXN0ZXJlZEluUGF0aCIsICJub3JtYWxpemVSZWYiLCAic3RvcmVkRGF0YSIsICJ0cmF2ZXJzZUJ5UGF0aCIsICIkZGVzYyIsICJyZWFkQnlQYXRoIiwgInJvb3QiLCAicmVtb3ZlQnlQYXRoIiwgInJlbW92ZUJ5RGF0YSIsICJoYXNOb1BhdGgiLCAiaXNPYmplY3QiLCAiZGVmYXVsdFJlZmxlY3QiLCAidCIsICJwIiwgImN0eCIsICJnb3QiLCAibm9ybWFsaXplZFZhbHVlIiwgIm5vcm1hbGl6ZWRBcmdzIiwgImNhbkJlUmV0dXJuIiwgImZpbmFsUGF0aCIsICJjdHhLZXkiLCAicGFyZW50IiwgImN1cnJlbnQiLCAiY2FsbEFyZ3MiLCAiY3RvckFyZ3MiLCAiQ2hhbm5lbENvbm5lY3Rpb24iLCAiX25hbWUiLCAiX3RyYW5zcG9ydFR5cGUiLCAiZnJvbUNoYW5uZWwiLCAibSIsICJvcmlnaW5hbCIsICJyIiwgInN0YXRlIiwgIkNvbm5lY3Rpb25Qb29sIiwgImdldENvbm5lY3Rpb25Qb29sIiwgImdldENvbm5lY3Rpb24iLCAiREJfTkFNRSIsICJEQl9WRVJTSU9OIiwgIlNUT1JFUyIsICJDaGFubmVsU3RvcmFnZSIsICJkYiIsICJtZXNzYWdlc1N0b3JlIiwgIm1haWxib3hTdG9yZSIsICJwZW5kaW5nU3RvcmUiLCAiZXhjaGFuZ2VTdG9yZSIsICJzdG9yZWRNZXNzYWdlIiwgInR4IiwgInN0b3JlIiwgInJlc3VsdHMiLCAiY3Vyc29yIiwgIm1lc3NhZ2VJZCIsICJzdGF0dXMiLCAibWVzc2FnZXMiLCAic3RhdHMiLCAiZGVsZXRlZENvdW50IiwgInBlbmRpbmciLCAib3BlcmF0aW9uSWQiLCAicG9sbEludGVydmFsIiwgInN0YXJ0VGltZSIsICJnZXRSZXF1ZXN0IiwgIkNoYW5uZWxUcmFuc2FjdGlvbiIsICJvcGVyYXRpb25zIiwgInN0b3JlTmFtZXMiLCAiZ2V0UmVxIiwgIm1zZ1JlcXVlc3QiLCAibWFpbFJlcXVlc3QiLCAiX3N0b3JhZ2UiLCAidXBkYXRlcyIsICJfc3RvcmFnZUluc3RhbmNlcyIsICJnZXRDaGFubmVsU3RvcmFnZSIsICJ3b3JrZXJCYXNlIiwgIndvcmtlckNvZGUiLCAiUmVtb3RlQ2hhbm5lbEhlbHBlciIsICJfY2hhbm5lbCIsICJfY29udGV4dCIsICJfb3B0aW9ucyIsICJub3JtYWxpemVkUGF0aCIsICJub3JtYWxpemVkQWN0aW9uIiwgImlzUmVmbGVjdEFjdGlvbiIsICJDaGFubmVsSGFuZGxlciIsICJub3JtYWxpemVUcmFuc3BvcnRCaW5kaW5nIiwgImdldER5bmFtaWNUcmFuc3BvcnRUeXBlIiwgIkNoYW5uZWxDb250ZXh0IiwgImhvc3ROYW1lIiwgImVuZHBvaW50IiwgImNvbm5lY3RlZFRhcmdldHMiLCAibmFtZXMiLCAiaW5pdEZuIiwgIndvcmtlciIsICJ3b3JrZXJJbnN0YW5jZSIsICJsb2FkV29ya2VyIiwgInJlYWR5IiwgImJyb2FkY2FzdE5hbWUiLCAiYmMiLCAic2VsZlRhcmdldCIsICJiY05hbWUiLCAibmFtZTEiLCAibmFtZTIiLCAibWMiLCAiaGFuZGxlcjEiLCAiaGFuZGxlcjIiLCAicmVhZHkxIiwgInJlYWR5MiIsICJjaGFubmVsMSIsICJjaGFubmVsMiIsICJtc2dDaGFubmVsIiwgImluZm8iLCAiZGlyZWN0aW9uIiwgIm1hcHBlZFRyYW5zcG9ydFR5cGUiLCAidW5pZmllZCIsICJpc1RyYW5zcG9ydEJpbmRpbmciLCAibmF0aXZlVGFyZ2V0IiwgImVmZmVjdGl2ZVRhcmdldCIsICJXWCIsICJDT05URVhUX1JFR0lTVFJZIiwgImNyZWF0ZUNoYW5uZWxDb250ZXh0IiwgIldvcmtlckNvbnRleHQiLCAiY2xvc2VkIiwgIldPUktFUl9DT05URVhUIiwgImdldFdvcmtlckNvbnRleHQiLCAid29ya2VyQ29udGV4dEluc3RhbmNlIiwgInJlc29sdmVXb3JrZXJDb250ZXh0IiwgIndvcmtlckNvbnRleHQiLCAiX3RhcmdldCIsICJpbnN0YW5jZSIsICJQb3J0VHJhbnNwb3J0IiwgIl9jaGFubmVsTmFtZSIsICJfY29uZmlnIiwgIm1zZ0hhbmRsZXIiLCAiZXJySGFuZGxlciIsICJ0cmFuc2ZlcmFibGUiLCAiY3JlYXRlQ2hhbm5lbFBhaXIiLCAiUG9ydFBvb2wiLCAiX2RlZmF1bHRDb25maWciLCAiV2luZG93UG9ydENvbm5lY3RvciIsICJsb2NhbCIsICJyZW1vdGUiLCAiY3JlYXRlUG9ydFByb3h5IiwgInRhcmdldFBhdGgiLCAiZXhwb3NlT3ZlclBvcnQiLCAiZXJyb3IiLCAiUG9ydFRyYW5zcG9ydEZhY3RvcnkiLCAicmVnaXN0ZXJXb3JrZXJBUEkiLCAiYXBpIiwgImNoYW5uZWxIYW5kbGVyIiwgIm1ldGhvZE5hbWUiLCAiT1BGU193b3JrZXJfZXhwb3J0cyIsICJnZXREaXJIYW5kbGUiLCAiZ2V0RmlsZVN5c3RlbVJvb3QiLCAiaGFuZGxlcnMiLCAibm9ybWFsaXplUGF0aCIsICJyZXNvbHZlRmlsZVN5c3RlbUhhbmRsZSIsICJtYXBwZWRSb290cyIsICJhY3RpdmVPYnNlcnZlcnMiLCAiU1dfQlJJREdFX0NIQU5ORUxfTkFNRSIsICJzd0JyaWRnZUNoYW5uZWwiLCAiaW5pdF9PUEZTX3dvcmtlciIsICJjcmVhdGUiLCAicGFydHMiLCAicGFydCIsICJoYW5kbGUiLCAicm9vdElkIiwgImVudHJ5IiwgImZpbGVuYW1lIiwgImRpclBhdGgiLCAiZmlsZSIsICJ3cml0YWJsZSIsICJyZWN1cnNpdmUiLCAicmVjb3JkcyIsICJjaGFuZ2VzIiwgImZyb20iLCAidG8iLCAiY29weVJlY3Vyc2l2ZSIsICJkZXN0IiwgIm5ld0Rlc3QiLCAicmVxdWVzdElkIiwgInByb2Nlc3NNZXNzYWdlIiwgImVudmVsb3BlIiwgInByb2Nlc3NTaW5nbGVNZXNzYWdlIl0KfQo=
