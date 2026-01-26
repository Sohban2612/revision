import express from 'express';
import {
  raiseTicket,
  getPatientTickets,
  getDoctorTickets,
  assignTicket,
  resolveTicket
} from '../controllers/ticketController.js';
import { authMiddleware, roleMiddleware } from '../middlewares/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/raise', roleMiddleware(['patient']), raiseTicket);
router.get('/patient', roleMiddleware(['patient']), getPatientTickets);
router.get('/doctor', roleMiddleware(['doctor']), getDoctorTickets);
router.put('/assign', roleMiddleware(['admin', 'doctor']), assignTicket);
router.put('/resolve', roleMiddleware(['doctor', 'admin']), resolveTicket);

export default router;
