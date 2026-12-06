<script lang="ts">
	import type { EstadoVariable, NombreVariable, TablaInput, TrazaTabla } from '$lib/types/dbexpert';

	interface Props {
		traza: TrazaTabla[];
		tablasAnalizadas: TablaInput[];
	}

	let { traza, tablasAnalizadas }: Props = $props();

	const ORDEN_VARIABLES: { key: NombreVariable; regla: string; pregunta: string }[] = [
		{ key: 'tiene_PK', regla: 'R-01', pregunta: '¿La tabla tiene clave primaria?' },
		{ key: 'cumple_1FN', regla: 'R-02', pregunta: '¿Atributos atómicos sin grupos repetitivos?' },
		{
			key: 'cumple_2FN',
			regla: 'R-03',
			pregunta: '¿Sin dependencias parciales sobre PK compuesta?'
		},
		{ key: 'cumple_3FN', regla: 'R-04', pregunta: '¿Sin dependencias transitivas entre no-clave?' },
		{ key: 'FK_valida', regla: 'R-05', pregunta: '¿Cada FK apunta a tabla y columna existente?' },
		{ key: 'tipo_FK_ok', regla: 'R-06', pregunta: '¿Tipo canónico de FK coincide con PK destino?' },
		{
			key: 'tiene_NOT_NULL',
			regla: 'R-07',
			pregunta: '¿FKs y campos obligatorios tienen NOT NULL?'
		},
		{
			key: 'nombre_ambiguo',
			regla: 'R-08',
			pregunta: '¿Nombres descriptivos (sin términos genéricos)?'
		}
	];

	function formatEstadoLabel(estado: EstadoVariable): string {
		switch (estado) {
			case 'CUMPLE':
				return 'Cumple';
			case 'FALLA':
				return 'Falla';
			case 'OMITIDA_POR_PK':
				return 'Omitida por falta de PK';
			case 'OMITIDA_POR_1FN':
				return 'Omitida por fallo 1FN';
			case 'OMITIDA_POR_2FN':
				return 'Omitida por fallo 2FN';
			case 'OMITIDA_POR_FK_INVALIDA':
				return 'Omitida por FK inválida';
			case 'NO_APLICA':
				return 'No aplica (sin FK)';
		}
	}

	function getEstadoClasses(estado: EstadoVariable): string {
		if (estado === 'CUMPLE') return 'text-emerald-700 bg-emerald-50 border-emerald-200';
		if (estado === 'FALLA') return 'text-red-700 bg-red-50 border-red-200';
		if (estado === 'NO_APLICA') return 'text-slate-600 bg-slate-50 border-slate-200';
		return 'text-amber-800 bg-amber-50 border-amber-200';
	}

	const relacionesFk = $derived.by(() => {
		const rels: {
			origen: string;
			columna: string;
			destino: string;
			columnaDestino: string;
			cardinalidad: string;
		}[] = [];
		for (const t of tablasAnalizadas) {
			for (const a of t.atributos) {
				if (a.fk) {
					rels.push({
						origen: t.nombre_tabla,
						columna: a.nombre,
						destino: a.fk.tabla_referenciada,
						columnaDestino: a.fk.columna_referenciada,
						cardinalidad: a.fk.cardinalidad
					});
				}
			}
		}
		return rels;
	});
</script>

{#if traza.length === 0}
	<div
		class="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500"
	>
		Ejecute una auditoría para inspeccionar el árbol de decisión y la traza de inferencia por tabla.
	</div>
{:else}
	<div class="space-y-6">
		<!-- Árbol de decisión / Traza por tabla -->
		<div class="space-y-4">
			{#each traza as item (item.tabla)}
				<section class="rounded-xl border border-slate-200 bg-white">
					<div class="flex items-center justify-between border-b border-slate-200 px-4 py-3">
						<div>
							<p class="text-xs text-slate-500">Evaluación Forward Chaining (orden 1 → 8)</p>
							<h3 class="font-mono text-sm font-semibold text-slate-900">{item.tabla}</h3>
						</div>
					</div>

					<div class="divide-y divide-slate-100">
						{#each ORDEN_VARIABLES as v, stepIdx (v.key)}
							{@const estado = item.variables[v.key]}
							<div class="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs">
								<div class="flex min-w-0 items-center gap-3">
									<span class="w-5 font-mono text-slate-400 tabular-nums">{stepIdx + 1}.</span>
									<span class="font-mono font-semibold text-slate-700">{v.regla}</span>
									<span class="font-mono text-slate-900">{v.key}</span>
									<span class="hidden text-slate-500 sm:inline">{v.pregunta}</span>
								</div>

								<span
									class={`rounded-md border px-2 py-0.5 font-mono text-xs font-medium whitespace-nowrap ${getEstadoClasses(
										estado
									)}`}
								>
									{formatEstadoLabel(estado)}
								</span>
							</div>
						{/each}
					</div>
				</section>
			{/each}
		</div>

		<!-- Estructura relacional extraída -->
		{#if tablasAnalizadas.length > 0}
			<section class="rounded-xl border border-slate-200 bg-white p-4">
				<div class="mb-3 flex items-center justify-between">
					<div>
						<h3 class="text-sm font-semibold text-slate-900">
							Representación Intermedia (Tablas y Relaciones Extraídas)
						</h3>
						<p class="text-xs text-slate-500">
							Estructura normalizada construida por el módulo Parser SQL / Formulario antes de
							evaluar las reglas.
						</p>
					</div>
					<span class="text-xs text-slate-500 tabular-nums">
						{relacionesFk.length}
						{relacionesFk.length === 1 ? 'relación FK' : 'relaciones FK'}
					</span>
				</div>

				<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
					{#each tablasAnalizadas as tabla (tabla.nombre_tabla)}
						<div class="rounded-lg border border-slate-200 bg-slate-50/50 p-3">
							<div class="mb-2 flex items-center justify-between border-b border-slate-200 pb-2">
								<span class="font-mono text-xs font-semibold text-slate-900">
									{tabla.nombre_tabla}
								</span>
								<span class="text-xs text-slate-500 tabular-nums">
									{tabla.atributos.length} columnas
								</span>
							</div>
							<ul class="space-y-1.5 text-xs">
								{#each tabla.atributos as attr (attr.nombre)}
									<li class="flex items-center justify-between gap-2 font-mono">
										<div class="flex min-w-0 items-center gap-1.5 truncate">
											<span class="text-slate-900">{attr.nombre}</span>
											{#if attr.es_pk}
												<span class="text-[11px] font-semibold text-blue-700">PK</span>
											{/if}
											{#if attr.fk}
												<span class="text-[11px] font-semibold text-amber-700">FK</span>
											{/if}
										</div>
										<span class="shrink-0 text-slate-500">
											{attr.tipo_dato}{attr.longitud ? `(${attr.longitud})` : ''}
											{attr.not_null ? ' NOT NULL' : ''}
										</span>
									</li>
								{/each}
							</ul>
						</div>
					{/each}
				</div>

				{#if relacionesFk.length > 0}
					<div class="mt-4 border-t border-slate-200 pt-3">
						<p class="mb-2 text-xs font-medium text-slate-600">Vínculos referenciales detectados</p>
						<div class="space-y-1 font-mono text-xs text-slate-700">
							{#each relacionesFk as rel, idx (idx)}
								<div>
									{rel.origen}.{rel.columna} → {rel.destino}.{rel.columnaDestino} ({rel.cardinalidad})
								</div>
							{/each}
						</div>
					</div>
				{/if}
			</section>
		{/if}
	</div>
{/if}
