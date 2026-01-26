import SupportTicket from '../models/SupportTicket.js';

export const raiseTicket = async (req, res, next) => {
  try {
    const { title, description, priority } = req.body;
    const patientId = req.user.id;

    const ticket = new SupportTicket({
      title,
      description,
      priority,
      patientId
    });

    await ticket.save();

    res.status(201).json({
      message: 'Support ticket created',
      ticket
    });
  } catch (error) {
    next(error);
  }
};

export const getPatientTickets = async (req, res, next) => {
  try {
    const patientId = req.user.id;

    const tickets = await SupportTicket.find({ patientId })
      .populate('assignedDoctorId', 'name specialization')
      .sort({ createdAt: -1 });

    res.json({ tickets });
  } catch (error) {
    next(error);
  }
};

export const getDoctorTickets = async (req, res, next) => {
  try {
    const doctorId = req.user.id;

    const tickets = await SupportTicket.find({ assignedDoctorId: doctorId })
      .populate('patientId', 'name email')
      .sort({ createdAt: -1 });

    res.json({ tickets });
  } catch (error) {
    next(error);
  }
};

export const assignTicket = async (req, res, next) => {
  try {
    const { ticketId, doctorId } = req.body;

    const ticket = await SupportTicket.findById(ticketId);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    if (ticket.status === 'resolved') {
      return res.status(400).json({ error: 'Cannot assign resolved ticket' });
    }

    ticket.assignedDoctorId = doctorId;
    ticket.status = 'in-progress';
    await ticket.save();

    res.json({ message: 'Ticket assigned', ticket });
  } catch (error) {
    next(error);
  }
};

export const resolveTicket = async (req, res, next) => {
  try {
    const { ticketId } = req.body;

    const ticket = await SupportTicket.findById(ticketId);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    ticket.status = 'resolved';
    ticket.closedAt = new Date();
    await ticket.save();

    res.json({ message: 'Ticket resolved', ticket });
  } catch (error) {
    next(error);
  }
};
