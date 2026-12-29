import { Router } from 'express';
import { listUsers } from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/users', protect, authorize('admin'), listUsers);

export default router;
