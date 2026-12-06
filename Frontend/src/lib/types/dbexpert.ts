export type Sgbd = 'MySQL' | 'PostgreSQL';

export type ModoCaptura = 'script' | 'formulario';

export type Cardinalidad = '1:1' | '1:N' | 'N:M';

export type Prioridad = 'Alta' | 'Media' | 'Baja';

export type Semaforo = 'Rojo' | 'Amarillo' | 'Verde';

export type NombreVariable =
	| 'tiene_PK'
	| 'cumple_1FN'
	| 'cumple_2FN'
	| 'cumple_3FN'
	| 'FK_valida'
	| 'tipo_FK_ok'
	| 'tiene_NOT_NULL'
	| 'nombre_ambiguo';

export type EstadoVariable =
	| 'CUMPLE'
	| 'FALLA'
	| 'OMITIDA_POR_PK'
	| 'OMITIDA_POR_1FN'
	| 'OMITIDA_POR_2FN'
	| 'OMITIDA_POR_FK_INVALIDA'
	| 'NO_APLICA';

export interface ForeignKeyDef {
	tabla_referenciada: string;
	columna_referenciada: string;
	cardinalidad: Cardinalidad;
}

export interface AtributoInput {
	nombre: string;
	tipo_dato: string;
	longitud: string | null;
	es_pk: boolean;
	not_null: boolean;
	es_unique: boolean;
	valor_default?: string | null;
	fk: ForeignKeyDef | null;
}

export interface TablaInput {
	nombre_tabla: string;
	atributos: AtributoInput[];
}

export interface DependenciaFuncional {
	tabla: string;
	determinantes: string[];
	dependientes: string[];
}

export interface EvaluateRequest {
	sgbd: string;
	modo_captura: ModoCaptura;
	script_ddl: string | null;
	tablas: TablaInput[] | null;
	dependencias_declaradas?: DependenciaFuncional[];
}

export interface ParseRequest {
	sgbd: string;
	script_ddl: string;
}

export interface DialectoSql {
	id_dialecto: Sgbd;
	nombre_sqlglot: string;
	delimitador_ident: string;
	soporta_auto_increment: boolean;
	soporta_serial: boolean;
	clausulas_soportadas: string[];
	palabras_reservadas: string[];
	activo: boolean;
}

export interface EquivalenciaTipo {
	id_equivalencia: number;
	id_dialecto: Sgbd;
	tipo_declarado: string;
	grupo_canonico: string;
	requiere_longitud: boolean;
	compatible_con_auto: boolean;
	notas_lectura: string;
}

export interface ReglaParseo {
	id_regla_parseo: string;
	id_dialecto: Sgbd | null;
	fase_lectura: 'pre_limpieza' | 'tokenizacion' | 'extraccion_ast' | 'validacion_tipo';
	orden: number;
	elemento_objetivo:
		'tabla' | 'atributo' | 'primary_key' | 'foreign_key' | 'constraint' | 'comentario';
	patron_o_regla: string;
	mensaje_error: string;
	activa: boolean;
}

export interface ReglaLogica {
	id_regla: string;
	variable: NombreVariable;
	orden_evaluacion: number;
	depende_de_variable: NombreVariable | null;
	condicion: string;
	accion: string;
	prioridad: Prioridad;
	semaforo: Semaforo;
	explicacion_base: string;
	recomendacion_base: string;
	referencia_tecnica: string;
	version: string;
	activa: boolean;
}

export interface PatronHeuristico {
	id_patron: number;
	id_regla: string;
	tipo_patron:
		'nombre_generico' | 'columna_repetitiva' | 'valor_multivalor' | 'atributo_obligatorio';
	expresion: string;
	es_regex: boolean;
	descripcion: string;
	activo: boolean;
}

export interface Hallazgo {
	id_regla: string;
	variable: NombreVariable;
	prioridad: Prioridad;
	semaforo: Semaforo;
	tabla: string;
	atributo: string | null;
	mensaje_corto: string;
	explicacion: string;
	recomendacion: string;
	referencia_tecnica: string;
}

export interface TrazaTabla {
	tabla: string;
	variables: Record<NombreVariable, EstadoVariable>;
}

export interface ResumenSemaforo {
	total_hallazgos: number;
	alta_rojo: number;
	media_amarillo: number;
	baja_verde: number;
}

export interface EvaluateResponse {
	estado: 'con_hallazgos' | 'sin_errores';
	sgbd: Sgbd;
	resumen_semaforo: ResumenSemaforo;
	traza_inferencia: TrazaTabla[];
	hallazgos: Hallazgo[];
	tablas_analizadas?: TablaInput[];
}

export interface ApiErrorDetail {
	regla_parseo_id?: string;
	linea?: number;
	columna?: number;
	token_inesperado?: string;
	sugerencia?: string;
	[key: string]: unknown;
}

export interface ApiErrorResponse {
	error: {
		code:
			| 'EMPTY_SCHEMA_INPUT'
			| 'UNSUPPORTED_DIALECT'
			| 'DDL_SYNTAX_ERROR'
			| 'VALIDATION_ERROR'
			| 'KNOWLEDGE_BASE_UNAVAILABLE';
		message: string;
		details?: ApiErrorDetail;
	};
}
