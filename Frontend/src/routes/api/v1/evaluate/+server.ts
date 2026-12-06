import { json } from '@sveltejs/kit';
import { evaluateSchema } from '$lib/server/inference';
import { isSupportedSgbd } from '$lib/server/knowledge_base';
import { DdlSyntaxError, parseDdlToTablas } from '$lib/server/parser_sql';
import type { DependenciaFuncional, TablaInput } from '$lib/types/dbexpert';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return json(
			{
				error: {
					code: 'VALIDATION_ERROR',
					message: 'El cuerpo de la petición debe ser JSON válido.'
				}
			},
			{ status: 422 }
		);
	}

	if (!body || typeof body !== 'object') {
		return json(
			{
				error: {
					code: 'VALIDATION_ERROR',
					message: 'Payload JSON inválido.'
				}
			},
			{ status: 422 }
		);
	}

	const payload = body as Record<string, unknown>;
	const sgbd = typeof payload.sgbd === 'string' ? payload.sgbd : '';
	const modoCaptura = payload.modo_captura;

	if (!isSupportedSgbd(sgbd)) {
		return json(
			{
				error: {
					code: 'UNSUPPORTED_DIALECT',
					message: `El SGBD '${sgbd}' no está soportado. Use 'MySQL' o 'PostgreSQL'.`
				}
			},
			{ status: 400 }
		);
	}

	if (modoCaptura !== 'script' && modoCaptura !== 'formulario') {
		return json(
			{
				error: {
					code: 'VALIDATION_ERROR',
					message: "El campo 'modo_captura' debe ser 'script' o 'formulario'."
				}
			},
			{ status: 422 }
		);
	}

	const dependencias: DependenciaFuncional[] = Array.isArray(payload.dependencias_declaradas)
		? (payload.dependencias_declaradas as DependenciaFuncional[]).filter(
				(d) =>
					d &&
					typeof d.tabla === 'string' &&
					Array.isArray(d.determinantes) &&
					Array.isArray(d.dependientes)
			)
		: [];

	let tablas: TablaInput[];

	if (modoCaptura === 'script') {
		const scriptDdl = typeof payload.script_ddl === 'string' ? payload.script_ddl : '';
		if (!scriptDdl.trim()) {
			return json(
				{
					error: {
						code: 'EMPTY_SCHEMA_INPUT',
						message: 'Debe ingresar un script SQL DDL válido para iniciar la auditoría.'
					}
				},
				{ status: 400 }
			);
		}

		try {
			tablas = parseDdlToTablas(scriptDdl, sgbd);
		} catch (err) {
			if (err instanceof DdlSyntaxError) {
				return json(
					{
						error: {
							code: 'DDL_SYNTAX_ERROR',
							message: err.message,
							details: err.details
						}
					},
					{ status: 422 }
				);
			}
			return json(
				{
					error: {
						code: 'DDL_SYNTAX_ERROR',
						message: 'No se pudo analizar la sintaxis del script SQL DDL.'
					}
				},
				{ status: 422 }
			);
		}

		if (tablas.length === 0) {
			return json(
				{
					error: {
						code: 'EMPTY_SCHEMA_INPUT',
						message: 'No se detectaron sentencias CREATE TABLE en el script.'
					}
				},
				{ status: 400 }
			);
		}
	} else {
		if (!Array.isArray(payload.tablas) || payload.tablas.length === 0) {
			return json(
				{
					error: {
						code: 'EMPTY_SCHEMA_INPUT',
						message: 'Debe registrar al menos una tabla en el formulario antes de evaluar.'
					}
				},
				{ status: 400 }
			);
		}

		for (const t of payload.tablas) {
			if (
				!t ||
				typeof t !== 'object' ||
				typeof (t as TablaInput).nombre_tabla !== 'string' ||
				!(t as TablaInput).nombre_tabla.trim() ||
				!Array.isArray((t as TablaInput).atributos) ||
				(t as TablaInput).atributos.length === 0
			) {
				return json(
					{
						error: {
							code: 'VALIDATION_ERROR',
							message:
								'Cada tabla en modo formulario requiere nombre_tabla y al menos un atributo válido.'
						}
					},
					{ status: 422 }
				);
			}
		}

		tablas = payload.tablas as TablaInput[];
	}

	const response = evaluateSchema(sgbd, tablas, dependencias);
	return json(response);
};
