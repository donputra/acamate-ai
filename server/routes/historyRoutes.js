import { Router } from 'express';
import { getHistory, resetHistory } from '../controllers/historyController.js';
const router = Router();
router.get('/', getHistory);
router.delete('/', resetHistory);
export default router;
