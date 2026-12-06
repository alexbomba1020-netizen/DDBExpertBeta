<script lang="ts">
	import type { PatronHeuristico, ReglaLogica, ReglaParseo, Sgbd } from '$lib/types/dbexpert';

	interface TipoValido {
		tipo_declarado: string;
		grupo_canonico: string;
		requiere_longitud: boolean;
		compatible_con_auto: boolean;
		notas_lectura: string;
	}

	interface DialectConfig {
		sgbd: Sgbd;
		delimitador_ident: string;
		palabras_reservadas: string[];
		tipos_validos: TipoValido[];
		reglas_parseo: ReglaParseo[];
	}

	interface Props {
		reglas: ReglaLogica[];
		patrones: PatronHeuristico[];
		configSgbd: DialectConfig | null;
		selectedSgbd: Sgbd;
		onChangeSgbd: (sgbd: Sgbd) => void;
	}

	let { reglas, patrones, configSgbd, selectedSgbd, onChangeSgbd }: Props = $props();

	function getPriorityColor(prioridad: string): string {
		if (prioridad === 'Alta') return 'text-red-700';
		if (prioridad === 'Media') return 'text-amber-700';
		return 'text-emerald-700';
	}
</script>

<div class="space-y-8">
	<!-- Catálogo de Reglas SI-ENTONCES -->
	<section class="space-y-3">
		<div>
			<h2 class="text-lg font-semibold text-slate-900">Catálogo de Reglas Lógicas (SI–ENTONCES)</h2>
			<p class="mt-0.5 text-sm text-slate-600">
				Las 8 variables deterministas evaluadas por el motor de inferencia mediante encadenamiento
				hacia adelante en orden estricto.
			</p>
		</div>

		<div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
			<table class="w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-slate-200 bg-slate-50 text-slate-500">
						<th class="px-4 py-3 font-medium">Orden</th>
						<th class="px-4 py-3 font-medium">Regla</th>
						<th class="px-4 py-3 font-medium">Variable</th>
						<th class="px-4 py-3 font-medium">Regla lógica (SI / ENTONCES)</th>
						<th class="px-4 py-3 font-medium">Prioridad</th>
						<th class="px-4 py-3 font-medium">Referencia técnica</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-slate-100">
					{#each reglas as regla (regla.id_regla)}
						<tr class="hover:bg-slate-50/70">
							<td class="px-4 py-3 align-top font-mono text-slate-500 tabular-nums">
								{regla.orden_evaluacion}
							</td>
							<td
								class="px-4 py-3 align-top font-mono font-semibold whitespace-nowrap text-slate-900"
							>
								{regla.id_regla}
							</td>
							<td class="px-4 py-3 align-top">
								<div class="font-mono font-medium text-slate-900">{regla.variable}</div>
								{#if regla.depende_de_variable}
									<div class="mt-0.5 text-[11px] text-slate-500">
										Depende de: <span class="font-mono">{regla.depende_de_variable}</span>
									</div>
								{/if}
							</td>
							<td class="max-w-md px-4 py-3 align-top">
								<p class="font-medium text-slate-800">{regla.condicion}</p>
								<p class="mt-0.5 text-slate-600">{regla.accion}</p>
								<p class="mt-1 text-slate-500">{regla.explicacion_base}</p>
							</td>
							<td class="px-4 py-3 align-top whitespace-nowrap">
								<span class={`font-semibold ${getPriorityColor(regla.prioridad)}`}>
									{regla.prioridad} · {regla.semaforo}
								</span>
							</td>
							<td class="px-4 py-3 align-top text-slate-600">
								{regla.referencia_tecnica}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Patrones heurísticos -->
	<section class="space-y-3">
		<div>
			<h2 class="text-lg font-semibold text-slate-900">Patrones Heurísticos Activos</h2>
			<p class="mt-0.5 text-sm text-slate-600">
				Expresiones regulares aplicadas por las reglas R-02 (1FN), R-07 (NOT NULL) y R-08
				(nomenclatura).
			</p>
		</div>

		<div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
			<table class="w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-slate-200 bg-slate-50 text-slate-500">
						<th class="px-4 py-3 font-medium">Regla</th>
						<th class="px-4 py-3 font-medium">Tipo de patrón</th>
						<th class="px-4 py-3 font-medium">Expresión regular</th>
						<th class="px-4 py-3 font-medium">Descripción</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-slate-100">
					{#each patrones as patron (patron.id_patron)}
						<tr class="hover:bg-slate-50/70">
							<td class="px-4 py-3 font-mono font-semibold text-slate-900">{patron.id_regla}</td>
							<td class="px-4 py-3 font-mono text-slate-700">{patron.tipo_patron}</td>
							<td class="px-4 py-3 font-mono text-blue-700">{patron.expresion}</td>
							<td class="px-4 py-3 text-slate-600">{patron.descripcion}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Configuración del dialecto SQL -->
	<section class="space-y-3">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<div>
				<h2 class="text-lg font-semibold text-slate-900">
					Equivalencias de Tipos y Reglas de Parseo
				</h2>
				<p class="mt-0.5 text-sm text-slate-600">
					Mapeo a grupos canónicos usado para validar sintaxis DDL y compatibilidad PK/FK.
				</p>
			</div>

			<div class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
				{#each ['PostgreSQL', 'MySQL'] as sgbdOpt (sgbdOpt)}
					<button
						type="button"
						onclick={() => onChangeSgbd(sgbdOpt as Sgbd)}
						class={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
							selectedSgbd === sgbdOpt
								? 'bg-white text-slate-900 shadow-xs'
								: 'text-slate-600 hover:text-slate-900'
						}`}
					>
						{sgbdOpt}
					</button>
				{/each}
			</div>
		</div>

		{#if configSgbd}
			<div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
				<div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
					<div class="border-b border-slate-200 px-4 py-3">
						<h3 class="text-sm font-semibold text-slate-900">
							Tipos válidos en {configSgbd.sgbd}
						</h3>
					</div>
					<table class="w-full border-collapse text-left text-xs">
						<thead>
							<tr class="border-b border-slate-200 bg-slate-50 text-slate-500">
								<th class="px-4 py-2.5 font-medium">Tipo SQL</th>
								<th class="px-4 py-2.5 font-medium">Grupo canónico</th>
								<th class="px-4 py-2.5 font-medium">Long.</th>
								<th class="px-4 py-2.5 font-medium">Notas</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-slate-100">
							{#each configSgbd.tipos_validos as t (t.tipo_declarado)}
								<tr>
									<td class="px-4 py-2.5 font-mono font-semibold text-slate-900">
										{t.tipo_declarado}
									</td>
									<td class="px-4 py-2.5 font-mono text-blue-700">{t.grupo_canonico}</td>
									<td class="px-4 py-2.5 text-slate-600">
										{t.requiere_longitud ? 'Obligatoria' : 'Opcional'}
									</td>
									<td class="px-4 py-2.5 text-slate-600">{t.notas_lectura}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>

				<div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
					<div class="border-b border-slate-200 px-4 py-3">
						<h3 class="text-sm font-semibold text-slate-900">
							Reglas de Parseo ({configSgbd.sgbd})
						</h3>
					</div>
					<table class="w-full border-collapse text-left text-xs">
						<thead>
							<tr class="border-b border-slate-200 bg-slate-50 text-slate-500">
								<th class="px-4 py-2.5 font-medium">ID</th>
								<th class="px-4 py-2.5 font-medium">Fase</th>
								<th class="px-4 py-2.5 font-medium">Regla y mensaje</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-slate-100">
							{#each configSgbd.reglas_parseo as rp (rp.id_regla_parseo)}
								<tr>
									<td class="px-4 py-2.5 align-top font-mono font-semibold text-slate-900">
										{rp.id_regla_parseo}
									</td>
									<td class="px-4 py-2.5 align-top font-mono text-slate-600">
										{rp.fase_lectura}
									</td>
									<td class="px-4 py-2.5 align-top">
										<p class="font-medium text-slate-800">{rp.patron_o_regla}</p>
										<p class="mt-0.5 text-slate-500">{rp.mensaje_error}</p>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		{/if}
	</section>
</div>
