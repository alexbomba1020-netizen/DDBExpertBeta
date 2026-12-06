<script lang="ts">
	interface EndpointItem {
		id: string;
		method: 'GET' | 'POST';
		path: string;
		description: string;
		sampleBody?: string;
	}

	const ENDPOINTS: EndpointItem[] = [
		{
			id: 'health',
			method: 'GET',
			path: '/api/v1/health',
			description:
				'Comprueba la disponibilidad de la base de conocimientos y el conteo de reglas y dialectos.'
		},
		{
			id: 'config-pg',
			method: 'GET',
			path: '/api/v1/config/PostgreSQL',
			description: 'Devuelve palabras reservadas, tipos válidos y reglas de parseo para PostgreSQL.'
		},
		{
			id: 'rules',
			method: 'GET',
			path: '/api/v1/rules',
			description: 'Retorna las 8 reglas SI-ENTONCES activas y los 4 patrones heurísticos.'
		},
		{
			id: 'parse',
			method: 'POST',
			path: '/api/v1/parse',
			description:
				'Lee un script_ddl y devuelve la representación JSON de tablas para poblar el formulario.',
			sampleBody: JSON.stringify(
				{
					sgbd: 'PostgreSQL',
					script_ddl: 'CREATE TABLE clientes (id_cliente INT PRIMARY KEY, nombre VARCHAR(100));'
				},
				null,
				2
			)
		},
		{
			id: 'evaluate',
			method: 'POST',
			path: '/api/v1/evaluate',
			description:
				'Endpoint principal: recibe script DDL o tablas JSON y retorna diagnóstico semaforizado + traza.',
			sampleBody: JSON.stringify(
				{
					sgbd: 'PostgreSQL',
					modo_captura: 'script',
					script_ddl:
						'CREATE TABLE clientes (id_cliente INT PRIMARY KEY, nombre VARCHAR(100));\nCREATE TABLE pedidos (cliente_id VARCHAR(20), tel1 VARCHAR(15), tel2 VARCHAR(15), dato VARCHAR(50), FOREIGN KEY (cliente_id) REFERENCES clientes(id_cliente));',
					tablas: null,
					dependencias_declaradas: []
				},
				null,
				2
			)
		}
	];

	let selectedId = $state<string>('evaluate');
	let customBody = $state<string>(ENDPOINTS[4].sampleBody ?? '');
	let responseStatus = $state<number | null>(null);
	let responseText = $state<string>('');
	let isRunning = $state<boolean>(false);

	const selectedEndpoint = $derived(ENDPOINTS.find((e) => e.id === selectedId) ?? ENDPOINTS[0]);

	function selectEndpoint(item: EndpointItem) {
		selectedId = item.id;
		customBody = item.sampleBody ?? '';
		responseStatus = null;
		responseText = '';
	}

	async function executeRequest() {
		isRunning = true;
		responseStatus = null;
		try {
			const init: RequestInit =
				selectedEndpoint.method === 'POST'
					? {
							method: 'POST',
							headers: { 'Content-Type': 'application/json' },
							body: customBody
						}
					: { method: 'GET' };

			const res = await fetch(selectedEndpoint.path, init);
			responseStatus = res.status;
			const data = await res.json();
			responseText = JSON.stringify(data, null, 2);
		} catch (err) {
			responseText = JSON.stringify(
				{ error: err instanceof Error ? err.message : 'Error de red' },
				null,
				2
			);
		} finally {
			isRunning = false;
		}
	}
</script>

<div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
	<div class="space-y-2 lg:col-span-5">
		<div class="mb-3">
			<h2 class="text-lg font-semibold text-slate-900">Contrato REST /api/v1</h2>
			<p class="mt-0.5 text-sm text-slate-600">
				Pruebe directamente los endpoints del motor experto y verifique los códigos de estado HTTP.
			</p>
		</div>

		{#each ENDPOINTS as item (item.id)}
			<button
				type="button"
				onclick={() => selectEndpoint(item)}
				class={`w-full rounded-xl border p-3.5 text-left transition-colors ${
					selectedId === item.id
						? 'border-blue-600 bg-white'
						: 'border-slate-200 bg-white hover:border-slate-300'
				}`}
			>
				<div class="flex items-center gap-2 font-mono text-xs">
					<span
						class={`font-semibold ${item.method === 'POST' ? 'text-blue-700' : 'text-emerald-700'}`}
					>
						{item.method}
					</span>
					<span class="font-semibold text-slate-900">{item.path}</span>
				</div>
				<p class="mt-1 text-xs text-slate-600">{item.description}</p>
			</button>
		{/each}
	</div>

	<div class="space-y-4 lg:col-span-7">
		<div class="rounded-xl border border-slate-200 bg-white p-5">
			<div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
				<div class="font-mono text-sm">
					<span class="font-semibold text-blue-700">{selectedEndpoint.method}</span>
					<span class="ml-2 font-semibold text-slate-900">{selectedEndpoint.path}</span>
				</div>
				<button
					type="button"
					onclick={executeRequest}
					disabled={isRunning}
					class="rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium whitespace-nowrap text-white hover:bg-slate-800 disabled:opacity-60"
				>
					{isRunning ? 'Enviando...' : 'Probar endpoint'}
				</button>
			</div>

			{#if selectedEndpoint.method === 'POST'}
				<div class="mt-4">
					<label class="mb-1.5 block text-xs font-medium text-slate-600" for="api-payload">
						Payload JSON de entrada
					</label>
					<textarea
						id="api-payload"
						bind:value={customBody}
						rows="9"
						spellcheck="false"
						class="w-full rounded-lg border-slate-300 bg-slate-50 font-mono text-xs text-slate-900 focus:border-blue-600 focus:ring-blue-600"
					></textarea>
				</div>
			{/if}

			<div class="mt-4">
				<div class="mb-1.5 flex items-center justify-between text-xs">
					<span class="font-medium text-slate-600">Respuesta JSON</span>
					{#if responseStatus !== null}
						<span
							class={`font-mono font-semibold tabular-nums ${
								responseStatus < 400 ? 'text-emerald-700' : 'text-red-700'
							}`}
						>
							HTTP {responseStatus}
						</span>
					{/if}
				</div>
				<pre
					class="max-h-96 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-slate-100">{responseText ||
						'Presione "Probar endpoint" para ver la respuesta en vivo.'}</pre>
			</div>
		</div>
	</div>
</div>
