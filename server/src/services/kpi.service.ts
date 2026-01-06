/**
 * Servicio de lógica de negocio para KPIs
 * Maneja el cálculo de indicadores clave de rendimiento
 */

import { buildFilterClauses, buildQuery, executeQuery } from './query.service';
import type {
    QueryFilters,
    KPIExportacionResult,
    KPIProduccionResult,
    KPISostenibilidadResult,
    KPIResponse
} from '../types';

/**
 * Calcula los KPIs basados en los filtros proporcionados
 * @param filters - Filtros de consulta
 * @returns Respuesta con los KPIs calculados
 */
export function calculateKPIs(filters: QueryFilters): KPIResponse['data'] {
    const { whereClauses, queryParams } = buildFilterClauses(filters);

    // Construir queries
    const exportacionesQuery = buildQuery(
        'SELECT SUM(valor_venta_usd) AS totalIngresos, SUM(volumen_exportado_kg) AS totalVolumen FROM exportaciones',
        whereClauses.exportaciones
    );

    const produccionQuery = buildQuery(
        'SELECT AVG(eficiencia_porcentaje) AS eficienciaPromedio FROM produccion',
        whereClauses.produccion
    );

    const sostenibilidadQuery = buildQuery(
        'SELECT AVG(puntuacion_general) AS sostenibilidadPromedio FROM sostenibilidad',
        whereClauses.sostenibilidad
    );

    // Ejecutar queries
    const exportData = executeQuery<KPIExportacionResult>(
        exportacionesQuery,
        queryParams.exportaciones
    );

    const prodData = executeQuery<KPIProduccionResult>(
        produccionQuery,
        queryParams.produccion
    );

    const sostData = executeQuery<KPISostenibilidadResult>(
        sostenibilidadQuery,
        queryParams.sostenibilidad
    );

    // Procesar resultados con valores por defecto
    const ingresosTotales = exportData?.totalIngresos ?? 0;
    const volumenTotal = exportData?.totalVolumen ?? 0;
    const eficienciaPromedio = prodData?.eficienciaPromedio ?? 0;
    const sostenibilidadPromedio = sostData?.sostenibilidadPromedio ?? 0;

    // Calcular precio promedio por kg
    const precioPromedioPorKg = volumenTotal > 0 ? (ingresosTotales / volumenTotal) : 0;

    // Retornar KPIs formateados
    return {
        ingresos_totales_usd: {
            valor: Number(ingresosTotales.toFixed(2)),
            descripcion: "Suma total de los ingresos por ventas de exportación."
        },
        volumen_total_exportado_kg: {
            valor: Number(volumenTotal.toFixed(2)),
            descripcion: "Suma total del volumen de café exportado en kilogramos."
        },
        precio_promedio_por_kg_usd: {
            valor: Number(precioPromedioPorKg.toFixed(2)),
            descripcion: "Ingreso promedio obtenido por cada kilogramo de café vendido."
        },
        eficiencia_promedio_produccion_porcentaje: {
            valor: Number(eficienciaPromedio.toFixed(2)),
            descripcion: "Eficiencia promedio de los procesos de producción."
        },
        sostenibilidad_promedio_puntuacion: {
            valor: Number(sostenibilidadPromedio.toFixed(2)),
            descripcion: "Puntuación promedio de sostenibilidad en una escala de 1 a 5."
        }
    };
}
