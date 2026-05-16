import { Router } from 'express';
import { getLeads } from '../controllers/lead.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);
router.get('/', getLeads);

export default router;