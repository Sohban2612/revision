import express from 'express';
import {
  getAllUsers,
  getSystemStats,
  deactivateUser
} from '../controllers/adminController.js';
import { authMiddleware, roleMiddleware } from '../middlewares/auth.js';

const router = express.Router();

router.use(authMiddleware, roleMiddleware(['admin']));

router.get('/users', getAllUsers);
router.get('/stats', getSystemStats);
router.put('/deactivate-user', deactivateUser);

export default router;
