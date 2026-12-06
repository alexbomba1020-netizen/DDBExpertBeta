<script lang="ts">
	import type { ApiErrorResponse, EvaluateResponse, Prioridad } from '$lib/types/dbexpert';

	interface Props {
		resultado: EvaluateResponse | null;
		apiError: ApiErrorResponse['error'] | null;
		isLoading: boolean;
		onRunAudit: () => void;
	}

	let { resultado, apiError, isLoading, onRunAudit }: Props = $props();

	let filtroPrioridad = $state<'Todas' | Prioridad>('Todas');
	let filtroTabla = $state<string>('Todas');
	let busqueda = $state<string>('');

	const tablasDisponibles = $derived(
		resultado ? resultado.traza_inferencia.map((t) => t.tabla) : []
	);

	const hallazgosFiltrados = $derived.by(() => {
		if (!resultado) return [];
		const q = busqueda.trim().toLowerCase();
		return resultado.hallazgos.filter((h) => {
			if (filtroPrioridad !== 'Todas' && h.prioridad !== filtroPrioridad) return false;
			if (filtroTabla !== 'Todas' && h.tabla !== filtroTabla) return false;
			if (q) {
				const haystack =
					`${h.id_regla} ${h.tabla} ${h.atributo ?? ''} ${h.mensaje_corto} ${h.explicacion} ${h.recomendacion}`.toLowerCase();
				if (!haystack.includes(q)) return false;
			}
			return true;
		});
	});

	function getPriorityBadgeStyles(prioridad: Prioridad): string {
		if (prioridad === 'Alta') {
			return 'border-red-200 bg-red-50 text-red-700';
		}
		if (prioridad === 'Media') {
			return 'border-amber-200 bg-amber-50 text-amber-800';
		}
		return 'border-emerald-200 bg-emerald-50 text-emerald-700';
	}
</script>

{#if isLoading}
	<div class="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
		<div class="h-5 w-48 animate-pulse rounded bg-slate-200"></div>
		<div class="grid grid-cols-4 gap-3">
			<div class="h-16 animate-pulse rounded-lg bg-slate-100"></div>
			<div class="h-16 animate-pulse rounded-lg bg-slate-100"></div>
			<div class="h-16 animate-pulse rounded-lg bg-slate-100"></div>
			<div class="h-16 animate-pulse rounded-lg bg-slate-100"></div>
		</div>
		<div class="h-28 animate-pulse rounded-lg bg-slate-100"></div>
		<div class="h-28 animate-pulse rounded-lg bg-slate-100"></div>
	</div>
{:else if apiError}
	<div class="rounded-xl border border-red-200 bg-white p-6">
		<div class="flex items-start gap-3">
			<div
				class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600"
			>
				<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<circle cx="12" cy="12" r="10" />
					<line x1="12" y1="8" x2="12" y2="12" />
					<line x1="12" y1="16" x2="12.01" y2="16" />
				</svg>
			</div>
			<div class="min-w-0 flex-1">
				<div class="flex flex-wrap items-center gap-2 text-xs text-red-700">
					<span class="font-semibold">Error de validación</span>
					<span aria-hidden="true">·</span>
					<span class="font-mono">{apiError.code}</span>
					{#if apiError.details?.regla_parseo_id}
						<span aria-hidden="true">·</span>
						<span class="font-mono">{apiError.details.regla_parseo_id}</span>
					{/if}
				</div>
				<h3 class="mt-1 text-base font-semibold text-slate-900">{apiError.message}</h3>

				{#if apiError.details}
					<div
						class="mt-4 grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-3"
					>
						{#if apiError.details.linea !== undefined}
							<div>
								<span class="text-slate-500">Ubicación</span>
								<p class="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
									Línea {apiError.details.linea}, Columna {apiError.details.columna ?? 1}
								</p>
							</div>
						{/if}
						{#if apiError.details.token_inesperado}
							<div>
								<span class="text-slate-500">Token inesperado</span>
								<p class="mt-0.5 font-mono font-semibold text-red-700">
									{apiError.details.token_inesperado}
								</p>
							</div>
						{/if}
						{#if apiError.details.sugerencia}
							<div class="border-t border-slate-200 pt-2.5 sm:col-span-3">
								<span class="text-slate-500">Sugerencia de corrección</span>
								<p class="mt-0.5 text-sm text-slate-800">{apiError.details.sugerencia}</p>
							</div>
						{/if}
					</div>
				{/if}
			</div>
		</div>
	</div>
{:else if !resultado}
	<div class="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
		<h3 class="text-base font-semibold text-slate-900">Listo para auditar el esquema</h3>
		<p class="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
			Escriba o cargue sentencias <code class="font-mono text-slate-700">CREATE TABLE</code> o capture
			tablas en el formulario y ejecute el motor de inferencia.
		</p>
		<button
			type="button"
			onclick={onRunAudit}
			class="mt-5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-blue-800"
		>
			Ejecutar Auditoría
		</button>
	</div>
{:else}
	<div class="space-y-5">
		<!-- Resumen del semáforo -->
		<div class="rounded-xl border border-slate-200 bg-white p-5">
			<div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
				<div>
					<div class="flex items-center gap-2 text-xs text-slate-500">
						<span>Diagnóstico completo</span>
						<span aria-hidden="true">·</span>
						<span>{resultado.sgbd}</span>
						<span aria-hidden="true">·</span>
						<span class="tabular-nums">{resultado.traza_inferencia.length} tablas evaluadas</span>
					</div>
					<h2 class="mt-1 text-lg font-semibold text-slate-900">
						{resultado.estado === 'sin_errores'
							? 'Esquema válido sin hallazgos estructurales'
							: `Se detectaron ${resultado.resumen_semaforo.total_hallazgos} hallazgos priorizados`}
					</h2>
				</div>

				<div
					class={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
						resultado.estado === 'sin_errores'
							? 'border-emerald-200 bg-emerald-50 text-emerald-700'
							: 'border-slate-200 bg-slate-50 text-slate-800'
					}`}
				>
					{#if resultado.estado === 'sin_errores'}
						<svg
							class="h-4 w-4"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<polyline points="20 6 9 17 4 12" />
						</svg>
						<span>Sin errores</span>
					{:else}
						<span>Requiere revisión</span>
					{/if}
				</div>
			</div>

			<div class="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
				<div>
					<p class="text-xs text-slate-500">Total hallazgos</p>
					<p class="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
						{resultado.resumen_semaforo.total_hallazgos}
					</p>
				</div>
				<div>
					<p class="text-xs font-medium text-red-700">Alta · Rojo (Integridad)</p>
					<p class="mt-1 font-mono text-2xl font-semibold text-red-700 tabular-nums">
						{resultado.resumen_semaforo.alta_rojo}
					</p>
				</div>
				<div>
					<p class="text-xs font-medium text-amber-700">Media · Amarillo (Normalización)</p>
					<p class="mt-1 font-mono text-2xl font-semibold text-amber-700 tabular-nums">
						{resultado.resumen_semaforo.media_amarillo}
					</p>
				</div>
				<div>
					<p class="text-xs font-medium text-emerald-700">Baja · Verde (Buenas prácticas)</p>
					<p class="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
						{resultado.resumen_semaforo.baja_verde}
					</p>
				</div>
			</div>
		</div>

		{#if resultado.estado === 'sin_errores'}
			<div class="rounded-xl border border-emerald-200 bg-white p-6">
				<h3 class="text-sm font-semibold text-emerald-800">
					Todas las variables aplicables cumplen con los criterios del motor
				</h3>
				<p class="mt-1 text-sm text-slate-600">
					Cada tabla cuenta con clave primaria definida, atributos atómicos en 1FN, integridad
					referencial consistente y restricciones de nulidad recomendadas. Revise la pestaña de
					Traza de Inferencia para ver la evaluación variable por variable.
				</p>
			</div>
		{:else}
			<!-- Controles de filtrado -->
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
					{#each ['Todas', 'Alta', 'Media', 'Baja'] as nivel (nivel)}
						<button
							type="button"
							onclick={() => (filtroPrioridad = nivel as typeof filtroPrioridad)}
							class={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
								filtroPrioridad === nivel
									? 'bg-white text-slate-900 shadow-xs'
									: 'text-slate-600 hover:text-slate-900'
							}`}
						>
							{nivel}
						</button>
					{/each}
				</div>

				<div class="flex flex-wrap items-center gap-2">
					<select
						bind:value={filtroTabla}
						aria-label="Filtrar por tabla"
						class="rounded-lg border-slate-300 bg-white text-xs text-slate-700 focus:border-blue-600 focus:ring-blue-600"
					>
						<option value="Todas">Todas las tablas</option>
						{#each tablasDisponibles as tabla (tabla)}
							<option value={tabla}>{tabla}</option>
						{/each}
					</select>

					<input
						type="search"
						bind:value={busqueda}
						placeholder="Buscar regla, columna o texto..."
						aria-label="Buscar hallazgos"
						class="w-56 rounded-lg border-slate-300 bg-white text-xs text-slate-800 focus:border-blue-600 focus:ring-blue-600"
					/>
				</div>
			</div>

			<!-- Lista de hallazgos -->
			{#if hallazgosFiltrados.length === 0}
				<div
					class="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500"
				>
					No hay hallazgos que coincidan con el filtro seleccionado.
				</div>
			{:else}
				<div class="space-y-3">
					{#each hallazgosFiltrados as hallazgo, idx (`${hallazgo.id_regla}-${hallazgo.tabla}-${hallazgo.atributo ?? 'table'}-${idx}`)}
						<article class="rounded-xl border border-slate-200 bg-white p-4">
							<div class="flex flex-wrap items-start justify-between gap-3">
								<div class="min-w-0 flex-1">
									<div class="flex flex-wrap items-center gap-2 text-xs text-slate-500">
										<span class="font-mono font-semibold text-slate-800">{hallazgo.id_regla}</span>
										<span aria-hidden="true">·</span>
										<span class="font-mono text-slate-600">{hallazgo.variable}</span>
										<span aria-hidden="true">·</span>
										<span class="font-mono font-medium text-slate-900">
											{hallazgo.tabla}{hallazgo.atributo ? `.${hallazgo.atributo}` : ''}
										</span>
									</div>
									<h3 class="mt-1 text-base font-semibold text-slate-900">
										{hallazgo.mensaje_corto}
									</h3>
								</div>

								<div
									class={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${getPriorityBadgeStyles(
										hallazgo.prioridad
									)}`}
								>
									{#if hallazgo.prioridad === 'Alta'}
										<svg
											class="h-3.5 w-3.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="2"
										>
											<circle cx="12" cy="12" r="10" />
											<line x1="15" y1="9" x2="9" y2="15" />
											<line x1="9" y1="9" x2="15" y2="15" />
										</svg>
									{:else if hallazgo.prioridad === 'Media'}
										<svg
											class="h-3.5 w-3.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="2"
										>
											<path
												d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
											/>
											<line x1="12" y1="9" x2="12" y2="13" />
											<line x1="12" y1="17" x2="12.01" y2="17" />
										</svg>
									{:else}
										<svg
											class="h-3.5 w-3.5"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="2"
										>
											<circle cx="12" cy="12" r="10" />
											<line x1="12" y1="16" x2="12" y2="12" />
											<line x1="12" y1="8" x2="12.01" y2="8" />
										</svg>
									{/if}
									<span>Prioridad {hallazgo.prioridad} · {hallazgo.semaforo}</span>
								</div>
							</div>

							<div
								class="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2"
							>
								<div>
									<p class="text-xs font-medium text-slate-500">Por qué representa un riesgo</p>
									<p class="mt-0.5 text-sm text-slate-700">{hallazgo.explicacion}</p>
								</div>
								<div>
									<p class="text-xs font-medium text-slate-500">Recomendación de corrección</p>
									<p class="mt-0.5 text-sm font-medium text-slate-900">{hallazgo.recomendacion}</p>
								</div>
							</div>

							<p class="mt-2.5 text-xs text-slate-500">
								Referencia: {hallazgo.referencia_tecnica}
							</p>
						</article>
					{/each}
				</div>
			{/if}
		{/if}
	</div>
{/if}
