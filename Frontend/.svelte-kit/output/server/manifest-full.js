export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["robots.txt"]),
	mimeTypes: {".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.FE7NJ8rm.js",app:"_app/immutable/entry/app.PVHMrfqI.js",imports:["_app/immutable/entry/start.FE7NJ8rm.js","_app/immutable/chunks/DNvD-z9h.js","_app/immutable/chunks/DXPBAILy.js","_app/immutable/entry/app.PVHMrfqI.js","_app/immutable/chunks/DXPBAILy.js","_app/immutable/chunks/DREnM1wG.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/api/v1/config/[sgbd]",
				pattern: /^\/api\/v1\/config\/([^/]+?)\/?$/,
				params: [{"name":"sgbd","optional":false,"rest":false,"chained":false}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/v1/config/_sgbd_/_server.ts.js'))
			},
			{
				id: "/api/v1/evaluate",
				pattern: /^\/api\/v1\/evaluate\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/v1/evaluate/_server.ts.js'))
			},
			{
				id: "/api/v1/health",
				pattern: /^\/api\/v1\/health\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/v1/health/_server.ts.js'))
			},
			{
				id: "/api/v1/parse",
				pattern: /^\/api\/v1\/parse\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/v1/parse/_server.ts.js'))
			},
			{
				id: "/api/v1/rules",
				pattern: /^\/api\/v1\/rules\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/v1/rules/_server.ts.js'))
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
