/**
 * Controlador para el endpoint de exportaciones
 * Maneja las peticiones HTTP y delega la lógica de negocio al servicio
 */

import { Request, Response } from 'express';
import { getExportsWithProduction } from '../services/export.service';
import type { QueryFilters } from '../types';

/**
 * Controlador GET /api/exports
 * Retorna las exportaciones con datos de producción basados en los filtros
 */
export function getExports(req: Request, res: Response): void {
    try {
        // Extraer filtros validados del query
        const filters: QueryFilters = {
            startDate: req.query.startDate as string | undefined,
            endDate: req.query.endDate as string | undefined,
            region: req.query.region as 'Cusco' | 'Puno' | undefined,
            destino: req.query.destino as 'USA' | 'Alemania' | undefined
        };

        // Obtener exportaciones usando el servicio
        const exportsData = getExportsWithProduction(filters);

        // Retornar respuesta exitosa
        res.status(200).json({
            success: true,
            count: exportsData.length,
            data: exportsData
        });

    } catch (error) {
        console.error('Error al procesar la petición /api/exports:', error);

        // Retornar error genérico sin exponer detalles internos
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor al obtener las exportaciones.'
        });
    }
}
