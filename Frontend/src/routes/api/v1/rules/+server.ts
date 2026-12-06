import { json } from '@sveltejs/kit';
import { PATRONES_HEURISTICOS, REGLAS_LOGICAS } from '$lib/server/knowledge_base';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => {
	return json({
		reglas: REGLAS_LOGICAS.filter((r) => r.activa).sort(
			(a, b) => a.orden_evaluacion - b.orden_evaluacion
		),
		patrones_heuristicos: PATRONES_HEURISTICOS.filter((p) => p.activo)
	});
};
