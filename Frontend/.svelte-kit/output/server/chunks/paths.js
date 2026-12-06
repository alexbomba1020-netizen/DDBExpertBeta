import { o as base, s as initial_base } from "./internal.js";
import { l as add_data_suffix, n as resolve_route } from "./routing.js";
import { try_get_request_store } from "@sveltejs/kit/internal/server";
import "./internal2.js";
// ../node_modules/.bun/@sveltejs+kit@2.70.4+c0c662a0457c2961/node_modules/@sveltejs/kit/src/runtime/app/paths/server.js
/** @type {import('./client.js').resolve} */
function resolve(id, params) {
	if (!id.startsWith("/")) throw new Error(`Cannot use \`resolve(...)\` with a non-absolute pathname or route ID (got "${id}"). \`resolve\` is only for internal pathnames and route IDs; external URLs should be used directly.`);
	const resolved = resolve_route(id, params);
	{
		const store = try_get_request_store();
		if (store && !store.state.prerendering?.fallback) return ((store.event.isDataRequest ? add_data_suffix(store.event.url.pathname) : store.event.url.pathname).slice(initial_base.length).split("/").slice(2).map(() => "..").join("/") || ".") + resolved;
	}
	return base + resolved;
}
export { resolve as t };
