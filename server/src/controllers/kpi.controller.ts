/**
 * Controlador para el endpoint de KPIs
 * Maneja las peticiones HTTP y delega la lógica de negocio al servicio
 */

import { Request, Response } from 'express';
import { calculateKPIs } from '../services/kpi.service';
import type { QueryFilters } from '../types';

/**
 * Controlador GET /api/kpis
 * Retorna los KPIs calculados basados en los filtros proporcionados
 */
export function getKpis(req: Request, res: Response): void {
    try {
        // Extraer filtros validados del query
        const filters: QueryFilters = {
            startDate: req.query.startDate as string | undefined,
            endDate: req.query.endDate as string | undefined,
            region: req.query.region as 'Cusco' | 'Puno' | undefined,
            destino: req.query.destino as 'USA' | 'Alemania' | undefined
        };

        // Calcular KPIs usando el servicio
        const kpis = calculateKPIs(filters);

        // Retornar respuesta exitosa
        res.status(200).json({
            success: true,
            data: kpis
        });

    } catch (error) {
        console.error('Error al procesar la petición /api/kpis:', error);

        // Retornar error genérico sin exponer detalles internos
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor al calcular los KPIs.'
        });
    }
}
