import { json } from '@sveltejs/kit';
import {
	DIALECTOS_SQL,
	getEquivalenciasForSgbd,
	getReglasParseoForSgbd,
	isSupportedSgbd
} from '$lib/server/knowledge_base';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ params }) => {
	const sgbdParam = params.sgbd;
	const normalized =
		sgbdParam.toLowerCase() === 'mysql'
			? 'MySQL'
			: sgbdParam.toLowerCase() === 'postgresql'
				? 'PostgreSQL'
				: sgbdParam;

	if (!isSupportedSgbd(normalized)) {
		return json(
			{
				error: {
					code: 'UNSUPPORTED_DIALECT',
					message: `El SGBD '${sgbdParam}' no está soportado. Use 'MySQL' o 'PostgreSQL'.`
				}
			},
			{ status: 400 }
		);
	}

	const dialect = DIALECTOS_SQL[normalized];
	const tiposValidos = getEquivalenciasForSgbd(normalized).map((t) => ({
		tipo_declarado: t.tipo_declarado,
		grupo_canonico: t.grupo_canonico,
		requiere_longitud: t.requiere_longitud,
		compatible_con_auto: t.compatible_con_auto,
		notas_lectura: t.notas_lectura
	}));

	return json({
		sgbd: dialect.id_dialecto,
		delimitador_ident: dialect.delimitador_ident,
		soporta_auto_increment: dialect.soporta_auto_increment,
		soporta_serial: dialect.soporta_serial,
		clausulas_soportadas: dialect.clausulas_soportadas,
		palabras_reservadas: dialect.palabras_reservadas,
		tipos_validos: tiposValidos,
		reglas_parseo: getReglasParseoForSgbd(normalized)
	});
};
