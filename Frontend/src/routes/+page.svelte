<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import ApiContractView from '$lib/components/ApiContractView.svelte';
	import DiagnosticReport from '$lib/components/DiagnosticReport.svelte';
	import InferenceTraceView from '$lib/components/InferenceTraceView.svelte';
	import KnowledgeBaseView from '$lib/components/KnowledgeBaseView.svelte';
	import SchemaFormBuilder from '$lib/components/SchemaFormBuilder.svelte';
	import { SCHEMA_PRESETS, tablasToDdl, type SchemaPreset } from '$lib/data/presets';
	import type {
		ApiErrorResponse,
		DependenciaFuncional,
		EvaluateResponse,
		ModoCaptura,
		PatronHeuristico,
		ReglaLogica,
		ReglaParseo,
		Sgbd,
		TablaInput
	} from '$lib/types/dbexpert';

	type ActivePage = 'auditoria' | 'conocimiento' | 'ejemplos' | 'api';
	type ResultTab = 'reporte' | 'traza';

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

	const DEFAULT_PRESET = SCHEMA_PRESETS[0];

	let activePage = $state<ActivePage>('auditoria');
	let resultTab = $state<ResultTab>('reporte');
	let sgbd = $state<Sgbd>(DEFAULT_PRESET.sgbd);
	let modoCaptura = $state<ModoCaptura>(DEFAULT_PRESET.modo_captura);
	let scriptDdl = $state<string>(DEFAULT_PRESET.script_ddl);
	let tablasForm = $state<TablaInput[]>([]);
	let dependencias = $state<DependenciaFuncional[]>([]);

	let isEvaluating = $state<boolean>(false);
	let isParsingToForm = $state<boolean>(false);
	let resultado = $state<EvaluateResponse | null>(null);
	let apiError = $state<ApiErrorResponse['error'] | null>(null);

	let reglas = $state<ReglaLogica[]>([]);
	let patrones = $state<PatronHeuristico[]>([]);
	let dialectConfig = $state<DialectConfig | null>(null);

	const lineCount = $derived(Math.max(1, scriptDdl.split('\n').length));
	const errorLine = $derived(
		apiError?.code === 'DDL_SYNTAX_ERROR' ? (apiError.details?.linea ?? null) : null
	);

	async function loadKnowledgeConfig(targetSgbd: Sgbd) {
		try {
			const res = await fetch(`/api/v1/config/${targetSgbd}`);
			if (res.ok) {
				dialectConfig = await res.json();
			}
		} catch {
			// Ignore transient fetch issues on initial hydration
		}
	}

	async function loadRules() {
		try {
			const res = await fetch('/api/v1/rules');
			if (res.ok) {
				const data = await res.json();
				reglas = data.reglas ?? [];
				patrones = data.patrones_heuristicos ?? [];
			}
		} catch {
			// Ignore transient fetch issues
		}
	}

	async function runAudit() {
		activePage = 'auditoria';
		isEvaluating = true;
		apiError = null;

		try {
			const payload =
				modoCaptura === 'script'
					? {
							sgbd,
							modo_captura: 'script',
							script_ddl: scriptDdl,
							tablas: null,
							dependencias_declaradas: dependencias
						}
					: {
							sgbd,
							modo_captura: 'formulario',
							script_ddl: null,
							tablas: tablasForm,
							dependencias_declaradas: dependencias
						};

			const res = await fetch('/api/v1/evaluate', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload)
			});

			const data = await res.json();
			if (!res.ok) {
				resultado = null;
				apiError = data.error ?? {
					code: 'VALIDATION_ERROR',
					message: 'No se pudo procesar el esquema.'
				};
			} else {
				resultado = data as EvaluateResponse;
				apiError = null;
			}
		} catch {
			resultado = null;
			apiError = {
				code: 'KNOWLEDGE_BASE_UNAVAILABLE',
				message: 'No se pudo conectar con el motor de inferencia.'
			};
		} finally {
			isEvaluating = false;
		}
	}

	async function parseScriptToForm() {
		isParsingToForm = true;
		apiError = null;
		try {
			const res = await fetch('/api/v1/parse', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ sgbd, script_ddl: scriptDdl })
			});
			const data = await res.json();
			if (!res.ok) {
				apiError = data.error ?? {
					code: 'DDL_SYNTAX_ERROR',
					message: 'No se pudo convertir el script al formulario.'
				};
				return;
			}
			tablasForm = data.tablas ?? [];
			modoCaptura = 'formulario';
		} finally {
			isParsingToForm = false;
		}
	}

	function exportFormToDdl() {
		scriptDdl = tablasToDdl(tablasForm, sgbd);
		modoCaptura = 'script';
	}

	function handleSgbdChange(nuevo: Sgbd) {
		sgbd = nuevo;
		void loadKnowledgeConfig(nuevo);
	}

	async function loadPreset(preset: SchemaPreset) {
		sgbd = preset.sgbd;
		modoCaptura = preset.modo_captura;
		scriptDdl = preset.script_ddl;
		tablasForm = structuredClone(preset.tablas);
		dependencias = structuredClone(preset.dependencias_declaradas);
		activePage = 'auditoria';
		resultTab = 'reporte';
		await loadKnowledgeConfig(preset.sgbd);
		await runAudit();
	}

	onMount(() => {
		void loadRules();
		void loadKnowledgeConfig(sgbd);
		void runAudit();
	});
</script>

<div class="flex min-h-screen flex-col">
	<!-- Top Bar Contract: 3 zones separated by gap-8 -->
	<header class="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
		<div class="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
			<!-- Zone 1: Single-line Brand wordmark -->
			<a
				href={resolve('/')}
				class="shrink-0 font-display text-lg font-bold tracking-tight whitespace-nowrap text-slate-900"
			>
				DB Expert
			</a>

			<!-- Zone 2: 4 concise single-line nav links -->
			<nav
				aria-label="Navegación principal"
				class="hidden items-center gap-6 text-sm font-medium md:flex"
			>
				<button
					type="button"
					onclick={() => (activePage = 'auditoria')}
					class={`shrink-0 py-1 whitespace-nowrap transition-colors ${
						activePage === 'auditoria'
							? 'text-blue-700 underline decoration-2 underline-offset-8'
							: 'text-slate-600 hover:text-slate-900'
					}`}
				>
					Auditoría
				</button>
				<button
					type="button"
					onclick={() => (activePage = 'conocimiento')}
					class={`shrink-0 py-1 whitespace-nowrap transition-colors ${
						activePage === 'conocimiento'
							? 'text-blue-700 underline decoration-2 underline-offset-8'
							: 'text-slate-600 hover:text-slate-900'
					}`}
				>
					Base de Conocimiento
				</button>
				<button
					type="button"
					onclick={() => (activePage = 'ejemplos')}
					class={`shrink-0 py-1 whitespace-nowrap transition-colors ${
						activePage === 'ejemplos'
							? 'text-blue-700 underline decoration-2 underline-offset-8'
							: 'text-slate-600 hover:text-slate-900'
					}`}
				>
					Casos de Prueba
				</button>
				<button
					type="button"
					onclick={() => (activePage = 'api')}
					class={`shrink-0 py-1 whitespace-nowrap transition-colors ${
						activePage === 'api'
							? 'text-blue-700 underline decoration-2 underline-offset-8'
							: 'text-slate-600 hover:text-slate-900'
					}`}
				>
					API REST
				</button>
			</nav>

			<!-- Zone 3: 1 Primary CTA -->
			<div class="flex shrink-0 items-center">
				<button
					type="button"
					onclick={runAudit}
					disabled={isEvaluating}
					class="shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-60"
				>
					{isEvaluating ? 'Evaluando...' : 'Ejecutar Auditoría'}
				</button>
			</div>
		</div>

		<!-- Mobile compact navigation -->
		<div
			class="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden"
		>
			{#each [{ id: 'auditoria', label: 'Auditoría' }, { id: 'conocimiento', label: 'Base de Conocimiento' }, { id: 'ejemplos', label: 'Casos de Prueba' }, { id: 'api', label: 'API REST' }] as navItem (navItem.id)}
				<button
					type="button"
					onclick={() => (activePage = navItem.id as ActivePage)}
					class={`shrink-0 text-xs font-medium whitespace-nowrap ${
						activePage === navItem.id ? 'font-semibold text-blue-700' : 'text-slate-600'
					}`}
				>
					{navItem.label}
				</button>
			{/each}
		</div>
	</header>

	<main class="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6">
		{#if activePage === 'auditoria'}
			<!-- Context bar & Workspace toolbar -->
			<div
				class="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5"
			>
				<div>
					<h1 class="text-2xl font-bold tracking-tight text-slate-900">
						Auditoría Estática de Esquemas Relacionales
					</h1>
					<p class="mt-1 text-sm text-slate-600">
						Motor determinista con 8 reglas SI–ENTONCES y encadenamiento hacia adelante para MySQL y
						PostgreSQL.
					</p>
				</div>

				<div class="flex flex-wrap items-center gap-3">
					<!-- Dialect switcher -->
					<div
						class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1"
						role="group"
						aria-label="Selector de SGBD"
					>
						{#each ['PostgreSQL', 'MySQL'] as opt (opt)}
							<button
								type="button"
								onclick={() => handleSgbdChange(opt as Sgbd)}
								class={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
									sgbd === opt
										? 'bg-white text-slate-900 shadow-xs'
										: 'text-slate-600 hover:text-slate-900'
								}`}
							>
								{opt}
							</button>
						{/each}
					</div>

					<!-- Input mode switcher -->
					<div
						class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1"
						role="group"
						aria-label="Modo de captura"
					>
						<button
							type="button"
							onclick={() => (modoCaptura = 'script')}
							class={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
								modoCaptura === 'script'
									? 'bg-white text-slate-900 shadow-xs'
									: 'text-slate-600 hover:text-slate-900'
							}`}
						>
							Script SQL DDL
						</button>
						<button
							type="button"
							onclick={() => (modoCaptura = 'formulario')}
							class={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
								modoCaptura === 'formulario'
									? 'bg-white text-slate-900 shadow-xs'
									: 'text-slate-600 hover:text-slate-900'
							}`}
						>
							Formulario Estructural
						</button>
					</div>
				</div>
			</div>

			<!-- 2-column split workbench -->
			<div class="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
				<!-- Left Column: Módulo 1 Captura del esquema -->
				<section class="space-y-4 xl:col-span-6">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<div>
							<h2 class="text-base font-semibold text-slate-900">
								1. Captura del Esquema ({modoCaptura === 'script' ? 'SQL DDL' : 'Formulario'})
							</h2>
							<p class="text-xs text-slate-500">
								<span>Dialecto {sgbd}</span>
								<span aria-hidden="true" class="mx-1.5">·</span>
								<span>Solo sentencias CREATE TABLE</span>
							</p>
						</div>

						<div class="flex items-center gap-2">
							<select
								aria-label="Cargar ejemplo rápido"
								onchange={(e) => {
									const found = SCHEMA_PRESETS.find((p) => p.id === e.currentTarget.value);
									if (found) void loadPreset(found);
								}}
								class="rounded-lg border-slate-300 bg-white text-xs text-slate-700 focus:border-blue-600 focus:ring-blue-600"
							>
								<option value="">Cargar caso de prueba...</option>
								{#each SCHEMA_PRESETS as preset (preset.id)}
									<option value={preset.id}>{preset.titulo}</option>
								{/each}
							</select>
						</div>
					</div>

					{#if modoCaptura === 'script'}
						<div class="overflow-hidden rounded-xl border border-slate-200 bg-white">
							<div
								class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5"
							>
								<span class="font-mono text-xs text-slate-600 tabular-nums">
									esquema_{sgbd.toLowerCase()}.sql · {lineCount} líneas
								</span>
								<div class="flex items-center gap-2">
									<button
										type="button"
										onclick={parseScriptToForm}
										disabled={isParsingToForm || !scriptDdl.trim()}
										class="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium whitespace-nowrap text-slate-700 hover:bg-slate-50 disabled:opacity-50"
									>
										{isParsingToForm ? 'Extrayendo...' : 'Extraer a Formulario'}
									</button>
									<button
										type="button"
										onclick={() => {
											scriptDdl = '';
											resultado = null;
											apiError = null;
										}}
										class="rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap text-slate-500 hover:bg-slate-200/60 hover:text-slate-800"
									>
										Limpiar
									</button>
								</div>
							</div>

							<div class="flex bg-slate-950 font-mono text-xs leading-6 text-slate-100">
								<div
									aria-hidden="true"
									class="border-r border-slate-800 bg-slate-900/80 px-3 py-3 text-right text-slate-500 tabular-nums select-none"
								>
									{#each Array.from({ length: lineCount }, (_, idx) => idx + 1) as num (num)}
										<div class={errorLine === num ? 'font-bold text-red-400' : ''}>{num}</div>
									{/each}
								</div>
								<textarea
									bind:value={scriptDdl}
									rows={Math.max(15, Math.min(26, lineCount + 2))}
									spellcheck="false"
									aria-label="Editor SQL DDL"
									placeholder="CREATE TABLE ejemplo (&#10;  id_ejemplo INT PRIMARY KEY,&#10;  nombre VARCHAR(100) NOT NULL&#10;);"
									class="w-full resize-y border-0 bg-transparent p-3 font-mono text-xs leading-6 text-slate-100 placeholder:text-slate-600 focus:ring-0"
								></textarea>
							</div>
						</div>

						<!-- Optional functional dependencies quick access even in script mode -->
						<div class="rounded-xl border border-slate-200 bg-white p-4">
							<div class="flex flex-wrap items-center justify-between gap-2">
								<div>
									<h3 class="text-xs font-semibold text-slate-900">
										Dependencias Funcionales (2FN / 3FN)
									</h3>
									<p class="text-xs text-slate-500">
										{dependencias.length === 0
											? 'Ninguna declarada en este análisis. Cambie a Formulario Estructural si desea declarar dependencias parciales o transitivas.'
											: `${dependencias.length} dependencias registradas para evaluación 2FN/3FN.`}
									</p>
								</div>
								<button
									type="button"
									onclick={parseScriptToForm}
									disabled={!scriptDdl.trim()}
									class="text-xs font-medium whitespace-nowrap text-blue-700 hover:underline"
								>
									Declarar en formulario
								</button>
							</div>
						</div>
					{:else}
						<SchemaFormBuilder
							{sgbd}
							bind:tablas={tablasForm}
							bind:dependencias
							tiposValidos={dialectConfig?.tipos_validos ?? []}
							onExportToDdl={exportFormToDdl}
						/>
					{/if}
				</section>

				<!-- Right Column: Módulos 3, 4 y 5 Diagnóstico y Traza -->
				<section class="space-y-4 xl:col-span-6">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<div>
							<h2 class="text-base font-semibold text-slate-900">
								2. Diagnóstico Semaforizado y Motor de Inferencia
							</h2>
							<p class="text-xs text-slate-500">
								Resultados ordenados por gravedad (Alta → Media → Baja) con explicación y
								recomendación.
							</p>
						</div>

						<div class="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
							<button
								type="button"
								onclick={() => (resultTab = 'reporte')}
								class={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
									resultTab === 'reporte'
										? 'bg-white text-slate-900 shadow-xs'
										: 'text-slate-600 hover:text-slate-900'
								}`}
							>
								Reporte de Hallazgos
							</button>
							<button
								type="button"
								onclick={() => (resultTab = 'traza')}
								class={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
									resultTab === 'traza'
										? 'bg-white text-slate-900 shadow-xs'
										: 'text-slate-600 hover:text-slate-900'
								}`}
							>
								Traza y Árbol (8 variables)
							</button>
						</div>
					</div>

					{#if resultTab === 'reporte'}
						<DiagnosticReport
							{resultado}
							{apiError}
							isLoading={isEvaluating}
							onRunAudit={runAudit}
						/>
					{:else}
						<InferenceTraceView
							traza={resultado?.traza_inferencia ?? []}
							tablasAnalizadas={resultado?.tablas_analizadas ?? []}
						/>
					{/if}
				</section>
			</div>
		{:else if activePage === 'conocimiento'}
			<div class="mb-6 border-b border-slate-200 pb-5">
				<h1 class="text-2xl font-bold tracking-tight text-slate-900">
					Base de Conocimiento Explicable
				</h1>
				<p class="mt-1 text-sm text-slate-600">
					Conocimiento declarativo, procedimental y heurístico fundamentado en teoría relacional y
					documentación oficial de MySQL y PostgreSQL.
				</p>
			</div>
			<KnowledgeBaseView
				{reglas}
				{patrones}
				configSgbd={dialectConfig}
				selectedSgbd={sgbd}
				onChangeSgbd={handleSgbdChange}
			/>
		{:else if activePage === 'ejemplos'}
			<div class="mb-6 border-b border-slate-200 pb-5">
				<h1 class="text-2xl font-bold tracking-tight text-slate-900">
					Casos de Prueba y Validación
				</h1>
				<p class="mt-1 text-sm text-slate-600">
					Escenarios del checklist técnico para comprobar reglas de corte, integridad referencial,
					formas normales 1FN–3FN y manejo de errores DDL.
				</p>
			</div>

			<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
				{#each SCHEMA_PRESETS as preset (preset.id)}
					<article
						class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
					>
						<div>
							<div class="flex items-center gap-2 text-xs text-slate-500">
								<span>{preset.sgbd}</span>
								<span aria-hidden="true">·</span>
								<span>{preset.modo_captura === 'script' ? 'Script SQL DDL' : 'Formulario'}</span>
							</div>
							<h2 class="mt-1.5 text-base font-semibold text-slate-900">{preset.titulo}</h2>
							<p class="mt-1.5 text-sm text-slate-600">{preset.descripcion}</p>
						</div>

						<div class="mt-5 border-t border-slate-100 pt-3">
							<button
								type="button"
								onclick={() => loadPreset(preset)}
								class="w-full rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-slate-800"
							>
								Cargar y Auditar
							</button>
						</div>
					</article>
				{/each}
			</div>
		{:else if activePage === 'api'}
			<div class="mb-6 border-b border-slate-200 pb-5">
				<h1 class="text-2xl font-bold tracking-tight text-slate-900">
					Explorador del Contrato REST
				</h1>
				<p class="mt-1 text-sm text-slate-600">
					Inspección en vivo de los endpoints REST implementados para análisis sintáctico y
					evaluación determinista.
				</p>
			</div>
			<ApiContractView />
		{/if}
	</main>

	<footer class="border-t border-slate-200 bg-white">
		<div
			class="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:px-6"
		>
			<span>
				DB Expert · Auditoría Estática de Esquemas Relacionales (UJAT · DACyTI · Lab. IA Grupo B17)
			</span>
			<span>Sistema experto determinista basado en reglas SI–ENTONCES</span>
		</div>
	</footer>
</div>
