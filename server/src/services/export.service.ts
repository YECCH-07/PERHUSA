/**
 * Servicio de lógica de negocio para exportaciones
 * Maneja la obtención y procesamiento de datos de exportaciones
 */

import { buildQuery, executeQueryAll } from './query.service';
import type { QueryFilters, ExportacionConProduccion } from '../types';

/**
 * Obtiene las exportaciones con datos de producción basados en los filtros
 * @param filters - Filtros de consulta
 * @returns Array de exportaciones con información de producción
 */
export function getExportsWithProduction(filters: QueryFilters): ExportacionConProduccion[] {
    const queryParams: unknown[] = [];
    const whereClauses: string[] = [];

    const baseQuery = `
        SELECT
            e.id_exportacion,
            e.fecha_exportacion,
            e.destino,
            e.volumen_exportado_kg,
            e.valor_venta_usd,
            p.region,
            p.producto,
            p.fecha_produccion
        FROM exportaciones e
        JOIN produccion p ON e.id_produccion = p.id_produccion
    `;

    // Aplicar filtros
    if (filters.startDate && filters.endDate) {
        whereClauses.push(`e.fecha_exportacion BETWEEN ? AND ?`);
        queryParams.push(filters.startDate, filters.endDate);
    }

    if (filters.region) {
        whereClauses.push(`p.region = ?`);
        queryParams.push(filters.region);
    }

    if (filters.destino) {
        whereClauses.push(`e.destino = ?`);
        queryParams.push(filters.destino);
    }

    // Construir query completa
    let finalQuery = buildQuery(baseQuery, whereClauses);
    finalQuery += ` ORDER BY e.fecha_exportacion DESC`;

    // Ejecutar query
    return executeQueryAll<ExportacionConProduccion>(finalQuery, queryParams);
}
