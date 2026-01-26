import Appointment from '../models/Appointment.js';
import User from '../models/User.js';

export const bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, appointmentDate, symptoms } = req.body;
    const patientId = req.user.id;

    const doctor = await User.findOne({ _id: doctorId, role: 'doctor' });
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    const existingAppointment = await Appointment.findOne({
      doctorId,
      appointmentDate,
      status: { $ne: 'cancelled' }
    });

    if (existingAppointment) {
      return res.status(400).json({ error: 'Doctor has overlapping appointment' });
    }

    const appointment = new Appointment({
      patientId,
      doctorId,
      appointmentDate,
      symptoms
    });

    await appointment.save();

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment
    });
  } catch (error) {
    next(error);
  }
};

export const getPatientAppointments = async (req, res, next) => {
  try {
    const patientId = req.user.id;

    const appointments = await Appointment.find({ patientId })
      .populate('doctorId', 'name specialization')
      .sort({ appointmentDate: -1 });

    res.json({ appointments });
  } catch (error) {
    next(error);
  }
};

export const getDoctorAppointments = async (req, res, next) => {
  try {
    const doctorId = req.user.id;

    const appointments = await Appointment.find({ doctorId })
      .populate('patientId', 'name email')
      .sort({ appointmentDate: 1 });

    res.json({ appointments });
  } catch (error) {
    next(error);
  }
};

export const updatePrescription = async (req, res, next) => {
  try {
    const { appointmentId, prescription } = req.body;
    const doctorId = req.user.id;

    const appointment = await Appointment.findOne({ _id: appointmentId, doctorId });
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    appointment.prescription = prescription;
    appointment.status = 'completed';
    await appointment.save();

    res.json({ message: 'Prescription updated', appointment });
  } catch (error) {
    next(error);
  }
};

export const cancelAppointment = async (req, res, next) => {
  try {
    const { appointmentId } = req.body;
    const patientId = req.user.id;

    const appointment = await Appointment.findOne({ _id: appointmentId, patientId });
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    const patient = await User.findById(patientId);
    patient.medicalHistory.push({
      appointmentId,
      diagnosis: 'Appointment Cancelled',
      notes: 'Patient cancelled appointment',
      date: new Date()
    });
    await patient.save();

    res.json({ message: 'Appointment cancelled', appointment });
  } catch (error) {
    next(error);
  }
};
