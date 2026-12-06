import type { DependenciaFuncional, ModoCaptura, Sgbd, TablaInput } from '$lib/types/dbexpert';

export interface SchemaPreset {
	id: string;
	titulo: string;
	descripcion: string;
	sgbd: Sgbd;
	modo_captura: ModoCaptura;
	script_ddl: string;
	tablas: TablaInput[];
	dependencias_declaradas: DependenciaFuncional[];
}

export const SCHEMA_PRESETS: SchemaPreset[] = [
	{
		id: 'ejemplo-oficial',
		titulo: 'Ejemplo mixto (Contrato oficial)',
		descripcion:
			'Incluye falta de clave primaria en pedidos (omitiendo 1FN-3FN), FK con tipo incompatible, falta de NOT NULL y columna genérica.',
		sgbd: 'PostgreSQL',
		modo_captura: 'script',
		script_ddl: `CREATE TABLE clientes (
  id_cliente INT PRIMARY KEY,
  nombre VARCHAR(100)
);

CREATE TABLE pedidos (
  cliente_id VARCHAR(20),
  tel1 VARCHAR(15),
  tel2 VARCHAR(15),
  dato VARCHAR(50),
  FOREIGN KEY (cliente_id) REFERENCES clientes(id_cliente)
);`,
		tablas: [],
		dependencias_declaradas: []
	},
	{
		id: 'esquema-limpio',
		titulo: 'Esquema normalizado (Sin errores)',
		descripcion:
			'Tablas con clave primaria, tipos compatibles (SERIAL vs INTEGER), restricciones NOT NULL y nomenclatura clara.',
		sgbd: 'PostgreSQL',
		modo_captura: 'script',
		script_ddl: `CREATE TABLE categorias (
  id_categoria SERIAL PRIMARY KEY,
  nombre_categoria VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE productos (
  id_producto SERIAL PRIMARY KEY,
  categoria_id INTEGER NOT NULL,
  codigo_sku VARCHAR(40) NOT NULL UNIQUE,
  nombre VARCHAR(120) NOT NULL,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id_categoria)
);`,
		tablas: [],
		dependencias_declaradas: []
	},
	{
		id: 'violacion-2fn',
		titulo: 'Violación 2FN (Formulario + Dependencias)',
		descripcion:
			'PK compuesta (id_alumno, id_materia) donde nombre_alumno depende parcialmente solo de id_alumno.',
		sgbd: 'MySQL',
		modo_captura: 'formulario',
		script_ddl: '',
		tablas: [
			{
				nombre_tabla: 'alumnos',
				atributos: [
					{
						nombre: 'id_alumno',
						tipo_dato: 'INT',
						longitud: null,
						es_pk: true,
						not_null: true,
						es_unique: false,
						fk: null
					},
					{
						nombre: 'correo',
						tipo_dato: 'VARCHAR',
						longitud: '120',
						es_pk: false,
						not_null: true,
						es_unique: true,
						fk: null
					}
				]
			},
			{
				nombre_tabla: 'inscripciones',
				atributos: [
					{
						nombre: 'id_alumno',
						tipo_dato: 'INT',
						longitud: null,
						es_pk: true,
						not_null: true,
						es_unique: false,
						fk: {
							tabla_referenciada: 'alumnos',
							columna_referenciada: 'id_alumno',
							cardinalidad: '1:N'
						}
					},
					{
						nombre: 'id_materia',
						tipo_dato: 'INT',
						longitud: null,
						es_pk: true,
						not_null: true,
						es_unique: false,
						fk: null
					},
					{
						nombre: 'nombre_alumno',
						tipo_dato: 'VARCHAR',
						longitud: '100',
						es_pk: false,
						not_null: true,
						es_unique: false,
						fk: null
					}
				]
			}
		],
		dependencias_declaradas: [
			{
				tabla: 'inscripciones',
				determinantes: ['id_alumno'],
				dependientes: ['nombre_alumno']
			}
		]
	},
	{
		id: 'violacion-3fn',
		titulo: 'Violación 3FN (Dependencia transitiva)',
		descripcion:
			'Tabla empleados donde codigo_postal (no clave) determina transitivamente a ciudad y estado_entidad.',
		sgbd: 'PostgreSQL',
		modo_captura: 'formulario',
		script_ddl: '',
		tablas: [
			{
				nombre_tabla: 'empleados',
				atributos: [
					{
						nombre: 'id_empleado',
						tipo_dato: 'SERIAL',
						longitud: null,
						es_pk: true,
						not_null: true,
						es_unique: false,
						fk: null
					},
					{
						nombre: 'nombre',
						tipo_dato: 'VARCHAR',
						longitud: '120',
						es_pk: false,
						not_null: true,
						es_unique: false,
						fk: null
					},
					{
						nombre: 'codigo_postal',
						tipo_dato: 'VARCHAR',
						longitud: '10',
						es_pk: false,
						not_null: true,
						es_unique: false,
						fk: null
					},
					{
						nombre: 'ciudad',
						tipo_dato: 'VARCHAR',
						longitud: '80',
						es_pk: false,
						not_null: true,
						es_unique: false,
						fk: null
					}
				]
			}
		],
		dependencias_declaradas: [
			{
				tabla: 'empleados',
				determinantes: ['codigo_postal'],
				dependientes: ['ciudad']
			}
		]
	},
	{
		id: 'fk-huerfana-1fn',
		titulo: 'FK huérfana y grupos repetitivos (1FN)',
		descripcion:
			'Tabla pacientes con columnas repetitivas tel1/tel2 y clave foránea apuntando a tabla aseguradoras inexistente.',
		sgbd: 'MySQL',
		modo_captura: 'script',
		script_ddl: `CREATE TABLE pacientes (
  id_paciente INT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  tel1 VARCHAR(15),
  tel2 VARCHAR(15),
  aseguradora_id INT NOT NULL,
  FOREIGN KEY (aseguradora_id) REFERENCES aseguradoras(id_aseguradora)
);`,
		tablas: [],
		dependencias_declaradas: []
	},
	{
		id: 'error-sintaxis',
		titulo: 'Error de sintaxis DDL (RP-02)',
		descripcion:
			'Demuestra la detección estricta de sintaxis con número de línea, columna y token inesperado.',
		sgbd: 'PostgreSQL',
		modo_captura: 'script',
		script_ddl: `CREATE TABEL prueba (
  id_prueba INT PRIMARY KEY,
  descripcion VARCHAR(100)
);`,
		tablas: [],
		dependencias_declaradas: []
	}
];

export function tablasToDdl(tablas: TablaInput[], sgbd: Sgbd): string {
	return tablas
		.map((tabla) => {
			const pkCols = tabla.atributos.filter((a) => a.es_pk).map((a) => a.nombre);
			const useTablePk = pkCols.length > 1;
			const lines: string[] = [];

			for (const attr of tabla.atributos) {
				const typeExpr =
					attr.longitud && attr.longitud.trim()
						? `${attr.tipo_dato}(${attr.longitud.trim()})`
						: attr.tipo_dato;
				const parts = [`  ${attr.nombre} ${typeExpr}`];
				if (attr.es_pk && !useTablePk) {
					parts.push('PRIMARY KEY');
				} else if (attr.not_null) {
					parts.push('NOT NULL');
				}
				if (attr.es_unique && !attr.es_pk) {
					parts.push('UNIQUE');
				}
				lines.push(parts.join(' '));
			}

			if (useTablePk) {
				lines.push(`  PRIMARY KEY (${pkCols.join(', ')})`);
			}

			for (const attr of tabla.atributos) {
				if (attr.fk) {
					lines.push(
						`  FOREIGN KEY (${attr.nombre}) REFERENCES ${attr.fk.tabla_referenciada}(${attr.fk.columna_referenciada})`
					);
				}
			}

			const header =
				sgbd === 'MySQL'
					? `CREATE TABLE \`${tabla.nombre_tabla}\` (`
					: `CREATE TABLE ${tabla.nombre_tabla} (`;
			return `${header}\n${lines.join(',\n')}\n);`;
		})
		.join('\n\n');
}
