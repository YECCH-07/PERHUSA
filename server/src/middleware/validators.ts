import { query, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

// Constantes de valores permitidos (whitelist)
const ALLOWED_REGIONS = ['Cusco', 'Puno'];
const ALLOWED_DESTINOS = ['USA', 'Alemania'];

/**
 * Middleware de validación para filtros de consulta
 * Valida y sanitiza los parámetros de consulta para endpoints de KPIs y exportaciones
 */
export const validateFilters = [
    query('startDate')
        .optional()
        .isISO8601()
        .withMessage('La fecha de inicio debe tener el formato YYYY-MM-DD')
        .toDate()
        .custom((value, { req }) => {
            // Validar que startDate no sea posterior a endDate
            if (req.query?.endDate) {
                const endDate = new Date(req.query.endDate as string);
                if (value > endDate) {
                    throw new Error('La fecha de inicio no puede ser posterior a la fecha de fin');
                }
            }
            return true;
        }),

    query('endDate')
        .optional()
        .isISO8601()
        .withMessage('La fecha de fin debe tener el formato YYYY-MM-DD')
        .toDate()
        .custom((value) => {
            // Validar que endDate no sea en el futuro
            const now = new Date();
            if (value > now) {
                throw new Error('La fecha de fin no puede ser en el futuro');
            }
            return true;
        }),

    query('region')
        .optional()
        .isString()
        .trim()
        .isIn(ALLOWED_REGIONS)
        .withMessage(`La región debe ser uno de los siguientes valores: ${ALLOWED_REGIONS.join(', ')}`),

    query('destino')
        .optional()
        .isString()
        .trim()
        .isIn(ALLOWED_DESTINOS)
        .withMessage(`El destino debe ser uno de los siguientes valores: ${ALLOWED_DESTINOS.join(', ')}`),

    // Middleware que maneja los resultados de la validación
    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Errores de validación en los parámetros',
                errors: errors.array().map(err => ({
                    field: err.type === 'field' ? err.path : 'unknown',
                    message: err.msg
                }))
            });
        }
        next();
    }
];

// Exportar constantes para uso en otros módulos
export { ALLOWED_REGIONS, ALLOWED_DESTINOS };
