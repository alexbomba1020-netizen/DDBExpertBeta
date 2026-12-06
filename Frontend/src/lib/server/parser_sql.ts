import { getTipoEquivalencia } from '$lib/server/knowledge_base';
import type { ApiErrorDetail, AtributoInput, Sgbd, TablaInput } from '$lib/types/dbexpert';

export class DdlSyntaxError extends Error {
	public readonly details: ApiErrorDetail;

	constructor(message: string, details: ApiErrorDetail) {
		super(message);
		this.name = 'DdlSyntaxError';
		this.details = details;
	}
}

interface Token {
	type: 'word' | 'string' | 'symbol';
	value: string;
	raw: string;
	line: number;
	col: number;
	quoted: boolean;
}

function tokenizeDdl(input: string, sgbd: Sgbd): Token[] {
	const tokens: Token[] = [];
	const identQuote = sgbd === 'MySQL' ? '`' : '"';
	let i = 0;
	let line = 1;
	let col = 1;

	const advance = (steps = 1) => {
		for (let s = 0; s < steps; s++) {
			if (input[i] === '\n') {
				line++;
				col = 1;
			} else {
				col++;
			}
			i++;
		}
	};

	while (i < input.length) {
		const ch = input[i];

		// Whitespace
		if (/\s/.test(ch)) {
			advance();
			continue;
		}

		// RP-01: Single-line comment --
		if (ch === '-' && input[i + 1] === '-') {
			while (i < input.length && input[i] !== '\n') {
				advance();
			}
			continue;
		}

		// RP-01: Block comment /* ... */
		if (ch === '/' && input[i + 1] === '*') {
			const startLine = line;
			const startCol = col;
			advance(2);
			let closed = false;
			while (i < input.length) {
				if (input[i] === '*' && input[i + 1] === '/') {
					advance(2);
					closed = true;
					break;
				}
				advance();
			}
			if (!closed) {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-01',
					linea: startLine,
					columna: startCol,
					token_inesperado: '/*',
					sugerencia: 'Comentario /* ... */ sin cerrar.'
				});
			}
			continue;
		}

		// Quoted identifiers ("..." or `...`)
		if (ch === identQuote || ch === '"' || ch === '`') {
			const quoteChar = ch;
			const startLine = line;
			const startCol = col;
			advance();
			let val = '';
			let closed = false;
			while (i < input.length) {
				if (input[i] === quoteChar) {
					advance();
					closed = true;
					break;
				}
				val += input[i];
				advance();
			}
			if (!closed) {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-02',
					linea: startLine,
					columna: startCol,
					token_inesperado: quoteChar,
					sugerencia: `Identificador entre ${quoteChar}...${quoteChar} sin cerrar.`
				});
			}
			tokens.push({
				type: 'word',
				value: val,
				raw: `${quoteChar}${val}${quoteChar}`,
				line: startLine,
				col: startCol,
				quoted: true
			});
			continue;
		}

		// Single-quoted string literals
		if (ch === "'") {
			const startLine = line;
			const startCol = col;
			advance();
			let val = '';
			let closed = false;
			while (i < input.length) {
				if (input[i] === "'" && input[i + 1] === "'") {
					val += "'";
					advance(2);
					continue;
				}
				if (input[i] === "'") {
					advance();
					closed = true;
					break;
				}
				val += input[i];
				advance();
			}
			if (!closed) {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-03',
					linea: startLine,
					columna: startCol,
					token_inesperado: "'",
					sugerencia: 'Cadena literal sin cerrar.'
				});
			}
			tokens.push({
				type: 'string',
				value: val,
				raw: `'${val}'`,
				line: startLine,
				col: startCol,
				quoted: false
			});
			continue;
		}

		// Symbols
		if ('(),;.[]'.includes(ch)) {
			tokens.push({
				type: 'symbol',
				value: ch,
				raw: ch,
				line,
				col,
				quoted: false
			});
			advance();
			continue;
		}

		// Words / Numbers / Identifiers
		if (/[A-Za-z0-9_$-]/.test(ch)) {
			const startLine = line;
			const startCol = col;
			let val = '';
			while (i < input.length && /[A-Za-z0-9_$-]/.test(input[i])) {
				val += input[i];
				advance();
			}
			tokens.push({
				type: 'word',
				value: val,
				raw: val,
				line: startLine,
				col: startCol,
				quoted: false
			});
			continue;
		}

		throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
			regla_parseo_id: 'RP-02',
			linea: line,
			columna: col,
			token_inesperado: ch,
			sugerencia: `Carácter inesperado '${ch}' en el script SQL DDL.`
		});
	}

	return tokens;
}

function splitStatements(tokens: Token[]): Token[][] {
	const stmts: Token[][] = [];
	let current: Token[] = [];
	for (const tok of tokens) {
		if (tok.type === 'symbol' && tok.value === ';') {
			if (current.length > 0) {
				stmts.push(current);
				current = [];
			}
		} else {
			current.push(tok);
		}
	}
	if (current.length > 0) {
		stmts.push(current);
	}
	return stmts;
}

function splitTopLevelCommas(tokens: Token[]): Token[][] {
	const parts: Token[][] = [];
	let current: Token[] = [];
	let depth = 0;

	for (const tok of tokens) {
		if (tok.type === 'symbol' && tok.value === '(') depth++;
		else if (tok.type === 'symbol' && tok.value === ')') depth--;

		if (depth === 0 && tok.type === 'symbol' && tok.value === ',') {
			parts.push(current);
			current = [];
		} else {
			current.push(tok);
		}
	}
	if (current.length > 0) {
		parts.push(current);
	}
	return parts;
}

function parseColumnList(
	tokens: Token[],
	startIdx: number,
	sgbd: Sgbd
): { cols: string[]; nextIdx: number } {
	const openTok = tokens[startIdx];
	if (!openTok || openTok.value !== '(') {
		throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
			regla_parseo_id: 'RP-04',
			linea: openTok?.line ?? 1,
			columna: openTok?.col ?? 1,
			token_inesperado: openTok?.raw ?? 'EOF',
			sugerencia: 'Se esperaba lista de columnas entre paréntesis, ej. (id_columna).'
		});
	}
	const cols: string[] = [];
	let idx = startIdx + 1;
	while (idx < tokens.length && tokens[idx].value !== ')') {
		const tok = tokens[idx];
		if (tok.value === ',') {
			idx++;
			continue;
		}
		if (tok.type !== 'word') {
			throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
				regla_parseo_id: 'RP-04',
				linea: tok.line,
				columna: tok.col,
				token_inesperado: tok.raw,
				sugerencia: 'Nombre de columna inválido en restricción.'
			});
		}
		cols.push(tok.value);
		idx++;
	}
	if (idx >= tokens.length || tokens[idx].value !== ')') {
		throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
			regla_parseo_id: 'RP-04',
			linea: openTok.line,
			columna: openTok.col,
			token_inesperado: openTok.raw,
			sugerencia: 'Falta paréntesis de cierre ) en lista de columnas.'
		});
	}
	if (cols.length === 0) {
		throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
			regla_parseo_id: 'RP-04',
			linea: openTok.line,
			columna: openTok.col,
			token_inesperado: '()',
			sugerencia: 'Indique al menos una columna dentro de los paréntesis.'
		});
	}
	return { cols, nextIdx: idx + 1 };
}

function parseReferencesClause(
	tokens: Token[],
	refIdx: number,
	sgbd: Sgbd
): { tabla_referenciada: string; columna_referenciada: string; nextIdx: number } {
	const refTok = tokens[refIdx];
	const tableTok = tokens[refIdx + 1];
	if (!tableTok || tableTok.type !== 'word') {
		throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
			regla_parseo_id: 'RP-05',
			linea: refTok.line,
			columna: refTok.col,
			token_inesperado: tableTok?.raw ?? 'EOF',
			sugerencia:
				'REFERENCES incompleta; indique tabla y columna, ej. REFERENCES clientes(id_cliente).'
		});
	}
	let cursor = refIdx + 2;
	let refTable = tableTok.value;
	// Support schema.table
	if (tokens[cursor]?.value === '.' && tokens[cursor + 1]?.type === 'word') {
		refTable = tokens[cursor + 1].value;
		cursor += 2;
	}
	if (tokens[cursor]?.value !== '(') {
		throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
			regla_parseo_id: 'RP-05',
			linea: tableTok.line,
			columna: tableTok.col,
			token_inesperado: tokens[cursor]?.raw ?? 'EOF',
			sugerencia:
				'REFERENCES incompleta; indique la columna entre paréntesis, ej. REFERENCES tabla(id).'
		});
	}
	const { cols, nextIdx } = parseColumnList(tokens, cursor, sgbd);
	if (cols.length !== 1) {
		throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
			regla_parseo_id: 'RP-05',
			linea: tokens[cursor].line,
			columna: tokens[cursor].col,
			token_inesperado: cols.join(', '),
			sugerencia: 'REFERENCES debe apuntar a una columna destino específica.'
		});
	}
	return {
		tabla_referenciada: refTable,
		columna_referenciada: cols[0],
		nextIdx
	};
}

export function parseDdlToTablas(scriptDdl: string, sgbd: Sgbd): TablaInput[] {
	const tokens = tokenizeDdl(scriptDdl, sgbd);
	if (tokens.length === 0) {
		return [];
	}

	const statements = splitStatements(tokens);
	const tablas: TablaInput[] = [];
	const seenTables = new Set<string>();

	for (const stmt of statements) {
		const first = stmt[0];
		const second = stmt[1];

		if (!first || first.type !== 'word' || first.value.toUpperCase() !== 'CREATE') {
			throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
				regla_parseo_id: 'RP-02',
				linea: first?.line ?? 1,
				columna: first?.col ?? 1,
				token_inesperado: first?.raw ?? 'EOF',
				sugerencia: 'Use únicamente sentencias CREATE TABLE.'
			});
		}

		if (!second || second.type !== 'word' || second.value.toUpperCase() !== 'TABLE') {
			throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
				regla_parseo_id: 'RP-02',
				linea: second?.line ?? first.line,
				columna: second?.col ?? first.col,
				token_inesperado: second?.raw ?? 'EOF',
				sugerencia: 'Se esperaba la palabra clave TABLE después de CREATE.'
			});
		}

		let idx = 2;
		// Optional IF NOT EXISTS
		if (
			stmt[idx]?.value.toUpperCase() === 'IF' &&
			stmt[idx + 1]?.value.toUpperCase() === 'NOT' &&
			stmt[idx + 2]?.value.toUpperCase() === 'EXISTS'
		) {
			idx += 3;
		}

		const tableNameTok = stmt[idx];
		if (!tableNameTok || tableNameTok.type !== 'word') {
			throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
				regla_parseo_id: 'RP-02',
				linea: tableNameTok?.line ?? second.line,
				columna: tableNameTok?.col ?? second.col,
				token_inesperado: tableNameTok?.raw ?? 'EOF',
				sugerencia: 'Falta el nombre de la tabla después de CREATE TABLE.'
			});
		}
		let nombreTabla = tableNameTok.value;
		idx++;

		// Optional schema.table
		if (stmt[idx]?.value === '.' && stmt[idx + 1]?.type === 'word') {
			nombreTabla = stmt[idx + 1].value;
			idx += 2;
		}

		if (seenTables.has(nombreTabla.toLowerCase())) {
			throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
				regla_parseo_id: 'RP-02',
				linea: tableNameTok.line,
				columna: tableNameTok.col,
				token_inesperado: nombreTabla,
				sugerencia: `La tabla '${nombreTabla}' está declarada más de una vez.`
			});
		}
		seenTables.add(nombreTabla.toLowerCase());

		const openParen = stmt[idx];
		if (!openParen || openParen.value !== '(') {
			throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
				regla_parseo_id: 'RP-02',
				linea: openParen?.line ?? tableNameTok.line,
				columna: openParen?.col ?? tableNameTok.col,
				token_inesperado: openParen?.raw ?? 'EOF',
				sugerencia: `Se esperaba '(' después del nombre de tabla '${nombreTabla}'.`
			});
		}

		// Find matching ')'
		let depth = 0;
		let closeIdx = -1;
		for (let k = idx; k < stmt.length; k++) {
			if (stmt[k].value === '(') depth++;
			else if (stmt[k].value === ')') {
				depth--;
				if (depth === 0) {
					closeIdx = k;
					break;
				}
			}
		}

		if (closeIdx === -1) {
			throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
				regla_parseo_id: 'RP-02',
				linea: openParen.line,
				columna: openParen.col,
				token_inesperado: '(',
				sugerencia: `Paréntesis sin cerrar en la definición de la tabla '${nombreTabla}'.`
			});
		}

		const bodyTokens = stmt.slice(idx + 1, closeIdx);
		if (bodyTokens.length === 0) {
			throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
				regla_parseo_id: 'RP-03',
				linea: openParen.line,
				columna: openParen.col,
				token_inesperado: '()',
				sugerencia: `La tabla '${nombreTabla}' no contiene columnas.`
			});
		}

		const items = splitTopLevelCommas(bodyTokens);
		const atributos: AtributoInput[] = [];
		const pkColumnsFromConstraints: { col: string; tok: Token }[] = [];
		const fkConstraints: {
			col: string;
			tok: Token;
			tabla_referenciada: string;
			columna_referenciada: string;
		}[] = [];
		const uniqueFromConstraints: { col: string; tok: Token }[] = [];

		for (const item of items) {
			if (item.length === 0) {
				const ref = bodyTokens[bodyTokens.length - 1];
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-03',
					linea: ref.line,
					columna: ref.col,
					token_inesperado: ',',
					sugerencia: 'Coma sobrante o definición de columna vacía.'
				});
			}

			let cIdx = 0;
			const firstWord =
				item[0].type === 'word' && !item[0].quoted ? item[0].value.toUpperCase() : '';

			// Optional CONSTRAINT name
			if (firstWord === 'CONSTRAINT') {
				if (!item[1] || item[1].type !== 'word') {
					throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
						regla_parseo_id: 'RP-04',
						linea: item[0].line,
						columna: item[0].col,
						token_inesperado: item[1]?.raw ?? 'EOF',
						sugerencia: 'Falta el nombre de la restricción después de CONSTRAINT.'
					});
				}
				cIdx = 2;
			}

			const headUpper =
				item[cIdx]?.type === 'word' && !item[cIdx].quoted ? item[cIdx].value.toUpperCase() : '';

			// Table-level PRIMARY KEY (...)
			if (headUpper === 'PRIMARY') {
				if (item[cIdx + 1]?.value.toUpperCase() !== 'KEY') {
					throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
						regla_parseo_id: 'RP-04',
						linea: item[cIdx].line,
						columna: item[cIdx].col,
						token_inesperado: item[cIdx + 1]?.raw ?? 'EOF',
						sugerencia: 'Se esperaba KEY después de PRIMARY.'
					});
				}
				const { cols } = parseColumnList(item, cIdx + 2, sgbd);
				for (const col of cols) {
					pkColumnsFromConstraints.push({ col, tok: item[cIdx] });
				}
				continue;
			}

			// Table-level FOREIGN KEY (...) REFERENCES t(c)
			if (headUpper === 'FOREIGN') {
				if (item[cIdx + 1]?.value.toUpperCase() !== 'KEY') {
					throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
						regla_parseo_id: 'RP-05',
						linea: item[cIdx].line,
						columna: item[cIdx].col,
						token_inesperado: item[cIdx + 1]?.raw ?? 'EOF',
						sugerencia: 'Se esperaba KEY después de FOREIGN.'
					});
				}
				const { cols, nextIdx } = parseColumnList(item, cIdx + 2, sgbd);
				if (item[nextIdx]?.value.toUpperCase() !== 'REFERENCES') {
					throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
						regla_parseo_id: 'RP-05',
						linea: item[cIdx].line,
						columna: item[cIdx].col,
						token_inesperado: item[nextIdx]?.raw ?? 'EOF',
						sugerencia: 'Falta la cláusula REFERENCES tabla(columna) en FOREIGN KEY.'
					});
				}
				const ref = parseReferencesClause(item, nextIdx, sgbd);
				if (cols.length !== 1) {
					throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
						regla_parseo_id: 'RP-05',
						linea: item[cIdx].line,
						columna: item[cIdx].col,
						token_inesperado: cols.join(', '),
						sugerencia: 'Cada definición FOREIGN KEY debe indicar una columna local.'
					});
				}
				fkConstraints.push({
					col: cols[0],
					tok: item[cIdx],
					tabla_referenciada: ref.tabla_referenciada,
					columna_referenciada: ref.columna_referenciada
				});
				continue;
			}

			// Table-level UNIQUE (...)
			if (headUpper === 'UNIQUE') {
				let uIdx = cIdx + 1;
				if (
					item[uIdx]?.value.toUpperCase() === 'KEY' ||
					item[uIdx]?.value.toUpperCase() === 'INDEX'
				) {
					uIdx++;
					if (item[uIdx]?.type === 'word') uIdx++;
				}
				const { cols } = parseColumnList(item, uIdx, sgbd);
				for (const col of cols) {
					uniqueFromConstraints.push({ col, tok: item[cIdx] });
				}
				continue;
			}

			// If CONSTRAINT didn't match known constraint keyword
			if (cIdx > 0) {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-04',
					linea: item[cIdx]?.line ?? item[0].line,
					columna: item[cIdx]?.col ?? item[0].col,
					token_inesperado: item[cIdx]?.raw ?? 'EOF',
					sugerencia: 'Solo se soportan restricciones PRIMARY KEY, FOREIGN KEY o UNIQUE.'
				});
			}

			// Column definition: name type[(len)] [constraints...]
			const colTok = item[0];
			if (colTok.type !== 'word') {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-03',
					linea: colTok.line,
					columna: colTok.col,
					token_inesperado: colTok.raw,
					sugerencia: 'Nombre de columna inválido.'
				});
			}

			const typeTok = item[1];
			if (!typeTok || typeTok.type !== 'word') {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-03',
					linea: colTok.line,
					columna: colTok.col,
					token_inesperado: typeTok?.raw ?? colTok.raw,
					sugerencia: `La columna '${colTok.value}' requiere un tipo de dato válido.`
				});
			}

			let tipoDeclarado = typeTok.value.toUpperCase();
			let colCursor = 2;

			if (sgbd === 'PostgreSQL') {
				const nextUpper =
					item[colCursor]?.type === 'word' ? item[colCursor].value.toUpperCase() : '';
				if (tipoDeclarado === 'DOUBLE' && nextUpper === 'PRECISION') {
					tipoDeclarado = 'DOUBLE PRECISION';
					colCursor += 1;
				} else if (tipoDeclarado === 'CHARACTER' && nextUpper === 'VARYING') {
					tipoDeclarado = 'CHARACTER VARYING';
					colCursor += 1;
				} else if (tipoDeclarado === 'BIT' && nextUpper === 'VARYING') {
					tipoDeclarado = 'BIT VARYING';
					colCursor += 1;
				}
			} else if (
				tipoDeclarado === 'DOUBLE' &&
				item[colCursor]?.type === 'word' &&
				item[colCursor].value.toUpperCase() === 'PRECISION'
			) {
				colCursor += 1;
			}

			const eq = getTipoEquivalencia(sgbd, tipoDeclarado);
			if (!eq) {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-03',
					linea: typeTok.line,
					columna: typeTok.col,
					token_inesperado: typeTok.raw,
					sugerencia: `Tipo de dato '${typeTok.value}' no reconocido para ${sgbd}.`
				});
			}

			let longitud: string | null = null;

			if (item[colCursor]?.value === '(') {
				const lenOpen = item[colCursor];
				const lenTokens: Token[] = [];
				let lIdx = colCursor + 1;
				while (lIdx < item.length && item[lIdx].value !== ')') {
					lenTokens.push(item[lIdx]);
					lIdx++;
				}
				if (lIdx >= item.length || item[lIdx].value !== ')') {
					throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
						regla_parseo_id: 'RP-03',
						linea: lenOpen.line,
						columna: lenOpen.col,
						token_inesperado: lenOpen.raw,
						sugerencia: 'Paréntesis de longitud sin cerrar en tipo de dato.'
					});
				}

				if (tipoDeclarado === 'ENUM' || tipoDeclarado === 'SET') {
					const enumValues = lenTokens.filter((t) => t.value !== ',');
					if (
						enumValues.length === 0 ||
						enumValues.some((t) => t.type !== 'string' && t.type !== 'word')
					) {
						throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
							regla_parseo_id: 'RP-03',
							linea: lenOpen.line,
							columna: lenOpen.col,
							token_inesperado: lenTokens.map((t) => t.raw).join(' ') || '()',
							sugerencia: `${tipoDeclarado} requiere al menos un valor entre comillas, ej. ${tipoDeclarado}('activo', 'inactivo').`
						});
					}
					longitud = enumValues.map((t) => `'${t.value}'`).join(',');
				} else {
					longitud = lenTokens.map((t) => t.value).join('');
					if (!/^\d+(,\d+)?$/.test(longitud) || Number(longitud.split(',')[0]) <= 0) {
						throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
							regla_parseo_id: 'RP-06',
							linea: lenOpen.line,
							columna: lenOpen.col,
							token_inesperado: longitud || '()',
							sugerencia: `Longitud inválida para ${tipoDeclarado}. Use un entero positivo, ej. VARCHAR(100).`
						});
					}
				}
				colCursor = lIdx + 1;
			} else if (
				sgbd === 'MySQL' &&
				(tipoDeclarado === 'VARCHAR' || tipoDeclarado === 'ENUM' || tipoDeclarado === 'SET')
			) {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-06',
					linea: typeTok.line,
					columna: typeTok.col,
					token_inesperado: typeTok.raw,
					sugerencia:
						tipoDeclarado === 'VARCHAR'
							? 'En MySQL, VARCHAR exige longitud, ej. VARCHAR(100).'
							: `En MySQL, ${tipoDeclarado} requiere lista de valores, ej. ${tipoDeclarado}('a', 'b').`
				});
			}

			// PostgreSQL WITH / WITHOUT TIME ZONE & INTERVAL qualifiers
			if (sgbd === 'PostgreSQL') {
				if (
					(tipoDeclarado === 'TIME' || tipoDeclarado === 'TIMESTAMP') &&
					(item[colCursor]?.value.toUpperCase() === 'WITH' ||
						item[colCursor]?.value.toUpperCase() === 'WITHOUT') &&
					item[colCursor + 1]?.value.toUpperCase() === 'TIME' &&
					item[colCursor + 2]?.value.toUpperCase() === 'ZONE'
				) {
					const isWith = item[colCursor].value.toUpperCase() === 'WITH';
					if (isWith) {
						tipoDeclarado = tipoDeclarado === 'TIME' ? 'TIMETZ' : 'TIMESTAMPTZ';
					}
					colCursor += 3;
				} else if (tipoDeclarado === 'INTERVAL') {
					const intervalWords = new Set(['YEAR', 'MONTH', 'DAY', 'HOUR', 'MINUTE', 'SECOND', 'TO']);
					while (
						item[colCursor]?.type === 'word' &&
						intervalWords.has(item[colCursor].value.toUpperCase())
					) {
						colCursor += 1;
					}
				}

				// PostgreSQL array suffix []
				while (item[colCursor]?.value === '[' && item[colCursor + 1]?.value === ']') {
					tipoDeclarado = `${tipoDeclarado}[]`;
					colCursor += 2;
				}
			}

			let esPk = false;
			let notNull = false;
			let esUnique = false;
			let valorDefault: string | null = null;
			let inlineFk: AtributoInput['fk'] = null;

			while (colCursor < item.length) {
				const mod = item[colCursor];
				const modUpper = mod.value.toUpperCase();

				if (modUpper === 'PRIMARY') {
					if (item[colCursor + 1]?.value.toUpperCase() !== 'KEY') {
						throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
							regla_parseo_id: 'RP-04',
							linea: mod.line,
							columna: mod.col,
							token_inesperado: item[colCursor + 1]?.raw ?? 'EOF',
							sugerencia: 'Se esperaba KEY después de PRIMARY.'
						});
					}
					esPk = true;
					notNull = true;
					colCursor += 2;
					continue;
				}

				if (modUpper === 'NOT') {
					if (item[colCursor + 1]?.value.toUpperCase() !== 'NULL') {
						throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
							regla_parseo_id: 'RP-03',
							linea: mod.line,
							columna: mod.col,
							token_inesperado: item[colCursor + 1]?.raw ?? 'EOF',
							sugerencia: 'Se esperaba NULL después de NOT.'
						});
					}
					notNull = true;
					colCursor += 2;
					continue;
				}

				if (modUpper === 'NULL') {
					colCursor += 1;
					continue;
				}

				if (modUpper === 'UNIQUE') {
					esUnique = true;
					colCursor += 1;
					continue;
				}

				if (modUpper === 'AUTO_INCREMENT') {
					if (!eq.compatible_con_auto || sgbd !== 'MySQL') {
						throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
							regla_parseo_id: 'RP-03',
							linea: mod.line,
							columna: mod.col,
							token_inesperado: mod.raw,
							sugerencia:
								sgbd === 'PostgreSQL'
									? 'PostgreSQL usa SERIAL o BIGSERIAL en lugar de AUTO_INCREMENT.'
									: `AUTO_INCREMENT no es compatible con ${tipoDeclarado}.`
						});
					}
					colCursor += 1;
					continue;
				}

				if (modUpper === 'UNSIGNED' && sgbd === 'MySQL') {
					colCursor += 1;
					continue;
				}

				if (modUpper === 'DEFAULT') {
					const defTok = item[colCursor + 1];
					if (!defTok) {
						throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
							regla_parseo_id: 'RP-03',
							linea: mod.line,
							columna: mod.col,
							token_inesperado: 'DEFAULT',
							sugerencia: 'Falta el valor después de DEFAULT.'
						});
					}
					valorDefault = defTok.value;
					colCursor += 2;
					if (item[colCursor]?.value === '.' && item[colCursor + 1]?.type === 'word') {
						valorDefault += `.${item[colCursor + 1].value}`;
						colCursor += 2;
					}
					if (item[colCursor]?.value === '(' && item[colCursor + 1]?.value === ')') {
						valorDefault += '()';
						colCursor += 2;
					}
					continue;
				}

				if (modUpper === 'REFERENCES') {
					const ref = parseReferencesClause(item, colCursor, sgbd);
					inlineFk = {
						tabla_referenciada: ref.tabla_referenciada,
						columna_referenciada: ref.columna_referenciada,
						cardinalidad: '1:N'
					};
					colCursor = ref.nextIdx;
					continue;
				}

				if (modUpper === 'ON') {
					const action = item[colCursor + 1]?.value.toUpperCase();
					if (action === 'DELETE' || action === 'UPDATE') {
						colCursor += 2;
						if (
							item[colCursor]?.value.toUpperCase() === 'SET' ||
							item[colCursor]?.value.toUpperCase() === 'NO'
						) {
							colCursor += 2;
						} else if (item[colCursor]) {
							colCursor += 1;
						}
						continue;
					}
				}

				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-03',
					linea: mod.line,
					columna: mod.col,
					token_inesperado: mod.raw,
					sugerencia: `Cláusula o token no reconocido '${mod.raw}' en la columna '${colTok.value}'.`
				});
			}

			atributos.push({
				nombre: colTok.value,
				tipo_dato: tipoDeclarado,
				longitud,
				es_pk: esPk,
				not_null: notNull,
				es_unique: esUnique,
				valor_default: valorDefault,
				fk: inlineFk
			});
		}

		// Resolve table-level PK constraints
		for (const pk of pkColumnsFromConstraints) {
			const target = atributos.find((a) => a.nombre.toLowerCase() === pk.col.toLowerCase());
			if (!target) {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-04',
					linea: pk.tok.line,
					columna: pk.tok.col,
					token_inesperado: pk.col,
					sugerencia: `PRIMARY KEY inválida: la columna '${pk.col}' no existe en '${nombreTabla}'.`
				});
			}
			target.es_pk = true;
			target.not_null = true;
		}

		// Resolve table-level FK constraints
		for (const fk of fkConstraints) {
			const target = atributos.find((a) => a.nombre.toLowerCase() === fk.col.toLowerCase());
			if (!target) {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-05',
					linea: fk.tok.line,
					columna: fk.tok.col,
					token_inesperado: fk.col,
					sugerencia: `FOREIGN KEY inválida: la columna '${fk.col}' no existe en '${nombreTabla}'.`
				});
			}
			target.fk = {
				tabla_referenciada: fk.tabla_referenciada,
				columna_referenciada: fk.columna_referenciada,
				cardinalidad: '1:N'
			};
		}

		// Resolve table-level UNIQUE constraints
		for (const uq of uniqueFromConstraints) {
			const target = atributos.find((a) => a.nombre.toLowerCase() === uq.col.toLowerCase());
			if (!target) {
				throw new DdlSyntaxError(`Error al leer el script SQL DDL bajo el dialecto ${sgbd}.`, {
					regla_parseo_id: 'RP-03',
					linea: uq.tok.line,
					columna: uq.tok.col,
					token_inesperado: uq.col,
					sugerencia: `UNIQUE inválida: la columna '${uq.col}' no existe en '${nombreTabla}'.`
				});
			}
			target.es_unique = true;
		}

		tablas.push({
			nombre_tabla: nombreTabla,
			atributos
		});
	}

	return tablas;
}
