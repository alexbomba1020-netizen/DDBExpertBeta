import { json } from '@sveltejs/kit';
import {
	DIALECTOS_SQL,
	EQUIVALENCIAS_TIPO,
	PATRONES_HEURISTICOS,
	REGLAS_LOGICAS,
	REGLAS_PARSEO
} from '$lib/server/knowledge_base';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => {
	const activeRules = REGLAS_LOGICAS.filter((r) => r.activa);
	const activeDialects = Object.values(DIALECTOS_SQL).filter((d) => d.activo);

	if (activeRules.length === 0 || activeDialects.length === 0) {
		return json(
			{
				error: {
					code: 'KNOWLEDGE_BASE_UNAVAILABLE',
					message: 'La base de conocimientos de DB Expert no tiene reglas o dialectos activos.'
				}
			},
			{ status: 503 }
		);
	}

	return json({
		status: 'ok',
		version: '1.0.0-beta',
		conteos: {
			dialectos: activeDialects.length,
			equivalencias_tipo: EQUIVALENCIAS_TIPO.length,
			reglas_parseo: REGLAS_PARSEO.filter((r) => r.activa).length,
			reglas_logicas: activeRules.length,
			patrones_heuristicos: PATRONES_HEURISTICOS.filter((p) => p.activo).length
		}
	});
};
