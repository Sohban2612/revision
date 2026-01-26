import express from 'express';
import {
  bookAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  updatePrescription,
  cancelAppointment
} from '../controllers/appointmentController.js';
import { authMiddleware, roleMiddleware } from '../middlewares/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/book', roleMiddleware(['patient']), bookAppointment);
router.get('/patient', roleMiddleware(['patient']), getPatientAppointments);
router.get('/doctor', roleMiddleware(['doctor']), getDoctorAppointments);
router.put('/prescription', roleMiddleware(['doctor']), updatePrescription);
router.put('/cancel', roleMiddleware(['patient']), cancelAppointment);

export default router;
