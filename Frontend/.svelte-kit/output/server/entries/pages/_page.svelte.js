import { C as attr, T as escape_html, Tt as FILENAME, c as pop_element, i as ensure_array_like, l as push_element, n as bind_props, r as derived, t as attr_class, w as clsx } from "../../chunks/server.js";
import "../../chunks/internal2.js";
import { t as resolve } from "../../chunks/paths.js";
// src/lib/components/ApiContractView.svelte
ApiContractView[FILENAME] = "src/lib/components/ApiContractView.svelte";
function ApiContractView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const ENDPOINTS = [
			{
				id: "health",
				method: "GET",
				path: "/api/v1/health",
				description: "Comprueba la disponibilidad de la base de conocimientos y el conteo de reglas y dialectos."
			},
			{
				id: "config-pg",
				method: "GET",
				path: "/api/v1/config/PostgreSQL",
				description: "Devuelve palabras reservadas, tipos válidos y reglas de parseo para PostgreSQL."
			},
			{
				id: "rules",
				method: "GET",
				path: "/api/v1/rules",
				description: "Retorna las 8 reglas SI-ENTONCES activas y los 4 patrones heurísticos."
			},
			{
				id: "parse",
				method: "POST",
				path: "/api/v1/parse",
				description: "Lee un script_ddl y devuelve la representación JSON de tablas para poblar el formulario.",
				sampleBody: JSON.stringify({
					sgbd: "PostgreSQL",
					script_ddl: "CREATE TABLE clientes (id_cliente INT PRIMARY KEY, nombre VARCHAR(100));"
				}, null, 2)
			},
			{
				id: "evaluate",
				method: "POST",
				path: "/api/v1/evaluate",
				description: "Endpoint principal: recibe script DDL o tablas JSON y retorna diagnóstico semaforizado + traza.",
				sampleBody: JSON.stringify({
					sgbd: "PostgreSQL",
					modo_captura: "script",
					script_ddl: "CREATE TABLE clientes (id_cliente INT PRIMARY KEY, nombre VARCHAR(100));\nCREATE TABLE pedidos (cliente_id VARCHAR(20), tel1 VARCHAR(15), tel2 VARCHAR(15), dato VARCHAR(50), FOREIGN KEY (cliente_id) REFERENCES clientes(id_cliente));",
					tablas: null,
					dependencias_declaradas: []
				}, null, 2)
			}
		];
		let selectedId = "evaluate";
		let customBody = ENDPOINTS[4].sampleBody ?? "";
		let isRunning = false;
		const selectedEndpoint = derived(() => ENDPOINTS.find((e) => e.id === selectedId) ?? ENDPOINTS[0]);
		$$renderer.push(`<div class="grid grid-cols-1 gap-6 lg:grid-cols-12">`);
		push_element($$renderer, "div", 110, 0);
		$$renderer.push(`<div class="space-y-2 lg:col-span-5">`);
		push_element($$renderer, "div", 111, 1);
		$$renderer.push(`<div class="mb-3">`);
		push_element($$renderer, "div", 112, 2);
		$$renderer.push(`<h2 class="text-lg font-semibold text-slate-900">`);
		push_element($$renderer, "h2", 113, 3);
		$$renderer.push(`Contrato REST /api/v1</h2>`);
		pop_element();
		$$renderer.push(` <p class="mt-0.5 text-sm text-slate-600">`);
		push_element($$renderer, "p", 114, 3);
		$$renderer.push(`Pruebe directamente los endpoints del motor experto y verifique los códigos de estado HTTP.</p>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <!--[-->`);
		const each_array = ensure_array_like(ENDPOINTS);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let item = each_array[$$index];
			$$renderer.push(`<button type="button"${attr_class(`w-full rounded-xl border p-3.5 text-left transition-colors ${selectedId === item.id ? "border-blue-600 bg-white" : "border-slate-200 bg-white hover:border-slate-300"}`)}>`);
			push_element($$renderer, "button", 120, 3);
			$$renderer.push(`<div class="flex items-center gap-2 font-mono text-xs">`);
			push_element($$renderer, "div", 129, 4);
			$$renderer.push(`<span${attr_class(`font-semibold ${item.method === "POST" ? "text-blue-700" : "text-emerald-700"}`)}>`);
			push_element($$renderer, "span", 130, 5);
			$$renderer.push(`${escape_html(item.method)}</span>`);
			pop_element();
			$$renderer.push(` <span class="font-semibold text-slate-900">`);
			push_element($$renderer, "span", 135, 5);
			$$renderer.push(`${escape_html(item.path)}</span>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <p class="mt-1 text-xs text-slate-600">`);
			push_element($$renderer, "p", 137, 4);
			$$renderer.push(`${escape_html(item.description)}</p>`);
			pop_element();
			$$renderer.push(`</button>`);
			pop_element();
		}
		$$renderer.push(`<!--]--></div>`);
		pop_element();
		$$renderer.push(` <div class="space-y-4 lg:col-span-7">`);
		push_element($$renderer, "div", 142, 1);
		$$renderer.push(`<div class="rounded-xl border border-slate-200 bg-white p-5">`);
		push_element($$renderer, "div", 143, 2);
		$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">`);
		push_element($$renderer, "div", 144, 3);
		$$renderer.push(`<div class="font-mono text-sm">`);
		push_element($$renderer, "div", 145, 4);
		$$renderer.push(`<span class="font-semibold text-blue-700">`);
		push_element($$renderer, "span", 146, 5);
		$$renderer.push(`${escape_html(selectedEndpoint().method)}</span>`);
		pop_element();
		$$renderer.push(` <span class="ml-2 font-semibold text-slate-900">`);
		push_element($$renderer, "span", 147, 5);
		$$renderer.push(`${escape_html(selectedEndpoint().path)}</span>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <button type="button"${attr("disabled", isRunning, true)} class="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium whitespace-nowrap text-white hover:bg-slate-800 disabled:opacity-60">`);
		push_element($$renderer, "button", 149, 4);
		$$renderer.push(`${escape_html("Probar endpoint")}</button>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` `);
		if (selectedEndpoint().method === "POST") {
			$$renderer.push(`<!--[0--><div class="mt-4">`);
			push_element($$renderer, "div", 160, 4);
			$$renderer.push(`<label class="mb-1.5 block text-xs font-medium text-slate-600" for="api-payload">`);
			push_element($$renderer, "label", 161, 5);
			$$renderer.push(`Payload JSON de entrada</label>`);
			pop_element();
			$$renderer.push(` <textarea id="api-payload" rows="9" spellcheck="false" class="w-full rounded-lg border-slate-300 bg-slate-50 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600">`);
			push_element($$renderer, "textarea", 164, 5);
			const $$body = escape_html(customBody);
			if ($$body) $$renderer.push(`${$$body}`);
			$$renderer.push(`</textarea>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="mt-4">`);
		push_element($$renderer, "div", 174, 3);
		$$renderer.push(`<div class="mb-1.5 flex items-center justify-between text-xs">`);
		push_element($$renderer, "div", 175, 4);
		$$renderer.push(`<span class="font-medium text-slate-600">`);
		push_element($$renderer, "span", 176, 5);
		$$renderer.push(`Respuesta JSON</span>`);
		pop_element();
		$$renderer.push(` `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
		pop_element();
		$$renderer.push(` <pre class="max-h-96 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-slate-100">`);
		push_element($$renderer, "pre", 187, 4);
		$$renderer.push(`${escape_html("Presione \"Probar endpoint\" para ver la respuesta en vivo.")}</pre>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
	}, ApiContractView);
}
ApiContractView.render = function() {
	throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
// src/lib/components/DiagnosticReport.svelte
DiagnosticReport[FILENAME] = "src/lib/components/DiagnosticReport.svelte";
function DiagnosticReport($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { resultado, apiError, isLoading, onRunAudit } = $$props;
		let filtroPrioridad = "Todas";
		let filtroTabla = "Todas";
		let busqueda = "";
		const tablasDisponibles = derived(() => resultado ? resultado.traza_inferencia.map((t) => t.tabla) : []);
		const hallazgosFiltrados = derived(() => {
			if (!resultado) return [];
			const q = busqueda.trim().toLowerCase();
			return resultado.hallazgos.filter((h) => {
				if (q) {
					if (!`${h.id_regla} ${h.tabla} ${h.atributo ?? ""} ${h.mensaje_corto} ${h.explicacion} ${h.recomendacion}`.toLowerCase().includes(q)) return false;
				}
				return true;
			});
		});
		function getPriorityBadgeStyles(prioridad) {
			if (prioridad === "Alta") return "border-red-200 bg-red-50 text-red-700";
			if (prioridad === "Media") return "border-amber-200 bg-amber-50 text-amber-800";
			return "border-emerald-200 bg-emerald-50 text-emerald-700";
		}
		if (isLoading) {
			$$renderer.push(`<!--[0--><div class="space-y-4 rounded-xl border border-slate-200 bg-white p-6">`);
			push_element($$renderer, "div", 48, 1);
			$$renderer.push(`<div class="h-5 w-48 animate-pulse rounded bg-slate-200">`);
			push_element($$renderer, "div", 49, 2);
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="grid grid-cols-4 gap-3">`);
			push_element($$renderer, "div", 50, 2);
			$$renderer.push(`<div class="h-16 animate-pulse rounded-lg bg-slate-100">`);
			push_element($$renderer, "div", 51, 3);
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="h-16 animate-pulse rounded-lg bg-slate-100">`);
			push_element($$renderer, "div", 52, 3);
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="h-16 animate-pulse rounded-lg bg-slate-100">`);
			push_element($$renderer, "div", 53, 3);
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="h-16 animate-pulse rounded-lg bg-slate-100">`);
			push_element($$renderer, "div", 54, 3);
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="h-28 animate-pulse rounded-lg bg-slate-100">`);
			push_element($$renderer, "div", 56, 2);
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="h-28 animate-pulse rounded-lg bg-slate-100">`);
			push_element($$renderer, "div", 57, 2);
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
		} else if (apiError) {
			$$renderer.push(`<!--[1--><div class="rounded-xl border border-red-200 bg-white p-6">`);
			push_element($$renderer, "div", 60, 1);
			$$renderer.push(`<div class="flex items-start gap-3">`);
			push_element($$renderer, "div", 61, 2);
			$$renderer.push(`<div class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">`);
			push_element($$renderer, "div", 62, 3);
			$$renderer.push(`<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">`);
			push_element($$renderer, "svg", 65, 4);
			$$renderer.push(`<circle cx="12" cy="12" r="10">`);
			push_element($$renderer, "circle", 66, 5);
			$$renderer.push(`</circle>`);
			pop_element();
			$$renderer.push(`<line x1="12" y1="8" x2="12" y2="12">`);
			push_element($$renderer, "line", 67, 5);
			$$renderer.push(`</line>`);
			pop_element();
			$$renderer.push(`<line x1="12" y1="16" x2="12.01" y2="16">`);
			push_element($$renderer, "line", 68, 5);
			$$renderer.push(`</line>`);
			pop_element();
			$$renderer.push(`</svg>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="min-w-0 flex-1">`);
			push_element($$renderer, "div", 71, 3);
			$$renderer.push(`<div class="flex flex-wrap items-center gap-2 text-xs text-red-700">`);
			push_element($$renderer, "div", 72, 4);
			$$renderer.push(`<span class="font-semibold">`);
			push_element($$renderer, "span", 73, 5);
			$$renderer.push(`Error de validación</span>`);
			pop_element();
			$$renderer.push(` <span aria-hidden="true">`);
			push_element($$renderer, "span", 74, 5);
			$$renderer.push(`·</span>`);
			pop_element();
			$$renderer.push(` <span class="font-mono">`);
			push_element($$renderer, "span", 75, 5);
			$$renderer.push(`${escape_html(apiError.code)}</span>`);
			pop_element();
			$$renderer.push(` `);
			if (apiError.details?.regla_parseo_id) {
				$$renderer.push(`<!--[0--><span aria-hidden="true">`);
				push_element($$renderer, "span", 77, 6);
				$$renderer.push(`·</span>`);
				pop_element();
				$$renderer.push(` <span class="font-mono">`);
				push_element($$renderer, "span", 78, 6);
				$$renderer.push(`${escape_html(apiError.details.regla_parseo_id)}</span>`);
				pop_element();
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
			pop_element();
			$$renderer.push(` <h3 class="mt-1 text-base font-semibold text-slate-900">`);
			push_element($$renderer, "h3", 81, 4);
			$$renderer.push(`${escape_html(apiError.message)}</h3>`);
			pop_element();
			$$renderer.push(` `);
			if (apiError.details) {
				$$renderer.push(`<!--[0--><div class="mt-4 grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-3">`);
				push_element($$renderer, "div", 84, 5);
				if (apiError.details.linea !== void 0) {
					$$renderer.push(`<!--[0--><div>`);
					push_element($$renderer, "div", 88, 7);
					$$renderer.push(`<span class="text-slate-500">`);
					push_element($$renderer, "span", 89, 8);
					$$renderer.push(`Ubicación</span>`);
					pop_element();
					$$renderer.push(` <p class="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">`);
					push_element($$renderer, "p", 90, 8);
					$$renderer.push(`Línea ${escape_html(apiError.details.linea)}, Columna ${escape_html(apiError.details.columna ?? 1)}</p>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> `);
				if (apiError.details.token_inesperado) {
					$$renderer.push(`<!--[0--><div>`);
					push_element($$renderer, "div", 96, 7);
					$$renderer.push(`<span class="text-slate-500">`);
					push_element($$renderer, "span", 97, 8);
					$$renderer.push(`Token inesperado</span>`);
					pop_element();
					$$renderer.push(` <p class="mt-0.5 font-mono font-semibold text-red-700">`);
					push_element($$renderer, "p", 98, 8);
					$$renderer.push(`${escape_html(apiError.details.token_inesperado)}</p>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> `);
				if (apiError.details.sugerencia) {
					$$renderer.push(`<!--[0--><div class="border-t border-slate-200 pt-2.5 sm:col-span-3">`);
					push_element($$renderer, "div", 104, 7);
					$$renderer.push(`<span class="text-slate-500">`);
					push_element($$renderer, "span", 105, 8);
					$$renderer.push(`Sugerencia de corrección</span>`);
					pop_element();
					$$renderer.push(` <p class="mt-0.5 text-sm text-slate-800">`);
					push_element($$renderer, "p", 106, 8);
					$$renderer.push(`${escape_html(apiError.details.sugerencia)}</p>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></div>`);
				pop_element();
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
		} else if (!resultado) {
			$$renderer.push(`<!--[2--><div class="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">`);
			push_element($$renderer, "div", 115, 1);
			$$renderer.push(`<h3 class="text-base font-semibold text-slate-900">`);
			push_element($$renderer, "h3", 116, 2);
			$$renderer.push(`Listo para auditar el esquema</h3>`);
			pop_element();
			$$renderer.push(` <p class="mx-auto mt-1.5 max-w-md text-sm text-slate-500">`);
			push_element($$renderer, "p", 117, 2);
			$$renderer.push(`Escriba o cargue sentencias <code class="font-mono text-slate-700">`);
			push_element($$renderer, "code", 118, 31);
			$$renderer.push(`CREATE TABLE</code>`);
			pop_element();
			$$renderer.push(` o capture
			tablas en el formulario y ejecute el motor de inferencia.</p>`);
			pop_element();
			$$renderer.push(` <button type="button" class="mt-5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-blue-800">`);
			push_element($$renderer, "button", 121, 2);
			$$renderer.push(`Ejecutar Auditoría</button>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
		} else {
			$$renderer.push(`<!--[-1--><div class="space-y-5">`);
			push_element($$renderer, "div", 130, 1);
			$$renderer.push(`<div class="rounded-xl border border-slate-200 bg-white p-5">`);
			push_element($$renderer, "div", 132, 2);
			$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">`);
			push_element($$renderer, "div", 133, 3);
			$$renderer.push(`<div>`);
			push_element($$renderer, "div", 134, 4);
			$$renderer.push(`<div class="flex items-center gap-2 text-xs text-slate-500">`);
			push_element($$renderer, "div", 135, 5);
			$$renderer.push(`<span>`);
			push_element($$renderer, "span", 136, 6);
			$$renderer.push(`Diagnóstico completo</span>`);
			pop_element();
			$$renderer.push(` <span aria-hidden="true">`);
			push_element($$renderer, "span", 137, 6);
			$$renderer.push(`·</span>`);
			pop_element();
			$$renderer.push(` <span>`);
			push_element($$renderer, "span", 138, 6);
			$$renderer.push(`${escape_html(resultado.sgbd)}</span>`);
			pop_element();
			$$renderer.push(` <span aria-hidden="true">`);
			push_element($$renderer, "span", 139, 6);
			$$renderer.push(`·</span>`);
			pop_element();
			$$renderer.push(` <span class="tabular-nums">`);
			push_element($$renderer, "span", 140, 6);
			$$renderer.push(`${escape_html(resultado.traza_inferencia.length)} tablas evaluadas</span>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <h2 class="mt-1 text-lg font-semibold text-slate-900">`);
			push_element($$renderer, "h2", 142, 5);
			$$renderer.push(`${escape_html(resultado.estado === "sin_errores" ? "Esquema válido sin hallazgos estructurales" : `Se detectaron ${resultado.resumen_semaforo.total_hallazgos} hallazgos priorizados`)}</h2>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div${attr_class(`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold ${resultado.estado === "sin_errores" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-slate-50 text-slate-800"}`)}>`);
			push_element($$renderer, "div", 149, 4);
			if (resultado.estado === "sin_errores") {
				$$renderer.push(`<!--[0--><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">`);
				push_element($$renderer, "svg", 157, 6);
				$$renderer.push(`<polyline points="20 6 9 17 4 12">`);
				push_element($$renderer, "polyline", 164, 7);
				$$renderer.push(`</polyline>`);
				pop_element();
				$$renderer.push(`</svg>`);
				pop_element();
				$$renderer.push(` <span>`);
				push_element($$renderer, "span", 166, 6);
				$$renderer.push(`Sin errores</span>`);
				pop_element();
			} else {
				$$renderer.push(`<!--[-1--><span>`);
				push_element($$renderer, "span", 168, 6);
				$$renderer.push(`Requiere revisión</span>`);
				pop_element();
			}
			$$renderer.push(`<!--]--></div>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">`);
			push_element($$renderer, "div", 173, 3);
			$$renderer.push(`<div>`);
			push_element($$renderer, "div", 174, 4);
			$$renderer.push(`<p class="text-xs text-slate-500">`);
			push_element($$renderer, "p", 175, 5);
			$$renderer.push(`Total hallazgos</p>`);
			pop_element();
			$$renderer.push(` <p class="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">`);
			push_element($$renderer, "p", 176, 5);
			$$renderer.push(`${escape_html(resultado.resumen_semaforo.total_hallazgos)}</p>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div>`);
			push_element($$renderer, "div", 180, 4);
			$$renderer.push(`<p class="text-xs font-medium text-red-700">`);
			push_element($$renderer, "p", 181, 5);
			$$renderer.push(`Alta · Rojo (Integridad)</p>`);
			pop_element();
			$$renderer.push(` <p class="mt-1 font-mono text-2xl font-semibold text-red-700 tabular-nums">`);
			push_element($$renderer, "p", 182, 5);
			$$renderer.push(`${escape_html(resultado.resumen_semaforo.alta_rojo)}</p>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div>`);
			push_element($$renderer, "div", 186, 4);
			$$renderer.push(`<p class="text-xs font-medium text-amber-700">`);
			push_element($$renderer, "p", 187, 5);
			$$renderer.push(`Media · Amarillo (Normalización)</p>`);
			pop_element();
			$$renderer.push(` <p class="mt-1 font-mono text-2xl font-semibold text-amber-700 tabular-nums">`);
			push_element($$renderer, "p", 188, 5);
			$$renderer.push(`${escape_html(resultado.resumen_semaforo.media_amarillo)}</p>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div>`);
			push_element($$renderer, "div", 192, 4);
			$$renderer.push(`<p class="text-xs font-medium text-emerald-700">`);
			push_element($$renderer, "p", 193, 5);
			$$renderer.push(`Baja · Verde (Buenas prácticas)</p>`);
			pop_element();
			$$renderer.push(` <p class="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums">`);
			push_element($$renderer, "p", 194, 5);
			$$renderer.push(`${escape_html(resultado.resumen_semaforo.baja_verde)}</p>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` `);
			if (resultado.estado === "sin_errores") {
				$$renderer.push(`<!--[0--><div class="rounded-xl border border-emerald-200 bg-white p-6">`);
				push_element($$renderer, "div", 202, 3);
				$$renderer.push(`<h3 class="text-sm font-semibold text-emerald-800">`);
				push_element($$renderer, "h3", 203, 4);
				$$renderer.push(`Todas las variables aplicables cumplen con los criterios del motor</h3>`);
				pop_element();
				$$renderer.push(` <p class="mt-1 text-sm text-slate-600">`);
				push_element($$renderer, "p", 206, 4);
				$$renderer.push(`Cada tabla cuenta con clave primaria definida, atributos atómicos en 1FN, integridad
					referencial consistente y restricciones de nulidad recomendadas. Revise la pestaña de
					Traza de Inferencia para ver la evaluación variable por variable.</p>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
			} else {
				$$renderer.push(`<!--[-1--><div class="flex flex-wrap items-center justify-between gap-3">`);
				push_element($$renderer, "div", 214, 3);
				$$renderer.push(`<div class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">`);
				push_element($$renderer, "div", 215, 4);
				$$renderer.push(`<!--[-->`);
				const each_array = ensure_array_like([
					"Todas",
					"Alta",
					"Media",
					"Baja"
				]);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let nivel = each_array[$$index];
					$$renderer.push(`<button type="button"${attr_class(`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${filtroPrioridad === nivel ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`)}>`);
					push_element($$renderer, "button", 217, 6);
					$$renderer.push(`${escape_html(nivel)}</button>`);
					pop_element();
				}
				$$renderer.push(`<!--]--></div>`);
				pop_element();
				$$renderer.push(` <div class="flex flex-wrap items-center gap-2">`);
				push_element($$renderer, "div", 231, 4);
				$$renderer.select({
					value: filtroTabla,
					"aria-label": "Filtrar por tabla",
					class: "rounded-lg border-slate-300 bg-white text-xs text-slate-700 focus:border-blue-600 focus:ring-blue-600"
				}, ($$renderer) => {
					$$renderer.option({ value: "Todas" }, ($$renderer) => {
						push_element($$renderer, "option", 237, 6);
						$$renderer.push(`Todas las tablas`);
						pop_element();
					});
					$$renderer.push(`<!--[-->`);
					const each_array_1 = ensure_array_like(tablasDisponibles());
					for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
						let tabla = each_array_1[$$index_1];
						$$renderer.option({ value: tabla }, ($$renderer) => {
							push_element($$renderer, "option", 239, 7);
							$$renderer.push(`${escape_html(tabla)}`);
							pop_element();
						});
					}
					$$renderer.push(`<!--]-->`);
				});
				$$renderer.push(` <input type="search"${attr("value", busqueda)} placeholder="Buscar regla, columna o texto..." aria-label="Buscar hallazgos" class="w-56 rounded-lg border-slate-300 bg-white text-xs text-slate-800 focus:border-blue-600 focus:ring-blue-600"/>`);
				push_element($$renderer, "input", 243, 5);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` `);
				if (hallazgosFiltrados().length === 0) {
					$$renderer.push(`<!--[0--><div class="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">`);
					push_element($$renderer, "div", 255, 4);
					$$renderer.push(`No hay hallazgos que coincidan con el filtro seleccionado.</div>`);
					pop_element();
				} else {
					$$renderer.push(`<!--[-1--><div class="space-y-3">`);
					push_element($$renderer, "div", 261, 4);
					$$renderer.push(`<!--[-->`);
					const each_array_2 = ensure_array_like(hallazgosFiltrados());
					for (let idx = 0, $$length = each_array_2.length; idx < $$length; idx++) {
						let hallazgo = each_array_2[idx];
						$$renderer.push(`<article class="rounded-xl border border-slate-200 bg-white p-4">`);
						push_element($$renderer, "article", 263, 6);
						$$renderer.push(`<div class="flex flex-wrap items-start justify-between gap-3">`);
						push_element($$renderer, "div", 264, 7);
						$$renderer.push(`<div class="min-w-0 flex-1">`);
						push_element($$renderer, "div", 265, 8);
						$$renderer.push(`<div class="flex flex-wrap items-center gap-2 text-xs text-slate-500">`);
						push_element($$renderer, "div", 266, 9);
						$$renderer.push(`<span class="font-mono font-semibold text-slate-800">`);
						push_element($$renderer, "span", 267, 10);
						$$renderer.push(`${escape_html(hallazgo.id_regla)}</span>`);
						pop_element();
						$$renderer.push(` <span aria-hidden="true">`);
						push_element($$renderer, "span", 268, 10);
						$$renderer.push(`·</span>`);
						pop_element();
						$$renderer.push(` <span class="font-mono text-slate-600">`);
						push_element($$renderer, "span", 269, 10);
						$$renderer.push(`${escape_html(hallazgo.variable)}</span>`);
						pop_element();
						$$renderer.push(` <span aria-hidden="true">`);
						push_element($$renderer, "span", 270, 10);
						$$renderer.push(`·</span>`);
						pop_element();
						$$renderer.push(` <span class="font-mono font-medium text-slate-900">`);
						push_element($$renderer, "span", 271, 10);
						$$renderer.push(`${escape_html(hallazgo.tabla)}${escape_html(hallazgo.atributo ? `.${hallazgo.atributo}` : "")}</span>`);
						pop_element();
						$$renderer.push(`</div>`);
						pop_element();
						$$renderer.push(` <h3 class="mt-1 text-base font-semibold text-slate-900">`);
						push_element($$renderer, "h3", 275, 9);
						$$renderer.push(`${escape_html(hallazgo.mensaje_corto)}</h3>`);
						pop_element();
						$$renderer.push(`</div>`);
						pop_element();
						$$renderer.push(` <div${attr_class(`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${getPriorityBadgeStyles(hallazgo.prioridad)}`)}>`);
						push_element($$renderer, "div", 280, 8);
						if (hallazgo.prioridad === "Alta") {
							$$renderer.push(`<!--[0--><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">`);
							push_element($$renderer, "svg", 286, 10);
							$$renderer.push(`<circle cx="12" cy="12" r="10">`);
							push_element($$renderer, "circle", 293, 11);
							$$renderer.push(`</circle>`);
							pop_element();
							$$renderer.push(`<line x1="15" y1="9" x2="9" y2="15">`);
							push_element($$renderer, "line", 294, 11);
							$$renderer.push(`</line>`);
							pop_element();
							$$renderer.push(`<line x1="9" y1="9" x2="15" y2="15">`);
							push_element($$renderer, "line", 295, 11);
							$$renderer.push(`</line>`);
							pop_element();
							$$renderer.push(`</svg>`);
							pop_element();
						} else if (hallazgo.prioridad === "Media") {
							$$renderer.push(`<!--[1--><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">`);
							push_element($$renderer, "svg", 298, 10);
							$$renderer.push(`<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z">`);
							push_element($$renderer, "path", 305, 11);
							$$renderer.push(`</path>`);
							pop_element();
							$$renderer.push(`<line x1="12" y1="9" x2="12" y2="13">`);
							push_element($$renderer, "line", 308, 11);
							$$renderer.push(`</line>`);
							pop_element();
							$$renderer.push(`<line x1="12" y1="17" x2="12.01" y2="17">`);
							push_element($$renderer, "line", 309, 11);
							$$renderer.push(`</line>`);
							pop_element();
							$$renderer.push(`</svg>`);
							pop_element();
						} else {
							$$renderer.push(`<!--[-1--><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">`);
							push_element($$renderer, "svg", 312, 10);
							$$renderer.push(`<circle cx="12" cy="12" r="10">`);
							push_element($$renderer, "circle", 319, 11);
							$$renderer.push(`</circle>`);
							pop_element();
							$$renderer.push(`<line x1="12" y1="16" x2="12" y2="12">`);
							push_element($$renderer, "line", 320, 11);
							$$renderer.push(`</line>`);
							pop_element();
							$$renderer.push(`<line x1="12" y1="8" x2="12.01" y2="8">`);
							push_element($$renderer, "line", 321, 11);
							$$renderer.push(`</line>`);
							pop_element();
							$$renderer.push(`</svg>`);
							pop_element();
						}
						$$renderer.push(`<!--]--> <span>`);
						push_element($$renderer, "span", 324, 9);
						$$renderer.push(`Prioridad ${escape_html(hallazgo.prioridad)} · ${escape_html(hallazgo.semaforo)}</span>`);
						pop_element();
						$$renderer.push(`</div>`);
						pop_element();
						$$renderer.push(`</div>`);
						pop_element();
						$$renderer.push(` <div class="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2">`);
						push_element($$renderer, "div", 328, 7);
						$$renderer.push(`<div>`);
						push_element($$renderer, "div", 331, 8);
						$$renderer.push(`<p class="text-xs font-medium text-slate-500">`);
						push_element($$renderer, "p", 332, 9);
						$$renderer.push(`Por qué representa un riesgo</p>`);
						pop_element();
						$$renderer.push(` <p class="mt-0.5 text-sm text-slate-700">`);
						push_element($$renderer, "p", 333, 9);
						$$renderer.push(`${escape_html(hallazgo.explicacion)}</p>`);
						pop_element();
						$$renderer.push(`</div>`);
						pop_element();
						$$renderer.push(` <div>`);
						push_element($$renderer, "div", 335, 8);
						$$renderer.push(`<p class="text-xs font-medium text-slate-500">`);
						push_element($$renderer, "p", 336, 9);
						$$renderer.push(`Recomendación de corrección</p>`);
						pop_element();
						$$renderer.push(` <p class="mt-0.5 text-sm font-medium text-slate-900">`);
						push_element($$renderer, "p", 337, 9);
						$$renderer.push(`${escape_html(hallazgo.recomendacion)}</p>`);
						pop_element();
						$$renderer.push(`</div>`);
						pop_element();
						$$renderer.push(`</div>`);
						pop_element();
						$$renderer.push(` <p class="mt-2.5 text-xs text-slate-500">`);
						push_element($$renderer, "p", 341, 7);
						$$renderer.push(`Referencia: ${escape_html(hallazgo.referencia_tecnica)}</p>`);
						pop_element();
						$$renderer.push(`</article>`);
						pop_element();
					}
					$$renderer.push(`<!--]--></div>`);
					pop_element();
				}
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]--></div>`);
			pop_element();
		}
		$$renderer.push(`<!--]-->`);
	}, DiagnosticReport);
}
DiagnosticReport.render = function() {
	throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
// src/lib/components/InferenceTraceView.svelte
InferenceTraceView[FILENAME] = "src/lib/components/InferenceTraceView.svelte";
function InferenceTraceView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { traza, tablasAnalizadas } = $$props;
		const ORDEN_VARIABLES = [
			{
				key: "tiene_PK",
				regla: "R-01",
				pregunta: "¿La tabla tiene clave primaria?"
			},
			{
				key: "cumple_1FN",
				regla: "R-02",
				pregunta: "¿Atributos atómicos sin grupos repetitivos?"
			},
			{
				key: "cumple_2FN",
				regla: "R-03",
				pregunta: "¿Sin dependencias parciales sobre PK compuesta?"
			},
			{
				key: "cumple_3FN",
				regla: "R-04",
				pregunta: "¿Sin dependencias transitivas entre no-clave?"
			},
			{
				key: "FK_valida",
				regla: "R-05",
				pregunta: "¿Cada FK apunta a tabla y columna existente?"
			},
			{
				key: "tipo_FK_ok",
				regla: "R-06",
				pregunta: "¿Tipo canónico de FK coincide con PK destino?"
			},
			{
				key: "tiene_NOT_NULL",
				regla: "R-07",
				pregunta: "¿FKs y campos obligatorios tienen NOT NULL?"
			},
			{
				key: "nombre_ambiguo",
				regla: "R-08",
				pregunta: "¿Nombres descriptivos (sin términos genéricos)?"
			}
		];
		function formatEstadoLabel(estado) {
			switch (estado) {
				case "CUMPLE": return "Cumple";
				case "FALLA": return "Falla";
				case "OMITIDA_POR_PK": return "Omitida por falta de PK";
				case "OMITIDA_POR_1FN": return "Omitida por fallo 1FN";
				case "OMITIDA_POR_2FN": return "Omitida por fallo 2FN";
				case "OMITIDA_POR_FK_INVALIDA": return "Omitida por FK inválida";
				case "NO_APLICA": return "No aplica (sin FK)";
			}
		}
		function getEstadoClasses(estado) {
			if (estado === "CUMPLE") return "text-emerald-700 bg-emerald-50 border-emerald-200";
			if (estado === "FALLA") return "text-red-700 bg-red-50 border-red-200";
			if (estado === "NO_APLICA") return "text-slate-600 bg-slate-50 border-slate-200";
			return "text-amber-800 bg-amber-50 border-amber-200";
		}
		const relacionesFk = derived(() => {
			const rels = [];
			for (const t of tablasAnalizadas) for (const a of t.atributos) if (a.fk) rels.push({
				origen: t.nombre_tabla,
				columna: a.nombre,
				destino: a.fk.tabla_referenciada,
				columnaDestino: a.fk.columna_referenciada,
				cardinalidad: a.fk.cardinalidad
			});
			return rels;
		});
		if (traza.length === 0) {
			$$renderer.push(`<!--[0--><div class="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">`);
			push_element($$renderer, "div", 86, 1);
			$$renderer.push(`Ejecute una auditoría para inspeccionar el árbol de decisión y la traza de inferencia por tabla.</div>`);
			pop_element();
		} else {
			$$renderer.push(`<!--[-1--><div class="space-y-6">`);
			push_element($$renderer, "div", 92, 1);
			$$renderer.push(`<div class="space-y-4">`);
			push_element($$renderer, "div", 94, 2);
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like(traza);
			for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
				let item = each_array[$$index_1];
				$$renderer.push(`<section class="rounded-xl border border-slate-200 bg-white">`);
				push_element($$renderer, "section", 96, 4);
				$$renderer.push(`<div class="flex items-center justify-between border-b border-slate-200 px-4 py-3">`);
				push_element($$renderer, "div", 97, 5);
				$$renderer.push(`<div>`);
				push_element($$renderer, "div", 98, 6);
				$$renderer.push(`<p class="text-xs text-slate-500">`);
				push_element($$renderer, "p", 99, 7);
				$$renderer.push(`Evaluación Forward Chaining (orden 1 → 8)</p>`);
				pop_element();
				$$renderer.push(` <h3 class="font-mono text-sm font-semibold text-slate-900">`);
				push_element($$renderer, "h3", 100, 7);
				$$renderer.push(`${escape_html(item.tabla)}</h3>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <div class="divide-y divide-slate-100">`);
				push_element($$renderer, "div", 104, 5);
				$$renderer.push(`<!--[-->`);
				const each_array_1 = ensure_array_like(ORDEN_VARIABLES);
				for (let stepIdx = 0, $$length = each_array_1.length; stepIdx < $$length; stepIdx++) {
					let v = each_array_1[stepIdx];
					const estado = item.variables[v.key];
					$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs">`);
					push_element($$renderer, "div", 107, 7);
					$$renderer.push(`<div class="flex min-w-0 items-center gap-3">`);
					push_element($$renderer, "div", 108, 8);
					$$renderer.push(`<span class="w-5 font-mono text-slate-400 tabular-nums">`);
					push_element($$renderer, "span", 109, 9);
					$$renderer.push(`${escape_html(stepIdx + 1)}.</span>`);
					pop_element();
					$$renderer.push(` <span class="font-mono font-semibold text-slate-700">`);
					push_element($$renderer, "span", 110, 9);
					$$renderer.push(`${escape_html(v.regla)}</span>`);
					pop_element();
					$$renderer.push(` <span class="font-mono text-slate-900">`);
					push_element($$renderer, "span", 111, 9);
					$$renderer.push(`${escape_html(v.key)}</span>`);
					pop_element();
					$$renderer.push(` <span class="hidden text-slate-500 sm:inline">`);
					push_element($$renderer, "span", 112, 9);
					$$renderer.push(`${escape_html(v.pregunta)}</span>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(` <span${attr_class(`rounded-md border px-2 py-0.5 font-mono text-xs font-medium whitespace-nowrap ${getEstadoClasses(estado)}`)}>`);
					push_element($$renderer, "span", 115, 8);
					$$renderer.push(`${escape_html(formatEstadoLabel(estado))}</span>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
				}
				$$renderer.push(`<!--]--></div>`);
				pop_element();
				$$renderer.push(`</section>`);
				pop_element();
			}
			$$renderer.push(`<!--]--></div>`);
			pop_element();
			$$renderer.push(` `);
			if (tablasAnalizadas.length > 0) {
				$$renderer.push(`<!--[0--><section class="rounded-xl border border-slate-200 bg-white p-4">`);
				push_element($$renderer, "section", 131, 3);
				$$renderer.push(`<div class="mb-3 flex items-center justify-between">`);
				push_element($$renderer, "div", 132, 4);
				$$renderer.push(`<div>`);
				push_element($$renderer, "div", 133, 5);
				$$renderer.push(`<h3 class="text-sm font-semibold text-slate-900">`);
				push_element($$renderer, "h3", 134, 6);
				$$renderer.push(`Representación Intermedia (Tablas y Relaciones Extraídas)</h3>`);
				pop_element();
				$$renderer.push(` <p class="text-xs text-slate-500">`);
				push_element($$renderer, "p", 137, 6);
				$$renderer.push(`Estructura normalizada construida por el módulo Parser SQL / Formulario antes de
							evaluar las reglas.</p>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <span class="text-xs text-slate-500 tabular-nums">`);
				push_element($$renderer, "span", 142, 5);
				$$renderer.push(`${escape_html(relacionesFk().length)}
						${escape_html(relacionesFk().length === 1 ? "relación FK" : "relaciones FK")}</span>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <div class="grid grid-cols-1 gap-4 md:grid-cols-2">`);
				push_element($$renderer, "div", 148, 4);
				$$renderer.push(`<!--[-->`);
				const each_array_2 = ensure_array_like(tablasAnalizadas);
				for (let $$index_3 = 0, $$length = each_array_2.length; $$index_3 < $$length; $$index_3++) {
					let tabla = each_array_2[$$index_3];
					$$renderer.push(`<div class="rounded-lg border border-slate-200 bg-slate-50/50 p-3">`);
					push_element($$renderer, "div", 150, 6);
					$$renderer.push(`<div class="mb-2 flex items-center justify-between border-b border-slate-200 pb-2">`);
					push_element($$renderer, "div", 151, 7);
					$$renderer.push(`<span class="font-mono text-xs font-semibold text-slate-900">`);
					push_element($$renderer, "span", 152, 8);
					$$renderer.push(`${escape_html(tabla.nombre_tabla)}</span>`);
					pop_element();
					$$renderer.push(` <span class="text-xs text-slate-500 tabular-nums">`);
					push_element($$renderer, "span", 155, 8);
					$$renderer.push(`${escape_html(tabla.atributos.length)} columnas</span>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(` <ul class="space-y-1.5 text-xs">`);
					push_element($$renderer, "ul", 159, 7);
					$$renderer.push(`<!--[-->`);
					const each_array_3 = ensure_array_like(tabla.atributos);
					for (let $$index_2 = 0, $$length = each_array_3.length; $$index_2 < $$length; $$index_2++) {
						let attr = each_array_3[$$index_2];
						$$renderer.push(`<li class="flex items-center justify-between gap-2 font-mono">`);
						push_element($$renderer, "li", 161, 9);
						$$renderer.push(`<div class="flex min-w-0 items-center gap-1.5 truncate">`);
						push_element($$renderer, "div", 162, 10);
						$$renderer.push(`<span class="text-slate-900">`);
						push_element($$renderer, "span", 163, 11);
						$$renderer.push(`${escape_html(attr.nombre)}</span>`);
						pop_element();
						$$renderer.push(` `);
						if (attr.es_pk) {
							$$renderer.push(`<!--[0--><span class="text-[11px] font-semibold text-blue-700">`);
							push_element($$renderer, "span", 165, 12);
							$$renderer.push(`PK</span>`);
							pop_element();
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]--> `);
						if (attr.fk) {
							$$renderer.push(`<!--[0--><span class="text-[11px] font-semibold text-amber-700">`);
							push_element($$renderer, "span", 168, 12);
							$$renderer.push(`FK</span>`);
							pop_element();
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]--></div>`);
						pop_element();
						$$renderer.push(` <span class="shrink-0 text-slate-500">`);
						push_element($$renderer, "span", 171, 10);
						$$renderer.push(`${escape_html(attr.tipo_dato)}${escape_html(attr.longitud ? `(${attr.longitud})` : "")}
											${escape_html(attr.not_null ? " NOT NULL" : "")}</span>`);
						pop_element();
						$$renderer.push(`</li>`);
						pop_element();
					}
					$$renderer.push(`<!--]--></ul>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
				}
				$$renderer.push(`<!--]--></div>`);
				pop_element();
				$$renderer.push(` `);
				if (relacionesFk().length > 0) {
					$$renderer.push(`<!--[0--><div class="mt-4 border-t border-slate-200 pt-3">`);
					push_element($$renderer, "div", 183, 5);
					$$renderer.push(`<p class="mb-2 text-xs font-medium text-slate-600">`);
					push_element($$renderer, "p", 184, 6);
					$$renderer.push(`Vínculos referenciales detectados</p>`);
					pop_element();
					$$renderer.push(` <div class="space-y-1 font-mono text-xs text-slate-700">`);
					push_element($$renderer, "div", 185, 6);
					$$renderer.push(`<!--[-->`);
					const each_array_4 = ensure_array_like(relacionesFk());
					for (let idx = 0, $$length = each_array_4.length; idx < $$length; idx++) {
						let rel = each_array_4[idx];
						$$renderer.push(`<div>`);
						push_element($$renderer, "div", 187, 8);
						$$renderer.push(`${escape_html(rel.origen)}.${escape_html(rel.columna)} → ${escape_html(rel.destino)}.${escape_html(rel.columnaDestino)} (${escape_html(rel.cardinalidad)})</div>`);
						pop_element();
					}
					$$renderer.push(`<!--]--></div>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--></section>`);
				pop_element();
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
			pop_element();
		}
		$$renderer.push(`<!--]-->`);
	}, InferenceTraceView);
}
InferenceTraceView.render = function() {
	throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
// src/lib/components/KnowledgeBaseView.svelte
KnowledgeBaseView[FILENAME] = "src/lib/components/KnowledgeBaseView.svelte";
function KnowledgeBaseView($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { reglas, patrones, configSgbd, selectedSgbd, onChangeSgbd } = $$props;
		function getPriorityColor(prioridad) {
			if (prioridad === "Alta") return "text-red-700";
			if (prioridad === "Media") return "text-amber-700";
			return "text-emerald-700";
		}
		$$renderer.push(`<div class="space-y-8">`);
		push_element($$renderer, "div", 37, 0);
		$$renderer.push(`<section class="space-y-3">`);
		push_element($$renderer, "section", 39, 1);
		$$renderer.push(`<div>`);
		push_element($$renderer, "div", 40, 2);
		$$renderer.push(`<h2 class="text-lg font-semibold text-slate-900">`);
		push_element($$renderer, "h2", 41, 3);
		$$renderer.push(`Catálogo de Reglas Lógicas (SI–ENTONCES)</h2>`);
		pop_element();
		$$renderer.push(` <p class="mt-0.5 text-sm text-slate-600">`);
		push_element($$renderer, "p", 42, 3);
		$$renderer.push(`Las 8 variables deterministas evaluadas por el motor de inferencia mediante encadenamiento
				hacia adelante en orden estricto.</p>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">`);
		push_element($$renderer, "div", 48, 2);
		$$renderer.push(`<table class="w-full border-collapse text-left text-xs">`);
		push_element($$renderer, "table", 49, 3);
		$$renderer.push(`<thead>`);
		push_element($$renderer, "thead", 50, 4);
		$$renderer.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-500">`);
		push_element($$renderer, "tr", 51, 5);
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 52, 6);
		$$renderer.push(`Orden</th>`);
		pop_element();
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 53, 6);
		$$renderer.push(`Regla</th>`);
		pop_element();
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 54, 6);
		$$renderer.push(`Variable</th>`);
		pop_element();
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 55, 6);
		$$renderer.push(`Regla lógica (SI / ENTONCES)</th>`);
		pop_element();
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 56, 6);
		$$renderer.push(`Prioridad</th>`);
		pop_element();
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 57, 6);
		$$renderer.push(`Referencia técnica</th>`);
		pop_element();
		$$renderer.push(`</tr>`);
		pop_element();
		$$renderer.push(`</thead>`);
		pop_element();
		$$renderer.push(`<tbody class="divide-y divide-slate-100">`);
		push_element($$renderer, "tbody", 60, 4);
		$$renderer.push(`<!--[-->`);
		const each_array = ensure_array_like(reglas);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let regla = each_array[$$index];
			$$renderer.push(`<tr class="hover:bg-slate-50/70">`);
			push_element($$renderer, "tr", 62, 6);
			$$renderer.push(`<td class="px-4 py-3 align-top font-mono text-slate-500 tabular-nums">`);
			push_element($$renderer, "td", 63, 7);
			$$renderer.push(`${escape_html(regla.orden_evaluacion)}</td>`);
			pop_element();
			$$renderer.push(`<td class="px-4 py-3 align-top font-mono font-semibold whitespace-nowrap text-slate-900">`);
			push_element($$renderer, "td", 66, 7);
			$$renderer.push(`${escape_html(regla.id_regla)}</td>`);
			pop_element();
			$$renderer.push(`<td class="px-4 py-3 align-top">`);
			push_element($$renderer, "td", 71, 7);
			$$renderer.push(`<div class="font-mono font-medium text-slate-900">`);
			push_element($$renderer, "div", 72, 8);
			$$renderer.push(`${escape_html(regla.variable)}</div>`);
			pop_element();
			$$renderer.push(` `);
			if (regla.depende_de_variable) {
				$$renderer.push(`<!--[0--><div class="mt-0.5 text-[11px] text-slate-500">`);
				push_element($$renderer, "div", 74, 9);
				$$renderer.push(`Depende de: <span class="font-mono">`);
				push_element($$renderer, "span", 75, 22);
				$$renderer.push(`${escape_html(regla.depende_de_variable)}</span>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></td>`);
			pop_element();
			$$renderer.push(`<td class="max-w-md px-4 py-3 align-top">`);
			push_element($$renderer, "td", 79, 7);
			$$renderer.push(`<p class="font-medium text-slate-800">`);
			push_element($$renderer, "p", 80, 8);
			$$renderer.push(`${escape_html(regla.condicion)}</p>`);
			pop_element();
			$$renderer.push(` <p class="mt-0.5 text-slate-600">`);
			push_element($$renderer, "p", 81, 8);
			$$renderer.push(`${escape_html(regla.accion)}</p>`);
			pop_element();
			$$renderer.push(` <p class="mt-1 text-slate-500">`);
			push_element($$renderer, "p", 82, 8);
			$$renderer.push(`${escape_html(regla.explicacion_base)}</p>`);
			pop_element();
			$$renderer.push(`</td>`);
			pop_element();
			$$renderer.push(`<td class="px-4 py-3 align-top whitespace-nowrap">`);
			push_element($$renderer, "td", 84, 7);
			$$renderer.push(`<span${attr_class(`font-semibold ${getPriorityColor(regla.prioridad)}`)}>`);
			push_element($$renderer, "span", 85, 8);
			$$renderer.push(`${escape_html(regla.prioridad)} · ${escape_html(regla.semaforo)}</span>`);
			pop_element();
			$$renderer.push(`</td>`);
			pop_element();
			$$renderer.push(`<td class="px-4 py-3 align-top text-slate-600">`);
			push_element($$renderer, "td", 89, 7);
			$$renderer.push(`${escape_html(regla.referencia_tecnica)}</td>`);
			pop_element();
			$$renderer.push(`</tr>`);
			pop_element();
		}
		$$renderer.push(`<!--]--></tbody>`);
		pop_element();
		$$renderer.push(`</table>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(`</section>`);
		pop_element();
		$$renderer.push(` <section class="space-y-3">`);
		push_element($$renderer, "section", 100, 1);
		$$renderer.push(`<div>`);
		push_element($$renderer, "div", 101, 2);
		$$renderer.push(`<h2 class="text-lg font-semibold text-slate-900">`);
		push_element($$renderer, "h2", 102, 3);
		$$renderer.push(`Patrones Heurísticos Activos</h2>`);
		pop_element();
		$$renderer.push(` <p class="mt-0.5 text-sm text-slate-600">`);
		push_element($$renderer, "p", 103, 3);
		$$renderer.push(`Expresiones regulares aplicadas por las reglas R-02 (1FN), R-07 (NOT NULL) y R-08
				(nomenclatura).</p>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">`);
		push_element($$renderer, "div", 109, 2);
		$$renderer.push(`<table class="w-full border-collapse text-left text-xs">`);
		push_element($$renderer, "table", 110, 3);
		$$renderer.push(`<thead>`);
		push_element($$renderer, "thead", 111, 4);
		$$renderer.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-500">`);
		push_element($$renderer, "tr", 112, 5);
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 113, 6);
		$$renderer.push(`Regla</th>`);
		pop_element();
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 114, 6);
		$$renderer.push(`Tipo de patrón</th>`);
		pop_element();
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 115, 6);
		$$renderer.push(`Expresión regular</th>`);
		pop_element();
		$$renderer.push(`<th class="px-4 py-3 font-medium">`);
		push_element($$renderer, "th", 116, 6);
		$$renderer.push(`Descripción</th>`);
		pop_element();
		$$renderer.push(`</tr>`);
		pop_element();
		$$renderer.push(`</thead>`);
		pop_element();
		$$renderer.push(`<tbody class="divide-y divide-slate-100">`);
		push_element($$renderer, "tbody", 119, 4);
		$$renderer.push(`<!--[-->`);
		const each_array_1 = ensure_array_like(patrones);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let patron = each_array_1[$$index_1];
			$$renderer.push(`<tr class="hover:bg-slate-50/70">`);
			push_element($$renderer, "tr", 121, 6);
			$$renderer.push(`<td class="px-4 py-3 font-mono font-semibold text-slate-900">`);
			push_element($$renderer, "td", 122, 7);
			$$renderer.push(`${escape_html(patron.id_regla)}</td>`);
			pop_element();
			$$renderer.push(`<td class="px-4 py-3 font-mono text-slate-700">`);
			push_element($$renderer, "td", 123, 7);
			$$renderer.push(`${escape_html(patron.tipo_patron)}</td>`);
			pop_element();
			$$renderer.push(`<td class="px-4 py-3 font-mono text-blue-700">`);
			push_element($$renderer, "td", 124, 7);
			$$renderer.push(`${escape_html(patron.expresion)}</td>`);
			pop_element();
			$$renderer.push(`<td class="px-4 py-3 text-slate-600">`);
			push_element($$renderer, "td", 125, 7);
			$$renderer.push(`${escape_html(patron.descripcion)}</td>`);
			pop_element();
			$$renderer.push(`</tr>`);
			pop_element();
		}
		$$renderer.push(`<!--]--></tbody>`);
		pop_element();
		$$renderer.push(`</table>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(`</section>`);
		pop_element();
		$$renderer.push(` <section class="space-y-3">`);
		push_element($$renderer, "section", 134, 1);
		$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-3">`);
		push_element($$renderer, "div", 135, 2);
		$$renderer.push(`<div>`);
		push_element($$renderer, "div", 136, 3);
		$$renderer.push(`<h2 class="text-lg font-semibold text-slate-900">`);
		push_element($$renderer, "h2", 137, 4);
		$$renderer.push(`Equivalencias de Tipos y Reglas de Parseo</h2>`);
		pop_element();
		$$renderer.push(` <p class="mt-0.5 text-sm text-slate-600">`);
		push_element($$renderer, "p", 140, 4);
		$$renderer.push(`Mapeo a grupos canónicos usado para validar sintaxis DDL y compatibilidad PK/FK.</p>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <div class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">`);
		push_element($$renderer, "div", 145, 3);
		$$renderer.push(`<!--[-->`);
		const each_array_2 = ensure_array_like(["PostgreSQL", "MySQL"]);
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let sgbdOpt = each_array_2[$$index_2];
			$$renderer.push(`<button type="button"${attr_class(`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${selectedSgbd === sgbdOpt ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`)}>`);
			push_element($$renderer, "button", 147, 5);
			$$renderer.push(`${escape_html(sgbdOpt)}</button>`);
			pop_element();
		}
		$$renderer.push(`<!--]--></div>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` `);
		if (configSgbd) {
			$$renderer.push(`<!--[0--><div class="grid grid-cols-1 gap-5 lg:grid-cols-2">`);
			push_element($$renderer, "div", 163, 3);
			$$renderer.push(`<div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">`);
			push_element($$renderer, "div", 164, 4);
			$$renderer.push(`<div class="border-b border-slate-200 px-4 py-3">`);
			push_element($$renderer, "div", 165, 5);
			$$renderer.push(`<h3 class="text-sm font-semibold text-slate-900">`);
			push_element($$renderer, "h3", 166, 6);
			$$renderer.push(`Tipos válidos en ${escape_html(configSgbd.sgbd)}</h3>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <table class="w-full border-collapse text-left text-xs">`);
			push_element($$renderer, "table", 170, 5);
			$$renderer.push(`<thead>`);
			push_element($$renderer, "thead", 171, 6);
			$$renderer.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-500">`);
			push_element($$renderer, "tr", 172, 7);
			$$renderer.push(`<th class="px-4 py-2.5 font-medium">`);
			push_element($$renderer, "th", 173, 8);
			$$renderer.push(`Tipo SQL</th>`);
			pop_element();
			$$renderer.push(`<th class="px-4 py-2.5 font-medium">`);
			push_element($$renderer, "th", 174, 8);
			$$renderer.push(`Grupo canónico</th>`);
			pop_element();
			$$renderer.push(`<th class="px-4 py-2.5 font-medium">`);
			push_element($$renderer, "th", 175, 8);
			$$renderer.push(`Long.</th>`);
			pop_element();
			$$renderer.push(`<th class="px-4 py-2.5 font-medium">`);
			push_element($$renderer, "th", 176, 8);
			$$renderer.push(`Notas</th>`);
			pop_element();
			$$renderer.push(`</tr>`);
			pop_element();
			$$renderer.push(`</thead>`);
			pop_element();
			$$renderer.push(`<tbody class="divide-y divide-slate-100">`);
			push_element($$renderer, "tbody", 179, 6);
			$$renderer.push(`<!--[-->`);
			const each_array_3 = ensure_array_like(configSgbd.tipos_validos);
			for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
				let t = each_array_3[$$index_3];
				$$renderer.push(`<tr>`);
				push_element($$renderer, "tr", 181, 8);
				$$renderer.push(`<td class="px-4 py-2.5 font-mono font-semibold text-slate-900">`);
				push_element($$renderer, "td", 182, 9);
				$$renderer.push(`${escape_html(t.tipo_declarado)}</td>`);
				pop_element();
				$$renderer.push(`<td class="px-4 py-2.5 font-mono text-blue-700">`);
				push_element($$renderer, "td", 185, 9);
				$$renderer.push(`${escape_html(t.grupo_canonico)}</td>`);
				pop_element();
				$$renderer.push(`<td class="px-4 py-2.5 text-slate-600">`);
				push_element($$renderer, "td", 186, 9);
				$$renderer.push(`${escape_html(t.requiere_longitud ? "Obligatoria" : "Opcional")}</td>`);
				pop_element();
				$$renderer.push(`<td class="px-4 py-2.5 text-slate-600">`);
				push_element($$renderer, "td", 189, 9);
				$$renderer.push(`${escape_html(t.notas_lectura)}</td>`);
				pop_element();
				$$renderer.push(`</tr>`);
				pop_element();
			}
			$$renderer.push(`<!--]--></tbody>`);
			pop_element();
			$$renderer.push(`</table>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">`);
			push_element($$renderer, "div", 196, 4);
			$$renderer.push(`<div class="border-b border-slate-200 px-4 py-3">`);
			push_element($$renderer, "div", 197, 5);
			$$renderer.push(`<h3 class="text-sm font-semibold text-slate-900">`);
			push_element($$renderer, "h3", 198, 6);
			$$renderer.push(`Reglas de Parseo (${escape_html(configSgbd.sgbd)})</h3>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <table class="w-full border-collapse text-left text-xs">`);
			push_element($$renderer, "table", 202, 5);
			$$renderer.push(`<thead>`);
			push_element($$renderer, "thead", 203, 6);
			$$renderer.push(`<tr class="border-b border-slate-200 bg-slate-50 text-slate-500">`);
			push_element($$renderer, "tr", 204, 7);
			$$renderer.push(`<th class="px-4 py-2.5 font-medium">`);
			push_element($$renderer, "th", 205, 8);
			$$renderer.push(`ID</th>`);
			pop_element();
			$$renderer.push(`<th class="px-4 py-2.5 font-medium">`);
			push_element($$renderer, "th", 206, 8);
			$$renderer.push(`Fase</th>`);
			pop_element();
			$$renderer.push(`<th class="px-4 py-2.5 font-medium">`);
			push_element($$renderer, "th", 207, 8);
			$$renderer.push(`Regla y mensaje</th>`);
			pop_element();
			$$renderer.push(`</tr>`);
			pop_element();
			$$renderer.push(`</thead>`);
			pop_element();
			$$renderer.push(`<tbody class="divide-y divide-slate-100">`);
			push_element($$renderer, "tbody", 210, 6);
			$$renderer.push(`<!--[-->`);
			const each_array_4 = ensure_array_like(configSgbd.reglas_parseo);
			for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
				let rp = each_array_4[$$index_4];
				$$renderer.push(`<tr>`);
				push_element($$renderer, "tr", 212, 8);
				$$renderer.push(`<td class="px-4 py-2.5 align-top font-mono font-semibold text-slate-900">`);
				push_element($$renderer, "td", 213, 9);
				$$renderer.push(`${escape_html(rp.id_regla_parseo)}</td>`);
				pop_element();
				$$renderer.push(`<td class="px-4 py-2.5 align-top font-mono text-slate-600">`);
				push_element($$renderer, "td", 216, 9);
				$$renderer.push(`${escape_html(rp.fase_lectura)}</td>`);
				pop_element();
				$$renderer.push(`<td class="px-4 py-2.5 align-top">`);
				push_element($$renderer, "td", 219, 9);
				$$renderer.push(`<p class="font-medium text-slate-800">`);
				push_element($$renderer, "p", 220, 10);
				$$renderer.push(`${escape_html(rp.patron_o_regla)}</p>`);
				pop_element();
				$$renderer.push(` <p class="mt-0.5 text-slate-500">`);
				push_element($$renderer, "p", 221, 10);
				$$renderer.push(`${escape_html(rp.mensaje_error)}</p>`);
				pop_element();
				$$renderer.push(`</td>`);
				pop_element();
				$$renderer.push(`</tr>`);
				pop_element();
			}
			$$renderer.push(`<!--]--></tbody>`);
			pop_element();
			$$renderer.push(`</table>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></section>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
	}, KnowledgeBaseView);
}
KnowledgeBaseView.render = function() {
	throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
// src/lib/components/SchemaFormBuilder.svelte
SchemaFormBuilder[FILENAME] = "src/lib/components/SchemaFormBuilder.svelte";
function SchemaFormBuilder($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { sgbd, tablas = void 0, dependencias = void 0, tiposValidos, onExportToDdl } = $$props;
		let depTabla = "";
		let depDeterminantes = "";
		let depDependientes = "";
		function updateFkField(tableIndex, attrIndex, field, value) {
			const attr = tablas[tableIndex]?.atributos[attrIndex];
			if (!attr?.fk) return;
			if (field === "cardinalidad") attr.fk.cardinalidad = value;
			else attr.fk[field] = value;
		}
		function onTipoChange(tableIndex, attrIndex, nuevoTipo) {
			const attr = tablas[tableIndex]?.atributos[attrIndex];
			if (!attr) return;
			attr.tipo_dato = nuevoTipo;
			const meta = tiposValidos.find((t) => t.tipo_declarado === nuevoTipo);
			if (meta?.requiere_longitud && !attr.longitud) attr.longitud = "100";
			else if (meta && !meta.requiere_longitud) attr.longitud = null;
		}
		$$renderer.push(`<div class="space-y-6">`);
		push_element($$renderer, "div", 186, 0);
		$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-3">`);
		push_element($$renderer, "div", 187, 1);
		$$renderer.push(`<div class="text-sm text-slate-600">`);
		push_element($$renderer, "div", 188, 2);
		$$renderer.push(`<span>`);
		push_element($$renderer, "span", 189, 3);
		$$renderer.push(`${escape_html(tablas.length)} ${escape_html(tablas.length === 1 ? "tabla" : "tablas")}</span>`);
		pop_element();
		$$renderer.push(` <span aria-hidden="true" class="mx-1.5 text-slate-300">`);
		push_element($$renderer, "span", 190, 3);
		$$renderer.push(`·</span>`);
		pop_element();
		$$renderer.push(` <span>`);
		push_element($$renderer, "span", 191, 3);
		$$renderer.push(`${escape_html(dependencias.length)}
				${escape_html(dependencias.length === 1 ? "dependencia funcional" : "dependencias funcionales")}</span>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <div class="flex items-center gap-2">`);
		push_element($$renderer, "div", 196, 2);
		$$renderer.push(`<button type="button"${attr("disabled", tablas.length === 0, true)} class="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium whitespace-nowrap text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">`);
		push_element($$renderer, "button", 197, 3);
		$$renderer.push(`Convertir a SQL DDL</button>`);
		pop_element();
		$$renderer.push(` <button type="button" class="shrink-0 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-white transition-colors hover:bg-slate-800">`);
		push_element($$renderer, "button", 205, 3);
		$$renderer.push(`+ Agregar tabla</button>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` `);
		if (tablas.length === 0) {
			$$renderer.push(`<!--[0--><div class="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">`);
			push_element($$renderer, "div", 216, 2);
			$$renderer.push(`<p class="text-sm font-medium text-slate-900">`);
			push_element($$renderer, "p", 217, 3);
			$$renderer.push(`No hay tablas capturadas en el formulario</p>`);
			pop_element();
			$$renderer.push(` <p class="mt-1 text-xs text-slate-500">`);
			push_element($$renderer, "p", 218, 3);
			$$renderer.push(`Agregue una tabla manualmente o cargue un script desde el editor SQL DDL.</p>`);
			pop_element();
			$$renderer.push(` <button type="button" class="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium whitespace-nowrap text-white hover:bg-slate-800">`);
			push_element($$renderer, "button", 221, 3);
			$$renderer.push(`Crear primera tabla</button>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
		} else {
			$$renderer.push(`<!--[-1--><div class="space-y-5">`);
			push_element($$renderer, "div", 230, 2);
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like(tablas);
			for (let tIdx = 0, $$length = each_array.length; tIdx < $$length; tIdx++) {
				let tabla = each_array[tIdx];
				$$renderer.push(`<div class="rounded-xl border border-slate-200 bg-white">`);
				push_element($$renderer, "div", 232, 4);
				$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">`);
				push_element($$renderer, "div", 233, 5);
				$$renderer.push(`<div class="flex min-w-0 flex-1 items-center gap-3">`);
				push_element($$renderer, "div", 236, 6);
				$$renderer.push(`<label class="text-xs font-medium whitespace-nowrap text-slate-500"${attr("for", `tabla-${tIdx}`)}>`);
				push_element($$renderer, "label", 237, 7);
				$$renderer.push(`Tabla</label>`);
				pop_element();
				$$renderer.push(` <input${attr("id", `tabla-${tIdx}`)} type="text"${attr("value", tabla.nombre_tabla)} placeholder="nombre_tabla" class="w-full max-w-xs rounded-lg border-slate-300 font-mono text-sm font-semibold text-slate-900 focus:border-blue-600 focus:ring-blue-600"/>`);
				push_element($$renderer, "input", 243, 7);
				pop_element();
				$$renderer.push(` <span class="text-xs whitespace-nowrap text-slate-500 tabular-nums">`);
				push_element($$renderer, "span", 250, 7);
				$$renderer.push(`${escape_html(tabla.atributos.length)}
								${escape_html(tabla.atributos.length === 1 ? "atributo" : "atributos")}</span>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <div class="flex items-center gap-2">`);
				push_element($$renderer, "div", 255, 6);
				$$renderer.push(`<button type="button" class="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-700 hover:bg-slate-100">`);
				push_element($$renderer, "button", 256, 7);
				$$renderer.push(`+ Atributo</button>`);
				pop_element();
				$$renderer.push(` <button type="button" class="shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-red-600 hover:bg-red-50">`);
				push_element($$renderer, "button", 263, 7);
				$$renderer.push(`Eliminar tabla</button>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <div class="overflow-x-auto">`);
				push_element($$renderer, "div", 273, 5);
				$$renderer.push(`<table class="w-full border-collapse text-left text-xs">`);
				push_element($$renderer, "table", 274, 6);
				$$renderer.push(`<thead>`);
				push_element($$renderer, "thead", 275, 7);
				$$renderer.push(`<tr class="border-b border-slate-200 bg-slate-50/70 text-slate-500">`);
				push_element($$renderer, "tr", 276, 8);
				$$renderer.push(`<th class="px-3 py-2.5 font-medium">`);
				push_element($$renderer, "th", 277, 9);
				$$renderer.push(`Atributo</th>`);
				pop_element();
				$$renderer.push(`<th class="px-3 py-2.5 font-medium">`);
				push_element($$renderer, "th", 278, 9);
				$$renderer.push(`Tipo (${escape_html(sgbd)})</th>`);
				pop_element();
				$$renderer.push(`<th class="w-20 px-3 py-2.5 font-medium">`);
				push_element($$renderer, "th", 279, 9);
				$$renderer.push(`Long.</th>`);
				pop_element();
				$$renderer.push(`<th class="w-12 px-3 py-2.5 text-center font-medium">`);
				push_element($$renderer, "th", 280, 9);
				$$renderer.push(`PK</th>`);
				pop_element();
				$$renderer.push(`<th class="w-16 px-3 py-2.5 text-center font-medium">`);
				push_element($$renderer, "th", 281, 9);
				$$renderer.push(`NOT NULL</th>`);
				pop_element();
				$$renderer.push(`<th class="w-14 px-3 py-2.5 text-center font-medium">`);
				push_element($$renderer, "th", 282, 9);
				$$renderer.push(`UNIQUE</th>`);
				pop_element();
				$$renderer.push(`<th class="px-3 py-2.5 font-medium">`);
				push_element($$renderer, "th", 283, 9);
				$$renderer.push(`Clave Foránea (FK)</th>`);
				pop_element();
				$$renderer.push(`<th class="w-16 px-3 py-2.5 text-right font-medium">`);
				push_element($$renderer, "th", 284, 9);
				$$renderer.push(`Acción</th>`);
				pop_element();
				$$renderer.push(`</tr>`);
				pop_element();
				$$renderer.push(`</thead>`);
				pop_element();
				$$renderer.push(`<tbody class="divide-y divide-slate-100">`);
				push_element($$renderer, "tbody", 287, 7);
				$$renderer.push(`<!--[-->`);
				const each_array_1 = ensure_array_like(tabla.atributos);
				for (let aIdx = 0, $$length = each_array_1.length; aIdx < $$length; aIdx++) {
					let attr$1 = each_array_1[aIdx];
					$$renderer.push(`<tr class="hover:bg-slate-50/60">`);
					push_element($$renderer, "tr", 289, 9);
					$$renderer.push(`<td class="px-3 py-2 align-top">`);
					push_element($$renderer, "td", 290, 10);
					$$renderer.push(`<input type="text"${attr("value", attr$1.nombre)} aria-label="Nombre del atributo" class="w-full min-w-[130px] rounded-md border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"/>`);
					push_element($$renderer, "input", 291, 11);
					pop_element();
					$$renderer.push(`</td>`);
					pop_element();
					$$renderer.push(`<td class="px-3 py-2 align-top">`);
					push_element($$renderer, "td", 298, 10);
					$$renderer.select({
						value: attr$1.tipo_dato,
						onchange: (e) => onTipoChange(tIdx, aIdx, e.currentTarget.value),
						"aria-label": "Tipo de dato",
						class: "w-full min-w-[110px] rounded-md border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
					}, ($$renderer) => {
						$$renderer.push(`<!--[-->`);
						const each_array_2 = ensure_array_like(tiposValidos);
						for (let $$index = 0, $$length = each_array_2.length; $$index < $$length; $$index++) {
							let tipo = each_array_2[$$index];
							$$renderer.option({ value: tipo.tipo_declarado }, ($$renderer) => {
								push_element($$renderer, "option", 306, 13);
								$$renderer.push(`${escape_html(tipo.tipo_declarado)}`);
								pop_element();
							});
						}
						$$renderer.push(`<!--]-->`);
						if (!tiposValidos.some((t) => t.tipo_declarado === attr$1.tipo_dato)) {
							$$renderer.push("<!--[0-->");
							$$renderer.option({ value: attr$1.tipo_dato }, ($$renderer) => {
								push_element($$renderer, "option", 309, 13);
								$$renderer.push(`${escape_html(attr$1.tipo_dato)}`);
								pop_element();
							});
						} else $$renderer.push("<!--[-1-->");
						$$renderer.push(`<!--]-->`);
					});
					$$renderer.push(`</td>`);
					pop_element();
					$$renderer.push(`<td class="px-3 py-2 align-top">`);
					push_element($$renderer, "td", 313, 10);
					$$renderer.push(`<input type="text"${attr("value", attr$1.longitud)} placeholder="—" aria-label="Longitud" class="w-16 rounded-md border-slate-300 font-mono text-xs text-slate-900 tabular-nums focus:border-blue-600 focus:ring-blue-600"/>`);
					push_element($$renderer, "input", 314, 11);
					pop_element();
					$$renderer.push(`</td>`);
					pop_element();
					$$renderer.push(`<td class="px-3 py-2.5 text-center align-top">`);
					push_element($$renderer, "td", 322, 10);
					$$renderer.push(`<input type="checkbox"${attr("checked", attr$1.es_pk, true)} aria-label="Es clave primaria" class="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"/>`);
					push_element($$renderer, "input", 323, 11);
					pop_element();
					$$renderer.push(`</td>`);
					pop_element();
					$$renderer.push(`<td class="px-3 py-2.5 text-center align-top">`);
					push_element($$renderer, "td", 333, 10);
					$$renderer.push(`<input type="checkbox"${attr("checked", attr$1.not_null, true)} aria-label="No nulo" class="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"/>`);
					push_element($$renderer, "input", 334, 11);
					pop_element();
					$$renderer.push(`</td>`);
					pop_element();
					$$renderer.push(`<td class="px-3 py-2.5 text-center align-top">`);
					push_element($$renderer, "td", 341, 10);
					$$renderer.push(`<input type="checkbox"${attr("checked", attr$1.es_unique, true)} aria-label="Único" class="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"/>`);
					push_element($$renderer, "input", 342, 11);
					pop_element();
					$$renderer.push(`</td>`);
					pop_element();
					$$renderer.push(`<td class="px-3 py-2 align-top">`);
					push_element($$renderer, "td", 349, 10);
					if (attr$1.fk) {
						$$renderer.push(`<!--[0--><div class="flex flex-wrap items-center gap-1.5">`);
						push_element($$renderer, "div", 351, 12);
						$$renderer.push(`<input type="text"${attr("value", attr$1.fk.tabla_referenciada)} placeholder="tabla_ref" aria-label="Tabla referenciada" class="w-24 rounded-md border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"/>`);
						push_element($$renderer, "input", 352, 13);
						pop_element();
						$$renderer.push(` <span class="text-slate-400">`);
						push_element($$renderer, "span", 366, 13);
						$$renderer.push(`.</span>`);
						pop_element();
						$$renderer.push(` <input type="text"${attr("value", attr$1.fk.columna_referenciada)} placeholder="col_ref" aria-label="Columna referenciada" class="w-24 rounded-md border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"/>`);
						push_element($$renderer, "input", 367, 13);
						pop_element();
						$$renderer.push(` `);
						$$renderer.select({
							value: attr$1.fk.cardinalidad,
							onchange: (e) => updateFkField(tIdx, aIdx, "cardinalidad", e.currentTarget.value),
							"aria-label": "Cardinalidad",
							class: "rounded-md border-slate-300 text-xs text-slate-700 focus:border-blue-600 focus:ring-blue-600"
						}, ($$renderer) => {
							$$renderer.option({ value: "1:1" }, ($$renderer) => {
								push_element($$renderer, "option", 388, 14);
								$$renderer.push(`1:1`);
								pop_element();
							});
							$$renderer.option({ value: "1:N" }, ($$renderer) => {
								push_element($$renderer, "option", 389, 14);
								$$renderer.push(`1:N`);
								pop_element();
							});
							$$renderer.option({ value: "N:M" }, ($$renderer) => {
								push_element($$renderer, "option", 390, 14);
								$$renderer.push(`N:M`);
								pop_element();
							});
						});
						$$renderer.push(` <button type="button" class="px-1.5 py-1 text-xs text-slate-500 hover:text-red-600">`);
						push_element($$renderer, "button", 392, 13);
						$$renderer.push(`Quitar</button>`);
						pop_element();
						$$renderer.push(`</div>`);
						pop_element();
					} else {
						$$renderer.push(`<!--[-1--><button type="button" class="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-slate-600 hover:bg-slate-100">`);
						push_element($$renderer, "button", 401, 12);
						$$renderer.push(`+ Referencia FK</button>`);
						pop_element();
					}
					$$renderer.push(`<!--]--></td>`);
					pop_element();
					$$renderer.push(`<td class="px-3 py-2 text-right align-top">`);
					push_element($$renderer, "td", 410, 10);
					$$renderer.push(`<button type="button"${attr("disabled", tabla.atributos.length <= 1, true)} class="rounded px-2 py-1 text-xs text-slate-500 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40">`);
					push_element($$renderer, "button", 411, 11);
					$$renderer.push(`Quitar</button>`);
					pop_element();
					$$renderer.push(`</td>`);
					pop_element();
					$$renderer.push(`</tr>`);
					pop_element();
				}
				$$renderer.push(`<!--]--></tbody>`);
				pop_element();
				$$renderer.push(`</table>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
			}
			$$renderer.push(`<!--]--></div>`);
			pop_element();
		}
		$$renderer.push(`<!--]--> <div class="rounded-xl border border-slate-200 bg-white p-4">`);
		push_element($$renderer, "div", 431, 1);
		$$renderer.push(`<div class="mb-3">`);
		push_element($$renderer, "div", 432, 2);
		$$renderer.push(`<h3 class="text-sm font-semibold text-slate-900">`);
		push_element($$renderer, "h3", 433, 3);
		$$renderer.push(`Dependencias Funcionales Declaradas (Evaluación 2FN y 3FN)</h3>`);
		pop_element();
		$$renderer.push(` <p class="mt-0.5 text-xs text-slate-500">`);
		push_element($$renderer, "p", 436, 3);
		$$renderer.push(`La documentación señala que las dependencias de 2FN y 3FN no siempre se deducen del SQL DDL;
				declárelas aquí para activar las reglas R-03 y R-04.</p>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-12">`);
		push_element($$renderer, "div", 442, 2);
		$$renderer.push(`<div class="sm:col-span-3">`);
		push_element($$renderer, "div", 443, 3);
		$$renderer.push(`<label class="mb-1 block text-xs font-medium text-slate-600" for="dep-tabla">`);
		push_element($$renderer, "label", 444, 4);
		$$renderer.push(`Tabla</label>`);
		pop_element();
		$$renderer.push(` `);
		$$renderer.select({
			id: "dep-tabla",
			value: depTabla || tablas[0]?.nombre_tabla || "",
			onchange: (e) => depTabla = e.currentTarget.value,
			class: "w-full rounded-lg border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
		}, ($$renderer) => {
			$$renderer.push(`<!--[-->`);
			const each_array_3 = ensure_array_like(tablas);
			for (let idx = 0, $$length = each_array_3.length; idx < $$length; idx++) {
				let tabla = each_array_3[idx];
				$$renderer.option({ value: tabla.nombre_tabla }, ($$renderer) => {
					push_element($$renderer, "option", 452, 6);
					$$renderer.push(`${escape_html(tabla.nombre_tabla)}`);
					pop_element();
				});
			}
			$$renderer.push(`<!--]-->`);
		});
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <div class="sm:col-span-4">`);
		push_element($$renderer, "div", 456, 3);
		$$renderer.push(`<label class="mb-1 block text-xs font-medium text-slate-600" for="dep-det">`);
		push_element($$renderer, "label", 457, 4);
		$$renderer.push(`Determinantes (ej. id_alumno)</label>`);
		pop_element();
		$$renderer.push(` <input id="dep-det" type="text"${attr("value", depDeterminantes)} placeholder="col1, col2" class="w-full rounded-lg border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"/>`);
		push_element($$renderer, "input", 460, 4);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <div class="sm:col-span-3">`);
		push_element($$renderer, "div", 468, 3);
		$$renderer.push(`<label class="mb-1 block text-xs font-medium text-slate-600" for="dep-res">`);
		push_element($$renderer, "label", 469, 4);
		$$renderer.push(`Dependientes (ej. nombre_alumno)</label>`);
		pop_element();
		$$renderer.push(` <input id="dep-res" type="text"${attr("value", depDependientes)} placeholder="col_dep" class="w-full rounded-lg border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"/>`);
		push_element($$renderer, "input", 472, 4);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` <div class="flex items-end sm:col-span-2">`);
		push_element($$renderer, "div", 480, 3);
		$$renderer.push(`<button type="button" class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium whitespace-nowrap text-slate-800 hover:bg-slate-100">`);
		push_element($$renderer, "button", 481, 4);
		$$renderer.push(`+ Agregar</button>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		$$renderer.push(` `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (dependencias.length > 0) {
			$$renderer.push(`<!--[0--><div class="mt-3 divide-y divide-slate-100 rounded-lg border border-slate-200">`);
			push_element($$renderer, "div", 496, 3);
			$$renderer.push(`<!--[-->`);
			const each_array_4 = ensure_array_like(dependencias);
			for (let idx = 0, $$length = each_array_4.length; idx < $$length; idx++) {
				let dep = each_array_4[idx];
				$$renderer.push(`<div class="flex items-center justify-between gap-3 px-3 py-2 text-xs">`);
				push_element($$renderer, "div", 498, 5);
				$$renderer.push(`<div class="font-mono text-slate-800">`);
				push_element($$renderer, "div", 499, 6);
				$$renderer.push(`<span class="font-semibold">`);
				push_element($$renderer, "span", 500, 7);
				$$renderer.push(`${escape_html(dep.tabla)}</span>`);
				pop_element();
				$$renderer.push(`: <span>`);
				push_element($$renderer, "span", 501, 7);
				$$renderer.push(`(${escape_html(dep.determinantes.join(", "))})</span>`);
				pop_element();
				$$renderer.push(` <span class="mx-1.5 text-slate-400">`);
				push_element($$renderer, "span", 502, 7);
				$$renderer.push(`→</span>`);
				pop_element();
				$$renderer.push(` <span>`);
				push_element($$renderer, "span", 503, 7);
				$$renderer.push(`(${escape_html(dep.dependientes.join(", "))})</span>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <button type="button" class="text-xs text-slate-500 hover:text-red-600">`);
				push_element($$renderer, "button", 505, 6);
				$$renderer.push(`Eliminar</button>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
			}
			$$renderer.push(`<!--]--></div>`);
			pop_element();
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
		pop_element();
		$$renderer.push(`</div>`);
		pop_element();
		bind_props($$props, {
			tablas,
			dependencias
		});
	}, SchemaFormBuilder);
}
SchemaFormBuilder.render = function() {
	throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
// src/lib/data/presets.ts
var SCHEMA_PRESETS = [
	{
		id: "ejemplo-oficial",
		titulo: "Ejemplo mixto (Contrato oficial)",
		descripcion: "Incluye falta de clave primaria en pedidos (omitiendo 1FN-3FN), FK con tipo incompatible, falta de NOT NULL y columna genérica.",
		sgbd: "PostgreSQL",
		modo_captura: "script",
		script_ddl: `CREATE TABLE clientes (
  id_cliente INT PRIMARY KEY,
  nombre VARCHAR(100)
);

CREATE TABLE pedidos (
  cliente_id VARCHAR(20),
  tel1 VARCHAR(15),
  tel2 VARCHAR(15),
  dato VARCHAR(50),
  FOREIGN KEY (cliente_id) REFERENCES clientes(id_cliente)
);`,
		tablas: [],
		dependencias_declaradas: []
	},
	{
		id: "esquema-limpio",
		titulo: "Esquema normalizado (Sin errores)",
		descripcion: "Tablas con clave primaria, tipos compatibles (SERIAL vs INTEGER), restricciones NOT NULL y nomenclatura clara.",
		sgbd: "PostgreSQL",
		modo_captura: "script",
		script_ddl: `CREATE TABLE categorias (
  id_categoria SERIAL PRIMARY KEY,
  nombre_categoria VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE productos (
  id_producto SERIAL PRIMARY KEY,
  categoria_id INTEGER NOT NULL,
  codigo_sku VARCHAR(40) NOT NULL UNIQUE,
  nombre VARCHAR(120) NOT NULL,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id_categoria)
);`,
		tablas: [],
		dependencias_declaradas: []
	},
	{
		id: "violacion-2fn",
		titulo: "Violación 2FN (Formulario + Dependencias)",
		descripcion: "PK compuesta (id_alumno, id_materia) donde nombre_alumno depende parcialmente solo de id_alumno.",
		sgbd: "MySQL",
		modo_captura: "formulario",
		script_ddl: "",
		tablas: [{
			nombre_tabla: "alumnos",
			atributos: [{
				nombre: "id_alumno",
				tipo_dato: "INT",
				longitud: null,
				es_pk: true,
				not_null: true,
				es_unique: false,
				fk: null
			}, {
				nombre: "correo",
				tipo_dato: "VARCHAR",
				longitud: "120",
				es_pk: false,
				not_null: true,
				es_unique: true,
				fk: null
			}]
		}, {
			nombre_tabla: "inscripciones",
			atributos: [
				{
					nombre: "id_alumno",
					tipo_dato: "INT",
					longitud: null,
					es_pk: true,
					not_null: true,
					es_unique: false,
					fk: {
						tabla_referenciada: "alumnos",
						columna_referenciada: "id_alumno",
						cardinalidad: "1:N"
					}
				},
				{
					nombre: "id_materia",
					tipo_dato: "INT",
					longitud: null,
					es_pk: true,
					not_null: true,
					es_unique: false,
					fk: null
				},
				{
					nombre: "nombre_alumno",
					tipo_dato: "VARCHAR",
					longitud: "100",
					es_pk: false,
					not_null: true,
					es_unique: false,
					fk: null
				}
			]
		}],
		dependencias_declaradas: [{
			tabla: "inscripciones",
			determinantes: ["id_alumno"],
			dependientes: ["nombre_alumno"]
		}]
	},
	{
		id: "violacion-3fn",
		titulo: "Violación 3FN (Dependencia transitiva)",
		descripcion: "Tabla empleados donde codigo_postal (no clave) determina transitivamente a ciudad y estado_entidad.",
		sgbd: "PostgreSQL",
		modo_captura: "formulario",
		script_ddl: "",
		tablas: [{
			nombre_tabla: "empleados",
			atributos: [
				{
					nombre: "id_empleado",
					tipo_dato: "SERIAL",
					longitud: null,
					es_pk: true,
					not_null: true,
					es_unique: false,
					fk: null
				},
				{
					nombre: "nombre",
					tipo_dato: "VARCHAR",
					longitud: "120",
					es_pk: false,
					not_null: true,
					es_unique: false,
					fk: null
				},
				{
					nombre: "codigo_postal",
					tipo_dato: "VARCHAR",
					longitud: "10",
					es_pk: false,
					not_null: true,
					es_unique: false,
					fk: null
				},
				{
					nombre: "ciudad",
					tipo_dato: "VARCHAR",
					longitud: "80",
					es_pk: false,
					not_null: true,
					es_unique: false,
					fk: null
				}
			]
		}],
		dependencias_declaradas: [{
			tabla: "empleados",
			determinantes: ["codigo_postal"],
			dependientes: ["ciudad"]
		}]
	},
	{
		id: "fk-huerfana-1fn",
		titulo: "FK huérfana y grupos repetitivos (1FN)",
		descripcion: "Tabla pacientes con columnas repetitivas tel1/tel2 y clave foránea apuntando a tabla aseguradoras inexistente.",
		sgbd: "MySQL",
		modo_captura: "script",
		script_ddl: `CREATE TABLE pacientes (
  id_paciente INT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  tel1 VARCHAR(15),
  tel2 VARCHAR(15),
  aseguradora_id INT NOT NULL,
  FOREIGN KEY (aseguradora_id) REFERENCES aseguradoras(id_aseguradora)
);`,
		tablas: [],
		dependencias_declaradas: []
	},
	{
		id: "error-sintaxis",
		titulo: "Error de sintaxis DDL (RP-02)",
		descripcion: "Demuestra la detección estricta de sintaxis con número de línea, columna y token inesperado.",
		sgbd: "PostgreSQL",
		modo_captura: "script",
		script_ddl: `CREATE TABEL prueba (
  id_prueba INT PRIMARY KEY,
  descripcion VARCHAR(100)
);`,
		tablas: [],
		dependencias_declaradas: []
	}
];
function tablasToDdl(tablas, sgbd) {
	return tablas.map((tabla) => {
		const pkCols = tabla.atributos.filter((a) => a.es_pk).map((a) => a.nombre);
		const useTablePk = pkCols.length > 1;
		const lines = [];
		for (const attr of tabla.atributos) {
			const typeExpr = attr.longitud && attr.longitud.trim() ? `${attr.tipo_dato}(${attr.longitud.trim()})` : attr.tipo_dato;
			const parts = [`  ${attr.nombre} ${typeExpr}`];
			if (attr.es_pk && !useTablePk) parts.push("PRIMARY KEY");
			else if (attr.not_null) parts.push("NOT NULL");
			if (attr.es_unique && !attr.es_pk) parts.push("UNIQUE");
			lines.push(parts.join(" "));
		}
		if (useTablePk) lines.push(`  PRIMARY KEY (${pkCols.join(", ")})`);
		for (const attr of tabla.atributos) if (attr.fk) lines.push(`  FOREIGN KEY (${attr.nombre}) REFERENCES ${attr.fk.tabla_referenciada}(${attr.fk.columna_referenciada})`);
		return `${sgbd === "MySQL" ? `CREATE TABLE \`${tabla.nombre_tabla}\` (` : `CREATE TABLE ${tabla.nombre_tabla} (`}\n${lines.join(",\n")}\n);`;
	}).join("\n\n");
}
// src/routes/+page.svelte
_page[FILENAME] = "src/routes/+page.svelte";
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const DEFAULT_PRESET = SCHEMA_PRESETS[0];
		let activePage = "auditoria";
		let sgbd = DEFAULT_PRESET.sgbd;
		let modoCaptura = DEFAULT_PRESET.modo_captura;
		let scriptDdl = DEFAULT_PRESET.script_ddl;
		let tablasForm = [];
		let dependencias = [];
		let isEvaluating = false;
		let resultado = null;
		let apiError = null;
		let reglas = [];
		let patrones = [];
		let dialectConfig = null;
		const lineCount = derived(() => Math.max(1, scriptDdl.split("\n").length));
		const errorLine = derived(() => apiError?.code === "DDL_SYNTAX_ERROR" ? apiError.details?.linea ?? null : null);
		async function loadKnowledgeConfig(targetSgbd) {
			try {
				const res = await fetch(`/api/v1/config/${targetSgbd}`);
				if (res.ok) dialectConfig = await res.json();
			} catch {}
		}
		async function runAudit() {
			activePage = "auditoria";
			isEvaluating = true;
			apiError = null;
			try {
				const res = await fetch("/api/v1/evaluate", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify(modoCaptura === "script" ? {
						sgbd,
						modo_captura: "script",
						script_ddl: scriptDdl,
						tablas: null,
						dependencias_declaradas: dependencias
					} : {
						sgbd,
						modo_captura: "formulario",
						script_ddl: null,
						tablas: tablasForm,
						dependencias_declaradas: dependencias
					})
				});
				const data = await res.json();
				if (!res.ok) {
					resultado = null;
					apiError = data.error ?? {
						code: "VALIDATION_ERROR",
						message: "No se pudo procesar el esquema."
					};
				} else {
					resultado = data;
					apiError = null;
				}
			} catch {
				resultado = null;
				apiError = {
					code: "KNOWLEDGE_BASE_UNAVAILABLE",
					message: "No se pudo conectar con el motor de inferencia."
				};
			} finally {
				isEvaluating = false;
			}
		}
		function exportFormToDdl() {
			scriptDdl = tablasToDdl(tablasForm, sgbd);
			modoCaptura = "script";
		}
		function handleSgbdChange(nuevo) {
			sgbd = nuevo;
			loadKnowledgeConfig(nuevo);
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<div class="flex min-h-screen flex-col">`);
			push_element($$renderer, "div", 193, 0);
			$$renderer.push(`<header class="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs">`);
			push_element($$renderer, "header", 195, 1);
			$$renderer.push(`<div class="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">`);
			push_element($$renderer, "div", 196, 2);
			$$renderer.push(`<a${attr("href", resolve("/"))} class="shrink-0 font-display text-lg font-bold tracking-tight whitespace-nowrap text-slate-900">`);
			push_element($$renderer, "a", 198, 3);
			$$renderer.push(`DB Expert</a>`);
			pop_element();
			$$renderer.push(` <nav aria-label="Navegación principal" class="hidden items-center gap-6 text-sm font-medium md:flex">`);
			push_element($$renderer, "nav", 206, 3);
			$$renderer.push(`<button type="button"${attr_class(`shrink-0 py-1 whitespace-nowrap transition-colors ${activePage === "auditoria" ? "text-blue-700 underline decoration-2 underline-offset-8" : "text-slate-600 hover:text-slate-900"}`)}>`);
			push_element($$renderer, "button", 210, 4);
			$$renderer.push(`Auditoría</button>`);
			pop_element();
			$$renderer.push(` <button type="button"${attr_class(`shrink-0 py-1 whitespace-nowrap transition-colors ${activePage === "conocimiento" ? "text-blue-700 underline decoration-2 underline-offset-8" : "text-slate-600 hover:text-slate-900"}`)}>`);
			push_element($$renderer, "button", 221, 4);
			$$renderer.push(`Base de Conocimiento</button>`);
			pop_element();
			$$renderer.push(` <button type="button"${attr_class(`shrink-0 py-1 whitespace-nowrap transition-colors ${activePage === "ejemplos" ? "text-blue-700 underline decoration-2 underline-offset-8" : "text-slate-600 hover:text-slate-900"}`)}>`);
			push_element($$renderer, "button", 232, 4);
			$$renderer.push(`Casos de Prueba</button>`);
			pop_element();
			$$renderer.push(` <button type="button"${attr_class(`shrink-0 py-1 whitespace-nowrap transition-colors ${activePage === "api" ? "text-blue-700 underline decoration-2 underline-offset-8" : "text-slate-600 hover:text-slate-900"}`)}>`);
			push_element($$renderer, "button", 243, 4);
			$$renderer.push(`API REST</button>`);
			pop_element();
			$$renderer.push(`</nav>`);
			pop_element();
			$$renderer.push(` <div class="flex shrink-0 items-center">`);
			push_element($$renderer, "div", 257, 3);
			$$renderer.push(`<button type="button"${attr("disabled", isEvaluating, true)} class="shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-60">`);
			push_element($$renderer, "button", 258, 4);
			$$renderer.push(`${escape_html(isEvaluating ? "Evaluando..." : "Ejecutar Auditoría")}</button>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(` <div class="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden">`);
			push_element($$renderer, "div", 270, 2);
			$$renderer.push(`<!--[-->`);
			const each_array = ensure_array_like([
				{
					id: "auditoria",
					label: "Auditoría"
				},
				{
					id: "conocimiento",
					label: "Base de Conocimiento"
				},
				{
					id: "ejemplos",
					label: "Casos de Prueba"
				},
				{
					id: "api",
					label: "API REST"
				}
			]);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let navItem = each_array[$$index];
				$$renderer.push(`<button type="button"${attr_class(`shrink-0 text-xs font-medium whitespace-nowrap ${activePage === navItem.id ? "font-semibold text-blue-700" : "text-slate-600"}`)}>`);
				push_element($$renderer, "button", 274, 4);
				$$renderer.push(`${escape_html(navItem.label)}</button>`);
				pop_element();
			}
			$$renderer.push(`<!--]--></div>`);
			pop_element();
			$$renderer.push(`</header>`);
			pop_element();
			$$renderer.push(` <main class="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6">`);
			push_element($$renderer, "main", 287, 1);
			if (activePage === "auditoria") {
				$$renderer.push(`<!--[0--><div class="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">`);
				push_element($$renderer, "div", 290, 3);
				$$renderer.push(`<div>`);
				push_element($$renderer, "div", 293, 4);
				$$renderer.push(`<h1 class="text-2xl font-bold tracking-tight text-slate-900">`);
				push_element($$renderer, "h1", 294, 5);
				$$renderer.push(`Auditoría Estática de Esquemas Relacionales</h1>`);
				pop_element();
				$$renderer.push(` <p class="mt-1 text-sm text-slate-600">`);
				push_element($$renderer, "p", 297, 5);
				$$renderer.push(`Motor determinista con 8 reglas SI–ENTONCES y encadenamiento hacia adelante para MySQL y
						PostgreSQL.</p>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <div class="flex flex-wrap items-center gap-3">`);
				push_element($$renderer, "div", 303, 4);
				$$renderer.push(`<div class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1" role="group" aria-label="Selector de SGBD">`);
				push_element($$renderer, "div", 305, 5);
				$$renderer.push(`<!--[-->`);
				const each_array_1 = ensure_array_like(["PostgreSQL", "MySQL"]);
				for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
					let opt = each_array_1[$$index_1];
					$$renderer.push(`<button type="button"${attr_class(`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${sgbd === opt ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`)}>`);
					push_element($$renderer, "button", 311, 7);
					$$renderer.push(`${escape_html(opt)}</button>`);
					pop_element();
				}
				$$renderer.push(`<!--]--></div>`);
				pop_element();
				$$renderer.push(` <div class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1" role="group" aria-label="Modo de captura">`);
				push_element($$renderer, "div", 326, 5);
				$$renderer.push(`<button type="button"${attr_class(`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${modoCaptura === "script" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`)}>`);
				push_element($$renderer, "button", 331, 6);
				$$renderer.push(`Script SQL DDL</button>`);
				pop_element();
				$$renderer.push(` <button type="button"${attr_class(`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${modoCaptura === "formulario" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`)}>`);
				push_element($$renderer, "button", 342, 6);
				$$renderer.push(`Formulario Estructural</button>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <div class="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">`);
				push_element($$renderer, "div", 358, 3);
				$$renderer.push(`<section class="space-y-4 xl:col-span-6">`);
				push_element($$renderer, "section", 360, 4);
				$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-2">`);
				push_element($$renderer, "div", 361, 5);
				$$renderer.push(`<div>`);
				push_element($$renderer, "div", 362, 6);
				$$renderer.push(`<h2 class="text-base font-semibold text-slate-900">`);
				push_element($$renderer, "h2", 363, 7);
				$$renderer.push(`1. Captura del Esquema (${escape_html(modoCaptura === "script" ? "SQL DDL" : "Formulario")})</h2>`);
				pop_element();
				$$renderer.push(` <p class="text-xs text-slate-500">`);
				push_element($$renderer, "p", 366, 7);
				$$renderer.push(`<span>`);
				push_element($$renderer, "span", 367, 8);
				$$renderer.push(`Dialecto ${escape_html(sgbd)}</span>`);
				pop_element();
				$$renderer.push(` <span aria-hidden="true" class="mx-1.5">`);
				push_element($$renderer, "span", 368, 8);
				$$renderer.push(`·</span>`);
				pop_element();
				$$renderer.push(` <span>`);
				push_element($$renderer, "span", 369, 8);
				$$renderer.push(`Solo sentencias CREATE TABLE</span>`);
				pop_element();
				$$renderer.push(`</p>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <div class="flex items-center gap-2">`);
				push_element($$renderer, "div", 373, 6);
				$$renderer.push(`<select aria-label="Cargar ejemplo rápido" class="rounded-lg border-slate-300 bg-white text-xs text-slate-700 focus:border-blue-600 focus:ring-blue-600">`);
				push_element($$renderer, "select", 374, 7);
				$$renderer.option({ value: "" }, ($$renderer) => {
					push_element($$renderer, "option", 382, 8);
					$$renderer.push(`Cargar caso de prueba...`);
					pop_element();
				});
				$$renderer.push(`<!--[-->`);
				const each_array_2 = ensure_array_like(SCHEMA_PRESETS);
				for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
					let preset = each_array_2[$$index_2];
					$$renderer.option({ value: preset.id }, ($$renderer) => {
						push_element($$renderer, "option", 384, 9);
						$$renderer.push(`${escape_html(preset.titulo)}`);
						pop_element();
					});
				}
				$$renderer.push(`<!--]--></select>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` `);
				if (modoCaptura === "script") {
					$$renderer.push(`<!--[0--><div class="overflow-hidden rounded-xl border border-slate-200 bg-white">`);
					push_element($$renderer, "div", 391, 6);
					$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">`);
					push_element($$renderer, "div", 392, 7);
					$$renderer.push(`<span class="font-mono text-xs text-slate-600 tabular-nums">`);
					push_element($$renderer, "span", 395, 8);
					$$renderer.push(`esquema_${escape_html(sgbd.toLowerCase())}.sql · ${escape_html(lineCount())} líneas</span>`);
					pop_element();
					$$renderer.push(` <div class="flex items-center gap-2">`);
					push_element($$renderer, "div", 398, 8);
					$$renderer.push(`<button type="button"${attr("disabled", !scriptDdl.trim(), true)} class="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium whitespace-nowrap text-slate-700 hover:bg-slate-50 disabled:opacity-50">`);
					push_element($$renderer, "button", 399, 9);
					$$renderer.push(`${escape_html("Extraer a Formulario")}</button>`);
					pop_element();
					$$renderer.push(` <button type="button" class="rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap text-slate-500 hover:bg-slate-200/60 hover:text-slate-800">`);
					push_element($$renderer, "button", 407, 9);
					$$renderer.push(`Limpiar</button>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(` <div class="flex bg-slate-950 font-mono text-xs leading-6 text-slate-100">`);
					push_element($$renderer, "div", 421, 7);
					$$renderer.push(`<div aria-hidden="true" class="border-r border-slate-800 bg-slate-900/80 px-3 py-3 text-right text-slate-500 tabular-nums select-none">`);
					push_element($$renderer, "div", 422, 8);
					$$renderer.push(`<!--[-->`);
					const each_array_3 = ensure_array_like(Array.from({ length: lineCount() }, (_, idx) => idx + 1));
					for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
						let num = each_array_3[$$index_3];
						$$renderer.push(`<div${attr_class(clsx(errorLine() === num ? "font-bold text-red-400" : ""))}>`);
						push_element($$renderer, "div", 427, 10);
						$$renderer.push(`${escape_html(num)}</div>`);
						pop_element();
					}
					$$renderer.push(`<!--]--></div>`);
					pop_element();
					$$renderer.push(` <textarea${attr("rows", Math.max(15, Math.min(26, lineCount() + 2)))} spellcheck="false" aria-label="Editor SQL DDL" placeholder="CREATE TABLE ejemplo (
  id_ejemplo INT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);" class="w-full resize-y border-0 bg-transparent p-3 font-mono text-xs leading-6 text-slate-100 placeholder:text-slate-600 focus:ring-0">`);
					push_element($$renderer, "textarea", 430, 8);
					const $$body = escape_html(scriptDdl);
					if ($$body) $$renderer.push(`${$$body}`);
					$$renderer.push(`</textarea>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(` <div class="rounded-xl border border-slate-200 bg-white p-4">`);
					push_element($$renderer, "div", 442, 6);
					$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-2">`);
					push_element($$renderer, "div", 443, 7);
					$$renderer.push(`<div>`);
					push_element($$renderer, "div", 444, 8);
					$$renderer.push(`<h3 class="text-xs font-semibold text-slate-900">`);
					push_element($$renderer, "h3", 445, 9);
					$$renderer.push(`Dependencias Funcionales (2FN / 3FN)</h3>`);
					pop_element();
					$$renderer.push(` <p class="text-xs text-slate-500">`);
					push_element($$renderer, "p", 448, 9);
					$$renderer.push(`${escape_html(dependencias.length === 0 ? "Ninguna declarada en este análisis. Cambie a Formulario Estructural si desea declarar dependencias parciales o transitivas." : `${dependencias.length} dependencias registradas para evaluación 2FN/3FN.`)}</p>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(` <button type="button"${attr("disabled", !scriptDdl.trim(), true)} class="text-xs font-medium whitespace-nowrap text-blue-700 hover:underline">`);
					push_element($$renderer, "button", 454, 8);
					$$renderer.push(`Declarar en formulario</button>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
				} else {
					$$renderer.push("<!--[-1-->");
					SchemaFormBuilder($$renderer, {
						sgbd,
						tiposValidos: dialectConfig?.tipos_validos ?? [],
						onExportToDdl: exportFormToDdl,
						get tablas() {
							return tablasForm;
						},
						set tablas($$value) {
							tablasForm = $$value;
							$$settled = false;
						},
						get dependencias() {
							return dependencias;
						},
						set dependencias($$value) {
							dependencias = $$value;
							$$settled = false;
						}
					});
				}
				$$renderer.push(`<!--]--></section>`);
				pop_element();
				$$renderer.push(` <section class="space-y-4 xl:col-span-6">`);
				push_element($$renderer, "section", 476, 4);
				$$renderer.push(`<div class="flex flex-wrap items-center justify-between gap-2">`);
				push_element($$renderer, "div", 477, 5);
				$$renderer.push(`<div>`);
				push_element($$renderer, "div", 478, 6);
				$$renderer.push(`<h2 class="text-base font-semibold text-slate-900">`);
				push_element($$renderer, "h2", 479, 7);
				$$renderer.push(`2. Diagnóstico Semaforizado y Motor de Inferencia</h2>`);
				pop_element();
				$$renderer.push(` <p class="text-xs text-slate-500">`);
				push_element($$renderer, "p", 482, 7);
				$$renderer.push(`Resultados ordenados por gravedad (Alta → Media → Baja) con explicación y
								recomendación.</p>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <div class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">`);
				push_element($$renderer, "div", 488, 6);
				$$renderer.push(`<button type="button"${attr_class(`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors bg-white text-slate-900 shadow-xs`)}>`);
				push_element($$renderer, "button", 489, 7);
				$$renderer.push(`Reporte de Hallazgos</button>`);
				pop_element();
				$$renderer.push(` <button type="button"${attr_class(`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors text-slate-600 hover:text-slate-900`)}>`);
				push_element($$renderer, "button", 500, 7);
				$$renderer.push(`Traza y Árbol (8 variables)</button>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` `);
				$$renderer.push("<!--[0-->");
				DiagnosticReport($$renderer, {
					resultado,
					apiError,
					isLoading: isEvaluating,
					onRunAudit: runAudit
				});
				$$renderer.push(`<!--]--></section>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
			} else if (activePage === "conocimiento") {
				$$renderer.push(`<!--[1--><div class="mb-6 border-b border-slate-200 pb-5">`);
				push_element($$renderer, "div", 530, 3);
				$$renderer.push(`<h1 class="text-2xl font-bold tracking-tight text-slate-900">`);
				push_element($$renderer, "h1", 531, 4);
				$$renderer.push(`Base de Conocimiento Explicable</h1>`);
				pop_element();
				$$renderer.push(` <p class="mt-1 text-sm text-slate-600">`);
				push_element($$renderer, "p", 534, 4);
				$$renderer.push(`Conocimiento declarativo, procedimental y heurístico fundamentado en teoría relacional y
					documentación oficial de MySQL y PostgreSQL.</p>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` `);
				KnowledgeBaseView($$renderer, {
					reglas,
					patrones,
					configSgbd: dialectConfig,
					selectedSgbd: sgbd,
					onChangeSgbd: handleSgbdChange
				});
				$$renderer.push(`<!---->`);
			} else if (activePage === "ejemplos") {
				$$renderer.push(`<!--[2--><div class="mb-6 border-b border-slate-200 pb-5">`);
				push_element($$renderer, "div", 547, 3);
				$$renderer.push(`<h1 class="text-2xl font-bold tracking-tight text-slate-900">`);
				push_element($$renderer, "h1", 548, 4);
				$$renderer.push(`Casos de Prueba y Validación</h1>`);
				pop_element();
				$$renderer.push(` <p class="mt-1 text-sm text-slate-600">`);
				push_element($$renderer, "p", 551, 4);
				$$renderer.push(`Escenarios del checklist técnico para comprobar reglas de corte, integridad referencial,
					formas normales 1FN–3FN y manejo de errores DDL.</p>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">`);
				push_element($$renderer, "div", 557, 3);
				$$renderer.push(`<!--[-->`);
				const each_array_4 = ensure_array_like(SCHEMA_PRESETS);
				for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
					let preset = each_array_4[$$index_4];
					$$renderer.push(`<article class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">`);
					push_element($$renderer, "article", 559, 5);
					$$renderer.push(`<div>`);
					push_element($$renderer, "div", 562, 6);
					$$renderer.push(`<div class="flex items-center gap-2 text-xs text-slate-500">`);
					push_element($$renderer, "div", 563, 7);
					$$renderer.push(`<span>`);
					push_element($$renderer, "span", 564, 8);
					$$renderer.push(`${escape_html(preset.sgbd)}</span>`);
					pop_element();
					$$renderer.push(` <span aria-hidden="true">`);
					push_element($$renderer, "span", 565, 8);
					$$renderer.push(`·</span>`);
					pop_element();
					$$renderer.push(` <span>`);
					push_element($$renderer, "span", 566, 8);
					$$renderer.push(`${escape_html(preset.modo_captura === "script" ? "Script SQL DDL" : "Formulario")}</span>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(` <h2 class="mt-1.5 text-base font-semibold text-slate-900">`);
					push_element($$renderer, "h2", 568, 7);
					$$renderer.push(`${escape_html(preset.titulo)}</h2>`);
					pop_element();
					$$renderer.push(` <p class="mt-1.5 text-sm text-slate-600">`);
					push_element($$renderer, "p", 569, 7);
					$$renderer.push(`${escape_html(preset.descripcion)}</p>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(` <div class="mt-5 border-t border-slate-100 pt-3">`);
					push_element($$renderer, "div", 572, 6);
					$$renderer.push(`<button type="button" class="w-full rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-slate-800">`);
					push_element($$renderer, "button", 573, 7);
					$$renderer.push(`Cargar y Auditar</button>`);
					pop_element();
					$$renderer.push(`</div>`);
					pop_element();
					$$renderer.push(`</article>`);
					pop_element();
				}
				$$renderer.push(`<!--]--></div>`);
				pop_element();
			} else if (activePage === "api") {
				$$renderer.push(`<!--[3--><div class="mb-6 border-b border-slate-200 pb-5">`);
				push_element($$renderer, "div", 585, 3);
				$$renderer.push(`<h1 class="text-2xl font-bold tracking-tight text-slate-900">`);
				push_element($$renderer, "h1", 586, 4);
				$$renderer.push(`Explorador del Contrato REST</h1>`);
				pop_element();
				$$renderer.push(` <p class="mt-1 text-sm text-slate-600">`);
				push_element($$renderer, "p", 589, 4);
				$$renderer.push(`Inspección en vivo de los endpoints REST implementados para análisis sintáctico y
					evaluación determinista.</p>`);
				pop_element();
				$$renderer.push(`</div>`);
				pop_element();
				$$renderer.push(` `);
				ApiContractView($$renderer, {});
				$$renderer.push(`<!---->`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></main>`);
			pop_element();
			$$renderer.push(` <footer class="border-t border-slate-200 bg-white">`);
			push_element($$renderer, "footer", 598, 1);
			$$renderer.push(`<div class="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:px-6">`);
			push_element($$renderer, "div", 599, 2);
			$$renderer.push(`<span>`);
			push_element($$renderer, "span", 602, 3);
			$$renderer.push(`DB Expert · Auditoría Estática de Esquemas Relacionales (UJAT · DACyTI · Lab. IA Grupo B17)</span>`);
			pop_element();
			$$renderer.push(` <span>`);
			push_element($$renderer, "span", 605, 3);
			$$renderer.push(`Sistema experto determinista basado en reglas SI–ENTONCES</span>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
			$$renderer.push(`</footer>`);
			pop_element();
			$$renderer.push(`</div>`);
			pop_element();
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	}, _page);
}
_page.render = function() {
	throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};
export { _page as default };
