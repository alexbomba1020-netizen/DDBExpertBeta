

export const index = 1;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default;
export const imports = ["_app/immutable/nodes/1.nwGFlgJS.js","_app/immutable/chunks/DREnM1wG.js","_app/immutable/chunks/DXPBAILy.js","_app/immutable/chunks/DNvD-z9h.js"];
export const stylesheets = [];
export const fonts = [];
