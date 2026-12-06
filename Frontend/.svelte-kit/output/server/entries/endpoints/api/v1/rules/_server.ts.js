import { json } from "@sveltejs/kit";
import { i as REGLAS_LOGICAS, r as PATRONES_HEURISTICOS } from "../../../../../chunks/knowledge_base.js";
// src/routes/api/v1/rules/+server.ts
var GET = () => {
	return json({
		reglas: REGLAS_LOGICAS.filter((r) => r.activa).sort((a, b) => a.orden_evaluacion - b.orden_evaluacion),
		patrones_heuristicos: PATRONES_HEURISTICOS.filter((p) => p.activo)
	});
};
export { GET };
