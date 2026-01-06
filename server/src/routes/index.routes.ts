import { Router } from 'express';
import { getKpis } from '../controllers/kpi.controller';
import { getExports } from '../controllers/export.controller';
import { validateFilters } from '../middleware/validators';

const router = Router();

router.get('/kpis', validateFilters, getKpis);
router.get('/exports', validateFilters, getExports);

export default router;
