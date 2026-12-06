import type {
	DialectoSql,
	EquivalenciaTipo,
	PatronHeuristico,
	ReglaLogica,
	ReglaParseo,
	Sgbd
} from '$lib/types/dbexpert';

export const DIALECTOS_SQL: Record<Sgbd, DialectoSql> = {
	PostgreSQL: {
		id_dialecto: 'PostgreSQL',
		nombre_sqlglot: 'postgres',
		delimitador_ident: '"',
		soporta_auto_increment: false,
		soporta_serial: true,
		clausulas_soportadas: [
			'CREATE TABLE',
			'PRIMARY KEY',
			'FOREIGN KEY',
			'REFERENCES',
			'NOT NULL',
			'UNIQUE'
		],
		palabras_reservadas: [
			'CREATE',
			'TABLE',
			'PRIMARY',
			'KEY',
			'FOREIGN',
			'REFERENCES',
			'NOT',
			'NULL',
			'SERIAL',
			'INT',
			'VARCHAR',
			'TEXT'
		],
		activo: true
	},
	MySQL: {
		id_dialecto: 'MySQL',
		nombre_sqlglot: 'mysql',
		delimitador_ident: '`',
		soporta_auto_increment: true,
		soporta_serial: false,
		clausulas_soportadas: [
			'CREATE TABLE',
			'PRIMARY KEY',
			'FOREIGN KEY',
			'REFERENCES',
			'NOT NULL',
			'AUTO_INCREMENT'
		],
		palabras_reservadas: [
			'CREATE',
			'TABLE',
			'PRIMARY',
			'KEY',
			'FOREIGN',
			'REFERENCES',
			'NOT',
			'NULL',
			'AUTO_INCREMENT',
			'INT',
			'VARCHAR',
			'TEXT'
		],
		activo: true
	}
};

export const EQUIVALENCIAS_TIPO: EquivalenciaTipo[] = [
	{
		id_equivalencia: 1,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'INT',
		grupo_canonico: 'INT32',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: 'Alias INTEGER'
	},
	{
		id_equivalencia: 2,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'INTEGER',
		grupo_canonico: 'INT32',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: '4 bytes'
	},
	{
		id_equivalencia: 3,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'SERIAL',
		grupo_canonico: 'INT32',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: 'Compatible FK con INT/INTEGER'
	},
	{
		id_equivalencia: 4,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'BIGINT',
		grupo_canonico: 'INT64',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: '8 bytes'
	},
	{
		id_equivalencia: 5,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'BIGSERIAL',
		grupo_canonico: 'INT64',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: 'Compatible FK con BIGINT'
	},
	{
		id_equivalencia: 6,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'VARCHAR',
		grupo_canonico: 'STRING',
		requiere_longitud: true,
		compatible_con_auto: false,
		notas_lectura: 'Cadena variable'
	},
	{
		id_equivalencia: 7,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'TEXT',
		grupo_canonico: 'STRING',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Cadena sin límite'
	},
	{
		id_equivalencia: 8,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'UUID',
		grupo_canonico: 'UUID',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'UUID'
	},
	{
		id_equivalencia: 9,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'DATE',
		grupo_canonico: 'DATE',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Fecha'
	},
	{
		id_equivalencia: 10,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'BOOLEAN',
		grupo_canonico: 'BOOL',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Booleano'
	},
	{
		id_equivalencia: 11,
		id_dialecto: 'MySQL',
		tipo_declarado: 'INT',
		grupo_canonico: 'INT32',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: '4 bytes'
	},
	{
		id_equivalencia: 12,
		id_dialecto: 'MySQL',
		tipo_declarado: 'INTEGER',
		grupo_canonico: 'INT32',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: 'Sinónimo INT'
	},
	{
		id_equivalencia: 13,
		id_dialecto: 'MySQL',
		tipo_declarado: 'BIGINT',
		grupo_canonico: 'INT64',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: '8 bytes'
	},
	{
		id_equivalencia: 14,
		id_dialecto: 'MySQL',
		tipo_declarado: 'VARCHAR',
		grupo_canonico: 'STRING',
		requiere_longitud: true,
		compatible_con_auto: false,
		notas_lectura: 'Exige longitud (n)'
	},
	{
		id_equivalencia: 15,
		id_dialecto: 'MySQL',
		tipo_declarado: 'TEXT',
		grupo_canonico: 'STRING',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Texto largo'
	},
	{
		id_equivalencia: 16,
		id_dialecto: 'MySQL',
		tipo_declarado: 'CHAR',
		grupo_canonico: 'CHAR',
		requiere_longitud: true,
		compatible_con_auto: false,
		notas_lectura: 'Cadena fija'
	},
	{
		id_equivalencia: 17,
		id_dialecto: 'MySQL',
		tipo_declarado: 'DATE',
		grupo_canonico: 'DATE',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Fecha'
	},
	{
		id_equivalencia: 18,
		id_dialecto: 'MySQL',
		tipo_declarado: 'DATETIME',
		grupo_canonico: 'TS',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Fecha y hora'
	},
	{
		id_equivalencia: 19,
		id_dialecto: 'MySQL',
		tipo_declarado: 'TINYINT',
		grupo_canonico: 'INT8',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: '1 byte / bool'
	},
	{
		id_equivalencia: 20,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'SMALLINT',
		grupo_canonico: 'INT16',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Entero 2 bytes'
	},
	{
		id_equivalencia: 21,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'SMALLSERIAL',
		grupo_canonico: 'INT16',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: 'Autoincremental 2 bytes'
	},
	{
		id_equivalencia: 22,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'DECIMAL',
		grupo_canonico: 'DECIMAL',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Decimal exacto (p, s)'
	},
	{
		id_equivalencia: 23,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'NUMERIC',
		grupo_canonico: 'DECIMAL',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Sinónimo DECIMAL exacto'
	},
	{
		id_equivalencia: 24,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'REAL',
		grupo_canonico: 'FLOAT32',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Punto flotante 4 bytes'
	},
	{
		id_equivalencia: 25,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'FLOAT',
		grupo_canonico: 'FLOAT64',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Punto flotante'
	},
	{
		id_equivalencia: 26,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'DOUBLE',
		grupo_canonico: 'FLOAT64',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Punto flotante 8 bytes'
	},
	{
		id_equivalencia: 27,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'CHAR',
		grupo_canonico: 'CHAR',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Cadena fija'
	},
	{
		id_equivalencia: 28,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'BOOL',
		grupo_canonico: 'BOOL',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Alias BOOLEAN'
	},
	{
		id_equivalencia: 29,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'TIME',
		grupo_canonico: 'TIME',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Hora'
	},
	{
		id_equivalencia: 30,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'TIMESTAMP',
		grupo_canonico: 'TS',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Fecha y hora'
	},
	{
		id_equivalencia: 31,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'TIMESTAMPTZ',
		grupo_canonico: 'TS',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Fecha y hora con zona'
	},
	{
		id_equivalencia: 32,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'JSON',
		grupo_canonico: 'JSON',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Documento JSON'
	},
	{
		id_equivalencia: 33,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'JSONB',
		grupo_canonico: 'JSON',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'JSON binario'
	},
	{
		id_equivalencia: 34,
		id_dialecto: 'MySQL',
		tipo_declarado: 'SMALLINT',
		grupo_canonico: 'INT16',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: 'Entero 2 bytes'
	},
	{
		id_equivalencia: 35,
		id_dialecto: 'MySQL',
		tipo_declarado: 'MEDIUMINT',
		grupo_canonico: 'INT24',
		requiere_longitud: false,
		compatible_con_auto: true,
		notas_lectura: 'Entero 3 bytes'
	},
	{
		id_equivalencia: 36,
		id_dialecto: 'MySQL',
		tipo_declarado: 'DECIMAL',
		grupo_canonico: 'DECIMAL',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Decimal exacto (p, s)'
	},
	{
		id_equivalencia: 37,
		id_dialecto: 'MySQL',
		tipo_declarado: 'NUMERIC',
		grupo_canonico: 'DECIMAL',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Sinónimo DECIMAL'
	},
	{
		id_equivalencia: 38,
		id_dialecto: 'MySQL',
		tipo_declarado: 'FLOAT',
		grupo_canonico: 'FLOAT32',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Punto flotante 4 bytes'
	},
	{
		id_equivalencia: 39,
		id_dialecto: 'MySQL',
		tipo_declarado: 'DOUBLE',
		grupo_canonico: 'FLOAT64',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Punto flotante 8 bytes'
	},
	{
		id_equivalencia: 40,
		id_dialecto: 'MySQL',
		tipo_declarado: 'REAL',
		grupo_canonico: 'FLOAT64',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Sinónimo DOUBLE'
	},
	{
		id_equivalencia: 41,
		id_dialecto: 'MySQL',
		tipo_declarado: 'BOOLEAN',
		grupo_canonico: 'INT8',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Alias TINYINT(1)'
	},
	{
		id_equivalencia: 42,
		id_dialecto: 'MySQL',
		tipo_declarado: 'BOOL',
		grupo_canonico: 'INT8',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Alias TINYINT(1)'
	},
	{
		id_equivalencia: 43,
		id_dialecto: 'MySQL',
		tipo_declarado: 'TIMESTAMP',
		grupo_canonico: 'TS',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Marca de tiempo'
	},
	{
		id_equivalencia: 44,
		id_dialecto: 'MySQL',
		tipo_declarado: 'TIME',
		grupo_canonico: 'TIME',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Hora'
	},
	{
		id_equivalencia: 45,
		id_dialecto: 'MySQL',
		tipo_declarado: 'LONGTEXT',
		grupo_canonico: 'STRING',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Texto muy largo'
	},
	{
		id_equivalencia: 46,
		id_dialecto: 'MySQL',
		tipo_declarado: 'JSON',
		grupo_canonico: 'JSON',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Documento JSON'
	},
	{
		id_equivalencia: 47,
		id_dialecto: 'MySQL',
		tipo_declarado: 'BIT',
		grupo_canonico: 'BIT',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Campo de bits (m)'
	},
	{
		id_equivalencia: 48,
		id_dialecto: 'MySQL',
		tipo_declarado: 'TINYTEXT',
		grupo_canonico: 'STRING',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Texto hasta 255 bytes'
	},
	{
		id_equivalencia: 49,
		id_dialecto: 'MySQL',
		tipo_declarado: 'MEDIUMTEXT',
		grupo_canonico: 'STRING',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Texto mediano'
	},
	{
		id_equivalencia: 50,
		id_dialecto: 'MySQL',
		tipo_declarado: 'ENUM',
		grupo_canonico: 'ENUM',
		requiere_longitud: true,
		compatible_con_auto: false,
		notas_lectura: 'Lista de valores permitidos'
	},
	{
		id_equivalencia: 51,
		id_dialecto: 'MySQL',
		tipo_declarado: 'SET',
		grupo_canonico: 'SET',
		requiere_longitud: true,
		compatible_con_auto: false,
		notas_lectura: 'Conjunto de valores'
	},
	{
		id_equivalencia: 52,
		id_dialecto: 'MySQL',
		tipo_declarado: 'YEAR',
		grupo_canonico: 'YEAR',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Año (4 dígitos)'
	},
	{
		id_equivalencia: 53,
		id_dialecto: 'MySQL',
		tipo_declarado: 'BINARY',
		grupo_canonico: 'BINARY',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Binario fijo'
	},
	{
		id_equivalencia: 54,
		id_dialecto: 'MySQL',
		tipo_declarado: 'VARBINARY',
		grupo_canonico: 'BINARY',
		requiere_longitud: true,
		compatible_con_auto: false,
		notas_lectura: 'Binario variable'
	},
	{
		id_equivalencia: 55,
		id_dialecto: 'MySQL',
		tipo_declarado: 'TINYBLOB',
		grupo_canonico: 'BLOB',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'BLOB pequeño'
	},
	{
		id_equivalencia: 56,
		id_dialecto: 'MySQL',
		tipo_declarado: 'BLOB',
		grupo_canonico: 'BLOB',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Objeto binario'
	},
	{
		id_equivalencia: 57,
		id_dialecto: 'MySQL',
		tipo_declarado: 'MEDIUMBLOB',
		grupo_canonico: 'BLOB',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'BLOB mediano'
	},
	{
		id_equivalencia: 58,
		id_dialecto: 'MySQL',
		tipo_declarado: 'LONGBLOB',
		grupo_canonico: 'BLOB',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'BLOB grande'
	},
	{
		id_equivalencia: 59,
		id_dialecto: 'MySQL',
		tipo_declarado: 'GEOMETRY',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Tipo espacial genérico'
	},
	{
		id_equivalencia: 60,
		id_dialecto: 'MySQL',
		tipo_declarado: 'POINT',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Punto espacial'
	},
	{
		id_equivalencia: 61,
		id_dialecto: 'MySQL',
		tipo_declarado: 'LINESTRING',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Línea espacial'
	},
	{
		id_equivalencia: 62,
		id_dialecto: 'MySQL',
		tipo_declarado: 'POLYGON',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Polígono espacial'
	},
	{
		id_equivalencia: 63,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'DOUBLE PRECISION',
		grupo_canonico: 'FLOAT64',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Punto flotante 8 bytes'
	},
	{
		id_equivalencia: 64,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'MONEY',
		grupo_canonico: 'MONEY',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Monto monetario'
	},
	{
		id_equivalencia: 65,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'CHARACTER',
		grupo_canonico: 'CHAR',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Alias CHAR'
	},
	{
		id_equivalencia: 66,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'CHARACTER VARYING',
		grupo_canonico: 'STRING',
		requiere_longitud: true,
		compatible_con_auto: false,
		notas_lectura: 'Alias VARCHAR'
	},
	{
		id_equivalencia: 67,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'TIMETZ',
		grupo_canonico: 'TIME',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Hora con zona horaria'
	},
	{
		id_equivalencia: 68,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'INTERVAL',
		grupo_canonico: 'INTERVAL',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Intervalo de tiempo'
	},
	{
		id_equivalencia: 69,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'BYTEA',
		grupo_canonico: 'BINARY',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Cadena binaria'
	},
	{
		id_equivalencia: 70,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'BIT',
		grupo_canonico: 'BIT',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Bits longitud fija'
	},
	{
		id_equivalencia: 71,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'BIT VARYING',
		grupo_canonico: 'BIT',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Bits longitud variable'
	},
	{
		id_equivalencia: 72,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'XML',
		grupo_canonico: 'XML',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Documento XML'
	},
	{
		id_equivalencia: 73,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'ARRAY',
		grupo_canonico: 'ARRAY',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Arreglo ([] o ARRAY)'
	},
	{
		id_equivalencia: 74,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'ENUM',
		grupo_canonico: 'ENUM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Enumeración'
	},
	{
		id_equivalencia: 75,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'INT4RANGE',
		grupo_canonico: 'RANGE',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Rango INT4'
	},
	{
		id_equivalencia: 76,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'INT8RANGE',
		grupo_canonico: 'RANGE',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Rango INT8'
	},
	{
		id_equivalencia: 77,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'NUMRANGE',
		grupo_canonico: 'RANGE',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Rango numérico'
	},
	{
		id_equivalencia: 78,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'TSRANGE',
		grupo_canonico: 'RANGE',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Rango timestamp'
	},
	{
		id_equivalencia: 79,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'TSTZRANGE',
		grupo_canonico: 'RANGE',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Rango timestamptz'
	},
	{
		id_equivalencia: 80,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'DATERANGE',
		grupo_canonico: 'RANGE',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Rango de fechas'
	},
	{
		id_equivalencia: 81,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'INET',
		grupo_canonico: 'NET',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Dirección IPv4/IPv6'
	},
	{
		id_equivalencia: 82,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'CIDR',
		grupo_canonico: 'NET',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Subred IPv4/IPv6'
	},
	{
		id_equivalencia: 83,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'MACADDR',
		grupo_canonico: 'NET',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Dirección MAC'
	},
	{
		id_equivalencia: 84,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'MACADDR8',
		grupo_canonico: 'NET',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Dirección MAC EUI-64'
	},
	{
		id_equivalencia: 85,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'POINT',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Punto 2D'
	},
	{
		id_equivalencia: 86,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'LINE',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Línea infinita'
	},
	{
		id_equivalencia: 87,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'LSEG',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Segmento de línea'
	},
	{
		id_equivalencia: 88,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'BOX',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Rectángulo 2D'
	},
	{
		id_equivalencia: 89,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'PATH',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Ruta geométrica'
	},
	{
		id_equivalencia: 90,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'POLYGON',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Polígono 2D'
	},
	{
		id_equivalencia: 91,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'CIRCLE',
		grupo_canonico: 'GEOM',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Círculo 2D'
	},
	{
		id_equivalencia: 92,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'TSVECTOR',
		grupo_canonico: 'FTS',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Vector de búsqueda de texto'
	},
	{
		id_equivalencia: 93,
		id_dialecto: 'PostgreSQL',
		tipo_declarado: 'TSQUERY',
		grupo_canonico: 'FTS',
		requiere_longitud: false,
		compatible_con_auto: false,
		notas_lectura: 'Consulta de búsqueda de texto'
	}
];

export const REGLAS_PARSEO: ReglaParseo[] = [
	{
		id_regla_parseo: 'RP-01',
		id_dialecto: null,
		fase_lectura: 'pre_limpieza',
		orden: 1,
		elemento_objetivo: 'comentario',
		patron_o_regla: 'Remover -- y /* ... */ preservando líneas',
		mensaje_error: 'Comentario /* ... */ sin cerrar.',
		activa: true
	},
	{
		id_regla_parseo: 'RP-02',
		id_dialecto: null,
		fase_lectura: 'tokenizacion',
		orden: 2,
		elemento_objetivo: 'tabla',
		patron_o_regla: 'Solo se permiten sentencias CREATE TABLE',
		mensaje_error: 'Use únicamente CREATE TABLE.',
		activa: true
	},
	{
		id_regla_parseo: 'RP-03',
		id_dialecto: null,
		fase_lectura: 'extraccion_ast',
		orden: 3,
		elemento_objetivo: 'atributo',
		patron_o_regla: 'Columna requiere nombre y tipo válido',
		mensaje_error: 'Columna incompleta o tipo no reconocido.',
		activa: true
	},
	{
		id_regla_parseo: 'RP-04',
		id_dialecto: null,
		fase_lectura: 'extraccion_ast',
		orden: 4,
		elemento_objetivo: 'primary_key',
		patron_o_regla: 'Detectar PK inline y a nivel de tabla',
		mensaje_error: 'PRIMARY KEY inválida o columna inexistente.',
		activa: true
	},
	{
		id_regla_parseo: 'RP-05',
		id_dialecto: null,
		fase_lectura: 'extraccion_ast',
		orden: 5,
		elemento_objetivo: 'foreign_key',
		patron_o_regla: 'Detectar FK inline y REFERENCES t(c)',
		mensaje_error: 'REFERENCES incompleta; indique tabla y columna.',
		activa: true
	},
	{
		id_regla_parseo: 'RP-06',
		id_dialecto: 'MySQL',
		fase_lectura: 'validacion_tipo',
		orden: 6,
		elemento_objetivo: 'atributo',
		patron_o_regla: 'VARCHAR en MySQL exige longitud > 0',
		mensaje_error: 'En MySQL, VARCHAR exige longitud, ej. VARCHAR(100).',
		activa: true
	}
];

export const REGLAS_LOGICAS: ReglaLogica[] = [
	{
		id_regla: 'R-01',
		variable: 'tiene_PK',
		orden_evaluacion: 1,
		depende_de_variable: null,
		condicion: 'SI la tabla no tiene PK',
		accion: 'ENTONCES error entidad; omitir 1FN-3FN',
		prioridad: 'Alta',
		semaforo: 'Rojo',
		explicacion_base:
			'Sin clave primaria se viola la integridad de entidad y se permiten duplicados.',
		recomendacion_base: 'Defina PRIMARY KEY única y no nula (ej. id_tabla INT PRIMARY KEY).',
		referencia_tecnica: 'Codd (1970); Docs PostgreSQL/MySQL',
		version: '1.0.0-beta',
		activa: true
	},
	{
		id_regla: 'R-02',
		variable: 'cumple_1FN',
		orden_evaluacion: 2,
		depende_de_variable: 'tiene_PK',
		condicion: 'SI hay columnas repetitivas o multivalor',
		accion: 'ENTONCES violación 1FN; omitir 2FN-3FN',
		prioridad: 'Media',
		semaforo: 'Amarillo',
		explicacion_base: 'Grupos repetitivos (tel1, tel2) rompen la atomicidad de 1FN.',
		recomendacion_base: 'Extraiga los atributos repetidos a una tabla hija 1:N.',
		referencia_tecnica: 'Teoría Normalización 1FN',
		version: '1.0.0-beta',
		activa: true
	},
	{
		id_regla: 'R-03',
		variable: 'cumple_2FN',
		orden_evaluacion: 3,
		depende_de_variable: 'cumple_1FN',
		condicion: 'SI PK compuesta y dependencia parcial',
		accion: 'ENTONCES violación 2FN; omitir 3FN',
		prioridad: 'Media',
		semaforo: 'Amarillo',
		explicacion_base: 'Atributos no clave que dependen de parte de la PK generan redundancia.',
		recomendacion_base: 'Separe el atributo en otra tabla con la parte de la PK determinante.',
		referencia_tecnica: 'Teoría Normalización 2FN',
		version: '1.0.0-beta',
		activa: true
	},
	{
		id_regla: 'R-04',
		variable: 'cumple_3FN',
		orden_evaluacion: 4,
		depende_de_variable: 'cumple_2FN',
		condicion: 'SI atributo no clave determina otro no clave',
		accion: 'ENTONCES violación 3FN',
		prioridad: 'Media',
		semaforo: 'Amarillo',
		explicacion_base: 'La dependencia transitiva provoca anomalías de actualización.',
		recomendacion_base: 'Mueva el determinante y sus dependientes a una nueva tabla.',
		referencia_tecnica: 'Teoría Normalización 3FN',
		version: '1.0.0-beta',
		activa: true
	},
	{
		id_regla: 'R-05',
		variable: 'FK_valida',
		orden_evaluacion: 5,
		depende_de_variable: null,
		condicion: 'SI FK apunta a tabla/columna inexistente',
		accion: 'ENTONCES error referencial; omitir tipo_FK_ok',
		prioridad: 'Alta',
		semaforo: 'Rojo',
		explicacion_base: 'Una FK huérfana impide crear la relación en el SGBD.',
		recomendacion_base: 'Cree la tabla/columna destino o corrija el nombre en REFERENCES.',
		referencia_tecnica: 'Integridad Referencial PostgreSQL/MySQL',
		version: '1.0.0-beta',
		activa: true
	},
	{
		id_regla: 'R-06',
		variable: 'tipo_FK_ok',
		orden_evaluacion: 6,
		depende_de_variable: 'FK_valida',
		condicion: 'SI tipo/longitud de FK difiere de PK destino',
		accion: 'ENTONCES incoherencia de tipos en FK',
		prioridad: 'Alta',
		semaforo: 'Rojo',
		explicacion_base: 'FK y PK referenciada deben compartir grupo canónico y longitud compatible.',
		recomendacion_base: 'Iguale el tipo de dato de la FK con el de la PK referenciada.',
		referencia_tecnica: 'Docs PostgreSQL/MySQL Foreign Keys',
		version: '1.0.0-beta',
		activa: true
	},
	{
		id_regla: 'R-07',
		variable: 'tiene_NOT_NULL',
		orden_evaluacion: 7,
		depende_de_variable: null,
		condicion: 'SI FK o atributo obligatorio carece de NOT NULL',
		accion: 'ENTONCES sugerir NOT NULL',
		prioridad: 'Baja',
		semaforo: 'Verde',
		explicacion_base: 'Permitir nulos implícitos debilita la integridad del dominio.',
		recomendacion_base: 'Agregue NOT NULL a columnas obligatorias.',
		referencia_tecnica: 'Buenas prácticas PostgreSQL/MySQL',
		version: '1.0.0-beta',
		activa: true
	},
	{
		id_regla: 'R-08',
		variable: 'nombre_ambiguo',
		orden_evaluacion: 8,
		depende_de_variable: null,
		condicion: 'SI nombre coincide con patrón genérico',
		accion: 'ENTONCES sugerir nombre descriptivo',
		prioridad: 'Baja',
		semaforo: 'Verde',
		explicacion_base: 'Nombres como dato, campo1 o tabla2 ocultan el significado del negocio.',
		recomendacion_base: 'Use nombres descriptivos del dominio en snake_case.',
		referencia_tecnica: 'Estándares de diseño relacional',
		version: '1.0.0-beta',
		activa: true
	}
];

export const PATRONES_HEURISTICOS: PatronHeuristico[] = [
	{
		id_patron: 1,
		id_regla: 'R-02',
		tipo_patron: 'columna_repetitiva',
		expresion: '^[a-z_]+[0-9]+$',
		es_regex: true,
		descripcion: 'Columnas numeradas (tel1, tel2).',
		activo: true
	},
	{
		id_patron: 2,
		id_regla: 'R-02',
		tipo_patron: 'valor_multivalor',
		expresion: '(lista|tags|telefonos|correos|valores)$',
		es_regex: true,
		descripcion: 'Nombres multivalor.',
		activo: true
	},
	{
		id_patron: 3,
		id_regla: 'R-08',
		tipo_patron: 'nombre_generico',
		expresion: '^(dato|datos|campo|valor|info|tmp|temp|tabla|col|item)[0-9_]*$',
		es_regex: true,
		descripcion: 'Nombres genéricos.',
		activo: true
	},
	{
		id_patron: 4,
		id_regla: 'R-07',
		tipo_patron: 'atributo_obligatorio',
		expresion: '^(nombre|correo|email|rfc|curp|fecha|total|estado)$',
		es_regex: true,
		descripcion: 'Campos obligatorios.',
		activo: true
	}
];

export function isSupportedSgbd(sgbd: string): sgbd is Sgbd {
	return sgbd === 'MySQL' || sgbd === 'PostgreSQL';
}

export function getEquivalenciasForSgbd(sgbd: Sgbd): EquivalenciaTipo[] {
	return EQUIVALENCIAS_TIPO.filter((item) => item.id_dialecto === sgbd);
}

export function getReglasParseoForSgbd(sgbd: Sgbd): ReglaParseo[] {
	return REGLAS_PARSEO.filter(
		(regla) => regla.activa && (regla.id_dialecto === null || regla.id_dialecto === sgbd)
	).sort((a, b) => a.orden - b.orden);
}

export function getTipoEquivalencia(
	sgbd: Sgbd,
	tipoDeclarado: string
): EquivalenciaTipo | undefined {
	const normalized = tipoDeclarado.trim().toUpperCase();
	const exact = EQUIVALENCIAS_TIPO.find(
		(item) => item.id_dialecto === sgbd && item.tipo_declarado.toUpperCase() === normalized
	);
	if (exact) return exact;

	if (sgbd === 'PostgreSQL' && normalized.endsWith('[]')) {
		const baseName = normalized.replace(/(\[\])+$/, '');
		const base = EQUIVALENCIAS_TIPO.find(
			(item) => item.id_dialecto === sgbd && item.tipo_declarado.toUpperCase() === baseName
		);
		if (base) {
			return {
				...base,
				tipo_declarado: normalized,
				grupo_canonico: `ARRAY<${base.grupo_canonico}>`,
				requiere_longitud: false,
				compatible_con_auto: false
			};
		}
	}

	return undefined;
}
