

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.CDPfEssk.js","_app/immutable/chunks/DREnM1wG.js","_app/immutable/chunks/DXPBAILy.js"];
export const stylesheets = ["_app/immutable/assets/0.SRp31Tc2.css"];
export const fonts = [];
