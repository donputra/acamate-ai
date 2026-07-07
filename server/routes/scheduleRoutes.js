import { Router } from 'express';
import { createSchedule, deleteSchedule, getSchedules } from '../controllers/scheduleController.js';
const router = Router();
router.get('/', getSchedules);
router.post('/', createSchedule);
router.delete('/:id', deleteSchedule);
export default router;
