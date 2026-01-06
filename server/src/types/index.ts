/**
 * Tipos y interfaces para el backend
 */

// ============================================
// Tipos de Base de Datos
// ============================================

/**
 * Representa una fila de la tabla 'produccion'
 */
export interface Produccion {
    id_produccion: number;
    fecha_produccion: string; // Formato: 'YYYY-MM-DD'
    region: 'Cusco' | 'Puno';
    producto: string;
    cantidad_kg: number;
    eficiencia_porcentaje: number;
    costo_produccion_usd: number;
}

/**
 * Representa una fila de la tabla 'exportaciones'
 */
export interface Exportacion {
    id_exportacion: number;
    id_produccion: number;
    fecha_exportacion: string; // Formato: 'YYYY-MM-DD'
    destino: 'USA' | 'Alemania';
    volumen_exportado_kg: number;
    valor_venta_usd: number;
}

/**
 * Representa una fila de la tabla 'sostenibilidad'
 */
export interface Sostenibilidad {
    id_sostenibilidad: number;
    id_produccion: number;
    fecha_evaluacion: string; // Formato: 'YYYY-MM-DD'
    puntuacion_general: number; // 1-5
    indicador_agua: number | null;
    indicador_social: number | null;
}

/**
 * Representa el resultado de un JOIN entre exportaciones y produccion
 */
export interface ExportacionConProduccion {
    id_exportacion: number;
    fecha_exportacion: string;
    destino: 'USA' | 'Alemania';
    volumen_exportado_kg: number;
    valor_venta_usd: number;
    region: 'Cusco' | 'Puno';
    producto: string;
    fecha_produccion: string;
}

// ============================================
// Tipos de Respuestas de Queries
// ============================================

/**
 * Resultado de la query de KPIs - exportaciones
 */
export interface KPIExportacionResult {
    totalIngresos: number | null;
    totalVolumen: number | null;
}

/**
 * Resultado de la query de KPIs - producción
 */
export interface KPIProduccionResult {
    eficienciaPromedio: number | null;
}

/**
 * Resultado de la query de KPIs - sostenibilidad
 */
export interface KPISostenibilidadResult {
    sostenibilidadPromedio: number | null;
}

/**
 * Resultado de la query para obtener IDs de producción por región
 */
export interface ProduccionIdResult {
    id_produccion: number;
}

// ============================================
// Tipos de Filtros
// ============================================

/**
 * Parámetros de filtro para queries
 */
export interface QueryFilters {
    startDate?: string;
    endDate?: string;
    region?: 'Cusco' | 'Puno';
    destino?: 'USA' | 'Alemania';
}

// ============================================
// Tipos de Respuestas de API
// ============================================

/**
 * Estructura de un KPI individual
 */
export interface KPIValue {
    valor: number;
    descripcion: string;
}

/**
 * Respuesta del endpoint /api/kpis
 */
export interface KPIResponse {
    success: boolean;
    data: {
        ingresos_totales_usd: KPIValue;
        volumen_total_exportado_kg: KPIValue;
        precio_promedio_por_kg_usd: KPIValue;
        eficiencia_promedio_produccion_porcentaje: KPIValue;
        sostenibilidad_promedio_puntuacion: KPIValue;
    };
}

/**
 * Respuesta del endpoint /api/exports
 */
export interface ExportsResponse {
    success: boolean;
    count: number;
    data: ExportacionConProduccion[];
}

/**
 * Respuesta de error estándar
 */
export interface ErrorResponse {
    success: false;
    message: string;
    errors?: Array<{
        field: string;
        message: string;
    }>;
}

// ============================================
// Tipos para Construcción de Queries
// ============================================

/**
 * Estructura para construcción dinámica de WHERE clauses
 */
export interface WhereClausesMap {
    exportaciones: string[];
    produccion: string[];
    sostenibilidad: string[];
}

/**
 * Estructura para parámetros de queries dinámicas
 */
export interface QueryParamsMap {
    exportaciones: unknown[];
    produccion: unknown[];
    sostenibilidad: unknown[];
}
