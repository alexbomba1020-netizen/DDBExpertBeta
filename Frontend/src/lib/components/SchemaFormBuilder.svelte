<script lang="ts">
	import type {
		AtributoInput,
		Cardinalidad,
		DependenciaFuncional,
		Sgbd,
		TablaInput
	} from '$lib/types/dbexpert';

	interface TipoOption {
		tipo_declarado: string;
		grupo_canonico: string;
		requiere_longitud: boolean;
	}

	interface Props {
		sgbd: Sgbd;
		tablas: TablaInput[];
		dependencias: DependenciaFuncional[];
		tiposValidos: TipoOption[];
		onExportToDdl: () => void;
	}

	let {
		sgbd,
		tablas = $bindable(),
		dependencias = $bindable(),
		tiposValidos,
		onExportToDdl
	}: Props = $props();

	let depTabla = $state('');
	let depDeterminantes = $state('');
	let depDependientes = $state('');
	let depError = $state('');

	function addTabla() {
		const idx = tablas.length + 1;
		tablas = [
			...tablas,
			{
				nombre_tabla: `tabla_${idx}`,
				atributos: [
					{
						nombre: `id_tabla_${idx}`,
						tipo_dato: sgbd === 'PostgreSQL' ? 'SERIAL' : 'INT',
						longitud: null,
						es_pk: true,
						not_null: true,
						es_unique: false,
						fk: null
					},
					{
						nombre: 'nombre',
						tipo_dato: 'VARCHAR',
						longitud: '100',
						es_pk: false,
						not_null: true,
						es_unique: false,
						fk: null
					}
				]
			}
		];
	}

	function removeTabla(tableIndex: number) {
		const removedName = tablas[tableIndex]?.nombre_tabla;
		tablas = tablas.filter((_, idx) => idx !== tableIndex);
		if (removedName) {
			dependencias = dependencias.filter(
				(d) => d.tabla.toLowerCase() !== removedName.toLowerCase()
			);
		}
	}

	function addAtributo(tableIndex: number) {
		const current = tablas[tableIndex];
		if (!current) return;
		const newAttr: AtributoInput = {
			nombre: `columna_${current.atributos.length + 1}`,
			tipo_dato: 'VARCHAR',
			longitud: '100',
			es_pk: false,
			not_null: false,
			es_unique: false,
			fk: null
		};
		tablas[tableIndex] = {
			...current,
			atributos: [...current.atributos, newAttr]
		};
	}

	function removeAtributo(tableIndex: number, attrIndex: number) {
		const current = tablas[tableIndex];
		if (!current) return;
		tablas[tableIndex] = {
			...current,
			atributos: current.atributos.filter((_, idx) => idx !== attrIndex)
		};
	}

	function toggleFk(tableIndex: number, attrIndex: number) {
		const current = tablas[tableIndex];
		const attr = current?.atributos[attrIndex];
		if (!attr) return;
		if (attr.fk) {
			attr.fk = null;
		} else {
			const otherTable = tablas.find((_, idx) => idx !== tableIndex);
			const otherPk = otherTable?.atributos.find((a) => a.es_pk) ?? otherTable?.atributos[0];
			attr.fk = {
				tabla_referenciada: otherTable?.nombre_tabla ?? '',
				columna_referenciada: otherPk?.nombre ?? '',
				cardinalidad: '1:N'
			};
		}
	}

	function updateFkField(
		tableIndex: number,
		attrIndex: number,
		field: 'tabla_referenciada' | 'columna_referenciada' | 'cardinalidad',
		value: string
	) {
		const attr = tablas[tableIndex]?.atributos[attrIndex];
		if (!attr?.fk) return;
		if (field === 'cardinalidad') {
			attr.fk.cardinalidad = value as Cardinalidad;
		} else {
			attr.fk[field] = value;
		}
	}

	function onTipoChange(tableIndex: number, attrIndex: number, nuevoTipo: string) {
		const attr = tablas[tableIndex]?.atributos[attrIndex];
		if (!attr) return;
		attr.tipo_dato = nuevoTipo;
		const meta = tiposValidos.find((t) => t.tipo_declarado === nuevoTipo);
		if (meta?.requiere_longitud && !attr.longitud) {
			attr.longitud = '100';
		} else if (meta && !meta.requiere_longitud) {
			attr.longitud = null;
		}
	}

	function addDependencia() {
		depError = '';
		const targetTable = depTabla || tablas[0]?.nombre_tabla || '';
		const dets = depDeterminantes
			.split(',')
			.map((s) => s.trim())
			.filter(Boolean);
		const deps = depDependientes
			.split(',')
			.map((s) => s.trim())
			.filter(Boolean);

		if (!targetTable) {
			depError = 'Seleccione una tabla existente para registrar la dependencia funcional.';
			return;
		}
		if (dets.length === 0 || deps.length === 0) {
			depError = 'Indique al menos un atributo determinante y uno dependiente separados por coma.';
			return;
		}

		dependencias = [
			...dependencias,
			{
				tabla: targetTable,
				determinantes: dets,
				dependientes: deps
			}
		];
		depDeterminantes = '';
		depDependientes = '';
	}

	function removeDependencia(idx: number) {
		dependencias = dependencias.filter((_, i) => i !== idx);
	}
</script>

<div class="space-y-6">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div class="text-sm text-slate-600">
			<span>{tablas.length} {tablas.length === 1 ? 'tabla' : 'tablas'}</span>
			<span aria-hidden="true" class="mx-1.5 text-slate-300">·</span>
			<span>
				{dependencias.length}
				{dependencias.length === 1 ? 'dependencia funcional' : 'dependencias funcionales'}
			</span>
		</div>
		<div class="flex items-center gap-2">
			<button
				type="button"
				onclick={onExportToDdl}
				disabled={tablas.length === 0}
				class="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium whitespace-nowrap text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
			>
				Convertir a SQL DDL
			</button>
			<button
				type="button"
				onclick={addTabla}
				class="shrink-0 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-white transition-colors hover:bg-slate-800"
			>
				+ Agregar tabla
			</button>
		</div>
	</div>

	{#if tablas.length === 0}
		<div class="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
			<p class="text-sm font-medium text-slate-900">No hay tablas capturadas en el formulario</p>
			<p class="mt-1 text-xs text-slate-500">
				Agregue una tabla manualmente o cargue un script desde el editor SQL DDL.
			</p>
			<button
				type="button"
				onclick={addTabla}
				class="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium whitespace-nowrap text-white hover:bg-slate-800"
			>
				Crear primera tabla
			</button>
		</div>
	{:else}
		<div class="space-y-5">
			{#each tablas as tabla, tIdx (tIdx)}
				<div class="rounded-xl border border-slate-200 bg-white">
					<div
						class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3"
					>
						<div class="flex min-w-0 flex-1 items-center gap-3">
							<label
								class="text-xs font-medium whitespace-nowrap text-slate-500"
								for={`tabla-${tIdx}`}
							>
								Tabla
							</label>
							<input
								id={`tabla-${tIdx}`}
								type="text"
								bind:value={tabla.nombre_tabla}
								placeholder="nombre_tabla"
								class="w-full max-w-xs rounded-lg border-slate-300 font-mono text-sm font-semibold text-slate-900 focus:border-blue-600 focus:ring-blue-600"
							/>
							<span class="text-xs whitespace-nowrap text-slate-500 tabular-nums">
								{tabla.atributos.length}
								{tabla.atributos.length === 1 ? 'atributo' : 'atributos'}
							</span>
						</div>
						<div class="flex items-center gap-2">
							<button
								type="button"
								onclick={() => addAtributo(tIdx)}
								class="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-700 hover:bg-slate-100"
							>
								+ Atributo
							</button>
							<button
								type="button"
								onclick={() => removeTabla(tIdx)}
								class="shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-red-600 hover:bg-red-50"
							>
								Eliminar tabla
							</button>
						</div>
					</div>

					<div class="overflow-x-auto">
						<table class="w-full border-collapse text-left text-xs">
							<thead>
								<tr class="border-b border-slate-200 bg-slate-50/70 text-slate-500">
									<th class="px-3 py-2.5 font-medium">Atributo</th>
									<th class="px-3 py-2.5 font-medium">Tipo ({sgbd})</th>
									<th class="w-20 px-3 py-2.5 font-medium">Long.</th>
									<th class="w-12 px-3 py-2.5 text-center font-medium">PK</th>
									<th class="w-16 px-3 py-2.5 text-center font-medium">NOT NULL</th>
									<th class="w-14 px-3 py-2.5 text-center font-medium">UNIQUE</th>
									<th class="px-3 py-2.5 font-medium">Clave Foránea (FK)</th>
									<th class="w-16 px-3 py-2.5 text-right font-medium">Acción</th>
								</tr>
							</thead>
							<tbody class="divide-y divide-slate-100">
								{#each tabla.atributos as attr, aIdx (aIdx)}
									<tr class="hover:bg-slate-50/60">
										<td class="px-3 py-2 align-top">
											<input
												type="text"
												bind:value={attr.nombre}
												aria-label="Nombre del atributo"
												class="w-full min-w-[130px] rounded-md border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
											/>
										</td>
										<td class="px-3 py-2 align-top">
											<select
												value={attr.tipo_dato}
												onchange={(e) => onTipoChange(tIdx, aIdx, e.currentTarget.value)}
												aria-label="Tipo de dato"
												class="w-full min-w-[110px] rounded-md border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
											>
												{#each tiposValidos as tipo (tipo.tipo_declarado)}
													<option value={tipo.tipo_declarado}>{tipo.tipo_declarado}</option>
												{/each}
												{#if !tiposValidos.some((t) => t.tipo_declarado === attr.tipo_dato)}
													<option value={attr.tipo_dato}>{attr.tipo_dato}</option>
												{/if}
											</select>
										</td>
										<td class="px-3 py-2 align-top">
											<input
												type="text"
												bind:value={attr.longitud}
												placeholder="—"
												aria-label="Longitud"
												class="w-16 rounded-md border-slate-300 font-mono text-xs text-slate-900 tabular-nums focus:border-blue-600 focus:ring-blue-600"
											/>
										</td>
										<td class="px-3 py-2.5 text-center align-top">
											<input
												type="checkbox"
												bind:checked={attr.es_pk}
												onchange={() => {
													if (attr.es_pk) attr.not_null = true;
												}}
												aria-label="Es clave primaria"
												class="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
											/>
										</td>
										<td class="px-3 py-2.5 text-center align-top">
											<input
												type="checkbox"
												bind:checked={attr.not_null}
												aria-label="No nulo"
												class="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
											/>
										</td>
										<td class="px-3 py-2.5 text-center align-top">
											<input
												type="checkbox"
												bind:checked={attr.es_unique}
												aria-label="Único"
												class="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
											/>
										</td>
										<td class="px-3 py-2 align-top">
											{#if attr.fk}
												<div class="flex flex-wrap items-center gap-1.5">
													<input
														type="text"
														value={attr.fk.tabla_referenciada}
														oninput={(e) =>
															updateFkField(
																tIdx,
																aIdx,
																'tabla_referenciada',
																e.currentTarget.value
															)}
														placeholder="tabla_ref"
														aria-label="Tabla referenciada"
														class="w-24 rounded-md border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
													/>
													<span class="text-slate-400">.</span>
													<input
														type="text"
														value={attr.fk.columna_referenciada}
														oninput={(e) =>
															updateFkField(
																tIdx,
																aIdx,
																'columna_referenciada',
																e.currentTarget.value
															)}
														placeholder="col_ref"
														aria-label="Columna referenciada"
														class="w-24 rounded-md border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
													/>
													<select
														value={attr.fk.cardinalidad}
														onchange={(e) =>
															updateFkField(tIdx, aIdx, 'cardinalidad', e.currentTarget.value)}
														aria-label="Cardinalidad"
														class="rounded-md border-slate-300 text-xs text-slate-700 focus:border-blue-600 focus:ring-blue-600"
													>
														<option value="1:1">1:1</option>
														<option value="1:N">1:N</option>
														<option value="N:M">N:M</option>
													</select>
													<button
														type="button"
														onclick={() => toggleFk(tIdx, aIdx)}
														class="px-1.5 py-1 text-xs text-slate-500 hover:text-red-600"
													>
														Quitar
													</button>
												</div>
											{:else}
												<button
													type="button"
													onclick={() => toggleFk(tIdx, aIdx)}
													class="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-slate-600 hover:bg-slate-100"
												>
													+ Referencia FK
												</button>
											{/if}
										</td>
										<td class="px-3 py-2 text-right align-top">
											<button
												type="button"
												onclick={() => removeAtributo(tIdx, aIdx)}
												disabled={tabla.atributos.length <= 1}
												class="rounded px-2 py-1 text-xs text-slate-500 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
											>
												Quitar
											</button>
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>
			{/each}
		</div>
	{/if}

	<!-- Declaración de dependencias funcionales para 2FN y 3FN -->
	<div class="rounded-xl border border-slate-200 bg-white p-4">
		<div class="mb-3">
			<h3 class="text-sm font-semibold text-slate-900">
				Dependencias Funcionales Declaradas (Evaluación 2FN y 3FN)
			</h3>
			<p class="mt-0.5 text-xs text-slate-500">
				La documentación señala que las dependencias de 2FN y 3FN no siempre se deducen del SQL DDL;
				declárelas aquí para activar las reglas R-03 y R-04.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
			<div class="sm:col-span-3">
				<label class="mb-1 block text-xs font-medium text-slate-600" for="dep-tabla">Tabla</label>
				<select
					id="dep-tabla"
					value={depTabla || tablas[0]?.nombre_tabla || ''}
					onchange={(e) => (depTabla = e.currentTarget.value)}
					class="w-full rounded-lg border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
				>
					{#each tablas as tabla, idx (idx)}
						<option value={tabla.nombre_tabla}>{tabla.nombre_tabla}</option>
					{/each}
				</select>
			</div>
			<div class="sm:col-span-4">
				<label class="mb-1 block text-xs font-medium text-slate-600" for="dep-det">
					Determinantes (ej. id_alumno)
				</label>
				<input
					id="dep-det"
					type="text"
					bind:value={depDeterminantes}
					placeholder="col1, col2"
					class="w-full rounded-lg border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
				/>
			</div>
			<div class="sm:col-span-3">
				<label class="mb-1 block text-xs font-medium text-slate-600" for="dep-res">
					Dependientes (ej. nombre_alumno)
				</label>
				<input
					id="dep-res"
					type="text"
					bind:value={depDependientes}
					placeholder="col_dep"
					class="w-full rounded-lg border-slate-300 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
				/>
			</div>
			<div class="flex items-end sm:col-span-2">
				<button
					type="button"
					onclick={addDependencia}
					class="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium whitespace-nowrap text-slate-800 hover:bg-slate-100"
				>
					+ Agregar
				</button>
			</div>
		</div>

		{#if depError}
			<p class="mt-2 text-xs text-red-600">{depError}</p>
		{/if}

		{#if dependencias.length > 0}
			<div class="mt-3 divide-y divide-slate-100 rounded-lg border border-slate-200">
				{#each dependencias as dep, idx (idx)}
					<div class="flex items-center justify-between gap-3 px-3 py-2 text-xs">
						<div class="font-mono text-slate-800">
							<span class="font-semibold">{dep.tabla}</span>:
							<span>({dep.determinantes.join(', ')})</span>
							<span class="mx-1.5 text-slate-400">→</span>
							<span>({dep.dependientes.join(', ')})</span>
						</div>
						<button
							type="button"
							onclick={() => removeDependencia(idx)}
							class="text-xs text-slate-500 hover:text-red-600"
						>
							Eliminar
						</button>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>
