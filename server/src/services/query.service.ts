/**
 * Servicio para construcción de queries SQL dinámicas
 * Centraliza la lógica de filtros para evitar duplicación
 */

import { db } from '../db';
import type {
    QueryFilters,
    WhereClausesMap,
    QueryParamsMap,
    ProduccionIdResult
} from '../types';

/**
 * Construye las WHERE clauses y parámetros basados en los filtros proporcionados
 * @param filters - Filtros de consulta
 * @returns Objeto con whereClauses y queryParams para cada tabla
 */
export function buildFilterClauses(filters: QueryFilters): {
    whereClauses: WhereClausesMap;
    queryParams: QueryParamsMap;
} {
    const whereClauses: WhereClausesMap = {
        exportaciones: [],
        produccion: [],
        sostenibilidad: []
    };
    const queryParams: QueryParamsMap = {
        exportaciones: [],
        produccion: [],
        sostenibilidad: []
    };

    // Filtros de fecha
    if (filters.startDate && filters.endDate) {
        whereClauses.exportaciones.push(`fecha_exportacion BETWEEN ? AND ?`);
        queryParams.exportaciones.push(filters.startDate, filters.endDate);

        whereClauses.produccion.push(`fecha_produccion BETWEEN ? AND ?`);
        queryParams.produccion.push(filters.startDate, filters.endDate);

        whereClauses.sostenibilidad.push(`fecha_evaluacion BETWEEN ? AND ?`);
        queryParams.sostenibilidad.push(filters.startDate, filters.endDate);
    }

    // Filtro por región
    if (filters.region) {
        const stmt = db.prepare('SELECT id_produccion FROM produccion WHERE region = ?');
        const produccionIds = stmt.all(filters.region) as ProduccionIdResult[];
        const idList = produccionIds.map(p => p.id_produccion);

        if (idList.length > 0) {
            const placeholders = idList.map(() => '?').join(',');

            whereClauses.produccion.push(`id_produccion IN (${placeholders})`);
            queryParams.produccion.push(...idList);

            whereClauses.sostenibilidad.push(`id_produccion IN (${placeholders})`);
            queryParams.sostenibilidad.push(...idList);

            whereClauses.exportaciones.push(`id_produccion IN (${placeholders})`);
            queryParams.exportaciones.push(...idList);
        } else {
            // Si no hay producción para esa región, asegurar que las queries devuelvan 0
            whereClauses.produccion.push('1 = 0');
            whereClauses.sostenibilidad.push('1 = 0');
            whereClauses.exportaciones.push('1 = 0');
        }
    }

    // Filtro por destino
    if (filters.destino) {
        whereClauses.exportaciones.push('destino = ?');
        queryParams.exportaciones.push(filters.destino);
    }

    return { whereClauses, queryParams };
}

/**
 * Construye una query SQL con WHERE clauses dinámicas
 * @param baseQuery - Query base sin WHERE
 * @param whereClauses - Array de condiciones WHERE
 * @returns Query SQL completa
 */
export function buildQuery(baseQuery: string, whereClauses: string[]): string {
    let sql = baseQuery;
    if (whereClauses.length > 0) {
        sql += ' WHERE ' + whereClauses.join(' AND ');
    }
    return sql;
}

/**
 * Ejecuta una query preparada de manera segura
 * @param sql - Query SQL
 * @param params - Parámetros de la query
 * @returns Resultado de la query
 */
export function executeQuery<T>(sql: string, params: unknown[] = []): T {
    const stmt = db.prepare(sql);
    return stmt.get(...params) as T;
}

/**
 * Ejecuta una query que retorna múltiples filas
 * @param sql - Query SQL
 * @param params - Parámetros de la query
 * @returns Array de resultados
 */
export function executeQueryAll<T>(sql: string, params: unknown[] = []): T[] {
    const stmt = db.prepare(sql);
    return stmt.all(...params) as T[];
}
