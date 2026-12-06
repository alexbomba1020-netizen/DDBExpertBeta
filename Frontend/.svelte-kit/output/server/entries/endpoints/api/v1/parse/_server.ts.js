import { json } from "@sveltejs/kit";
import { l as isSupportedSgbd } from "../../../../../chunks/knowledge_base.js";
import { n as parseDdlToTablas, t as DdlSyntaxError } from "../../../../../chunks/parser_sql.js";
// src/routes/api/v1/parse/+server.ts
var POST = async ({ request }) => {
	let body;
	try {
		body = await request.json();
	} catch {
		return json({ error: {
			code: "VALIDATION_ERROR",
			message: "El cuerpo de la petición debe ser JSON válido."
		} }, { status: 422 });
	}
	if (!body || typeof body !== "object") return json({ error: {
		code: "VALIDATION_ERROR",
		message: "Payload JSON inválido."
	} }, { status: 422 });
	const payload = body;
	const sgbd = typeof payload.sgbd === "string" ? payload.sgbd : "";
	const scriptDdl = typeof payload.script_ddl === "string" ? payload.script_ddl : "";
	if (!isSupportedSgbd(sgbd)) return json({ error: {
		code: "UNSUPPORTED_DIALECT",
		message: `Dialecto '${sgbd}' no soportado. Use 'MySQL' o 'PostgreSQL'.`
	} }, { status: 400 });
	if (!scriptDdl.trim()) return json({ error: {
		code: "EMPTY_SCHEMA_INPUT",
		message: "El script SQL DDL no puede estar vacío."
	} }, { status: 400 });
	try {
		const tablas = parseDdlToTablas(scriptDdl, sgbd);
		if (tablas.length === 0) return json({ error: {
			code: "EMPTY_SCHEMA_INPUT",
			message: "No se encontraron definiciones CREATE TABLE en el script."
		} }, { status: 400 });
		return json({
			sgbd,
			tablas
		});
	} catch (err) {
		if (err instanceof DdlSyntaxError) return json({ error: {
			code: "DDL_SYNTAX_ERROR",
			message: err.message,
			details: err.details
		} }, { status: 422 });
		return json({ error: {
			code: "DDL_SYNTAX_ERROR",
			message: "Error inesperado al analizar el script SQL DDL."
		} }, { status: 422 });
	}
};
export { POST };
