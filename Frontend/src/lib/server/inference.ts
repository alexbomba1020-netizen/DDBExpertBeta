import {
	getTipoEquivalencia,
	PATRONES_HEURISTICOS,
	REGLAS_LOGICAS
} from '$lib/server/knowledge_base';
import type {
	DependenciaFuncional,
	EstadoVariable,
	EvaluateResponse,
	Hallazgo,
	NombreVariable,
	Prioridad,
	ReglaLogica,
	Sgbd,
	TablaInput,
	TrazaTabla
} from '$lib/types/dbexpert';

const PRIORITY_ORDER: Record<Prioridad, number> = {
	Alta: 0,
	Media: 1,
	Baja: 2
};

function getRegla(id: string): ReglaLogica {
	const regla = REGLAS_LOGICAS.find((r) => r.id_regla === id && r.activa);
	if (!regla) {
		throw new Error(`Regla activa no encontrada: ${id}`);
	}
	return regla;
}

function getRegexesByTipo(
	tipo: 'nombre_generico' | 'columna_repetitiva' | 'valor_multivalor' | 'atributo_obligatorio'
): RegExp[] {
	return PATRONES_HEURISTICOS.filter((p) => p.activo && p.tipo_patron === tipo).map(
		(p) => new RegExp(p.expresion, 'i')
	);
}

export function evaluateSchema(
	sgbd: Sgbd,
	tablas: TablaInput[],
	dependenciasDeclaradas: DependenciaFuncional[] = []
): EvaluateResponse {
	const reglaPK = getRegla('R-01');
	const regla1FN = getRegla('R-02');
	const regla2FN = getRegla('R-03');
	const regla3FN = getRegla('R-04');
	const reglaFK = getRegla('R-05');
	const reglaTipoFK = getRegla('R-06');
	const reglaNotNull = getRegla('R-07');
	const reglaAmbiguo = getRegla('R-08');

	const regexRepetitivas = getRegexesByTipo('columna_repetitiva');
	const regexMultivalor = getRegexesByTipo('valor_multivalor');
	const regexGenerico = getRegexesByTipo('nombre_generico');
	const regexObligatorio = getRegexesByTipo('atributo_obligatorio');

	const tableMap = new Map<string, TablaInput>();
	for (const tabla of tablas) {
		tableMap.set(tabla.nombre_tabla.toLowerCase(), tabla);
	}

	const trazaInferencia: TrazaTabla[] = [];
	const hallazgos: Hallazgo[] = [];

	for (const tabla of tablas) {
		const variables: Record<NombreVariable, EstadoVariable> = {
			tiene_PK: 'CUMPLE',
			cumple_1FN: 'CUMPLE',
			cumple_2FN: 'CUMPLE',
			cumple_3FN: 'CUMPLE',
			FK_valida: 'NO_APLICA',
			tipo_FK_ok: 'NO_APLICA',
			tiene_NOT_NULL: 'CUMPLE',
			nombre_ambiguo: 'CUMPLE'
		};

		const pkAtributos = tabla.atributos.filter((a) => a.es_pk);
		const pkNamesLower = new Set(pkAtributos.map((a) => a.nombre.toLowerCase()));
		const tablaDeps = dependenciasDeclaradas.filter(
			(d) => d.tabla.toLowerCase() === tabla.nombre_tabla.toLowerCase()
		);

		// 1. tiene_PK (R-01)
		if (pkAtributos.length === 0) {
			variables.tiene_PK = 'FALLA';
			variables.cumple_1FN = 'OMITIDA_POR_PK';
			variables.cumple_2FN = 'OMITIDA_POR_PK';
			variables.cumple_3FN = 'OMITIDA_POR_PK';
			hallazgos.push({
				id_regla: reglaPK.id_regla,
				variable: 'tiene_PK',
				prioridad: reglaPK.prioridad,
				semaforo: reglaPK.semaforo,
				tabla: tabla.nombre_tabla,
				atributo: null,
				mensaje_corto: 'Falta clave primaria',
				explicacion: reglaPK.explicacion_base,
				recomendacion: `Defina PRIMARY KEY única y no nula (ej. id_${tabla.nombre_tabla} INT PRIMARY KEY).`,
				referencia_tecnica: reglaPK.referencia_tecnica
			});
		} else {
			// 2. cumple_1FN (R-02)
			const violaciones1FN: { attr: string; motivo: string }[] = [];
			for (const attr of tabla.atributos) {
				const isRep = regexRepetitivas.some((rx) => rx.test(attr.nombre));
				const isMultiName = regexMultivalor.some((rx) => rx.test(attr.nombre));
				const hasCommaDefault =
					typeof attr.valor_default === 'string' && attr.valor_default.includes(',');

				if (isRep) {
					violaciones1FN.push({
						attr: attr.nombre,
						motivo: `La columna '${attr.nombre}' forma parte de un grupo repetitivo numerado.`
					});
				} else if (isMultiName || hasCommaDefault) {
					violaciones1FN.push({
						attr: attr.nombre,
						motivo: `La columna '${attr.nombre}' sugiere almacenamiento de múltiples valores no atómicos.`
					});
				}
			}

			if (violaciones1FN.length > 0) {
				variables.cumple_1FN = 'FALLA';
				variables.cumple_2FN = 'OMITIDA_POR_1FN';
				variables.cumple_3FN = 'OMITIDA_POR_1FN';
				for (const v of violaciones1FN) {
					hallazgos.push({
						id_regla: regla1FN.id_regla,
						variable: 'cumple_1FN',
						prioridad: regla1FN.prioridad,
						semaforo: regla1FN.semaforo,
						tabla: tabla.nombre_tabla,
						atributo: v.attr,
						mensaje_corto: 'Violación de 1FN',
						explicacion: `${v.motivo} ${regla1FN.explicacion_base}`,
						recomendacion: regla1FN.recomendacion_base,
						referencia_tecnica: regla1FN.referencia_tecnica
					});
				}
			} else {
				// 3. cumple_2FN (R-03)
				const violaciones2FN: { dets: string[]; deps: string[] }[] = [];
				if (pkAtributos.length > 1) {
					for (const dep of tablaDeps) {
						const detsLower = dep.determinantes.map((d) => d.toLowerCase());
						const depsNonPk = dep.dependientes.filter(
							(col) => !pkNamesLower.has(col.toLowerCase())
						);
						const allDetsInPk = detsLower.length > 0 && detsLower.every((d) => pkNamesLower.has(d));
						const isProperSubset = allDetsInPk && detsLower.length < pkNamesLower.size;

						if (isProperSubset && depsNonPk.length > 0) {
							violaciones2FN.push({
								dets: dep.determinantes,
								deps: depsNonPk
							});
						}
					}
				}

				if (violaciones2FN.length > 0) {
					variables.cumple_2FN = 'FALLA';
					variables.cumple_3FN = 'OMITIDA_POR_2FN';
					for (const v of violaciones2FN) {
						hallazgos.push({
							id_regla: regla2FN.id_regla,
							variable: 'cumple_2FN',
							prioridad: regla2FN.prioridad,
							semaforo: regla2FN.semaforo,
							tabla: tabla.nombre_tabla,
							atributo: v.deps.join(', '),
							mensaje_corto: 'Violación de 2FN (dependencia parcial)',
							explicacion: `Los atributos (${v.deps.join(', ')}) dependen parcialmente solo de (${v.dets.join(', ')}) y no de toda la clave primaria compuesta. ${regla2FN.explicacion_base}`,
							recomendacion: `Separe (${v.deps.join(', ')}) en una tabla propia con (${v.dets.join(', ')}) como clave primaria.`,
							referencia_tecnica: regla2FN.referencia_tecnica
						});
					}
				} else {
					// 4. cumple_3FN (R-04)
					const violaciones3FN: { dets: string[]; deps: string[] }[] = [];
					for (const dep of tablaDeps) {
						const detsLower = dep.determinantes.map((d) => d.toLowerCase());
						const detsAreNonPk =
							detsLower.length > 0 && detsLower.every((d) => !pkNamesLower.has(d));
						const depsNonPk = dep.dependientes.filter(
							(col) =>
								!pkNamesLower.has(col.toLowerCase()) && !detsLower.includes(col.toLowerCase())
						);
						if (detsAreNonPk && depsNonPk.length > 0) {
							violaciones3FN.push({
								dets: dep.determinantes,
								deps: depsNonPk
							});
						}
					}

					if (violaciones3FN.length > 0) {
						variables.cumple_3FN = 'FALLA';
						for (const v of violaciones3FN) {
							hallazgos.push({
								id_regla: regla3FN.id_regla,
								variable: 'cumple_3FN',
								prioridad: regla3FN.prioridad,
								semaforo: regla3FN.semaforo,
								tabla: tabla.nombre_tabla,
								atributo: v.deps.join(', '),
								mensaje_corto: 'Violación de 3FN (dependencia transitiva)',
								explicacion: `El atributo no clave (${v.dets.join(', ')}) determina transitivamente a (${v.deps.join(', ')}). ${regla3FN.explicacion_base}`,
								recomendacion: `Extraiga (${v.dets.join(', ')}, ${v.deps.join(', ')}) a una nueva tabla relacionada.`,
								referencia_tecnica: regla3FN.referencia_tecnica
							});
						}
					}
				}
			}
		}

		// 5. FK_valida (R-05) & 6. tipo_FK_ok (R-06)
		const fkAtributos = tabla.atributos.filter((a) => a.fk !== null);
		if (fkAtributos.length === 0) {
			variables.FK_valida = 'NO_APLICA';
			variables.tipo_FK_ok = 'NO_APLICA';
		} else {
			const invalidFks: { attrName: string; refTable: string; refCol: string; motivo: string }[] =
				[];
			const validFkPairs: {
				attr: (typeof fkAtributos)[number];
				refTable: TablaInput;
				refAttr: TablaInput['atributos'][number];
			}[] = [];

			for (const attr of fkAtributos) {
				const fk = attr.fk!;
				const refTable = tableMap.get(fk.tabla_referenciada.toLowerCase());
				if (!refTable) {
					invalidFks.push({
						attrName: attr.nombre,
						refTable: fk.tabla_referenciada,
						refCol: fk.columna_referenciada,
						motivo: `La tabla referenciada '${fk.tabla_referenciada}' no existe en el esquema.`
					});
					continue;
				}
				const refAttr = refTable.atributos.find(
					(a) => a.nombre.toLowerCase() === fk.columna_referenciada.toLowerCase()
				);
				if (!refAttr) {
					invalidFks.push({
						attrName: attr.nombre,
						refTable: fk.tabla_referenciada,
						refCol: fk.columna_referenciada,
						motivo: `La columna '${fk.columna_referenciada}' no existe en la tabla '${refTable.nombre_tabla}'.`
					});
					continue;
				}
				validFkPairs.push({ attr, refTable, refAttr });
			}

			if (invalidFks.length > 0) {
				variables.FK_valida = 'FALLA';
				variables.tipo_FK_ok = 'OMITIDA_POR_FK_INVALIDA';
				for (const inv of invalidFks) {
					hallazgos.push({
						id_regla: reglaFK.id_regla,
						variable: 'FK_valida',
						prioridad: reglaFK.prioridad,
						semaforo: reglaFK.semaforo,
						tabla: tabla.nombre_tabla,
						atributo: inv.attrName,
						mensaje_corto: 'Referencia inválida en FK',
						explicacion: `${inv.motivo} ${reglaFK.explicacion_base}`,
						recomendacion: reglaFK.recomendacion_base,
						referencia_tecnica: reglaFK.referencia_tecnica
					});
				}
			} else {
				variables.FK_valida = 'CUMPLE';
				let tipoFails = false;

				for (const pair of validFkPairs) {
					const fkEq = getTipoEquivalencia(sgbd, pair.attr.tipo_dato);
					const pkEq = getTipoEquivalencia(sgbd, pair.refAttr.tipo_dato);
					const fkGroup = fkEq?.grupo_canonico ?? pair.attr.tipo_dato.toUpperCase();
					const pkGroup = pkEq?.grupo_canonico ?? pair.refAttr.tipo_dato.toUpperCase();

					const groupMismatch = fkGroup !== pkGroup;
					const lengthMismatch =
						!groupMismatch &&
						Boolean(fkEq?.requiere_longitud) &&
						Boolean(pkEq?.requiere_longitud) &&
						pair.attr.longitud &&
						pair.refAttr.longitud &&
						pair.attr.longitud !== pair.refAttr.longitud;

					if (groupMismatch || lengthMismatch) {
						tipoFails = true;
						const fkLabel = pair.attr.longitud
							? `${pair.attr.tipo_dato}(${pair.attr.longitud})`
							: pair.attr.tipo_dato;
						const pkLabel = pair.refAttr.longitud
							? `${pair.refAttr.tipo_dato}(${pair.refAttr.longitud})`
							: pair.refAttr.tipo_dato;

						hallazgos.push({
							id_regla: reglaTipoFK.id_regla,
							variable: 'tipo_FK_ok',
							prioridad: reglaTipoFK.prioridad,
							semaforo: reglaTipoFK.semaforo,
							tabla: tabla.nombre_tabla,
							atributo: pair.attr.nombre,
							mensaje_corto: 'Incoherencia de tipos en FK',
							explicacion: groupMismatch
								? `La columna '${pair.attr.nombre}' (${fkGroup}) difiere de '${pair.refTable.nombre_tabla}.${pair.refAttr.nombre}' (${pkGroup}).`
								: `La longitud de '${pair.attr.nombre}' (${fkLabel}) difiere de '${pair.refTable.nombre_tabla}.${pair.refAttr.nombre}' (${pkLabel}).`,
							recomendacion: `Cambie el tipo de '${tabla.nombre_tabla}.${pair.attr.nombre}' a ${pkLabel}.`,
							referencia_tecnica: reglaTipoFK.referencia_tecnica
						});
					}
				}

				variables.tipo_FK_ok = tipoFails ? 'FALLA' : 'CUMPLE';
			}
		}

		// 7. tiene_NOT_NULL (R-07)
		let notNullFails = false;
		for (const attr of tabla.atributos) {
			if (attr.es_pk || attr.not_null) continue;
			const isFk = attr.fk !== null;
			const isObligatoryName = regexObligatorio.some((rx) => rx.test(attr.nombre));

			if (isFk || isObligatoryName) {
				notNullFails = true;
				hallazgos.push({
					id_regla: reglaNotNull.id_regla,
					variable: 'tiene_NOT_NULL',
					prioridad: reglaNotNull.prioridad,
					semaforo: reglaNotNull.semaforo,
					tabla: tabla.nombre_tabla,
					atributo: attr.nombre,
					mensaje_corto: 'Sugerencia de restricción NOT NULL',
					explicacion: isFk
						? `La clave foránea '${attr.nombre}' carece de restricción NOT NULL.`
						: reglaNotNull.explicacion_base,
					recomendacion: isFk
						? 'Agregue NOT NULL si la relación es obligatoria.'
						: reglaNotNull.recomendacion_base,
					referencia_tecnica: reglaNotNull.referencia_tecnica
				});
			}
		}
		variables.tiene_NOT_NULL = notNullFails ? 'FALLA' : 'CUMPLE';

		// 8. nombre_ambiguo (R-08)
		let ambiguoFails = false;
		if (regexGenerico.some((rx) => rx.test(tabla.nombre_tabla))) {
			ambiguoFails = true;
			hallazgos.push({
				id_regla: reglaAmbiguo.id_regla,
				variable: 'nombre_ambiguo',
				prioridad: reglaAmbiguo.prioridad,
				semaforo: reglaAmbiguo.semaforo,
				tabla: tabla.nombre_tabla,
				atributo: null,
				mensaje_corto: 'Nombre ambiguo o genérico',
				explicacion: `El nombre de tabla '${tabla.nombre_tabla}' es genérico y oculta el significado del negocio.`,
				recomendacion: reglaAmbiguo.recomendacion_base,
				referencia_tecnica: reglaAmbiguo.referencia_tecnica
			});
		}

		for (const attr of tabla.atributos) {
			if (regexGenerico.some((rx) => rx.test(attr.nombre))) {
				ambiguoFails = true;
				hallazgos.push({
					id_regla: reglaAmbiguo.id_regla,
					variable: 'nombre_ambiguo',
					prioridad: reglaAmbiguo.prioridad,
					semaforo: reglaAmbiguo.semaforo,
					tabla: tabla.nombre_tabla,
					atributo: attr.nombre,
					mensaje_corto: 'Nombre ambiguo o genérico',
					explicacion: `Nombres como '${attr.nombre}' ocultan el significado del negocio.`,
					recomendacion: reglaAmbiguo.recomendacion_base,
					referencia_tecnica: reglaAmbiguo.referencia_tecnica
				});
			}
		}
		variables.nombre_ambiguo = ambiguoFails ? 'FALLA' : 'CUMPLE';

		trazaInferencia.push({
			tabla: tabla.nombre_tabla,
			variables
		});
	}

	hallazgos.sort((a, b) => PRIORITY_ORDER[a.prioridad] - PRIORITY_ORDER[b.prioridad]);

	const altaRojo = hallazgos.filter((h) => h.prioridad === 'Alta').length;
	const mediaAmarillo = hallazgos.filter((h) => h.prioridad === 'Media').length;
	const bajaVerde = hallazgos.filter((h) => h.prioridad === 'Baja').length;

	return {
		estado: hallazgos.length > 0 ? 'con_hallazgos' : 'sin_errores',
		sgbd,
		resumen_semaforo: {
			total_hallazgos: hallazgos.length,
			alta_rojo: altaRojo,
			media_amarillo: mediaAmarillo,
			baja_verde: bajaVerde
		},
		traza_inferencia: trazaInferencia,
		hallazgos,
		tablas_analizadas: tablas
	};
}
