import { n as __esmMin } from "./rolldown-runtime-97cFU5rJ.js";
import { A as init_solid, B as untrack, C as createEffect, D as createSignal, E as createRoot, F as resetErrorBoundaries, I as runWithOwner, L as sharedConfig, M as on, N as onCleanup, R as splitProps, S as createContext, T as createRenderEffect, V as useContext, _ as Show, a as init_web, b as children, d as template, f as use, i as delegateEvents, j as mergeProps, k as getOwner, l as setAttribute, m as For, n as addEventListener, o as insert, r as className, s as memo, w as createMemo, x as createComponent, y as batch, z as startTransition } from "./vendor-D7lNP0Wm.js";
import { t as require_events } from "./vendor-yHluUzkH.js";
import { C as colorToArray, D as init_colors_beb06eb2_esm, T as floatColor, a as DEFAULT_EDGE_ARROW_HEAD_PROGRAM_OPTIONS, s as EdgeProgram, u as NodeProgram, v as init_index_fad77a13_esm, y as numberToGLSLFloat } from "./vendor-3BBkMe2b.js";
import { i as quadtree, n as timer, r as init_quadtree, t as init_timer } from "./vendor-7QkjWALT.js";
// ../../node_modules/@solidjs/router/dist/lifecycle.js
function createBeforeLeave() {
	let listeners = /* @__PURE__ */ new Set();
	function subscribe(listener) {
		listeners.add(listener);
		return () => listeners.delete(listener);
	}
	let ignore = false;
	function confirm(to, options) {
		if (ignore) return !(ignore = false);
		const e = {
			to,
			options,
			defaultPrevented: false,
			preventDefault: () => e.defaultPrevented = true
		};
		for (const l of listeners) l.listener({
			to,
			options,
			get defaultPrevented() {
				return e.defaultPrevented;
			},
			preventDefault: e.preventDefault,
			from: l.location,
			retry: (force) => {
				force && (ignore = true);
				l.navigate(to, {
					...options,
					resolve: false
				});
			}
		});
		return !e.defaultPrevented;
	}
	return {
		subscribe,
		confirm
	};
}
function saveCurrentDepth() {
	if (!window.history.state || window.history.state._depth == null) window.history.replaceState({
		...window.history.state,
		_depth: window.history.length - 1
	}, "");
	depth = window.history.state._depth;
}
function keepDepth(state) {
	return {
		...state,
		_depth: window.history.state && window.history.state._depth
	};
}
function notifyIfNotBlocked(notify, block) {
	let ignore = false;
	return () => {
		const prevDepth = depth;
		saveCurrentDepth();
		const delta = prevDepth == null ? null : depth - prevDepth;
		if (ignore) {
			ignore = false;
			return;
		}
		if (delta && block(delta)) {
			ignore = true;
			window.history.go(-delta);
		} else notify();
	};
}
var depth;
function init_lifecycle() {
	return (init_lifecycle = __esmMin((() => {
		init_web();
		saveCurrentDepth();
	})))();
}
// ../../node_modules/@solidjs/router/dist/utils.js
function normalizePath(path, omitSlash = false) {
	const s = path.replace(trimPathRegex, "$1");
	return s ? omitSlash || /^[?#]/.test(s) ? s : "/" + s : "";
}
function resolvePath(base, path, from) {
	if (hasSchemeRegex.test(path)) return;
	const basePath = normalizePath(base);
	const fromPath = from && normalizePath(from);
	let result = "";
	if (!fromPath || path.startsWith("/")) result = basePath;
	else if (fromPath.toLowerCase().indexOf(basePath.toLowerCase()) !== 0) result = basePath + fromPath;
	else result = fromPath;
	return (result || "/") + normalizePath(path, !result);
}
function invariant(value, message) {
	if (value == null) throw new Error(message);
	return value;
}
function joinPaths(from, to) {
	return normalizePath(from).replace(/\/*(\*.*)?$/g, "") + normalizePath(to);
}
function extractSearchParams(url) {
	const params = {};
	url.searchParams.forEach((value, key) => {
		if (key in params) {
			if (Array.isArray(params[key])) params[key].push(value);
			else params[key] = [params[key], value];
		} else params[key] = value;
	});
	return params;
}
function createMatcher(path, partial, matchFilters) {
	const [pattern, splat] = path.split("/*", 2);
	const segments = pattern.split("/").filter(Boolean);
	const len = segments.length;
	return (location) => {
		const locSegments = location.split("/");
		if (locSegments[0] === "") locSegments.shift();
		if (locSegments.length && locSegments[locSegments.length - 1] === "") locSegments.pop();
		if (locSegments.includes("")) return null;
		const lenDiff = locSegments.length - len;
		if (lenDiff < 0 || lenDiff > 0 && splat === void 0 && !partial) return null;
		const match = {
			path: len ? "" : "/",
			params: {}
		};
		const matchFilter = (s) => matchFilters === void 0 ? void 0 : matchFilters[s];
		for (let i = 0; i < len; i++) {
			const segment = segments[i];
			const dynamic = segment[0] === ":";
			const locSegment = dynamic ? locSegments[i] : locSegments[i].toLowerCase();
			const key = dynamic ? segment.slice(1) : segment.toLowerCase();
			if (dynamic && matchSegment(locSegment, matchFilter(key))) match.params[key] = locSegment;
			else if (dynamic || !matchSegment(locSegment, key)) return null;
			match.path += `/${locSegment}`;
		}
		if (splat) {
			const remainder = lenDiff ? locSegments.slice(-lenDiff).join("/") : "";
			if (matchSegment(remainder, matchFilter(splat))) match.params[splat] = remainder;
			else return null;
		}
		return match;
	};
}
function matchSegment(input, filter) {
	const isEqual = (s) => s === input;
	if (filter === void 0) return true;
	else if (typeof filter === "string") return isEqual(filter);
	else if (typeof filter === "function") return filter(input);
	else if (Array.isArray(filter)) return filter.some(isEqual);
	else if (filter instanceof RegExp) return filter.test(input);
	return false;
}
function scoreRoute(route) {
	const [pattern, splat] = route.pattern.split("/*", 2);
	const segments = pattern.split("/").filter(Boolean);
	return segments.reduce((score, segment) => score + (segment.startsWith(":") ? 2 : 3), segments.length - (splat === void 0 ? 0 : 1));
}
function createMemoObject(fn) {
	const map = /* @__PURE__ */ new Map();
	const owner = getOwner();
	return new Proxy({}, {
		get(_, property) {
			if (!map.has(property)) runWithOwner(owner, () => map.set(property, createMemo(() => fn()[property])));
			return map.get(property)();
		},
		getOwnPropertyDescriptor() {
			return {
				enumerable: true,
				configurable: true
			};
		},
		ownKeys() {
			return Reflect.ownKeys(fn());
		},
		has(_, property) {
			return property in fn();
		}
	});
}
function expandOptionals(pattern) {
	let match = /(\/?\:[^\/]+)\?/.exec(pattern);
	if (!match) return [pattern];
	let prefix = pattern.slice(0, match.index);
	let suffix = pattern.slice(match.index + match[0].length);
	const prefixes = [prefix, prefix += match[1]];
	while (match = /^(\/\:[^\/]+)\?/.exec(suffix)) {
		prefixes.push(prefix += match[1]);
		suffix = suffix.slice(match[0].length);
	}
	return expandOptionals(suffix).reduce((results, expansion) => [...results, ...prefixes.map((p) => p + expansion)], []);
}
var hasSchemeRegex, trimPathRegex, mockBase;
function init_utils() {
	return (init_utils = __esmMin((() => {
		init_solid();
		hasSchemeRegex = /^(?:[a-z0-9]+:)?\/\//i;
		trimPathRegex = /^\/+|(\/)\/+$/g;
		mockBase = "http://sr";
	})))();
}
// ../../node_modules/@solidjs/router/dist/routing.js
function createRoutes(routeDef, base = "") {
	const { component, preload, load, children, info } = routeDef;
	const isLeaf = !children || Array.isArray(children) && !children.length;
	const shared = {
		key: routeDef,
		component,
		preload: preload || load,
		info
	};
	return asArray(routeDef.path).reduce((acc, originalPath) => {
		for (const expandedPath of expandOptionals(originalPath)) {
			const path = joinPaths(base, expandedPath);
			let pattern = isLeaf ? path : path.split("/*", 1)[0];
			pattern = pattern.split("/").map((s) => {
				return s.startsWith(":") || s.startsWith("*") ? s : encodeSegment(s);
			}).join("/");
			acc.push({
				...shared,
				originalPath,
				pattern,
				matcher: createMatcher(pattern, !isLeaf, routeDef.matchFilters)
			});
		}
		return acc;
	}, []);
}
function createBranch(routes, index = 0) {
	return {
		routes,
		score: scoreRoute(routes[routes.length - 1]) * 1e4 - index,
		matcher(location) {
			const matches = [];
			for (let i = routes.length - 1; i >= 0; i--) {
				const route = routes[i];
				const match = route.matcher(location);
				if (!match) return null;
				matches.unshift({
					...match,
					route
				});
			}
			return matches;
		}
	};
}
function asArray(value) {
	return Array.isArray(value) ? value : [value];
}
function createBranches(routeDef, base = "", stack = [], branches = []) {
	const routeDefs = asArray(routeDef);
	for (let i = 0, len = routeDefs.length; i < len; i++) {
		const def = routeDefs[i];
		if (def && typeof def === "object") {
			if (!def.hasOwnProperty("path")) def.path = "";
			const routes = createRoutes(def, base);
			for (const route of routes) {
				stack.push(route);
				const isEmptyArray = Array.isArray(def.children) && def.children.length === 0;
				if (def.children && !isEmptyArray) createBranches(def.children, route.pattern, stack, branches);
				else {
					const branch = createBranch([...stack], branches.length);
					branches.push(branch);
				}
				stack.pop();
			}
		}
	}
	return stack.length ? branches : branches.sort((a, b) => b.score - a.score);
}
function getRouteMatches(branches, location) {
	for (let i = 0, len = branches.length; i < len; i++) {
		const match = branches[i].matcher(location);
		if (match) return match;
	}
	return [];
}
function createLocation(path, state, queryWrapper) {
	const origin = new URL(mockBase);
	const url = createMemo((prev) => {
		const path_ = path();
		try {
			return new URL(path_[0] === "/" ? mockBase + path_ : path_, origin);
		} catch (err) {
			console.error(`Invalid path ${path_}`);
			return prev;
		}
	}, origin, { equals: (a, b) => a.href === b.href });
	const pathname = createMemo(() => url().pathname);
	const search = createMemo(() => url().search, true);
	const hash = createMemo(() => url().hash);
	const key = () => "";
	const queryFn = on(search, () => extractSearchParams(url()));
	return {
		get pathname() {
			return pathname();
		},
		get search() {
			return search();
		},
		get hash() {
			return hash();
		},
		get state() {
			return state();
		},
		get key() {
			return key();
		},
		query: queryWrapper ? queryWrapper(queryFn) : createMemoObject(queryFn)
	};
}
function getIntent() {
	return intent;
}
function setInPreloadFn(value) {
	inPreloadFn = value;
}
function createRouterContext(integration, branches, getContext, options = {}) {
	const { signal: [source, setSource], utils = {} } = integration;
	const parsePath = utils.parsePath || ((p) => p);
	const renderPath = utils.renderPath || ((p) => p);
	const beforeLeave = utils.beforeLeave || createBeforeLeave();
	const basePath = resolvePath("", options.base || "");
	if (basePath === void 0) throw new Error(`${basePath} is not a valid base path`);
	else if (basePath && !source().value) setSource({
		value: basePath,
		replace: true,
		scroll: false
	});
	const [isRouting, setIsRouting] = createSignal(false);
	let lastTransitionTarget;
	const transition = (newIntent, newTarget) => {
		if (newTarget.value === reference() && newTarget.state === state()) return;
		if (lastTransitionTarget === void 0) setIsRouting(true);
		intent = newIntent;
		lastTransitionTarget = newTarget;
		startTransition(() => {
			if (lastTransitionTarget !== newTarget) return;
			setReference(lastTransitionTarget.value);
			setState(lastTransitionTarget.state);
			resetErrorBoundaries();
			submissions[1]((subs) => subs.filter((s) => s.pending));
		}).finally(() => {
			if (lastTransitionTarget !== newTarget) return;
			batch(() => {
				intent = void 0;
				if (newIntent === "navigate") navigateEnd(lastTransitionTarget);
				setIsRouting(false);
				lastTransitionTarget = void 0;
			});
		});
	};
	const [reference, setReference] = createSignal(source().value);
	const [state, setState] = createSignal(source().state);
	const location = createLocation(reference, state, utils.queryWrapper);
	const referrers = [];
	const submissions = createSignal([]);
	const matches = createMemo(() => {
		if (typeof options.transformUrl === "function") return getRouteMatches(branches(), options.transformUrl(location.pathname));
		return getRouteMatches(branches(), location.pathname);
	});
	const buildParams = () => {
		const m = matches();
		const params = {};
		for (let i = 0; i < m.length; i++) Object.assign(params, m[i].params);
		return params;
	};
	const params = utils.paramsWrapper ? utils.paramsWrapper(buildParams, branches) : createMemoObject(buildParams);
	const baseRoute = {
		pattern: basePath,
		path: () => basePath,
		outlet: () => null,
		resolvePath(to) {
			return resolvePath(basePath, to);
		}
	};
	createRenderEffect(on(source, (source) => transition("native", source), { defer: true }));
	return {
		base: baseRoute,
		location,
		params,
		isRouting,
		get pendingTarget() {
			return lastTransitionTarget;
		},
		renderPath,
		parsePath,
		navigatorFactory,
		matches,
		beforeLeave,
		preloadRoute,
		singleFlight: options.singleFlight === void 0 ? true : options.singleFlight,
		submissions
	};
	function navigateFromRoute(route, to, options) {
		untrack(() => {
			if (typeof to === "number") {
				if (!to) {} else if (utils.go) utils.go(to);
				else console.warn("Router integration does not support relative routing");
				return;
			}
			const queryOnly = !to || to[0] === "?";
			const { replace, resolve, scroll, state: nextState } = {
				replace: false,
				resolve: !queryOnly,
				scroll: true,
				...options
			};
			const resolvedTo = resolve ? route.resolvePath(to) : resolvePath(queryOnly && location.pathname || "", to);
			if (resolvedTo === void 0) throw new Error(`Path '${to}' is not a routable path`);
			else if (referrers.length >= MAX_REDIRECTS) throw new Error("Too many redirects");
			const current = reference();
			if (resolvedTo !== current || nextState !== state()) {
				if (beforeLeave.confirm(resolvedTo, options)) {
					referrers.push({
						value: current,
						replace,
						scroll,
						state: state()
					});
					transition("navigate", {
						value: resolvedTo,
						state: nextState
					});
				}
			}
		});
	}
	function navigatorFactory(route) {
		route = route || useContext(RouteContextObj) || baseRoute;
		return (to, options) => navigateFromRoute(route, to, options);
	}
	function navigateEnd(next) {
		const first = referrers[0];
		if (first) {
			setSource({
				...next,
				replace: first.replace,
				scroll: first.scroll
			});
			referrers.length = 0;
		}
	}
	function preloadRoute(url, preloadData) {
		const matches = getRouteMatches(branches(), url.pathname);
		const prevIntent = intent;
		intent = "preload";
		for (let match in matches) {
			const { route, params } = matches[match];
			route.component && route.component.preload && route.component.preload();
			const { preload } = route;
			inPreloadFn = true;
			preloadData && preload && runWithOwner(getContext(), () => preload({
				params,
				location: {
					pathname: url.pathname,
					search: url.search,
					hash: url.hash,
					query: extractSearchParams(url),
					state: null,
					key: ""
				},
				intent: "preload"
			}));
			inPreloadFn = false;
		}
		intent = prevIntent;
	}
}
function createRouteContext(router, parent, outlet, match) {
	const { base, location, params } = router;
	const { pattern, component, preload } = match().route;
	const path = createMemo(() => match().path);
	component && component.preload && component.preload();
	inPreloadFn = true;
	const data = preload ? preload({
		params,
		location,
		intent: intent || "initial"
	}) : void 0;
	inPreloadFn = false;
	return {
		parent,
		pattern,
		path,
		outlet: () => component ? createComponent(component, {
			params,
			location,
			data,
			get children() {
				return outlet();
			}
		}) : outlet(),
		resolvePath(to) {
			return resolvePath(base.path(), to, path());
		}
	};
}
var MAX_REDIRECTS, RouterContextObj, RouteContextObj, useRouter, useNavigate, useLocation, useParams, encodeSegment, intent, inPreloadFn;
function init_routing() {
	return (init_routing = __esmMin((() => {
		init_solid();
		init_web();
		init_lifecycle();
		init_utils();
		MAX_REDIRECTS = 100;
		RouterContextObj = createContext();
		RouteContextObj = createContext();
		useRouter = () => invariant(useContext(RouterContextObj), "<A> and 'use' router primitives can be only used inside a Route.");
		useNavigate = () => useRouter().navigatorFactory();
		useLocation = () => useRouter().location;
		useParams = () => useRouter().params;
		encodeSegment = (s) => encodeURIComponent(s).replace(/%(2B|40|3A|24|26|2C|3B|3D)/g, (m) => decodeURIComponent(m));
	})))();
}
// ../../node_modules/@solidjs/router/dist/routers/components.jsx
function Root(props) {
	const location = props.routerState.location;
	const params = props.routerState.params;
	const data = createMemo(() => props.preload && untrack(() => {
		setInPreloadFn(true);
		props.preload({
			params,
			location,
			intent: getIntent() || "initial"
		});
		setInPreloadFn(false);
	}));
	return createComponent(Show, {
		get when() {
			return props.root;
		},
		keyed: true,
		get fallback() {
			return props.children;
		},
		children: (Root) => createComponent(Root, {
			params,
			location,
			get data() {
				return data();
			},
			get children() {
				return props.children;
			}
		})
	});
}
function Routes(props) {
	const disposers = [];
	let root;
	onCleanup(() => disposers.forEach((dispose) => dispose()));
	const routeStates = createMemo(on(props.routerState.matches, (nextMatches, prevMatches, prev) => {
		let equal = prevMatches && nextMatches.length === prevMatches.length;
		const next = [];
		for (let i = 0, len = nextMatches.length; i < len; i++) {
			const prevMatch = prevMatches && prevMatches[i];
			const nextMatch = nextMatches[i];
			if (prev && prevMatch && nextMatch.route.key === prevMatch.route.key) next[i] = prev[i];
			else {
				equal = false;
				if (disposers[i]) disposers[i]();
				createRoot((dispose) => {
					disposers[i] = dispose;
					next[i] = createRouteContext(props.routerState, next[i - 1] || props.routerState.base, createOutlet(() => routeStates()[i + 1]), () => {
						const routeMatches = props.routerState.matches();
						return routeMatches[i] ?? routeMatches[0];
					});
				});
			}
		}
		disposers.splice(nextMatches.length).forEach((dispose) => dispose());
		if (prev && equal) return prev;
		root = next[0];
		return next;
	}));
	return createOutlet(() => routeStates() && root)();
}
var createRouterComponent, createOutlet, Route;
function init_components() {
	return (init_components = __esmMin((() => {
		init_web();
		init_solid();
		init_routing();
		createRouterComponent = (router) => (props) => {
			const { base } = props;
			const routeDefs = children(() => props.children);
			const branches = createMemo(() => createBranches(routeDefs(), props.base || ""));
			let context;
			const routerState = createRouterContext(router, branches, () => context, {
				base,
				singleFlight: props.singleFlight,
				transformUrl: props.transformUrl
			});
			router.create && router.create(routerState);
			return createComponent(RouterContextObj.Provider, {
				value: routerState,
				get children() {
					return createComponent(Root, {
						routerState,
						get root() {
							return props.root;
						},
						get preload() {
							return props.rootPreload || props.rootLoad;
						},
						get children() {
							return [memo(() => (context = getOwner()) && null), createComponent(Routes, {
								routerState,
								get branches() {
									return branches();
								}
							})];
						}
					});
				}
			});
		};
		createOutlet = (child) => {
			return () => createComponent(Show, {
				get when() {
					return child();
				},
				keyed: true,
				children: (child) => createComponent(RouteContextObj.Provider, {
					value: child,
					get children() {
						return child.outlet();
					}
				})
			});
		};
		Route = (props) => {
			const childRoutes = children(() => props.children);
			return mergeProps(props, { get children() {
				return childRoutes();
			} });
		};
	})))();
}
// ../../node_modules/@solidjs/router/dist/routers/createRouter.js
function intercept([value, setValue], get, set) {
	return [get ? () => get(value()) : value, set ? (v) => setValue(set(v)) : setValue];
}
function createRouter(config) {
	let ignore = false;
	const wrap = (value) => typeof value === "string" ? { value } : value;
	const signal = intercept(createSignal(wrap(config.get()), { equals: (a, b) => a.value === b.value && a.state === b.state }), void 0, (next) => {
		!ignore && config.set(next);
		if (sharedConfig.registry && !sharedConfig.done) sharedConfig.done = true;
		return next;
	});
	config.init && onCleanup(config.init((value = config.get()) => {
		ignore = true;
		signal[1](wrap(value));
		ignore = false;
	}));
	return createRouterComponent({
		signal,
		create: config.create,
		utils: config.utils
	});
}
function bindEvent(target, type, handler) {
	target.addEventListener(type, handler);
	return () => target.removeEventListener(type, handler);
}
function scrollToHash(hash, fallbackTop) {
	const el = hash && document.getElementById(hash);
	if (el) el.scrollIntoView();
	else if (fallbackTop) window.scrollTo(0, 0);
}
function init_createRouter() {
	return (init_createRouter = __esmMin((() => {
		init_solid();
		init_components();
	})))();
}
function init_StaticRouter() {
	return (init_StaticRouter = __esmMin((() => {
		init_web();
		init_components();
	})))();
}
// ../../node_modules/@solidjs/router/dist/data/action.js
var actions;
function init_action() {
	return (init_action = __esmMin((() => {
		actions = /* #__PURE__ */ new Map();
	})))();
}
// ../../node_modules/@solidjs/router/dist/data/events.js
function setupNativeEvents({ preload = true, explicitLinks = false, actionBase = "/_server", transformUrl } = {}) {
	return (router) => {
		const basePath = router.base.path();
		const navigateFromRoute = router.navigatorFactory(router.base);
		let preloadTimeout;
		let lastElement;
		function isSvg(el) {
			return el.namespaceURI === "http://www.w3.org/2000/svg";
		}
		function handleAnchor(evt) {
			if (evt.defaultPrevented || evt.button !== 0 || evt.metaKey || evt.altKey || evt.ctrlKey || evt.shiftKey) return;
			const a = evt.composedPath().find((el) => el instanceof Node && el.nodeName.toUpperCase() === "A");
			if (!a || explicitLinks && !a.hasAttribute("link")) return;
			const svg = isSvg(a);
			const href = svg ? a.href.baseVal : a.href;
			if ((svg ? a.target.baseVal : a.target) || !href && !a.hasAttribute("state")) return;
			const rel = (a.getAttribute("rel") || "").split(/\s+/);
			if (a.hasAttribute("download") || rel && rel.includes("external")) return;
			const url = svg ? new URL(href, document.baseURI) : new URL(href);
			if (url.origin !== window.location.origin || basePath && url.pathname && !url.pathname.toLowerCase().startsWith(basePath.toLowerCase())) return;
			return [a, url];
		}
		function handleAnchorClick(evt) {
			const res = handleAnchor(evt);
			if (!res) return;
			const [a, url] = res;
			const to = router.parsePath(url.pathname + url.search + url.hash);
			const state = a.getAttribute("state");
			evt.preventDefault();
			navigateFromRoute(to, {
				resolve: false,
				replace: a.hasAttribute("replace"),
				scroll: !a.hasAttribute("noscroll"),
				state: state ? JSON.parse(state) : void 0
			});
		}
		function handleAnchorPreload(evt) {
			const res = handleAnchor(evt);
			if (!res) return;
			const [a, url] = res;
			transformUrl && (url.pathname = transformUrl(url.pathname));
			router.preloadRoute(url, a.getAttribute("preload") !== "false");
		}
		function handleAnchorMove(evt) {
			clearTimeout(preloadTimeout);
			const res = handleAnchor(evt);
			if (!res) return lastElement = null;
			const [a, url] = res;
			if (lastElement === a) return;
			transformUrl && (url.pathname = transformUrl(url.pathname));
			preloadTimeout = setTimeout(() => {
				router.preloadRoute(url, a.getAttribute("preload") !== "false");
				lastElement = a;
			}, 20);
		}
		function handleFormSubmit(evt) {
			if (evt.defaultPrevented) return;
			let actionRef = evt.submitter && evt.submitter.hasAttribute("formaction") ? evt.submitter.getAttribute("formaction") : evt.target.getAttribute("action");
			if (!actionRef) return;
			if (!actionRef.startsWith("https://action/")) {
				const url = new URL(actionRef, mockBase);
				actionRef = router.parsePath(url.pathname + url.search);
				if (!actionRef.startsWith(actionBase)) return;
			}
			if (evt.target.method.toUpperCase() !== "POST") throw new Error("Only POST forms are supported for Actions");
			const handler = actions.get(actionRef);
			if (handler) {
				evt.preventDefault();
				const data = new FormData(evt.target, evt.submitter);
				handler.call({
					r: router,
					f: evt.target
				}, evt.target.enctype === "multipart/form-data" ? data : new URLSearchParams(data));
			}
		}
		delegateEvents(["click", "submit"]);
		document.addEventListener("click", handleAnchorClick);
		if (preload) {
			document.addEventListener("mousemove", handleAnchorMove, { passive: true });
			document.addEventListener("focusin", handleAnchorPreload, { passive: true });
			document.addEventListener("touchstart", handleAnchorPreload, { passive: true });
		}
		document.addEventListener("submit", handleFormSubmit);
		onCleanup(() => {
			document.removeEventListener("click", handleAnchorClick);
			if (preload) {
				document.removeEventListener("mousemove", handleAnchorMove);
				document.removeEventListener("focusin", handleAnchorPreload);
				document.removeEventListener("touchstart", handleAnchorPreload);
			}
			document.removeEventListener("submit", handleFormSubmit);
		});
	};
}
function init_events() {
	return (init_events = __esmMin((() => {
		init_web();
		init_solid();
		init_action();
		init_utils();
	})))();
}
// ../../node_modules/@solidjs/router/dist/routers/scrollRestoration.js
/**
* Explicit scroll restoration for back/forward navigation. The browser's
* native same-document heuristic is unreliable for suspense-driven rendering:
* if the destination route forces a layout while the document is still short,
* the saved offset for the previous entry is clamped and lost (#577).
*
* Positions are captured continuously from the scroll event, keyed by the
* `_depth` the router already stamps on every history entry — capturing at
* scroll time (rather than at exit) stays correct through `useBeforeLeave`
* blocked/reverted traversals. The map persists to sessionStorage on pagehide
* so restoration survives reloads, which `scrollRestoration = "manual"`
* otherwise disables.
*
* Restoration is a single scroll once routing settles — the same strategy
* SvelteKit, TanStack Router and React Router use. Settling after the
* transition commits is what makes the offset reachable; chasing a still-
* growing document afterwards (a ResizeObserver re-asserting the offset as
* content arrives) was tried and removed: no peer router does it, an
* unbounded observer re-clamps the viewport to the bottom when the target is
* never reachable (a list that is genuinely shorter now), and scroll-induced
* layout changes can feed it back into itself. Content that commits after the
* transition settles — an image without reserved space, a boundary below the
* fold — keeps whatever offset the document can hold.
*/
function createScrollRestoration() {
	window.history.scrollRestoration = "manual";
	saveCurrentDepth();
	let positions = {};
	try {
		positions = JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
	} catch {}
	const depth = () => window.history.state && window.history.state._depth;
	let programmatic = false;
	let pending;
	const unbind = [bindEvent(window, "scroll", () => {
		const d = depth();
		if (d != null) positions[d] = window.scrollY;
		if (!programmatic) pending = void 0;
	}), bindEvent(window, "pagehide", () => {
		try {
			sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
		} catch {}
	})];
	const restore = () => {
		if (pending == null) return;
		const y = positions[pending];
		pending = void 0;
		if (y == null) return;
		programmatic = true;
		window.scrollTo(0, y);
		programmatic = false;
	};
	return {
		/** Before the router reacts to a popstate: mark the traversal target. */
		onPop() {
			pending = depth();
		},
		/** After a push: forward entries died, and this depth may be reused. */
		onPush() {
			const d = depth();
			if (d != null) for (const k in positions) +k >= d && delete positions[k];
		},
		create(router) {
			createEffect(on(router.isRouting, (routing) => routing || restore(), { defer: true }));
			onCleanup(() => unbind.forEach((u) => u()));
			const [nav] = performance.getEntriesByType && performance.getEntriesByType("navigation");
			if (nav && nav.type !== "navigate") {
				pending = depth();
				restore();
			}
		}
	};
}
var STORAGE_KEY;
function init_scrollRestoration() {
	return (init_scrollRestoration = __esmMin((() => {
		init_solid();
		init_lifecycle();
		init_createRouter();
		STORAGE_KEY = "solid-router:scroll";
	})))();
}
// ../../node_modules/@solidjs/router/dist/routers/Router.js
function Router(props) {
	const restoration = props.scrollRestoration ? createScrollRestoration() : void 0;
	const getSource = () => {
		const url = window.location.pathname + window.location.search;
		const state = window.history.state && window.history.state._depth && Object.keys(window.history.state).length === 1 ? void 0 : window.history.state;
		return {
			value: url + window.location.hash,
			state
		};
	};
	const beforeLeave = createBeforeLeave();
	return createRouter({
		get: getSource,
		set({ value, replace, scroll, state }) {
			if (replace) window.history.replaceState(keepDepth(state), "", value);
			else window.history.pushState(state, "", value);
			scrollToHash(decodeURIComponent(window.location.hash.slice(1)), scroll);
			saveCurrentDepth();
			restoration && !replace && restoration.onPush();
		},
		init: (notify) => {
			const handler = notifyIfNotBlocked(notify, (delta) => {
				if (delta) return !beforeLeave.confirm(delta);
				else {
					const s = getSource();
					return !beforeLeave.confirm(s.value, { state: s.state });
				}
			});
			return bindEvent(window, "popstate", restoration ? () => {
				restoration.onPop();
				handler();
			} : handler);
		},
		create: (router) => {
			setupNativeEvents({
				preload: props.preload,
				explicitLinks: props.explicitLinks,
				actionBase: props.actionBase,
				transformUrl: props.transformUrl
			})(router);
			restoration && restoration.create(router);
		},
		utils: {
			go: (delta) => window.history.go(delta),
			beforeLeave
		}
	})(props);
}
function init_Router() {
	return (init_Router = __esmMin((() => {
		init_web();
		init_createRouter();
		init_StaticRouter();
		init_events();
		init_lifecycle();
		init_scrollRestoration();
	})))();
}
// ../../node_modules/@solidjs/router/dist/components.jsx
function Navigate(props) {
	const navigate = useNavigate();
	const location = useLocation();
	const { href, state } = props;
	navigate(typeof href === "function" ? href({
		navigate,
		location
	}) : href, {
		replace: true,
		state
	});
	return null;
}
function init_components$1() {
	return (init_components$1 = __esmMin((() => {
		init_routing();
	})))();
}
// ../../node_modules/@thisbeyond/solid-select/dist/index.jsx
var _tmpl$, _tmpl$2, _tmpl$3, _tmpl$4, _tmpl$5, _tmpl$6, _tmpl$7, _tmpl$8, _tmpl$9, _tmpl$0, createSelect, SCORING, fuzzySearch, fuzzyHighlight, fuzzySort, defaultFormat, createOptions, areEqualIgnoringCase, SelectContext, useSelect, Select, Container, Control, Placeholder, SingleValue, MultiValue, Input, List, Option;
function init_dist() {
	return (init_dist = __esmMin((() => {
		init_web();
		init_solid();
		_tmpl$ = /*#__PURE__*/ template(`<mark>`);
		_tmpl$2 = /*#__PURE__*/ template(`<div>`);
		_tmpl$3 = /*#__PURE__*/ template(`<div class=solid-select-control>`);
		_tmpl$4 = /*#__PURE__*/ template(`<div class=solid-select-placeholder>`);
		_tmpl$5 = /*#__PURE__*/ template(`<div class=solid-select-single-value>`);
		_tmpl$6 = /*#__PURE__*/ template(`<div class=solid-select-multi-value><span></span><button type=button class=solid-select-multi-value-remove>⨯`);
		_tmpl$7 = /*#__PURE__*/ template(`<input class=solid-select-input type=text tabindex=0 autocomplete=off autocapitalize=none autocorrect=off size=1>`);
		_tmpl$8 = /*#__PURE__*/ template(`<div class=solid-select-list>`);
		_tmpl$9 = /*#__PURE__*/ template(`<div class=solid-select-list-placeholder>`);
		_tmpl$0 = /*#__PURE__*/ template(`<div class=solid-select-option>`);
		createSelect = (props) => {
			const config = mergeProps({
				multiple: false,
				disabled: false,
				optionToValue: (option) => option,
				isOptionDisabled: (option) => false
			}, props);
			const parseValue = (value2) => {
				if (config.multiple && Array.isArray(value2)) return value2;
				else if (!config.multiple && !Array.isArray(value2)) return value2 !== null ? [value2] : [];
				else throw new Error(`Incompatible value type for ${config.multiple ? "multple" : "single"} select.`);
			};
			const [_value, _setValue] = createSignal(config.initialValue !== void 0 ? parseValue(config.initialValue) : []);
			const value = () => config.multiple ? _value() : _value()[0] || null;
			const setValue = (value2) => _setValue(parseValue(value2));
			const clearValue = () => _setValue([]);
			const hasValue = () => !!(config.multiple ? value().length : value());
			createEffect(on(_value, () => config.onChange?.(value()), { defer: true }));
			const [inputValue, setInputValue] = createSignal("");
			const clearInputValue = () => setInputValue("");
			const hasInputValue = () => !!inputValue().length;
			createEffect(on(inputValue, (inputValue2) => config.onInput?.(inputValue2), { defer: true }));
			createEffect(on(inputValue, (inputValue2) => {
				if (inputValue2 && !isOpen()) setIsOpen(true);
			}, { defer: true }));
			const options = typeof config.options === "function" ? createMemo(() => config.options(inputValue()), config.options(inputValue())) : () => config.options;
			const optionsCount = () => options().length;
			const pickOption = (option) => {
				if (config.isOptionDisabled(option)) return;
				const value2 = config.optionToValue(option);
				if (config.multiple) setValue([..._value(), value2]);
				else {
					setValue(value2);
					setIsActive(false);
				}
				setIsOpen(false);
			};
			const [isActive, setIsActive] = createSignal(false);
			const [isOpen, setIsOpen] = createSignal(false);
			const toggleOpen = () => setIsOpen(!isOpen());
			const [focusedOptionIndex, setFocusedOptionIndex] = createSignal(-1);
			const focusedOption = () => options()[focusedOptionIndex()];
			const isOptionFocused = (option) => option === focusedOption();
			const focusOption = (direction) => {
				if (!optionsCount()) setFocusedOptionIndex(-1);
				const max = optionsCount() - 1;
				const delta = direction === "next" ? 1 : -1;
				let index = focusedOptionIndex() + delta;
				if (index > max) index = 0;
				if (index < 0) index = max;
				setFocusedOptionIndex(index);
			};
			const focusPreviousOption = () => focusOption("previous");
			const focusNextOption = () => focusOption("next");
			createEffect(on(options, (options2) => {
				if (isOpen()) setFocusedOptionIndex(Math.min(0, options2.length - 1));
			}, { defer: true }));
			createEffect(on(() => config.disabled, (isDisabled) => {
				if (isDisabled && isOpen()) setIsOpen(false);
			}));
			createEffect(on(isOpen, (isOpen2) => {
				if (isOpen2) {
					if (focusedOptionIndex() === -1) focusNextOption();
					setIsActive(true);
				} else {
					if (focusedOptionIndex() > -1) setFocusedOptionIndex(-1);
					setInputValue("");
				}
			}, { defer: true }));
			createEffect(on(focusedOptionIndex, (focusedOptionIndex2) => {
				if (focusedOptionIndex2 > -1 && !isOpen()) setIsOpen(true);
			}, { defer: true }));
			const onFocusIn = () => setIsActive(true);
			const onFocusOut = () => {
				setIsActive(false);
				setIsOpen(false);
			};
			const onMouseDown = (event) => event.preventDefault();
			const onClick = (event) => {
				if (!config.disabled && !hasInputValue()) toggleOpen();
			};
			const onInput = (event) => {
				setInputValue(event.target.value);
			};
			const onKeyDown = (event) => {
				switch (event.key) {
					case "ArrowDown":
						focusNextOption();
						break;
					case "ArrowUp":
						focusPreviousOption();
						break;
					case "Enter":
						if (isOpen() && focusedOption()) {
							pickOption(focusedOption());
							break;
						}
						return;
					case "Escape":
						if (isOpen()) {
							setIsOpen(false);
							break;
						}
						return;
					case "Delete":
					case "Backspace":
						if (inputValue()) return;
						if (config.multiple) {
							const currentValue = value();
							setValue([...currentValue.slice(0, -1)]);
						} else clearValue();
						break;
					case " ":
						if (inputValue()) return;
						if (!isOpen()) setIsOpen(true);
						else if (focusedOption()) pickOption(focusedOption());
						break;
					case "Tab":
						if (focusedOption() && isOpen()) {
							pickOption(focusedOption());
							break;
						}
						return;
					default: return;
				}
				event.preventDefault();
				event.stopPropagation();
			};
			return {
				options,
				value,
				setValue,
				hasValue,
				clearValue,
				inputValue,
				setInputValue,
				hasInputValue,
				clearInputValue,
				isOpen,
				setIsOpen,
				toggleOpen,
				isActive,
				setIsActive,
				get multiple() {
					return config.multiple;
				},
				get disabled() {
					return config.disabled;
				},
				pickOption,
				isOptionFocused,
				isOptionDisabled: config.isOptionDisabled,
				onFocusIn,
				onFocusOut,
				onMouseDown,
				onClick,
				onInput,
				onKeyDown
			};
		};
		SCORING = {
			NO_MATCH: 0,
			MATCH: 1,
			WORD_START: 2,
			START: 3
		};
		fuzzySearch = (value, target) => {
			let score = SCORING.NO_MATCH;
			let matches = [];
			if (value.length <= target.length) {
				const valueChars = Array.from(value.toLocaleLowerCase());
				const targetChars = Array.from(target.toLocaleLowerCase());
				let delta = SCORING.START;
				outer: for (let valueIndex = 0, targetIndex = 0; valueIndex < valueChars.length; valueIndex++) {
					while (targetIndex < targetChars.length) if (targetChars[targetIndex] === valueChars[valueIndex]) {
						matches[targetIndex] = true;
						if (delta === SCORING.MATCH && targetChars[targetIndex - 1] === " " && targetChars[targetIndex] !== " ") delta = SCORING.WORD_START;
						score += delta;
						delta++;
						targetIndex++;
						continue outer;
					} else {
						delta = SCORING.MATCH;
						targetIndex++;
					}
					score = SCORING.NO_MATCH;
					matches.length = 0;
				}
			}
			return {
				target,
				score,
				matches
			};
		};
		fuzzyHighlight = (searchResult, highlighter = (match) => (() => {
			var _el$ = _tmpl$();
			insert(_el$, match);
			return _el$;
		})()) => {
			const target = searchResult.target;
			const matches = searchResult.matches;
			const separator = "\0";
			const highlighted = [];
			let open = false;
			for (let index = 0; index < target.length; index++) {
				const char = target[index];
				const matched = matches[index];
				if (!open && matched) {
					highlighted.push(separator);
					open = true;
				} else if (open && !matched) {
					highlighted.push(separator);
					open = false;
				}
				highlighted.push(char);
			}
			if (open) {
				highlighted.push(separator);
				open = false;
			}
			return memo(() => highlighted.join("").split(separator).map((part, index) => index % 2 ? highlighter(part) : part));
		};
		fuzzySort = (value, items, key) => {
			const sorted = [];
			for (let index = 0; index < items.length; index++) {
				const item = items[index];
				const result = fuzzySearch(value, key ? typeof key === "function" ? key(item) : item[key] : item);
				if (result.score) sorted.push({
					...result,
					item,
					index
				});
			}
			sorted.sort((a, b) => {
				let delta = b.score - a.score;
				if (delta === 0) delta = a.index - b.index;
				return delta;
			});
			return sorted;
		};
		defaultFormat = (value, type, meta) => type === "label" ? [memo(() => meta.prefix), memo(() => meta.highlight ?? value)] : value;
		createOptions = (values, userConfig) => {
			const config = Object.assign({
				extractText: (value) => value.toString ? value.toString() : value,
				filterable: true,
				disable: () => false
			}, userConfig || {});
			if (config.key && userConfig && (userConfig.format || userConfig.disable || userConfig.extractText)) {}
			if (typeof config.createable === "function" && config.createable.length === 1) {}
			const resolveValue = (value) => config.key ? value[config.key] : value;
			const extractText = (value) => config.extractText(resolveValue(value));
			const format = (value, type, meta) => {
				const resolvedValue = resolveValue(value);
				return config.format ? config.format(resolvedValue, type, meta) : defaultFormat(resolvedValue, type, meta);
			};
			const disable = (value) => config.disable(resolveValue(value));
			const options = (inputValue) => {
				const trimmedValue = inputValue.trim();
				let createdOptions = (typeof values === "function" ? values(inputValue) : values).map((value) => {
					return {
						value,
						label: format(value, "label", {}),
						text: extractText(value),
						disabled: disable(value)
					};
				});
				if (config.filterable && trimmedValue) {
					if (typeof config.filterable === "function") createdOptions = config.filterable(trimmedValue, createdOptions);
					else createdOptions = fuzzySort(trimmedValue, createdOptions, "text").map((result) => ({
						...result.item,
						label: format(result.item.value, "label", { highlight: fuzzyHighlight(result) })
					}));
				}
				if (config.createable !== void 0) {
					const exists = createdOptions.some((option) => areEqualIgnoringCase(trimmedValue, option.text));
					if (trimmedValue) {
						let valueOrValues;
						if (typeof config.createable === "function") {
							if (config.createable.length === 1) {
								if (!exists) valueOrValues = config.createable(trimmedValue, exists, createdOptions);
							} else valueOrValues = config.createable(trimmedValue, exists, createdOptions);
						} else if (!exists) valueOrValues = config.key ? { [config.key]: trimmedValue } : trimmedValue;
						if (valueOrValues !== void 0) {
							const values2 = Array.isArray(valueOrValues) ? valueOrValues : [valueOrValues];
							const optionsToAdd = [];
							for (const value of values2) optionsToAdd.push({
								value,
								label: format(value, "label", { prefix: "Create " }),
								text: extractText(value),
								disabled: false
							});
							createdOptions = [...createdOptions, ...optionsToAdd];
						}
					}
				}
				return createdOptions;
			};
			return {
				options,
				optionToValue: (option) => option.value,
				isOptionDisabled: (option) => option.disabled,
				format: (item, type) => type === "option" ? item.label : format(item, "value", {})
			};
		};
		areEqualIgnoringCase = (firstString, secondString) => firstString.localeCompare(secondString, void 0, { sensitivity: "base" }) === 0;
		SelectContext = createContext();
		useSelect = () => {
			const context = useContext(SelectContext);
			if (!context) throw new Error("No SelectContext found in ancestry.");
			return context;
		};
		Select = (props) => {
			const [selectProps, local] = splitProps(mergeProps({
				format: (data, type) => data,
				placeholder: "Select...",
				readonly: typeof props.options !== "function",
				loading: false,
				loadingPlaceholder: "Loading...",
				emptyPlaceholder: "No options"
			}, props), [
				"options",
				"optionToValue",
				"isOptionDisabled",
				"multiple",
				"disabled",
				"onInput",
				"onChange"
			]);
			const select = createSelect(selectProps);
			createEffect(on(() => local.initialValue, (value) => value !== void 0 && select.setValue(value)));
			return createComponent(SelectContext.Provider, {
				value: select,
				get children() {
					return createComponent(Container, {
						get ["class"]() {
							return local.class;
						},
						get children() {
							return [createComponent(Control, {
								get id() {
									return local.id;
								},
								get name() {
									return local.name;
								},
								get format() {
									return local.format;
								},
								get placeholder() {
									return local.placeholder;
								},
								get autofocus() {
									return local.autofocus;
								},
								get readonly() {
									return local.readonly;
								},
								ref(r$) {
									var _ref$ = props.ref;
									typeof _ref$ === "function" ? _ref$(r$) : props.ref = r$;
								}
							}), createComponent(List, {
								get loading() {
									return local.loading;
								},
								get loadingPlaceholder() {
									return local.loadingPlaceholder;
								},
								get emptyPlaceholder() {
									return local.emptyPlaceholder;
								},
								get format() {
									return local.format;
								}
							})];
						}
					});
				}
			});
		};
		Container = (props) => {
			const select = useSelect();
			return (() => {
				var _el$2 = _tmpl$2();
				_el$2.$$mousedown = (event) => {
					select.onMouseDown(event);
					event.currentTarget.getElementsByTagName("input")[0].focus();
				};
				addEventListener(_el$2, "focusout", select.onFocusOut, true);
				addEventListener(_el$2, "focusin", select.onFocusIn, true);
				insert(_el$2, () => props.children);
				createRenderEffect((_p$) => {
					var _v$ = `solid-select-container ${props.class !== void 0 ? props.class : ""}`, _v$2 = select.disabled;
					_v$ !== _p$.e && className(_el$2, _p$.e = _v$);
					_v$2 !== _p$.t && setAttribute(_el$2, "data-disabled", _p$.t = _v$2);
					return _p$;
				}, {
					e: void 0,
					t: void 0
				});
				return _el$2;
			})();
		};
		Control = (props) => {
			const select = useSelect();
			const removeValue = (index) => {
				const value = select.value();
				select.setValue([...value.slice(0, index), ...value.slice(index + 1)]);
			};
			return (() => {
				var _el$3 = _tmpl$3();
				addEventListener(_el$3, "click", select.onClick, true);
				insert(_el$3, createComponent(Show, {
					get when() {
						return memo(() => !!!select.hasValue())() && !select.hasInputValue();
					},
					get children() {
						return createComponent(Placeholder, { get children() {
							return props.placeholder;
						} });
					}
				}), null);
				insert(_el$3, createComponent(Show, {
					get when() {
						return memo(() => !!(select.hasValue() && !select.multiple))() && !select.hasInputValue();
					},
					get children() {
						return createComponent(SingleValue, { get children() {
							return props.format(select.value(), "value");
						} });
					}
				}), null);
				insert(_el$3, createComponent(Show, {
					get when() {
						return memo(() => !!select.hasValue())() && select.multiple;
					},
					get children() {
						return createComponent(For, {
							get each() {
								return select.value();
							},
							children: (value, index) => createComponent(MultiValue, {
								onRemove: () => removeValue(index()),
								get children() {
									return props.format(value, "value");
								}
							})
						});
					}
				}), null);
				insert(_el$3, createComponent(Input, {
					get id() {
						return props.id;
					},
					get name() {
						return props.name;
					},
					get autofocus() {
						return props.autofocus;
					},
					get readonly() {
						return props.readonly;
					},
					ref(r$) {
						var _ref$2 = props.ref;
						typeof _ref$2 === "function" ? _ref$2(r$) : props.ref = r$;
					}
				}), null);
				createRenderEffect((_p$) => {
					var _v$3 = select.multiple, _v$4 = select.hasValue(), _v$5 = select.disabled;
					_v$3 !== _p$.e && setAttribute(_el$3, "data-multiple", _p$.e = _v$3);
					_v$4 !== _p$.t && setAttribute(_el$3, "data-has-value", _p$.t = _v$4);
					_v$5 !== _p$.a && setAttribute(_el$3, "data-disabled", _p$.a = _v$5);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0
				});
				return _el$3;
			})();
		};
		Placeholder = (props) => {
			return (() => {
				var _el$4 = _tmpl$4();
				insert(_el$4, () => props.children);
				return _el$4;
			})();
		};
		SingleValue = (props) => {
			return (() => {
				var _el$5 = _tmpl$5();
				insert(_el$5, () => props.children);
				return _el$5;
			})();
		};
		MultiValue = (props) => {
			useSelect();
			return (() => {
				var _el$6 = _tmpl$6(), _el$7 = _el$6.firstChild, _el$8 = _el$7.nextSibling;
				insert(_el$7, () => props.children);
				_el$8.$$click = (event) => {
					event.stopPropagation();
					props.onRemove();
				};
				return _el$6;
			})();
		};
		Input = (props) => {
			const select = useSelect();
			return (() => {
				var _el$9 = _tmpl$7();
				_el$9.$$mousedown = (event) => {
					event.stopPropagation();
				};
				_el$9.$$keydown = (event) => {
					select.onKeyDown(event);
					if (!event.defaultPrevented) {
						if (event.key === "Escape") {
							event.preventDefault();
							event.stopPropagation();
							event.target.blur();
						}
					}
				};
				addEventListener(_el$9, "input", select.onInput, true);
				var _ref$3 = props.ref;
				typeof _ref$3 === "function" ? use(_ref$3, _el$9) : props.ref = _el$9;
				createRenderEffect((_p$) => {
					var _v$6 = props.id, _v$7 = props.name, _v$8 = select.multiple, _v$9 = select.isActive(), _v$0 = props.autofocus, _v$1 = props.readonly, _v$10 = select.disabled;
					_v$6 !== _p$.e && setAttribute(_el$9, "id", _p$.e = _v$6);
					_v$7 !== _p$.t && setAttribute(_el$9, "name", _p$.t = _v$7);
					_v$8 !== _p$.a && setAttribute(_el$9, "data-multiple", _p$.a = _v$8);
					_v$9 !== _p$.o && setAttribute(_el$9, "data-is-active", _p$.o = _v$9);
					_v$0 !== _p$.i && (_el$9.autofocus = _p$.i = _v$0);
					_v$1 !== _p$.n && (_el$9.readOnly = _p$.n = _v$1);
					_v$10 !== _p$.s && (_el$9.disabled = _p$.s = _v$10);
					return _p$;
				}, {
					e: void 0,
					t: void 0,
					a: void 0,
					o: void 0,
					i: void 0,
					n: void 0,
					s: void 0
				});
				createRenderEffect(() => _el$9.value = select.inputValue());
				return _el$9;
			})();
		};
		List = (props) => {
			const select = useSelect();
			return createComponent(Show, {
				get when() {
					return select.isOpen();
				},
				get children() {
					var _el$0 = _tmpl$8();
					insert(_el$0, createComponent(Show, {
						get when() {
							return !props.loading;
						},
						get fallback() {
							return (() => {
								var _el$1 = _tmpl$9();
								insert(_el$1, () => props.loadingPlaceholder);
								return _el$1;
							})();
						},
						get children() {
							return createComponent(For, {
								get each() {
									return select.options();
								},
								get fallback() {
									return (() => {
										var _el$10 = _tmpl$9();
										insert(_el$10, () => props.emptyPlaceholder);
										return _el$10;
									})();
								},
								children: (option) => createComponent(Option, {
									option,
									get children() {
										return props.format(option, "option");
									}
								})
							});
						}
					}));
					return _el$0;
				}
			});
		};
		Option = (props) => {
			const select = useSelect();
			const scrollIntoViewOnFocus = (element) => {
				createEffect(() => {
					if (select.isOptionFocused(props.option)) element.scrollIntoView({ block: "nearest" });
				});
			};
			return (() => {
				var _el$11 = _tmpl$0();
				_el$11.$$click = () => select.pickOption(props.option);
				use(scrollIntoViewOnFocus, _el$11);
				insert(_el$11, () => props.children);
				createRenderEffect((_p$) => {
					var _v$11 = select.isOptionDisabled(props.option), _v$12 = select.isOptionFocused(props.option);
					_v$11 !== _p$.e && setAttribute(_el$11, "data-disabled", _p$.e = _v$11);
					_v$12 !== _p$.t && setAttribute(_el$11, "data-focused", _p$.t = _v$12);
					return _p$;
				}, {
					e: void 0,
					t: void 0
				});
				return _el$11;
			})();
		};
		delegateEvents([
			"focusin",
			"focusout",
			"mousedown",
			"click",
			"input",
			"keydown"
		]);
	})))();
}
// ../../node_modules/@thisbeyond/solid-select/dist/style.css
function init_style() {
	return (init_style = __esmMin((() => {})))();
}
// ../../node_modules/d3-force/src/constant.js
function constant_default(x) {
	return function() {
		return x;
	};
}
// ../../node_modules/d3-force/src/jiggle.js
function jiggle_default(random) {
	return (random() - .5) * 1e-6;
}
// ../../node_modules/d3-force/src/collide.js
function x$1(d) {
	return d.x + d.vx;
}
function y$1(d) {
	return d.y + d.vy;
}
function collide_default(radius) {
	var nodes, radii, random, strength = 1, iterations = 1;
	if (typeof radius !== "function") radius = constant_default(radius == null ? 1 : +radius);
	function force() {
		var i, n = nodes.length, tree, node, xi, yi, ri, ri2;
		for (var k = 0; k < iterations; ++k) {
			tree = quadtree(nodes, x$1, y$1).visitAfter(prepare);
			for (i = 0; i < n; ++i) {
				node = nodes[i];
				ri = radii[node.index], ri2 = ri * ri;
				xi = node.x + node.vx;
				yi = node.y + node.vy;
				tree.visit(apply);
			}
		}
		function apply(quad, x0, y0, x1, y1) {
			var data = quad.data, rj = quad.r, r = ri + rj;
			if (data) {
				if (data.index > node.index) {
					var x = xi - data.x - data.vx, y = yi - data.y - data.vy, l = x * x + y * y;
					if (l < r * r) {
						if (x === 0) x = jiggle_default(random), l += x * x;
						if (y === 0) y = jiggle_default(random), l += y * y;
						l = (r - (l = Math.sqrt(l))) / l * strength;
						node.vx += (x *= l) * (r = (rj *= rj) / (ri2 + rj));
						node.vy += (y *= l) * r;
						data.vx -= x * (r = 1 - r);
						data.vy -= y * r;
					}
				}
				return;
			}
			return x0 > xi + r || x1 < xi - r || y0 > yi + r || y1 < yi - r;
		}
	}
	function prepare(quad) {
		if (quad.data) return quad.r = radii[quad.data.index];
		for (var i = quad.r = 0; i < 4; ++i) if (quad[i] && quad[i].r > quad.r) quad.r = quad[i].r;
	}
	function initialize() {
		if (!nodes) return;
		var i, n = nodes.length, node;
		radii = new Array(n);
		for (i = 0; i < n; ++i) node = nodes[i], radii[node.index] = +radius(node, i, nodes);
	}
	force.initialize = function(_nodes, _random) {
		nodes = _nodes;
		random = _random;
		initialize();
	};
	force.iterations = function(_) {
		return arguments.length ? (iterations = +_, force) : iterations;
	};
	force.strength = function(_) {
		return arguments.length ? (strength = +_, force) : strength;
	};
	force.radius = function(_) {
		return arguments.length ? (radius = typeof _ === "function" ? _ : constant_default(+_), initialize(), force) : radius;
	};
	return force;
}
function init_collide() {
	return (init_collide = __esmMin((() => {
		init_quadtree();
	})))();
}
// ../../node_modules/d3-force/src/link.js
function index(d) {
	return d.index;
}
function find(nodeById, nodeId) {
	var node = nodeById.get(nodeId);
	if (!node) throw new Error("node not found: " + nodeId);
	return node;
}
function link_default(links) {
	var id = index, strength = defaultStrength, strengths, distance = constant_default(30), distances, nodes, count, bias, random, iterations = 1;
	if (links == null) links = [];
	function defaultStrength(link) {
		return 1 / Math.min(count[link.source.index], count[link.target.index]);
	}
	function force(alpha) {
		for (var k = 0, n = links.length; k < iterations; ++k) for (var i = 0, link, source, target, x, y, l, b; i < n; ++i) {
			link = links[i], source = link.source, target = link.target;
			x = target.x + target.vx - source.x - source.vx || jiggle_default(random);
			y = target.y + target.vy - source.y - source.vy || jiggle_default(random);
			l = Math.sqrt(x * x + y * y);
			l = (l - distances[i]) / l * alpha * strengths[i];
			x *= l, y *= l;
			target.vx -= x * (b = bias[i]);
			target.vy -= y * b;
			source.vx += x * (b = 1 - b);
			source.vy += y * b;
		}
	}
	function initialize() {
		if (!nodes) return;
		var i, n = nodes.length, m = links.length, nodeById = new Map(nodes.map((d, i) => [id(d, i, nodes), d])), link;
		for (i = 0, count = new Array(n); i < m; ++i) {
			link = links[i], link.index = i;
			if (typeof link.source !== "object") link.source = find(nodeById, link.source);
			if (typeof link.target !== "object") link.target = find(nodeById, link.target);
			count[link.source.index] = (count[link.source.index] || 0) + 1;
			count[link.target.index] = (count[link.target.index] || 0) + 1;
		}
		for (i = 0, bias = new Array(m); i < m; ++i) link = links[i], bias[i] = count[link.source.index] / (count[link.source.index] + count[link.target.index]);
		strengths = new Array(m), initializeStrength();
		distances = new Array(m), initializeDistance();
	}
	function initializeStrength() {
		if (!nodes) return;
		for (var i = 0, n = links.length; i < n; ++i) strengths[i] = +strength(links[i], i, links);
	}
	function initializeDistance() {
		if (!nodes) return;
		for (var i = 0, n = links.length; i < n; ++i) distances[i] = +distance(links[i], i, links);
	}
	force.initialize = function(_nodes, _random) {
		nodes = _nodes;
		random = _random;
		initialize();
	};
	force.links = function(_) {
		return arguments.length ? (links = _, initialize(), force) : links;
	};
	force.id = function(_) {
		return arguments.length ? (id = _, force) : id;
	};
	force.iterations = function(_) {
		return arguments.length ? (iterations = +_, force) : iterations;
	};
	force.strength = function(_) {
		return arguments.length ? (strength = typeof _ === "function" ? _ : constant_default(+_), initializeStrength(), force) : strength;
	};
	force.distance = function(_) {
		return arguments.length ? (distance = typeof _ === "function" ? _ : constant_default(+_), initializeDistance(), force) : distance;
	};
	return force;
}
function init_link() {
	return (init_link = __esmMin((() => {})))();
}
// ../../node_modules/d3-dispatch/src/dispatch.js
function dispatch() {
	for (var i = 0, n = arguments.length, _ = {}, t; i < n; ++i) {
		if (!(t = arguments[i] + "") || t in _ || /[\s.]/.test(t)) throw new Error("illegal type: " + t);
		_[t] = [];
	}
	return new Dispatch(_);
}
function Dispatch(_) {
	this._ = _;
}
function parseTypenames(typenames, types) {
	return typenames.trim().split(/^|\s+/).map(function(t) {
		var name = "", i = t.indexOf(".");
		if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
		if (t && !types.hasOwnProperty(t)) throw new Error("unknown type: " + t);
		return {
			type: t,
			name
		};
	});
}
function get(type, name) {
	for (var i = 0, n = type.length, c; i < n; ++i) if ((c = type[i]).name === name) return c.value;
}
function set(type, name, callback) {
	for (var i = 0, n = type.length; i < n; ++i) if (type[i].name === name) {
		type[i] = noop, type = type.slice(0, i).concat(type.slice(i + 1));
		break;
	}
	if (callback != null) type.push({
		name,
		value: callback
	});
	return type;
}
var noop;
function init_dispatch() {
	return (init_dispatch = __esmMin((() => {
		noop = { value: () => {} };
		Dispatch.prototype = dispatch.prototype = {
			constructor: Dispatch,
			on: function(typename, callback) {
				var _ = this._, T = parseTypenames(typename + "", _), t, i = -1, n = T.length;
				if (arguments.length < 2) {
					while (++i < n) if ((t = (typename = T[i]).type) && (t = get(_[t], typename.name))) return t;
					return;
				}
				if (callback != null && typeof callback !== "function") throw new Error("invalid callback: " + callback);
				while (++i < n) if (t = (typename = T[i]).type) _[t] = set(_[t], typename.name, callback);
				else if (callback == null) for (t in _) _[t] = set(_[t], typename.name, null);
				return this;
			},
			copy: function() {
				var copy = {}, _ = this._;
				for (var t in _) copy[t] = _[t].slice();
				return new Dispatch(copy);
			},
			call: function(type, that) {
				if ((n = arguments.length - 2) > 0) for (var args = new Array(n), i = 0, n, t; i < n; ++i) args[i] = arguments[i + 2];
				if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
				for (t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
			},
			apply: function(type, that, args) {
				if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
				for (var t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
			}
		};
	})))();
}
// ../../node_modules/d3-force/src/lcg.js
function lcg_default() {
	let s = 1;
	return () => (s = (a * s + c) % m) / m;
}
var a, c, m;
function init_lcg() {
	return (init_lcg = __esmMin((() => {
		a = 1664525;
		c = 1013904223;
		m = 4294967296;
	})))();
}
// ../../node_modules/d3-force/src/simulation.js
function x(d) {
	return d.x;
}
function y(d) {
	return d.y;
}
function simulation_default(nodes) {
	var simulation, alpha = 1, alphaMin = .001, alphaDecay = 1 - Math.pow(alphaMin, 1 / 300), alphaTarget = 0, velocityDecay = .6, forces = /* @__PURE__ */ new Map(), stepper = timer(step), event = dispatch("tick", "end"), random = lcg_default();
	if (nodes == null) nodes = [];
	function step() {
		tick();
		event.call("tick", simulation);
		if (alpha < alphaMin) {
			stepper.stop();
			event.call("end", simulation);
		}
	}
	function tick(iterations) {
		var i, n = nodes.length, node;
		if (iterations === void 0) iterations = 1;
		for (var k = 0; k < iterations; ++k) {
			alpha += (alphaTarget - alpha) * alphaDecay;
			forces.forEach(function(force) {
				force(alpha);
			});
			for (i = 0; i < n; ++i) {
				node = nodes[i];
				if (node.fx == null) node.x += node.vx *= velocityDecay;
				else node.x = node.fx, node.vx = 0;
				if (node.fy == null) node.y += node.vy *= velocityDecay;
				else node.y = node.fy, node.vy = 0;
			}
		}
		return simulation;
	}
	function initializeNodes() {
		for (var i = 0, n = nodes.length, node; i < n; ++i) {
			node = nodes[i], node.index = i;
			if (node.fx != null) node.x = node.fx;
			if (node.fy != null) node.y = node.fy;
			if (isNaN(node.x) || isNaN(node.y)) {
				var radius = initialRadius * Math.sqrt(.5 + i), angle = i * initialAngle;
				node.x = radius * Math.cos(angle);
				node.y = radius * Math.sin(angle);
			}
			if (isNaN(node.vx) || isNaN(node.vy)) node.vx = node.vy = 0;
		}
	}
	function initializeForce(force) {
		if (force.initialize) force.initialize(nodes, random);
		return force;
	}
	initializeNodes();
	return simulation = {
		tick,
		restart: function() {
			return stepper.restart(step), simulation;
		},
		stop: function() {
			return stepper.stop(), simulation;
		},
		nodes: function(_) {
			return arguments.length ? (nodes = _, initializeNodes(), forces.forEach(initializeForce), simulation) : nodes;
		},
		alpha: function(_) {
			return arguments.length ? (alpha = +_, simulation) : alpha;
		},
		alphaMin: function(_) {
			return arguments.length ? (alphaMin = +_, simulation) : alphaMin;
		},
		alphaDecay: function(_) {
			return arguments.length ? (alphaDecay = +_, simulation) : +alphaDecay;
		},
		alphaTarget: function(_) {
			return arguments.length ? (alphaTarget = +_, simulation) : alphaTarget;
		},
		velocityDecay: function(_) {
			return arguments.length ? (velocityDecay = 1 - _, simulation) : 1 - velocityDecay;
		},
		randomSource: function(_) {
			return arguments.length ? (random = _, forces.forEach(initializeForce), simulation) : random;
		},
		force: function(name, _) {
			return arguments.length > 1 ? (_ == null ? forces.delete(name) : forces.set(name, initializeForce(_)), simulation) : forces.get(name);
		},
		find: function(x, y, radius) {
			var i = 0, n = nodes.length, dx, dy, d2, node, closest;
			if (radius == null) radius = Infinity;
			else radius *= radius;
			for (i = 0; i < n; ++i) {
				node = nodes[i];
				dx = x - node.x;
				dy = y - node.y;
				d2 = dx * dx + dy * dy;
				if (d2 < radius) closest = node, radius = d2;
			}
			return closest;
		},
		on: function(name, _) {
			return arguments.length > 1 ? (event.on(name, _), simulation) : event.on(name);
		}
	};
}
var initialRadius, initialAngle;
function init_simulation() {
	return (init_simulation = __esmMin((() => {
		init_dispatch();
		init_timer();
		init_lcg();
		initialRadius = 10;
		initialAngle = Math.PI * (3 - Math.sqrt(5));
	})))();
}
// ../../node_modules/d3-force/src/manyBody.js
function manyBody_default() {
	var nodes, node, random, alpha, strength = constant_default(-30), strengths, distanceMin2 = 1, distanceMax2 = Infinity, theta2 = .81;
	function force(_) {
		var i, n = nodes.length, tree = quadtree(nodes, x, y).visitAfter(accumulate);
		for (alpha = _, i = 0; i < n; ++i) node = nodes[i], tree.visit(apply);
	}
	function initialize() {
		if (!nodes) return;
		var i, n = nodes.length, node;
		strengths = new Array(n);
		for (i = 0; i < n; ++i) node = nodes[i], strengths[node.index] = +strength(node, i, nodes);
	}
	function accumulate(quad) {
		var strength = 0, q, c, weight = 0, x, y, i;
		if (quad.length) {
			for (x = y = i = 0; i < 4; ++i) if ((q = quad[i]) && (c = Math.abs(q.value))) strength += q.value, weight += c, x += c * q.x, y += c * q.y;
			quad.x = x / weight;
			quad.y = y / weight;
		} else {
			q = quad;
			q.x = q.data.x;
			q.y = q.data.y;
			do
				strength += strengths[q.data.index];
			while (q = q.next);
		}
		quad.value = strength;
	}
	function apply(quad, x1, _, x2) {
		if (!quad.value) return true;
		var x = quad.x - node.x, y = quad.y - node.y, w = x2 - x1, l = x * x + y * y;
		if (w * w / theta2 < l) {
			if (l < distanceMax2) {
				if (x === 0) x = jiggle_default(random), l += x * x;
				if (y === 0) y = jiggle_default(random), l += y * y;
				if (l < distanceMin2) l = Math.sqrt(distanceMin2 * l);
				node.vx += x * quad.value * alpha / l;
				node.vy += y * quad.value * alpha / l;
			}
			return true;
		} else if (quad.length || l >= distanceMax2) return;
		if (quad.data !== node || quad.next) {
			if (x === 0) x = jiggle_default(random), l += x * x;
			if (y === 0) y = jiggle_default(random), l += y * y;
			if (l < distanceMin2) l = Math.sqrt(distanceMin2 * l);
		}
		do
			if (quad.data !== node) {
				w = strengths[quad.data.index] * alpha / l;
				node.vx += x * w;
				node.vy += y * w;
			}
		while (quad = quad.next);
	}
	force.initialize = function(_nodes, _random) {
		nodes = _nodes;
		random = _random;
		initialize();
	};
	force.strength = function(_) {
		return arguments.length ? (strength = typeof _ === "function" ? _ : constant_default(+_), initialize(), force) : strength;
	};
	force.distanceMin = function(_) {
		return arguments.length ? (distanceMin2 = _ * _, force) : Math.sqrt(distanceMin2);
	};
	force.distanceMax = function(_) {
		return arguments.length ? (distanceMax2 = _ * _, force) : Math.sqrt(distanceMax2);
	};
	force.theta = function(_) {
		return arguments.length ? (theta2 = _ * _, force) : Math.sqrt(theta2);
	};
	return force;
}
function init_manyBody() {
	return (init_manyBody = __esmMin((() => {
		init_quadtree();
		init_simulation();
	})))();
}
// ../../node_modules/d3-force/src/x.js
function x_default(x) {
	var strength = constant_default(.1), nodes, strengths, xz;
	if (typeof x !== "function") x = constant_default(x == null ? 0 : +x);
	function force(alpha) {
		for (var i = 0, n = nodes.length, node; i < n; ++i) node = nodes[i], node.vx += (xz[i] - node.x) * strengths[i] * alpha;
	}
	function initialize() {
		if (!nodes) return;
		var i, n = nodes.length;
		strengths = new Array(n);
		xz = new Array(n);
		for (i = 0; i < n; ++i) strengths[i] = isNaN(xz[i] = +x(nodes[i], i, nodes)) ? 0 : +strength(nodes[i], i, nodes);
	}
	force.initialize = function(_) {
		nodes = _;
		initialize();
	};
	force.strength = function(_) {
		return arguments.length ? (strength = typeof _ === "function" ? _ : constant_default(+_), initialize(), force) : strength;
	};
	force.x = function(_) {
		return arguments.length ? (x = typeof _ === "function" ? _ : constant_default(+_), initialize(), force) : x;
	};
	return force;
}
function init_x() {
	return (init_x = __esmMin((() => {})))();
}
// ../../node_modules/d3-force/src/y.js
function y_default(y) {
	var strength = constant_default(.1), nodes, strengths, yz;
	if (typeof y !== "function") y = constant_default(y == null ? 0 : +y);
	function force(alpha) {
		for (var i = 0, n = nodes.length, node; i < n; ++i) node = nodes[i], node.vy += (yz[i] - node.y) * strengths[i] * alpha;
	}
	function initialize() {
		if (!nodes) return;
		var i, n = nodes.length;
		strengths = new Array(n);
		yz = new Array(n);
		for (i = 0; i < n; ++i) strengths[i] = isNaN(yz[i] = +y(nodes[i], i, nodes)) ? 0 : +strength(nodes[i], i, nodes);
	}
	force.initialize = function(_) {
		nodes = _;
		initialize();
	};
	force.strength = function(_) {
		return arguments.length ? (strength = typeof _ === "function" ? _ : constant_default(+_), initialize(), force) : strength;
	};
	force.y = function(_) {
		return arguments.length ? (y = typeof _ === "function" ? _ : constant_default(+_), initialize(), force) : y;
	};
	return force;
}
function init_y() {
	return (init_y = __esmMin((() => {})))();
}
// ../../node_modules/@sigma/edge-curve/dist/sigma-edge-curve.esm.js
function _toPrimitive$2(t, r) {
	if ("object" != typeof t || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != typeof i) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function _toPropertyKey$2(t) {
	var i = _toPrimitive$2(t, "string");
	return "symbol" == typeof i ? i : i + "";
}
function _defineProperty$2(e, r, t) {
	return (r = _toPropertyKey$2(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function ownKeys$2(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread2$2(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$2(Object(t), !0).forEach(function(r) {
			_defineProperty$2(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$2(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function _classCallCheck$2(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties$2(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$2(o.key), o);
	}
}
function _createClass$2(e, r, t) {
	return r && _defineProperties$2(e.prototype, r), t && _defineProperties$2(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _getPrototypeOf$2(t) {
	return _getPrototypeOf$2 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
		return t.__proto__ || Object.getPrototypeOf(t);
	}, _getPrototypeOf$2(t);
}
function _isNativeReflectConstruct$2() {
	try {
		var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch (t) {}
	return (_isNativeReflectConstruct$2 = function() {
		return !!t;
	})();
}
function _assertThisInitialized$2(e) {
	if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function _possibleConstructorReturn$2(t, e) {
	if (e && ("object" == typeof e || "function" == typeof e)) return e;
	if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
	return _assertThisInitialized$2(t);
}
function _callSuper$2(t, o, e) {
	return o = _getPrototypeOf$2(o), _possibleConstructorReturn$2(t, _isNativeReflectConstruct$2() ? Reflect.construct(o, e || [], _getPrototypeOf$2(t).constructor) : o.apply(t, e));
}
function _setPrototypeOf$2(t, e) {
	return _setPrototypeOf$2 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
		return t.__proto__ = e, t;
	}, _setPrototypeOf$2(t, e);
}
function _inherits$2(t, e) {
	if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
	t.prototype = Object.create(e && e.prototype, { constructor: {
		value: t,
		writable: !0,
		configurable: !0
	} }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf$2(t, e);
}
function _arrayLikeToArray$2(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _arrayWithoutHoles$2(r) {
	if (Array.isArray(r)) return _arrayLikeToArray$2(r);
}
function _iterableToArray$2(r) {
	if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _unsupportedIterableToArray$2(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$2(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$2(r, a) : void 0;
	}
}
function _nonIterableSpread$2() {
	throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _toConsumableArray$2(r) {
	return _arrayWithoutHoles$2(r) || _iterableToArray$2(r) || _unsupportedIterableToArray$2(r) || _nonIterableSpread$2();
}
function getCurvePoint(t, p0, p1, p2) {
	return {
		x: Math.pow(1 - t, 2) * p0.x + 2 * (1 - t) * t * p1.x + Math.pow(t, 2) * p2.x,
		y: Math.pow(1 - t, 2) * p0.y + 2 * (1 - t) * t * p1.y + Math.pow(t, 2) * p2.y
	};
}
function getCurveLength(p0, p1, p2) {
	var steps = 20;
	var length = 0;
	var lastPoint = p0;
	for (var i = 0; i < steps; i++) {
		var point = getCurvePoint((i + 1) / steps, p0, p1, p2);
		length += Math.sqrt(Math.pow(lastPoint.x - point.x, 2) + Math.pow(lastPoint.y - point.y, 2));
		lastPoint = point;
	}
	return length;
}
function createDrawCurvedEdgeLabel(_ref) {
	var curvatureAttribute = _ref.curvatureAttribute, defaultCurvature = _ref.defaultCurvature, _ref$keepLabelUpright = _ref.keepLabelUpright, keepLabelUpright = _ref$keepLabelUpright === void 0 ? true : _ref$keepLabelUpright;
	return function(context, edgeData, sourceData, targetData, settings) {
		var size = settings.edgeLabelSize, curvature = edgeData[curvatureAttribute] || defaultCurvature, font = settings.edgeLabelFont, weight = settings.edgeLabelWeight, color = settings.edgeLabelColor.attribute ? edgeData[settings.edgeLabelColor.attribute] || settings.edgeLabelColor.color || "#000" : settings.edgeLabelColor.color;
		var label = edgeData.label;
		if (!label) return;
		context.fillStyle = color;
		context.font = "".concat(weight, " ").concat(size, "px ").concat(font);
		var ltr = !keepLabelUpright || sourceData.x < targetData.x;
		var sourceX = ltr ? sourceData.x : targetData.x;
		var sourceY = ltr ? sourceData.y : targetData.y;
		var targetX = ltr ? targetData.x : sourceData.x;
		var targetY = ltr ? targetData.y : sourceData.y;
		var centerX = (sourceX + targetX) / 2;
		var centerY = (sourceY + targetY) / 2;
		var diffX = targetX - sourceX;
		var diffY = targetY - sourceY;
		var diff = Math.sqrt(Math.pow(diffX, 2) + Math.pow(diffY, 2));
		var orientation = ltr ? 1 : -1;
		var anchorX = centerX + diffY * curvature * orientation;
		var anchorY = centerY - diffX * curvature * orientation;
		var offset = edgeData.size * .7 + 5;
		var sourceOffsetVector = {
			x: anchorY - sourceY,
			y: -(anchorX - sourceX)
		};
		var sourceOffsetVectorLength = Math.sqrt(Math.pow(sourceOffsetVector.x, 2) + Math.pow(sourceOffsetVector.y, 2));
		var targetOffsetVector = {
			x: targetY - anchorY,
			y: -(targetX - anchorX)
		};
		var targetOffsetVectorLength = Math.sqrt(Math.pow(targetOffsetVector.x, 2) + Math.pow(targetOffsetVector.y, 2));
		sourceX += offset * sourceOffsetVector.x / sourceOffsetVectorLength;
		sourceY += offset * sourceOffsetVector.y / sourceOffsetVectorLength;
		targetX += offset * targetOffsetVector.x / targetOffsetVectorLength;
		targetY += offset * targetOffsetVector.y / targetOffsetVectorLength;
		anchorX += offset * diffY / diff;
		anchorY -= offset * diffX / diff;
		var anchorPoint = {
			x: anchorX,
			y: anchorY
		};
		var sourcePoint = {
			x: sourceX,
			y: sourceY
		};
		var targetPoint = {
			x: targetX,
			y: targetY
		};
		var curveLength = getCurveLength(sourcePoint, anchorPoint, targetPoint);
		if (curveLength < sourceData.size + targetData.size) return;
		var textLength = context.measureText(label).width;
		var availableTextLength = curveLength - sourceData.size - targetData.size;
		if (textLength > availableTextLength) {
			var ellipsis = "…";
			label = label + ellipsis;
			textLength = context.measureText(label).width;
			while (textLength > availableTextLength && label.length > 1) {
				label = label.slice(0, -2) + ellipsis;
				textLength = context.measureText(label).width;
			}
			if (label.length < 4) return;
		}
		var charactersLengthCache = {};
		for (var i = 0, length = label.length; i < length; i++) {
			var character = label[i];
			if (!charactersLengthCache[character]) charactersLengthCache[character] = context.measureText(character).width * (1 + curvature * .35);
		}
		var t = .5 - textLength / curveLength / 2;
		for (var _i = 0, _length = label.length; _i < _length; _i++) {
			var _character = label[_i];
			var point = getCurvePoint(t, sourcePoint, anchorPoint, targetPoint);
			var tangentX = 2 * (1 - t) * (anchorX - sourceX) + 2 * t * (targetX - anchorX);
			var tangentY = 2 * (1 - t) * (anchorY - sourceY) + 2 * t * (targetY - anchorY);
			var angle = Math.atan2(tangentY, tangentX);
			context.save();
			context.translate(point.x, point.y);
			context.rotate(angle);
			context.fillText(_character, 0, 0);
			context.restore();
			t += charactersLengthCache[_character] / curveLength;
		}
	};
}
function getFragmentShader$2(_ref) {
	var arrowHead = _ref.arrowHead;
	var hasTargetArrowHead = (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "target" || (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "both";
	var hasSourceArrowHead = (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "source" || (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "both";
	return "\nprecision highp float;\n\nvarying vec4 v_color;\nvarying float v_thickness;\nvarying float v_feather;\nvarying vec2 v_cpA;\nvarying vec2 v_cpB;\nvarying vec2 v_cpC;\n".concat(hasTargetArrowHead ? "\nvarying float v_targetSize;\nvarying vec2 v_targetPoint;" : "", "\n").concat(hasSourceArrowHead ? "\nvarying float v_sourceSize;\nvarying vec2 v_sourcePoint;" : "", "\n").concat(arrowHead ? "\nuniform float u_lengthToThicknessRatio;\nuniform float u_widenessToThicknessRatio;" : "", "\n\nfloat det(vec2 a, vec2 b) {\n  return a.x * b.y - b.x * a.y;\n}\n\nvec2 getDistanceVector(vec2 b0, vec2 b1, vec2 b2) {\n  float a = det(b0, b2), b = 2.0 * det(b1, b0), d = 2.0 * det(b2, b1);\n  float f = b * d - a * a;\n  vec2 d21 = b2 - b1, d10 = b1 - b0, d20 = b2 - b0;\n  vec2 gf = 2.0 * (b * d21 + d * d10 + a * d20);\n  gf = vec2(gf.y, -gf.x);\n  vec2 pp = -f * gf / dot(gf, gf);\n  vec2 d0p = b0 - pp;\n  float ap = det(d0p, d20), bp = 2.0 * det(d10, d0p);\n  float t = clamp((ap + bp) / (2.0 * a + b + d), 0.0, 1.0);\n  return mix(mix(b0, b1, t), mix(b1, b2, t), t);\n}\n\nfloat distToQuadraticBezierCurve(vec2 p, vec2 b0, vec2 b1, vec2 b2) {\n  return length(getDistanceVector(b0 - p, b1 - p, b2 - p));\n}\n\nconst vec4 transparent = vec4(0.0, 0.0, 0.0, 0.0);\n\nvoid main(void) {\n  float dist = distToQuadraticBezierCurve(gl_FragCoord.xy, v_cpA, v_cpB, v_cpC);\n  float thickness = v_thickness;\n").concat(hasTargetArrowHead ? "\n  float distToTarget = length(gl_FragCoord.xy - v_targetPoint);\n  float targetArrowLength = v_targetSize + thickness * u_lengthToThicknessRatio;\n  if (distToTarget < targetArrowLength) {\n    thickness = (distToTarget - v_targetSize) / (targetArrowLength - v_targetSize) * u_widenessToThicknessRatio * thickness;\n  }" : "", "\n").concat(hasSourceArrowHead ? "\n  float distToSource = length(gl_FragCoord.xy - v_sourcePoint);\n  float sourceArrowLength = v_sourceSize + thickness * u_lengthToThicknessRatio;\n  if (distToSource < sourceArrowLength) {\n    thickness = (distToSource - v_sourceSize) / (sourceArrowLength - v_sourceSize) * u_widenessToThicknessRatio * thickness;\n  }" : "", "\n\n  float halfThickness = thickness / 2.0;\n  if (dist < halfThickness) {\n    #ifdef PICKING_MODE\n    gl_FragColor = v_color;\n    #else\n    float t = smoothstep(\n      halfThickness - v_feather,\n      halfThickness,\n      dist\n    );\n\n    gl_FragColor = mix(v_color, transparent, t);\n    #endif\n  } else {\n    gl_FragColor = transparent;\n  }\n}\n");
}
function getVertexShader$1(_ref) {
	var arrowHead = _ref.arrowHead;
	var hasTargetArrowHead = (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "target" || (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "both";
	var hasSourceArrowHead = (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "source" || (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "both";
	return "\nattribute vec4 a_id;\nattribute vec4 a_color;\nattribute float a_direction;\nattribute float a_thickness;\nattribute vec2 a_source;\nattribute vec2 a_target;\nattribute float a_current;\nattribute float a_curvature;\n".concat(hasTargetArrowHead ? "attribute float a_targetSize;\n" : "", "\n").concat(hasSourceArrowHead ? "attribute float a_sourceSize;\n" : "", "\n\nuniform mat3 u_matrix;\nuniform float u_sizeRatio;\nuniform float u_pixelRatio;\nuniform vec2 u_dimensions;\nuniform float u_minEdgeThickness;\nuniform float u_feather;\n\nvarying vec4 v_color;\nvarying float v_thickness;\nvarying float v_feather;\nvarying vec2 v_cpA;\nvarying vec2 v_cpB;\nvarying vec2 v_cpC;\n").concat(hasTargetArrowHead ? "\nvarying float v_targetSize;\nvarying vec2 v_targetPoint;" : "", "\n").concat(hasSourceArrowHead ? "\nvarying float v_sourceSize;\nvarying vec2 v_sourcePoint;" : "", "\n").concat(arrowHead ? "\nuniform float u_widenessToThicknessRatio;" : "", "\n\nconst float bias = 255.0 / 254.0;\nconst float epsilon = 0.7;\n\nvec2 clipspaceToViewport(vec2 pos, vec2 dimensions) {\n  return vec2(\n    (pos.x + 1.0) * dimensions.x / 2.0,\n    (pos.y + 1.0) * dimensions.y / 2.0\n  );\n}\n\nvec2 viewportToClipspace(vec2 pos, vec2 dimensions) {\n  return vec2(\n    pos.x / dimensions.x * 2.0 - 1.0,\n    pos.y / dimensions.y * 2.0 - 1.0\n  );\n}\n\nvoid main() {\n  float minThickness = u_minEdgeThickness;\n\n  // Selecting the correct position\n  // Branchless \"position = a_source if a_current == 1.0 else a_target\"\n  vec2 position = a_source * max(0.0, a_current) + a_target * max(0.0, 1.0 - a_current);\n  position = (u_matrix * vec3(position, 1)).xy;\n\n  vec2 source = (u_matrix * vec3(a_source, 1)).xy;\n  vec2 target = (u_matrix * vec3(a_target, 1)).xy;\n\n  vec2 viewportPosition = clipspaceToViewport(position, u_dimensions);\n  vec2 viewportSource = clipspaceToViewport(source, u_dimensions);\n  vec2 viewportTarget = clipspaceToViewport(target, u_dimensions);\n\n  vec2 delta = viewportTarget.xy - viewportSource.xy;\n  float len = length(delta);\n  vec2 normal = vec2(-delta.y, delta.x) * a_direction;\n  vec2 unitNormal = normal / len;\n  float boundingBoxThickness = len * a_curvature;\n\n  float curveThickness = max(minThickness, a_thickness / u_sizeRatio);\n  v_thickness = curveThickness * u_pixelRatio;\n  v_feather = u_feather;\n\n  v_cpA = viewportSource;\n  v_cpB = 0.5 * (viewportSource + viewportTarget) + unitNormal * a_direction * boundingBoxThickness;\n  v_cpC = viewportTarget;\n\n  vec2 viewportOffsetPosition = (\n    viewportPosition +\n    unitNormal * (boundingBoxThickness / 2.0 + sign(boundingBoxThickness) * (").concat(arrowHead ? "curveThickness * u_widenessToThicknessRatio" : "curveThickness", " + epsilon)) *\n    max(0.0, a_direction) // NOTE: cutting the bounding box in half to avoid overdraw\n  );\n\n  position = viewportToClipspace(viewportOffsetPosition, u_dimensions);\n  gl_Position = vec4(position, 0, 1);\n    \n").concat(hasTargetArrowHead ? "\n  v_targetSize = a_targetSize * u_pixelRatio / u_sizeRatio;\n  v_targetPoint = viewportTarget;\n" : "", "\n").concat(hasSourceArrowHead ? "\n  v_sourceSize = a_sourceSize * u_pixelRatio / u_sizeRatio;\n  v_sourcePoint = viewportSource;\n" : "", "\n\n  #ifdef PICKING_MODE\n  // For picking mode, we use the ID as the color:\n  v_color = a_id;\n  #else\n  // For normal mode, we use the color:\n  v_color = a_color;\n  #endif\n\n  v_color.a *= bias;\n}\n");
}
function createEdgeCurveProgram(inputOptions) {
	var options = _objectSpread2$2(_objectSpread2$2({}, DEFAULT_EDGE_CURVE_PROGRAM_OPTIONS), inputOptions || {});
	var _ref = options, arrowHead = _ref.arrowHead, curvatureAttribute = _ref.curvatureAttribute, drawLabel = _ref.drawLabel;
	var hasTargetArrowHead = (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "target" || (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "both";
	var hasSourceArrowHead = (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "source" || (arrowHead === null || arrowHead === void 0 ? void 0 : arrowHead.extremity) === "both";
	var UNIFORMS = [
		"u_matrix",
		"u_sizeRatio",
		"u_dimensions",
		"u_pixelRatio",
		"u_feather",
		"u_minEdgeThickness"
	].concat(_toConsumableArray$2(arrowHead ? ["u_lengthToThicknessRatio", "u_widenessToThicknessRatio"] : []));
	return /*#__PURE__*/ function(_EdgeProgram) {
		_inherits$2(EdgeCurveProgram, _EdgeProgram);
		function EdgeCurveProgram() {
			var _this;
			_classCallCheck$2(this, EdgeCurveProgram);
			for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
			_this = _callSuper$2(this, EdgeCurveProgram, [].concat(args));
			_defineProperty$2(_assertThisInitialized$2(_this), "drawLabel", drawLabel || createDrawCurvedEdgeLabel(options));
			return _this;
		}
		_createClass$2(EdgeCurveProgram, [
			{
				key: "getDefinition",
				value: function getDefinition() {
					return {
						VERTICES: 6,
						VERTEX_SHADER_SOURCE: getVertexShader$1(options),
						FRAGMENT_SHADER_SOURCE: getFragmentShader$2(options),
						METHOD: WebGLRenderingContext.TRIANGLES,
						UNIFORMS,
						ATTRIBUTES: [{
							name: "a_source",
							size: 2,
							type: FLOAT$2
						}, {
							name: "a_target",
							size: 2,
							type: FLOAT$2
						}].concat(_toConsumableArray$2(hasTargetArrowHead ? [{
							name: "a_targetSize",
							size: 1,
							type: FLOAT$2
						}] : []), _toConsumableArray$2(hasSourceArrowHead ? [{
							name: "a_sourceSize",
							size: 1,
							type: FLOAT$2
						}] : []), [
							{
								name: "a_thickness",
								size: 1,
								type: FLOAT$2
							},
							{
								name: "a_curvature",
								size: 1,
								type: FLOAT$2
							},
							{
								name: "a_color",
								size: 4,
								type: UNSIGNED_BYTE$2,
								normalized: true
							},
							{
								name: "a_id",
								size: 4,
								type: UNSIGNED_BYTE$2,
								normalized: true
							}
						]),
						CONSTANT_ATTRIBUTES: [{
							name: "a_current",
							size: 1,
							type: FLOAT$2
						}, {
							name: "a_direction",
							size: 1,
							type: FLOAT$2
						}],
						CONSTANT_DATA: [
							[0, 1],
							[0, -1],
							[1, 1],
							[0, -1],
							[1, 1],
							[1, -1]
						]
					};
				}
			},
			{
				key: "processVisibleItem",
				value: function processVisibleItem(edgeIndex, startIndex, sourceData, targetData, data) {
					var _data;
					var thickness = data.size || 1;
					var x1 = sourceData.x;
					var y1 = sourceData.y;
					var x2 = targetData.x;
					var y2 = targetData.y;
					var color = floatColor(data.color);
					var curvature = (_data = data[curvatureAttribute]) !== null && _data !== void 0 ? _data : DEFAULT_EDGE_CURVATURE;
					var array = this.array;
					array[startIndex++] = x1;
					array[startIndex++] = y1;
					array[startIndex++] = x2;
					array[startIndex++] = y2;
					if (hasTargetArrowHead) array[startIndex++] = targetData.size;
					if (hasSourceArrowHead) array[startIndex++] = sourceData.size;
					array[startIndex++] = thickness;
					array[startIndex++] = curvature;
					array[startIndex++] = color;
					array[startIndex++] = edgeIndex;
				}
			},
			{
				key: "setUniforms",
				value: function setUniforms(params, _ref2) {
					var gl = _ref2.gl, uniformLocations = _ref2.uniformLocations;
					var u_matrix = uniformLocations.u_matrix, u_pixelRatio = uniformLocations.u_pixelRatio, u_feather = uniformLocations.u_feather, u_sizeRatio = uniformLocations.u_sizeRatio, u_dimensions = uniformLocations.u_dimensions, u_minEdgeThickness = uniformLocations.u_minEdgeThickness;
					gl.uniformMatrix3fv(u_matrix, false, params.matrix);
					gl.uniform1f(u_pixelRatio, params.pixelRatio);
					gl.uniform1f(u_sizeRatio, params.sizeRatio);
					gl.uniform1f(u_feather, params.antiAliasingFeather);
					gl.uniform2f(u_dimensions, params.width * params.pixelRatio, params.height * params.pixelRatio);
					gl.uniform1f(u_minEdgeThickness, params.minEdgeThickness);
					if (arrowHead) {
						var u_lengthToThicknessRatio = uniformLocations.u_lengthToThicknessRatio, u_widenessToThicknessRatio = uniformLocations.u_widenessToThicknessRatio;
						gl.uniform1f(u_lengthToThicknessRatio, arrowHead.lengthToThicknessRatio);
						gl.uniform1f(u_widenessToThicknessRatio, arrowHead.widenessToThicknessRatio);
					}
				}
			}
		]);
		return EdgeCurveProgram;
	}(EdgeProgram);
}
var DEFAULT_EDGE_CURVATURE, DEFAULT_EDGE_CURVE_PROGRAM_OPTIONS, _WebGLRenderingContex$2, UNSIGNED_BYTE$2, FLOAT$2, EdgeCurvedArrowProgram;
function init_sigma_edge_curve_esm() {
	return (init_sigma_edge_curve_esm = __esmMin((() => {
		init_index_fad77a13_esm();
		init_colors_beb06eb2_esm();
		DEFAULT_EDGE_CURVATURE = .25;
		DEFAULT_EDGE_CURVE_PROGRAM_OPTIONS = {
			arrowHead: null,
			curvatureAttribute: "curvature",
			defaultCurvature: DEFAULT_EDGE_CURVATURE
		};
		_WebGLRenderingContex$2 = WebGLRenderingContext;
		UNSIGNED_BYTE$2 = _WebGLRenderingContex$2.UNSIGNED_BYTE;
		FLOAT$2 = _WebGLRenderingContex$2.FLOAT;
		createEdgeCurveProgram();
		EdgeCurvedArrowProgram = createEdgeCurveProgram({ arrowHead: DEFAULT_EDGE_ARROW_HEAD_PROGRAM_OPTIONS });
		createEdgeCurveProgram({ arrowHead: _objectSpread2$2(_objectSpread2$2({}, DEFAULT_EDGE_ARROW_HEAD_PROGRAM_OPTIONS), {}, { extremity: "both" }) });
	})))();
}
// ../../node_modules/@sigma/node-border/dist/sigma-node-border.esm.js
function _arrayWithHoles(r) {
	if (Array.isArray(r)) return r;
}
function _iterableToArrayLimit(r, l) {
	var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
	if (null != t) {
		var e, n, i, u, a = [], f = !0, o = !1;
		try {
			if (i = (t = t.call(r)).next, 0 === l) {
				if (Object(t) !== t) return;
				f = !1;
			} else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
		} catch (r) {
			o = !0, n = r;
		} finally {
			try {
				if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
			} finally {
				if (o) throw n;
			}
		}
		return a;
	}
}
function _arrayLikeToArray$1(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _unsupportedIterableToArray$1(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray$1(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray$1(r, a) : void 0;
	}
}
function _nonIterableRest() {
	throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _slicedToArray(r, e) {
	return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray$1(r, e) || _nonIterableRest();
}
function _classCallCheck$1(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _toPrimitive$1(t, r) {
	if ("object" != typeof t || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != typeof i) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function _toPropertyKey$1(t) {
	var i = _toPrimitive$1(t, "string");
	return "symbol" == typeof i ? i : i + "";
}
function _defineProperties$1(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey$1(o.key), o);
	}
}
function _createClass$1(e, r, t) {
	return r && _defineProperties$1(e.prototype, r), t && _defineProperties$1(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _getPrototypeOf$1(t) {
	return _getPrototypeOf$1 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
		return t.__proto__ || Object.getPrototypeOf(t);
	}, _getPrototypeOf$1(t);
}
function _isNativeReflectConstruct$1() {
	try {
		var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch (t) {}
	return (_isNativeReflectConstruct$1 = function() {
		return !!t;
	})();
}
function _assertThisInitialized$1(e) {
	if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function _possibleConstructorReturn$1(t, e) {
	if (e && ("object" == typeof e || "function" == typeof e)) return e;
	if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
	return _assertThisInitialized$1(t);
}
function _callSuper$1(t, o, e) {
	return o = _getPrototypeOf$1(o), _possibleConstructorReturn$1(t, _isNativeReflectConstruct$1() ? Reflect.construct(o, e || [], _getPrototypeOf$1(t).constructor) : o.apply(t, e));
}
function _setPrototypeOf$1(t, e) {
	return _setPrototypeOf$1 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
		return t.__proto__ = e, t;
	}, _setPrototypeOf$1(t, e);
}
function _inherits$1(t, e) {
	if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
	t.prototype = Object.create(e && e.prototype, { constructor: {
		value: t,
		writable: !0,
		configurable: !0
	} }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf$1(t, e);
}
function _defineProperty$1(e, r, t) {
	return (r = _toPropertyKey$1(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _arrayWithoutHoles$1(r) {
	if (Array.isArray(r)) return _arrayLikeToArray$1(r);
}
function _iterableToArray$1(r) {
	if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _nonIterableSpread$1() {
	throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _toConsumableArray$1(r) {
	return _arrayWithoutHoles$1(r) || _iterableToArray$1(r) || _unsupportedIterableToArray$1(r) || _nonIterableSpread$1();
}
function ownKeys$1(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread2$1(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys$1(Object(t), !0).forEach(function(r) {
			_defineProperty$1(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys$1(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function getFragmentShader$1(_ref) {
	var borders = _ref.borders;
	var fillCounts = numberToGLSLFloat(borders.filter(function(_ref2) {
		return "fill" in _ref2.size;
	}).length);
	return "\nprecision highp float;\n\nvarying vec2 v_diffVector;\nvarying float v_radius;\n\n#ifdef PICKING_MODE\nvarying vec4 v_color;\n#else\n// For normal mode, we use the border colors defined in the program:\n".concat(borders.flatMap(function(_ref3, i) {
		return "attribute" in _ref3.size ? ["varying float v_borderSize_".concat(i + 1, ";")] : [];
	}).join("\n"), "\n").concat(borders.flatMap(function(_ref4, i) {
		var color = _ref4.color;
		return "attribute" in color ? ["varying vec4 v_borderColor_".concat(i + 1, ";")] : "value" in color ? ["uniform vec4 u_borderColor_".concat(i + 1, ";")] : [];
	}).join("\n"), "\n#endif\n\nuniform float u_correctionRatio;\n\nconst float bias = 255.0 / 254.0;\nconst vec4 transparent = vec4(0.0, 0.0, 0.0, 0.0);\n\nvoid main(void) {\n  float dist = length(v_diffVector);\n  float aaBorder = 2.0 * u_correctionRatio;\n  float v_borderSize_0 = v_radius;\n  vec4 v_borderColor_0 = transparent;\n\n  // No antialiasing for picking mode:\n  #ifdef PICKING_MODE\n  if (dist > v_radius)\n    gl_FragColor = transparent;\n  else {\n    gl_FragColor = v_color;\n    gl_FragColor.a *= bias;\n  }\n  #else\n  // Sizes:\n").concat(borders.flatMap(function(_ref5, i) {
		var size = _ref5.size;
		if ("fill" in size) return [];
		size = size;
		var value = "attribute" in size ? "v_borderSize_".concat(i + 1) : numberToGLSLFloat(size.value);
		var factor = (size.mode || DEFAULT_BORDER_SIZE_MODE) === "pixels" ? "u_correctionRatio" : "v_radius";
		return ["  float borderSize_".concat(i + 1, " = ").concat(factor, " * ").concat(value, ";")];
	}).join("\n"), "\n  // Now, let's split the remaining space between \"fill\" borders:\n  float fillBorderSize = (v_radius - (").concat(borders.flatMap(function(_ref6, i) {
		return !("fill" in _ref6.size) ? ["borderSize_".concat(i + 1)] : [];
	}).join(" + "), ") ) / ").concat(fillCounts, ";\n").concat(borders.flatMap(function(_ref7, i) {
		return "fill" in _ref7.size ? ["  float borderSize_".concat(i + 1, " = fillBorderSize;")] : [];
	}).join("\n"), "\n\n  // Finally, normalize all border sizes, to start from the full size and to end with the smallest:\n  float adjustedBorderSize_0 = v_radius;\n").concat(borders.map(function(_, i) {
		return "  float adjustedBorderSize_".concat(i + 1, " = adjustedBorderSize_").concat(i, " - borderSize_").concat(i + 1, ";");
	}).join("\n"), "\n\n  // Colors:\n  vec4 borderColor_0 = transparent;\n").concat(borders.map(function(_ref8, i) {
		var color = _ref8.color;
		var res = [];
		if ("attribute" in color) res.push("  vec4 borderColor_".concat(i + 1, " = v_borderColor_").concat(i + 1, ";"));
		else if ("transparent" in color) res.push("  vec4 borderColor_".concat(i + 1, " = vec4(0.0, 0.0, 0.0, 0.0);"));
		else res.push("  vec4 borderColor_".concat(i + 1, " = u_borderColor_").concat(i + 1, ";"));
		res.push("  borderColor_".concat(i + 1, ".a *= bias;"));
		res.push("  if (borderSize_".concat(i + 1, " <= 1.0 * u_correctionRatio) { borderColor_").concat(i + 1, " = borderColor_").concat(i, "; }"));
		return res.join("\n");
	}).join("\n"), "\n  if (dist > adjustedBorderSize_0) {\n    gl_FragColor = borderColor_0;\n  } else ").concat(borders.map(function(_, i) {
		return "if (dist > adjustedBorderSize_".concat(i, " - aaBorder) {\n    gl_FragColor = mix(borderColor_").concat(i + 1, ", borderColor_").concat(i, ", (dist - adjustedBorderSize_").concat(i, " + aaBorder) / aaBorder);\n  } else if (dist > adjustedBorderSize_").concat(i + 1, ") {\n    gl_FragColor = borderColor_").concat(i + 1, ";\n  } else ");
	}).join(""), " { /* Nothing to add here */ }\n  #endif\n}\n");
}
function getVertexShader(_ref) {
	var borders = _ref.borders;
	return "\nattribute vec2 a_position;\nattribute float a_size;\nattribute float a_angle;\n\nuniform mat3 u_matrix;\nuniform float u_sizeRatio;\nuniform float u_correctionRatio;\n\nvarying vec2 v_diffVector;\nvarying float v_radius;\n\n#ifdef PICKING_MODE\nattribute vec4 a_id;\nvarying vec4 v_color;\n#else\n".concat(borders.flatMap(function(_ref2, i) {
		return "attribute" in _ref2.size ? ["attribute float a_borderSize_".concat(i + 1, ";"), "varying float v_borderSize_".concat(i + 1, ";")] : [];
	}).join("\n"), "\n").concat(borders.flatMap(function(_ref3, i) {
		return "attribute" in _ref3.color ? ["attribute vec4 a_borderColor_".concat(i + 1, ";"), "varying vec4 v_borderColor_".concat(i + 1, ";")] : [];
	}).join("\n"), "\n#endif\n\nconst float bias = 255.0 / 254.0;\nconst vec4 transparent = vec4(0.0, 0.0, 0.0, 0.0);\n\nvoid main() {\n  float size = a_size * u_correctionRatio / u_sizeRatio * 4.0;\n  vec2 diffVector = size * vec2(cos(a_angle), sin(a_angle));\n  vec2 position = a_position + diffVector;\n  gl_Position = vec4(\n    (u_matrix * vec3(position, 1)).xy,\n    0,\n    1\n  );\n\n  v_radius = size / 2.0;\n  v_diffVector = diffVector;\n\n  #ifdef PICKING_MODE\n  v_color = a_id;\n  #else\n").concat(borders.flatMap(function(_ref4, i) {
		return "attribute" in _ref4.size ? ["  v_borderSize_".concat(i + 1, " = a_borderSize_").concat(i + 1, ";")] : [];
	}).join("\n"), "\n").concat(borders.flatMap(function(_ref5, i) {
		return "attribute" in _ref5.color ? ["  v_borderColor_".concat(i + 1, " = a_borderColor_").concat(i + 1, ";")] : [];
	}).join("\n"), "\n  #endif\n}\n");
}
function createNodeBorderProgram(inputOptions) {
	var _NodeBorderProgram;
	var options = _objectSpread2$1(_objectSpread2$1({}, DEFAULT_CREATE_NODE_BORDER_OPTIONS), inputOptions || {});
	var borders = options.borders, drawLabel = options.drawLabel, drawHover = options.drawHover;
	var UNIFORMS = [
		"u_sizeRatio",
		"u_correctionRatio",
		"u_matrix"
	].concat(_toConsumableArray$1(borders.flatMap(function(_ref, i) {
		return "value" in _ref.color ? ["u_borderColor_".concat(i + 1)] : [];
	})));
	return _NodeBorderProgram = /*#__PURE__*/ function(_NodeProgram) {
		_inherits$1(NodeBorderProgram, _NodeProgram);
		function NodeBorderProgram() {
			var _this;
			_classCallCheck$1(this, NodeBorderProgram);
			for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
			_this = _callSuper$1(this, NodeBorderProgram, [].concat(args));
			_defineProperty$1(_assertThisInitialized$1(_this), "drawLabel", drawLabel);
			_defineProperty$1(_assertThisInitialized$1(_this), "drawHover", drawHover);
			return _this;
		}
		_createClass$1(NodeBorderProgram, [
			{
				key: "getDefinition",
				value: function getDefinition() {
					return {
						VERTICES: 3,
						VERTEX_SHADER_SOURCE: getVertexShader(options),
						FRAGMENT_SHADER_SOURCE: getFragmentShader$1(options),
						METHOD: WebGLRenderingContext.TRIANGLES,
						UNIFORMS,
						ATTRIBUTES: [
							{
								name: "a_position",
								size: 2,
								type: FLOAT$1
							},
							{
								name: "a_id",
								size: 4,
								type: UNSIGNED_BYTE$1,
								normalized: true
							},
							{
								name: "a_size",
								size: 1,
								type: FLOAT$1
							}
						].concat(_toConsumableArray$1(borders.flatMap(function(_ref2, i) {
							return "attribute" in _ref2.color ? [{
								name: "a_borderColor_".concat(i + 1),
								size: 4,
								type: UNSIGNED_BYTE$1,
								normalized: true
							}] : [];
						})), _toConsumableArray$1(borders.flatMap(function(_ref3, i) {
							return "attribute" in _ref3.size ? [{
								name: "a_borderSize_".concat(i + 1),
								size: 1,
								type: FLOAT$1
							}] : [];
						}))),
						CONSTANT_ATTRIBUTES: [{
							name: "a_angle",
							size: 1,
							type: FLOAT$1
						}],
						CONSTANT_DATA: [
							[NodeBorderProgram.ANGLE_1],
							[NodeBorderProgram.ANGLE_2],
							[NodeBorderProgram.ANGLE_3]
						]
					};
				}
			},
			{
				key: "processVisibleItem",
				value: function processVisibleItem(nodeIndex, startIndex, data) {
					var array = this.array;
					array[startIndex++] = data.x;
					array[startIndex++] = data.y;
					array[startIndex++] = nodeIndex;
					array[startIndex++] = data.size;
					borders.forEach(function(_ref4) {
						var color = _ref4.color;
						if ("attribute" in color) array[startIndex++] = floatColor(data[color.attribute] || color.defaultValue || DEFAULT_COLOR);
					});
					borders.forEach(function(_ref5) {
						var size = _ref5.size;
						if ("attribute" in size) array[startIndex++] = data[size.attribute] || size.defaultValue;
					});
				}
			},
			{
				key: "setUniforms",
				value: function setUniforms(params, _ref6) {
					var gl = _ref6.gl, uniformLocations = _ref6.uniformLocations;
					var u_sizeRatio = uniformLocations.u_sizeRatio, u_correctionRatio = uniformLocations.u_correctionRatio, u_matrix = uniformLocations.u_matrix;
					gl.uniform1f(u_correctionRatio, params.correctionRatio);
					gl.uniform1f(u_sizeRatio, params.sizeRatio);
					gl.uniformMatrix3fv(u_matrix, false, params.matrix);
					borders.forEach(function(_ref7, i) {
						var color = _ref7.color;
						if ("value" in color) {
							var location = uniformLocations["u_borderColor_".concat(i + 1)];
							var _colorToArray2 = _slicedToArray(colorToArray(color.value), 4), r = _colorToArray2[0], g = _colorToArray2[1], b = _colorToArray2[2], a = _colorToArray2[3];
							gl.uniform4f(location, r / 255, g / 255, b / 255, a / 255);
						}
					});
				}
			}
		]);
		return NodeBorderProgram;
	}(NodeProgram), _defineProperty$1(_NodeBorderProgram, "ANGLE_1", 0), _defineProperty$1(_NodeBorderProgram, "ANGLE_2", 2 * Math.PI / 3), _defineProperty$1(_NodeBorderProgram, "ANGLE_3", 4 * Math.PI / 3), _NodeBorderProgram;
}
var DEFAULT_BORDER_SIZE_MODE, DEFAULT_CREATE_NODE_BORDER_OPTIONS, DEFAULT_COLOR, _WebGLRenderingContex$1, UNSIGNED_BYTE$1, FLOAT$1, NodeBorderProgram;
function init_sigma_node_border_esm() {
	return (init_sigma_node_border_esm = __esmMin((() => {
		init_index_fad77a13_esm();
		init_colors_beb06eb2_esm();
		DEFAULT_BORDER_SIZE_MODE = "relative";
		DEFAULT_CREATE_NODE_BORDER_OPTIONS = {
			drawLabel: void 0,
			drawHover: void 0,
			borders: [{
				size: { value: .1 },
				color: { attribute: "borderColor" }
			}, {
				size: { fill: true },
				color: { attribute: "color" }
			}]
		};
		DEFAULT_COLOR = "#000000";
		_WebGLRenderingContex$1 = WebGLRenderingContext;
		UNSIGNED_BYTE$1 = _WebGLRenderingContex$1.UNSIGNED_BYTE;
		FLOAT$1 = _WebGLRenderingContex$1.FLOAT;
		NodeBorderProgram = createNodeBorderProgram();
	})))();
}
// ../../node_modules/@sigma/node-image/dist/sigma-node-image.esm.js
function _arrayLikeToArray(r, a) {
	(null == a || a > r.length) && (a = r.length);
	for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
	return n;
}
function _arrayWithoutHoles(r) {
	if (Array.isArray(r)) return _arrayLikeToArray(r);
}
function _iterableToArray(r) {
	if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _unsupportedIterableToArray(r, a) {
	if (r) {
		if ("string" == typeof r) return _arrayLikeToArray(r, a);
		var t = {}.toString.call(r).slice(8, -1);
		return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
	}
}
function _nonIterableSpread() {
	throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _toConsumableArray(r) {
	return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _classCallCheck(a, n) {
	if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _toPrimitive(t, r) {
	if ("object" != typeof t || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != typeof i) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}
function _toPropertyKey(t) {
	var i = _toPrimitive(t, "string");
	return "symbol" == typeof i ? i : i + "";
}
function _defineProperties(e, r) {
	for (var t = 0; t < r.length; t++) {
		var o = r[t];
		o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
	}
}
function _createClass(e, r, t) {
	return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function _getPrototypeOf(t) {
	return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
		return t.__proto__ || Object.getPrototypeOf(t);
	}, _getPrototypeOf(t);
}
function _isNativeReflectConstruct() {
	try {
		var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
	} catch (t) {}
	return (_isNativeReflectConstruct = function() {
		return !!t;
	})();
}
function _assertThisInitialized(e) {
	if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
	return e;
}
function _possibleConstructorReturn(t, e) {
	if (e && ("object" == typeof e || "function" == typeof e)) return e;
	if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
	return _assertThisInitialized(t);
}
function _callSuper(t, o, e) {
	return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _superPropBase(t, o) {
	for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t)););
	return t;
}
function _get() {
	return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function(e, t, r) {
		var p = _superPropBase(e, t);
		if (p) {
			var n = Object.getOwnPropertyDescriptor(p, t);
			return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value;
		}
	}, _get.apply(null, arguments);
}
function _superPropGet(t, o, e, r) {
	var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e);
	return 2 & r && "function" == typeof p ? function(t) {
		return p.apply(e, t);
	} : p;
}
function _setPrototypeOf(t, e) {
	return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
		return t.__proto__ = e, t;
	}, _setPrototypeOf(t, e);
}
function _inherits(t, e) {
	if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
	t.prototype = Object.create(e && e.prototype, { constructor: {
		value: t,
		writable: !0,
		configurable: !0
	} }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e);
}
function _defineProperty(e, r, t) {
	return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
function _objectWithoutPropertiesLoose(r, e) {
	if (null == r) return {};
	var t = {};
	for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
		if (e.includes(n)) continue;
		t[n] = r[n];
	}
	return t;
}
function _objectWithoutProperties(e, t) {
	if (null == e) return {};
	var o, r, i = _objectWithoutPropertiesLoose(e, t);
	if (Object.getOwnPropertySymbols) {
		var s = Object.getOwnPropertySymbols(e);
		for (r = 0; r < s.length; r++) o = s[r], t.includes(o) || {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
	}
	return i;
}
function ownKeys(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread2(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
			_defineProperty(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
function getFragmentShader(_ref) {
	var texturesCount = _ref.texturesCount;
	return "\nprecision highp float;\n\nvarying vec4 v_color;\nvarying vec2 v_diffVector;\nvarying float v_radius;\nvarying vec4 v_texture;\nvarying float v_textureIndex;\n\nuniform sampler2D u_atlas[".concat(texturesCount, "];\nuniform float u_correctionRatio;\nuniform float u_cameraAngle;\nuniform float u_percentagePadding;\nuniform bool u_colorizeImages;\nuniform bool u_keepWithinCircle;\n\nconst vec4 transparent = vec4(0.0, 0.0, 0.0, 0.0);\n\nconst float radius = 0.5;\n\nvoid main(void) {\n  float border = 2.0 * u_correctionRatio;\n  float dist = length(v_diffVector);\n  vec4 color = gl_FragColor;\n\n  float c = cos(-u_cameraAngle);\n  float s = sin(-u_cameraAngle);\n  vec2 diffVector = mat2(c, s, -s, c) * (v_diffVector);\n\n  // No antialiasing for picking mode:\n  #ifdef PICKING_MODE\n  border = 0.0;\n  color = v_color;\n\n  #else\n  // First case: No image to display\n  if (v_texture.w <= 0.0) {\n    if (!u_colorizeImages) {\n      color = v_color;\n    }\n  }\n\n  // Second case: Image loaded into the texture\n  else {\n    float paddingRatio = 1.0 + 2.0 * u_percentagePadding;\n    float coef = u_keepWithinCircle ? 1.0 : ").concat(Math.SQRT2, ";\n    vec2 coordinateInTexture = diffVector * vec2(paddingRatio, -paddingRatio) / v_radius / 2.0 * coef + vec2(0.5, 0.5);\n    int index = int(v_textureIndex + 0.5); // +0.5 avoid rounding errors\n\n    bool noTextureFound = false;\n    vec4 texel;\n\n    ").concat(_toConsumableArray(new Array(texturesCount)).map(function(_, i) {
		return "if (index == ".concat(i, ") texel = texture2D(u_atlas[").concat(i, "], (v_texture.xy + coordinateInTexture * v_texture.zw), -1.0);");
	}).join("\n    else ") + "else {\n      texel = texture2D(u_atlas[0], (v_texture.xy + coordinateInTexture * v_texture.zw), -1.0);\n      noTextureFound = true;\n    }", "\n\n    if (noTextureFound) {\n      color = v_color;\n    } else {\n      // Colorize all visible image pixels:\n      if (u_colorizeImages) {\n        color = mix(gl_FragColor, v_color, texel.a);\n      }\n\n      // Colorize background pixels, keep image pixel colors:\n      else {\n        color = vec4(mix(v_color, texel, texel.a).rgb, max(texel.a, v_color.a));\n      }\n\n      // Erase pixels \"in the padding\":\n      if (abs(diffVector.x) > v_radius / paddingRatio || abs(diffVector.y) > v_radius / paddingRatio) {\n        color = u_colorizeImages ? gl_FragColor : v_color;\n      }\n    }\n  }\n  #endif\n\n  // Crop in a circle when u_keepWithinCircle is truthy:\n  if (u_keepWithinCircle) {\n    if (dist < v_radius - border) {\n      gl_FragColor = color;\n    } else if (dist < v_radius) {\n      gl_FragColor = mix(transparent, color, (v_radius - dist) / border);\n    }\n  }\n\n  // Crop in a square else:\n  else {\n    float squareHalfSize = v_radius * ").concat(Math.SQRT1_2 * Math.cos(Math.PI / 12), ";\n    if (abs(diffVector.x) > squareHalfSize || abs(diffVector.y) > squareHalfSize) {\n      gl_FragColor = transparent;\n    } else {\n      gl_FragColor = color;\n    }\n  }\n}\n");
}
function _regeneratorRuntime() {
	_regeneratorRuntime = function() {
		return e;
	};
	var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function(t, e, r) {
		t[e] = r.value;
	}, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag";
	function define(t, e, r) {
		return Object.defineProperty(t, e, {
			value: r,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}), t[e];
	}
	try {
		define({}, "");
	} catch (t) {
		define = function(t, e, r) {
			return t[e] = r;
		};
	}
	function wrap(t, e, r, n) {
		var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype);
		return o(a, "_invoke", { value: makeInvokeMethod(t, r, new Context(n || [])) }), a;
	}
	function tryCatch(t, e, r) {
		try {
			return {
				type: "normal",
				arg: t.call(e, r)
			};
		} catch (t) {
			return {
				type: "throw",
				arg: t
			};
		}
	}
	e.wrap = wrap;
	var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {};
	function Generator() {}
	function GeneratorFunction() {}
	function GeneratorFunctionPrototype() {}
	var p = {};
	define(p, a, function() {
		return this;
	});
	var d = Object.getPrototypeOf, v = d && d(d(values([])));
	v && v !== r && n.call(v, a) && (p = v);
	var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p);
	function defineIteratorMethods(t) {
		[
			"next",
			"throw",
			"return"
		].forEach(function(e) {
			define(t, e, function(t) {
				return this._invoke(e, t);
			});
		});
	}
	function AsyncIterator(t, e) {
		function invoke(r, o, i, a) {
			var c = tryCatch(t[r], t, o);
			if ("throw" !== c.type) {
				var u = c.arg, h = u.value;
				return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function(t) {
					invoke("next", t, i, a);
				}, function(t) {
					invoke("throw", t, i, a);
				}) : e.resolve(h).then(function(t) {
					u.value = t, i(u);
				}, function(t) {
					return invoke("throw", t, i, a);
				});
			}
			a(c.arg);
		}
		var r;
		o(this, "_invoke", { value: function(t, n) {
			function callInvokeWithMethodAndArg() {
				return new e(function(e, r) {
					invoke(t, n, e, r);
				});
			}
			return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
		} });
	}
	function makeInvokeMethod(e, r, n) {
		var o = h;
		return function(i, a) {
			if (o === f) throw Error("Generator is already running");
			if (o === s) {
				if ("throw" === i) throw a;
				return {
					value: t,
					done: !0
				};
			}
			for (n.method = i, n.arg = a;;) {
				var c = n.delegate;
				if (c) {
					var u = maybeInvokeDelegate(c, n);
					if (u) {
						if (u === y) continue;
						return u;
					}
				}
				if ("next" === n.method) n.sent = n._sent = n.arg;
				else if ("throw" === n.method) {
					if (o === h) throw o = s, n.arg;
					n.dispatchException(n.arg);
				} else "return" === n.method && n.abrupt("return", n.arg);
				o = f;
				var p = tryCatch(e, r, n);
				if ("normal" === p.type) {
					if (o = n.done ? s : l, p.arg === y) continue;
					return {
						value: p.arg,
						done: n.done
					};
				}
				"throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg);
			}
		};
	}
	function maybeInvokeDelegate(e, r) {
		var n = r.method, o = e.iterator[n];
		if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = /* @__PURE__ */ new TypeError("The iterator does not provide a '" + n + "' method")), y;
		var i = tryCatch(o, e.iterator, r.arg);
		if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y;
		var a = i.arg;
		return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = /* @__PURE__ */ new TypeError("iterator result is not an object"), r.delegate = null, y);
	}
	function pushTryEntry(t) {
		var e = { tryLoc: t[0] };
		1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e);
	}
	function resetTryEntry(t) {
		var e = t.completion || {};
		e.type = "normal", delete e.arg, t.completion = e;
	}
	function Context(t) {
		this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0);
	}
	function values(e) {
		if (e || "" === e) {
			var r = e[a];
			if (r) return r.call(e);
			if ("function" == typeof e.next) return e;
			if (!isNaN(e.length)) {
				var o = -1, i = function next() {
					for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next;
					return next.value = t, next.done = !0, next;
				};
				return i.next = i;
			}
		}
		throw new TypeError(typeof e + " is not iterable");
	}
	return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", {
		value: GeneratorFunctionPrototype,
		configurable: !0
	}), o(GeneratorFunctionPrototype, "constructor", {
		value: GeneratorFunction,
		configurable: !0
	}), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function(t) {
		var e = "function" == typeof t && t.constructor;
		return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name));
	}, e.mark = function(t) {
		return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t;
	}, e.awrap = function(t) {
		return { __await: t };
	}, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function() {
		return this;
	}), e.AsyncIterator = AsyncIterator, e.async = function(t, r, n, o, i) {
		void 0 === i && (i = Promise);
		var a = new AsyncIterator(wrap(t, r, n, o), i);
		return e.isGeneratorFunction(r) ? a : a.next().then(function(t) {
			return t.done ? t.value : a.next();
		});
	}, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function() {
		return this;
	}), define(g, "toString", function() {
		return "[object Generator]";
	}), e.keys = function(t) {
		var e = Object(t), r = [];
		for (var n in e) r.push(n);
		return r.reverse(), function next() {
			for (; r.length;) {
				var t = r.pop();
				if (t in e) return next.value = t, next.done = !1, next;
			}
			return next.done = !0, next;
		};
	}, e.values = values, Context.prototype = {
		constructor: Context,
		reset: function(e) {
			if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t);
		},
		stop: function() {
			this.done = !0;
			var t = this.tryEntries[0].completion;
			if ("throw" === t.type) throw t.arg;
			return this.rval;
		},
		dispatchException: function(e) {
			if (this.done) throw e;
			var r = this;
			function handle(n, o) {
				return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o;
			}
			for (var o = this.tryEntries.length - 1; o >= 0; --o) {
				var i = this.tryEntries[o], a = i.completion;
				if ("root" === i.tryLoc) return handle("end");
				if (i.tryLoc <= this.prev) {
					var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc");
					if (c && u) {
						if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
						if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
					} else if (c) {
						if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
					} else {
						if (!u) throw Error("try statement without catch or finally");
						if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
					}
				}
			}
		},
		abrupt: function(t, e) {
			for (var r = this.tryEntries.length - 1; r >= 0; --r) {
				var o = this.tryEntries[r];
				if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
					var i = o;
					break;
				}
			}
			i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null);
			var a = i ? i.completion : {};
			return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a);
		},
		complete: function(t, e) {
			if ("throw" === t.type) throw t.arg;
			return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y;
		},
		finish: function(t) {
			for (var e = this.tryEntries.length - 1; e >= 0; --e) {
				var r = this.tryEntries[e];
				if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y;
			}
		},
		catch: function(t) {
			for (var e = this.tryEntries.length - 1; e >= 0; --e) {
				var r = this.tryEntries[e];
				if (r.tryLoc === t) {
					var n = r.completion;
					if ("throw" === n.type) {
						var o = n.arg;
						resetTryEntry(r);
					}
					return o;
				}
			}
			throw Error("illegal catch attempt");
		},
		delegateYield: function(e, r, n) {
			return this.delegate = {
				iterator: values(e),
				resultName: r,
				nextLoc: n
			}, "next" === this.method && (this.arg = t), y;
		}
	}, e;
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
	try {
		var i = n[a](c), u = i.value;
	} catch (n) {
		e(n);
		return;
	}
	i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
	return function() {
		var t = this, e = arguments;
		return new Promise(function(r, o) {
			var a = n.apply(t, e);
			function _next(n) {
				asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
			}
			function _throw(n) {
				asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
			}
			_next(void 0);
		});
	};
}
/**
* Helpers:
* ********
*/
/**
* This helper loads an image at a given URL, and returns an HTMLImageElement
* with it displayed once it's properly loaded, within a promise.
*/
function loadRasterImage(imageSource) {
	var crossOrigin = (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}).crossOrigin;
	return new Promise(function(resolve, reject) {
		var image = new Image();
		image.addEventListener("load", function() {
			resolve(image);
		}, { once: true });
		image.addEventListener("error", function(e) {
			reject(e.error);
		}, { once: true });
		if (crossOrigin) image.setAttribute("crossOrigin", crossOrigin);
		image.src = imageSource;
	});
}
/**
* This helper loads an SVG image at a given URL, adjusts its size to a given
* size, and returns an HTMLImageElement with it displayed once it's properly
* loaded, within a promise.
*/
function loadSVGImage(_x) {
	return _loadSVGImage.apply(this, arguments);
}
/**
* This helper loads an image using the proper function.
*/
function _loadSVGImage() {
	_loadSVGImage = _asyncToGenerator(/*#__PURE__*/ _regeneratorRuntime().mark(function _callee2(imageSource) {
		var _ref2, size, crossOrigin, resp, svgString, svg, root, originalWidth, originalHeight, correctedSvgString, blob, url, res, _args2 = arguments;
		return _regeneratorRuntime().wrap(function _callee2$(_context2) {
			while (1) switch (_context2.prev = _context2.next) {
				case 0:
					_ref2 = _args2.length > 1 && _args2[1] !== void 0 ? _args2[1] : {}, size = _ref2.size, crossOrigin = _ref2.crossOrigin;
					if (!(crossOrigin === "use-credentials")) {
						_context2.next = 7;
						break;
					}
					_context2.next = 4;
					return fetch(imageSource, { credentials: "include" });
				case 4:
					resp = _context2.sent;
					_context2.next = 10;
					break;
				case 7:
					_context2.next = 9;
					return fetch(imageSource);
				case 9: resp = _context2.sent;
				case 10:
					_context2.next = 12;
					return resp.text();
				case 12:
					svgString = _context2.sent;
					svg = new DOMParser().parseFromString(svgString, "image/svg+xml");
					root = svg.documentElement;
					originalWidth = root.getAttribute("width");
					originalHeight = root.getAttribute("height");
					if (!(!originalWidth || !originalHeight)) {
						_context2.next = 19;
						break;
					}
					throw new Error("loadSVGImage: cannot use `size` if target SVG has no definite dimensions.");
				case 19:
					if (typeof size === "number") {
						root.setAttribute("width", "" + size);
						root.setAttribute("height", "" + size);
					}
					correctedSvgString = new XMLSerializer().serializeToString(svg);
					blob = new Blob([correctedSvgString], { type: "image/svg+xml" });
					url = URL.createObjectURL(blob);
					res = loadRasterImage(url);
					res["finally"](function() {
						return URL.revokeObjectURL(url);
					});
					return _context2.abrupt("return", res);
				case 26:
				case "end": return _context2.stop();
			}
		}, _callee2);
	}));
	return _loadSVGImage.apply(this, arguments);
}
function loadImage(_x2) {
	return _loadImage.apply(this, arguments);
}
/**
* This helper computes exact coordinates to draw an image onto a texture.
*/
function _loadImage() {
	_loadImage = _asyncToGenerator(/*#__PURE__*/ _regeneratorRuntime().mark(function _callee3(imageSource) {
		var _imageSource$split$0$;
		var _ref3, size, crossOrigin, isSVG, image, _args3 = arguments;
		return _regeneratorRuntime().wrap(function _callee3$(_context3) {
			while (1) switch (_context3.prev = _context3.next) {
				case 0:
					_ref3 = _args3.length > 1 && _args3[1] !== void 0 ? _args3[1] : {}, size = _ref3.size, crossOrigin = _ref3.crossOrigin;
					isSVG = ((_imageSource$split$0$ = imageSource.split(/[#?]/)[0].split(".").pop()) === null || _imageSource$split$0$ === void 0 ? void 0 : _imageSource$split$0$.trim().toLowerCase()) === "svg";
					if (!(isSVG && size)) {
						_context3.next = 16;
						break;
					}
					_context3.prev = 3;
					_context3.next = 6;
					return loadSVGImage(imageSource, {
						size,
						crossOrigin
					});
				case 6:
					image = _context3.sent;
					_context3.next = 14;
					break;
				case 9:
					_context3.prev = 9;
					_context3.t0 = _context3["catch"](3);
					_context3.next = 13;
					return loadRasterImage(imageSource, { crossOrigin });
				case 13: image = _context3.sent;
				case 14:
					_context3.next = 19;
					break;
				case 16:
					_context3.next = 18;
					return loadRasterImage(imageSource, { crossOrigin });
				case 18: image = _context3.sent;
				case 19: return _context3.abrupt("return", image);
				case 20:
				case "end": return _context3.stop();
			}
		}, _callee3, null, [[3, 9]]);
	}));
	return _loadImage.apply(this, arguments);
}
function refineImage(image, corrector, _ref4) {
	var objectFit = _ref4.objectFit, size = _ref4.size, correctCentering = _ref4.correctCentering;
	var sourceSize = objectFit === "contain" ? Math.max(image.width, image.height) : Math.min(image.width, image.height);
	var destinationSize = size.mode === "auto" ? sourceSize : size.mode === "force" ? size.value : Math.min(size.value, sourceSize);
	var sourceX = (image.width - sourceSize) / 2;
	var sourceY = (image.height - sourceSize) / 2;
	if (correctCentering) {
		var correction = corrector.getCorrectionOffset(image, sourceSize);
		sourceX = correction.x;
		sourceY = correction.y;
	}
	return {
		sourceX,
		sourceY,
		sourceSize,
		destinationSize
	};
}
/**
* This helper takes an array of ready-to-draw images, and draws as much as possible in a single texture.
* It then returns the atlas of the draw images, as well as the texture itself.
*/
function drawTexture(images, ctx, cursor) {
	var _ctx$canvas = ctx.canvas, width = _ctx$canvas.width, height = _ctx$canvas.height;
	var refinedImagesArray = [];
	var x = cursor.x, y = cursor.y, rowHeight = cursor.rowHeight, maxRowWidth = cursor.maxRowWidth;
	var atlas = {};
	for (var i = 0, l = images.length; i < l; i++) {
		var _images$i = images[i], key = _images$i.key, image = _images$i.image, sourceSize = _images$i.sourceSize, sourceX = _images$i.sourceX, sourceY = _images$i.sourceY, destinationSize = _images$i.destinationSize;
		var destinationSizeWithMargin = destinationSize + MARGIN_IN_TEXTURE;
		if (y + destinationSizeWithMargin > height || x + destinationSizeWithMargin > width && y + destinationSizeWithMargin + rowHeight > height) continue;
		if (x + destinationSizeWithMargin > width) {
			maxRowWidth = Math.max(maxRowWidth, x);
			x = 0;
			y += rowHeight;
			rowHeight = destinationSizeWithMargin;
		}
		refinedImagesArray.push({
			key,
			image,
			sourceX,
			sourceY,
			sourceSize,
			destinationX: x,
			destinationY: y,
			destinationSize
		});
		atlas[key] = {
			x,
			y,
			size: destinationSize
		};
		x += destinationSizeWithMargin;
		rowHeight = Math.max(rowHeight, destinationSizeWithMargin);
	}
	maxRowWidth = Math.max(maxRowWidth, x);
	var effectiveWidth = maxRowWidth;
	var effectiveHeight = y + rowHeight;
	for (var _i = 0, _l = refinedImagesArray.length; _i < _l; _i++) {
		var _refinedImagesArray$_ = refinedImagesArray[_i], _image = _refinedImagesArray$_.image, _sourceSize = _refinedImagesArray$_.sourceSize, _sourceX = _refinedImagesArray$_.sourceX, _sourceY = _refinedImagesArray$_.sourceY, _destinationSize = _refinedImagesArray$_.destinationSize, destinationX = _refinedImagesArray$_.destinationX, destinationY = _refinedImagesArray$_.destinationY;
		ctx.drawImage(_image, _sourceX, _sourceY, _sourceSize, _sourceSize, destinationX, destinationY, _destinationSize, _destinationSize);
	}
	return {
		atlas,
		texture: ctx.getImageData(0, 0, effectiveWidth, effectiveHeight),
		cursor: {
			x,
			y,
			rowHeight,
			maxRowWidth
		}
	};
}
/**
* This helper takes a collection of image states and a context, draw all the
* images in the context, and returns an atlas to get where each image is drawn
* on the texture.
*/
function drawTextures(_ref5, images, ctx) {
	var prevAtlas = _ref5.atlas, prevTextures = _ref5.textures, prevCursor = _ref5.cursor;
	var res = {
		atlas: _objectSpread2({}, prevAtlas),
		textures: _toConsumableArray(prevTextures.slice(0, -1)),
		cursor: _objectSpread2({}, prevCursor)
	};
	var imagesToDraw = [];
	for (var key in images) {
		var _prevAtlas$key;
		var imageState = images[key];
		if (imageState.status !== "ready") continue;
		if (typeof ((_prevAtlas$key = prevAtlas[key]) === null || _prevAtlas$key === void 0 ? void 0 : _prevAtlas$key.textureIndex) === "number") continue;
		imagesToDraw.push(_objectSpread2({ key }, imageState));
	}
	var _loop = function _loop() {
		var _drawTexture = drawTexture(imagesToDraw, ctx, res.cursor), atlas = _drawTexture.atlas, texture = _drawTexture.texture;
		res.cursor = _drawTexture.cursor;
		var remainingImages = [];
		imagesToDraw.forEach(function(image) {
			if (atlas[image.key]) res.atlas[image.key] = _objectSpread2(_objectSpread2({}, atlas[image.key]), {}, { textureIndex: res.textures.length });
			else remainingImages.push(image);
		});
		res.textures.push(texture);
		imagesToDraw = remainingImages;
		if (imagesToDraw.length) {
			res.cursor = {
				x: 0,
				y: 0,
				rowHeight: 0,
				maxRowWidth: 0
			};
			ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
		}
	};
	while (imagesToDraw.length) _loop();
	return res;
}
/**
* To share the texture between the program instances of the graph and the
* hovered nodes (to prevent some flickering, mostly), this program must be
* "built" for each sigma instance:
*/
function createNodeImageProgram(options) {
	var _NodeImageProgram;
	var gl = document.createElement("canvas").getContext("webgl");
	var defaultMaxTextureSize = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), DEFAULT_TEXTURE_MANAGER_OPTIONS.maxTextureSize);
	gl.canvas.remove();
	var _maxTextureSize = _objectSpread2(_objectSpread2(_objectSpread2({}, DEFAULT_CREATE_NODE_IMAGE_OPTIONS), { maxTextureSize: defaultMaxTextureSize }), options || {}), drawHover = _maxTextureSize.drawHover, drawLabel = _maxTextureSize.drawLabel, drawingMode = _maxTextureSize.drawingMode, keepWithinCircle = _maxTextureSize.keepWithinCircle, padding = _maxTextureSize.padding, colorAttribute = _maxTextureSize.colorAttribute, imageAttribute = _maxTextureSize.imageAttribute;
	/**
	* This texture manager is shared between all instances of this exact class,
	* returned by this call to createNodeProgramImage. This means that
	* remounting the sigma instance will not reload the images and regenerate
	* the texture.
	*/
	var textureManager = new TextureManager(_objectWithoutProperties(_maxTextureSize, _excluded));
	return _NodeImageProgram = /*#__PURE__*/ function(_NodeProgram) {
		_inherits(NodeImageProgram, _NodeProgram);
		function NodeImageProgram(gl, pickingBuffer, renderer) {
			var _this;
			_classCallCheck(this, NodeImageProgram);
			_this = _callSuper(this, NodeImageProgram, [
				gl,
				pickingBuffer,
				renderer
			]);
			_defineProperty(_assertThisInitialized(_this), "drawLabel", drawLabel);
			_defineProperty(_assertThisInitialized(_this), "drawHover", drawHover);
			_defineProperty(_assertThisInitialized(_this), "textureManagerCallback", null);
			_this.textureManagerCallback = function(_ref) {
				var atlas = _ref.atlas, textures = _ref.textures;
				var shouldUpgradeShaders = textures.length !== _this.textures.length;
				_this.atlas = atlas;
				_this.textureImages = textures;
				if (shouldUpgradeShaders) _this.upgradeShaders();
				_this.bindTextures();
				if (_this.latestRenderParams) _this.render(_this.latestRenderParams);
				if (_this.renderer && _this.renderer.refresh) _this.renderer.refresh();
			};
			textureManager.on(TextureManager.NEW_TEXTURE_EVENT, _this.textureManagerCallback);
			_this.atlas = textureManager.getAtlas();
			_this.textureImages = textureManager.getTextures();
			_this.textures = _this.textureImages.map(function() {
				return gl.createTexture();
			});
			_this.bindTextures();
			return _this;
		}
		_createClass(NodeImageProgram, [
			{
				key: "getDefinition",
				value: function getDefinition() {
					return {
						VERTICES: 3,
						VERTEX_SHADER_SOURCE: VERTEX_SHADER_SOURCE$1,
						FRAGMENT_SHADER_SOURCE: getFragmentShader({ texturesCount: textureManager.getTextures().length }),
						METHOD: WebGLRenderingContext.TRIANGLES,
						UNIFORMS,
						ATTRIBUTES: [
							{
								name: "a_position",
								size: 2,
								type: FLOAT
							},
							{
								name: "a_size",
								size: 1,
								type: FLOAT
							},
							{
								name: "a_color",
								size: 4,
								type: UNSIGNED_BYTE,
								normalized: true
							},
							{
								name: "a_id",
								size: 4,
								type: UNSIGNED_BYTE,
								normalized: true
							},
							{
								name: "a_texture",
								size: 4,
								type: FLOAT
							},
							{
								name: "a_textureIndex",
								size: 1,
								type: FLOAT
							}
						],
						CONSTANT_ATTRIBUTES: [{
							name: "a_angle",
							size: 1,
							type: FLOAT
						}],
						CONSTANT_DATA: [
							[NodeImageProgram.ANGLE_1],
							[NodeImageProgram.ANGLE_2],
							[NodeImageProgram.ANGLE_3]
						]
					};
				}
			},
			{
				key: "upgradeShaders",
				value: function upgradeShaders() {
					var def = this.getDefinition();
					var _this$normalProgram = this.normalProgram, program = _this$normalProgram.program, buffer = _this$normalProgram.buffer, vertexShader = _this$normalProgram.vertexShader, fragmentShader = _this$normalProgram.fragmentShader, gl = _this$normalProgram.gl;
					gl.deleteProgram(program);
					gl.deleteBuffer(buffer);
					gl.deleteShader(vertexShader);
					gl.deleteShader(fragmentShader);
					this.normalProgram = this.getProgramInfo("normal", gl, def.VERTEX_SHADER_SOURCE, def.FRAGMENT_SHADER_SOURCE, null);
				}
			},
			{
				key: "kill",
				value: function kill() {
					var _this$normalProgram2;
					var gl = (_this$normalProgram2 = this.normalProgram) === null || _this$normalProgram2 === void 0 ? void 0 : _this$normalProgram2.gl;
					if (gl) for (var i = 0; i < this.textures.length; i++) gl.deleteTexture(this.textures[i]);
					if (this.textureManagerCallback) {
						textureManager.off(TextureManager.NEW_TEXTURE_EVENT, this.textureManagerCallback);
						this.textureManagerCallback = null;
					}
					_superPropGet(NodeImageProgram, "kill", this, 3)([]);
				}
			},
			{
				key: "bindTextures",
				value: function bindTextures() {
					var gl = this.normalProgram.gl;
					for (var i = 0; i < this.textureImages.length; i++) {
						if (i >= this.textures.length) {
							var texture = gl.createTexture();
							if (texture) this.textures.push(texture);
						}
						gl.activeTexture(gl.TEXTURE0 + i);
						gl.bindTexture(gl.TEXTURE_2D, this.textures[i]);
						gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.textureImages[i]);
						gl.generateMipmap(gl.TEXTURE_2D);
					}
				}
			},
			{
				key: "renderProgram",
				value: function renderProgram(params, programInfo) {
					if (!programInfo.isPicking) {
						var _gl = programInfo.gl;
						for (var i = 0; i < this.textureImages.length; i++) {
							_gl.activeTexture(_gl.TEXTURE0 + i);
							_gl.bindTexture(_gl.TEXTURE_2D, this.textures[i]);
						}
					}
					_superPropGet(NodeImageProgram, "renderProgram", this, 3)([params, programInfo]);
				}
			},
			{
				key: "processVisibleItem",
				value: function processVisibleItem(nodeIndex, startIndex, data) {
					var array = this.array;
					var color = floatColor(data[colorAttribute]);
					var imageSource = data[imageAttribute];
					var imagePosition = imageSource ? this.atlas[imageSource] : void 0;
					if (typeof imageSource === "string" && !imagePosition) textureManager.registerImage(imageSource);
					array[startIndex++] = data.x;
					array[startIndex++] = data.y;
					array[startIndex++] = data.size;
					array[startIndex++] = color;
					array[startIndex++] = nodeIndex;
					if (imagePosition && typeof imagePosition.textureIndex === "number") {
						var _this$textureImages$i = this.textureImages[imagePosition.textureIndex], width = _this$textureImages$i.width, height = _this$textureImages$i.height;
						array[startIndex++] = imagePosition.x / width;
						array[startIndex++] = imagePosition.y / height;
						array[startIndex++] = imagePosition.size / width;
						array[startIndex++] = imagePosition.size / height;
						array[startIndex++] = imagePosition.textureIndex;
					} else {
						array[startIndex++] = 0;
						array[startIndex++] = 0;
						array[startIndex++] = 0;
						array[startIndex++] = 0;
						array[startIndex++] = 0;
					}
				}
			},
			{
				key: "setUniforms",
				value: function setUniforms(params, _ref2) {
					var gl = _ref2.gl, uniformLocations = _ref2.uniformLocations;
					var u_sizeRatio = uniformLocations.u_sizeRatio, u_correctionRatio = uniformLocations.u_correctionRatio, u_matrix = uniformLocations.u_matrix, u_atlas = uniformLocations.u_atlas, u_colorizeImages = uniformLocations.u_colorizeImages, u_keepWithinCircle = uniformLocations.u_keepWithinCircle, u_cameraAngle = uniformLocations.u_cameraAngle, u_percentagePadding = uniformLocations.u_percentagePadding;
					this.latestRenderParams = params;
					gl.uniform1f(u_correctionRatio, params.correctionRatio);
					gl.uniform1f(u_sizeRatio, keepWithinCircle ? params.sizeRatio : params.sizeRatio / Math.SQRT2);
					gl.uniform1f(u_cameraAngle, params.cameraAngle);
					gl.uniform1f(u_percentagePadding, padding);
					gl.uniformMatrix3fv(u_matrix, false, params.matrix);
					gl.uniform1iv(u_atlas, _toConsumableArray(new Array(this.textureImages.length)).map(function(_, i) {
						return i;
					}));
					gl.uniform1i(u_colorizeImages, drawingMode === "color" ? 1 : 0);
					gl.uniform1i(u_keepWithinCircle, keepWithinCircle ? 1 : 0);
				}
			}
		]);
		return NodeImageProgram;
	}(NodeProgram), _defineProperty(_NodeImageProgram, "ANGLE_1", 0), _defineProperty(_NodeImageProgram, "ANGLE_2", 2 * Math.PI / 3), _defineProperty(_NodeImageProgram, "ANGLE_3", 4 * Math.PI / 3), _defineProperty(_NodeImageProgram, "textureManager", textureManager), _NodeImageProgram;
}
var import_events, VERTEX_SHADER_SOURCE$1, DEFAULT_TEXTURE_MANAGER_OPTIONS, MARGIN_IN_TEXTURE, PictogramCenteringCorrector, TextureManager, _excluded, _WebGLRenderingContex, UNSIGNED_BYTE, FLOAT, DEFAULT_CREATE_NODE_IMAGE_OPTIONS, UNIFORMS;
function init_sigma_node_image_esm() {
	return (init_sigma_node_image_esm = __esmMin((() => {
		init_index_fad77a13_esm();
		init_colors_beb06eb2_esm();
		import_events = require_events();
		VERTEX_SHADER_SOURCE$1 = "\nattribute vec4 a_id;\nattribute vec4 a_color;\nattribute vec2 a_position;\nattribute float a_size;\nattribute float a_angle;\nattribute vec4 a_texture;\nattribute float a_textureIndex;\n\nuniform mat3 u_matrix;\nuniform float u_sizeRatio;\nuniform float u_correctionRatio;\n\nvarying vec4 v_color;\nvarying vec2 v_diffVector;\nvarying float v_radius;\nvarying vec4 v_texture;\nvarying float v_textureIndex;\n\nconst float bias = 255.0 / 254.0;\nconst float marginRatio = 1.05;\n\nvoid main() {\n  float size = a_size * u_correctionRatio / u_sizeRatio * 4.0;\n  vec2 diffVector = size * vec2(cos(a_angle), sin(a_angle));\n  vec2 position = a_position + diffVector * marginRatio;\n  gl_Position = vec4(\n    (u_matrix * vec3(position, 1)).xy,\n    0,\n    1\n  );\n\n  v_diffVector = diffVector;\n  v_radius = size / 2.0 / marginRatio;\n\n  #ifdef PICKING_MODE\n  // For picking mode, we use the ID as the color:\n  v_color = a_id;\n  #else\n  // For normal mode, we use the color:\n  v_color = a_color;\n\n  // Pass the texture coordinates:\n  v_textureIndex = a_textureIndex;\n  v_texture = a_texture;\n  #endif\n\n  v_color.a *= bias;\n}\n";
		DEFAULT_TEXTURE_MANAGER_OPTIONS = {
			size: {
				mode: "max",
				value: 512
			},
			objectFit: "cover",
			correctCentering: false,
			maxTextureSize: 4096,
			debounceTimeout: 500,
			crossOrigin: "anonymous"
		};
		MARGIN_IN_TEXTURE = 1;
		PictogramCenteringCorrector = /*#__PURE__*/ function() {
			function PictogramCenteringCorrector() {
				_classCallCheck(this, PictogramCenteringCorrector);
				this.canvas = document.createElement("canvas");
				this.context = this.canvas.getContext("2d", { willReadFrequently: true });
			}
			_createClass(PictogramCenteringCorrector, [{
				key: "getCorrectionOffset",
				value: function getCorrectionOffset(image, size) {
					this.canvas.width = size;
					this.canvas.height = size;
					this.context.clearRect(0, 0, size, size);
					this.context.drawImage(image, 0, 0, size, size);
					var data = this.context.getImageData(0, 0, size, size).data;
					var alpha = new Uint8ClampedArray(data.length / 4);
					for (var i = 0; i < data.length; i++) alpha[i] = data[i * 4 + 3];
					var sumX = 0;
					var sumY = 0;
					var total = 0;
					for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) {
						var a = alpha[y * size + x];
						total += a;
						sumX += a * x;
						sumY += a * y;
					}
					var barycenterX = sumX / total;
					var barycenterY = sumY / total;
					return {
						x: barycenterX - size / 2,
						y: barycenterY - size / 2
					};
				}
			}]);
			return PictogramCenteringCorrector;
		}();
		TextureManager = /*#__PURE__*/ function(_EventEmitter) {
			_inherits(TextureManager, _EventEmitter);
			function TextureManager() {
				var _this;
				var options = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
				_classCallCheck(this, TextureManager);
				_this = _callSuper(this, TextureManager);
				_defineProperty(_assertThisInitialized(_this), "canvas", document.createElement("canvas"));
				_defineProperty(_assertThisInitialized(_this), "ctx", _this.canvas.getContext("2d", { willReadFrequently: true }));
				_defineProperty(_assertThisInitialized(_this), "corrector", new PictogramCenteringCorrector());
				_defineProperty(_assertThisInitialized(_this), "imageStates", {});
				_defineProperty(_assertThisInitialized(_this), "textures", [_this.ctx.getImageData(0, 0, 1, 1)]);
				_defineProperty(_assertThisInitialized(_this), "lastTextureCursor", {
					x: 0,
					y: 0,
					rowHeight: 0,
					maxRowWidth: 0
				});
				_defineProperty(_assertThisInitialized(_this), "atlas", {});
				_this.options = _objectSpread2(_objectSpread2({}, DEFAULT_TEXTURE_MANAGER_OPTIONS), options);
				_this.canvas.width = _this.options.maxTextureSize;
				_this.canvas.height = _this.options.maxTextureSize;
				return _this;
			}
			_createClass(TextureManager, [
				{
					key: "scheduleGenerateTexture",
					value: function scheduleGenerateTexture() {
						var _this2 = this;
						if (typeof this.frameId === "number") return;
						if (typeof this.options.debounceTimeout === "number") this.frameId = window.setTimeout(function() {
							_this2.generateTextures();
							_this2.frameId = void 0;
						}, this.options.debounceTimeout);
						else this.generateTextures();
					}
				},
				{
					key: "generateTextures",
					value: function generateTextures() {
						var _drawTextures = drawTextures({
							atlas: this.atlas,
							textures: this.textures,
							cursor: this.lastTextureCursor
						}, this.imageStates, this.ctx), atlas = _drawTextures.atlas, textures = _drawTextures.textures, cursor = _drawTextures.cursor;
						this.atlas = atlas;
						this.textures = textures;
						this.lastTextureCursor = cursor;
						this.emit(TextureManager.NEW_TEXTURE_EVENT, {
							atlas,
							textures
						});
					}
				},
				{
					key: "registerImage",
					value: function() {
						var _registerImage = _asyncToGenerator(/*#__PURE__*/ _regeneratorRuntime().mark(function _callee(source) {
							var size, image;
							return _regeneratorRuntime().wrap(function _callee$(_context) {
								while (1) switch (_context.prev = _context.next) {
									case 0:
										if (!this.imageStates[source]) {
											_context.next = 2;
											break;
										}
										return _context.abrupt("return");
									case 2:
										this.imageStates[source] = { status: "loading" };
										_context.prev = 3;
										size = this.options.size;
										_context.next = 7;
										return loadImage(source, {
											size: size.mode === "force" ? size.value : void 0,
											crossOrigin: this.options.crossOrigin || void 0
										});
									case 7:
										image = _context.sent;
										this.imageStates[source] = _objectSpread2({
											status: "ready",
											image
										}, refineImage(image, this.corrector, this.options));
										this.scheduleGenerateTexture();
										_context.next = 15;
										break;
									case 12:
										_context.prev = 12;
										_context.t0 = _context["catch"](3);
										this.imageStates[source] = { status: "error" };
									case 15:
									case "end": return _context.stop();
								}
							}, _callee, this, [[3, 12]]);
						}));
						function registerImage(_x3) {
							return _registerImage.apply(this, arguments);
						}
						return registerImage;
					}()
				},
				{
					key: "getAtlas",
					value: function getAtlas() {
						return this.atlas;
					}
				},
				{
					key: "getTextures",
					value: function getTextures() {
						return this.textures;
					}
				}
			]);
			return TextureManager;
		}(import_events.EventEmitter);
		_defineProperty(TextureManager, "NEW_TEXTURE_EVENT", "newTexture");
		_excluded = [
			"drawHover",
			"drawLabel",
			"drawingMode",
			"keepWithinCircle",
			"padding",
			"colorAttribute",
			"imageAttribute"
		];
		_WebGLRenderingContex = WebGLRenderingContext;
		UNSIGNED_BYTE = _WebGLRenderingContex.UNSIGNED_BYTE;
		FLOAT = _WebGLRenderingContex.FLOAT;
		DEFAULT_CREATE_NODE_IMAGE_OPTIONS = _objectSpread2(_objectSpread2({}, DEFAULT_TEXTURE_MANAGER_OPTIONS), {}, {
			drawingMode: "background",
			keepWithinCircle: true,
			drawLabel: void 0,
			drawHover: void 0,
			padding: 0,
			colorAttribute: "color",
			imageAttribute: "image"
		});
		UNIFORMS = [
			"u_sizeRatio",
			"u_correctionRatio",
			"u_cameraAngle",
			"u_percentagePadding",
			"u_matrix",
			"u_colorizeImages",
			"u_keepWithinCircle",
			"u_atlas"
		];
		createNodeImageProgram();
		createNodeImageProgram({
			keepWithinCircle: false,
			size: {
				mode: "force",
				value: 256
			},
			drawingMode: "color",
			correctCentering: true
		});
	})))();
}
export { init_routing as A, init_dist as C, init_Router as D, Router as E, useNavigate as M, useParams as N, Route as O, createOptions as S, init_components$1 as T, link_default as _, DEFAULT_EDGE_CURVATURE as a, init_style as b, init_y as c, x_default as d, init_manyBody as f, init_link as g, simulation_default as h, init_sigma_node_border_esm as i, useLocation as j, init_components as k, y_default as l, init_simulation as m, init_sigma_node_image_esm as n, EdgeCurvedArrowProgram as o, manyBody_default as p, NodeBorderProgram as r, init_sigma_edge_curve_esm as s, createNodeImageProgram as t, init_x as u, collide_default as v, Navigate as w, Select as x, init_collide as y };
