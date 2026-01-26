import User from '../models/User.js';
import Appointment from '../models/Appointment.js';
import SupportTicket from '../models/SupportTicket.js';

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ isActive: true })
      .select('-password')
      .sort({ createdAt: -1 });

    res.json({ users });
  } catch (error) {
    next(error);
  }
};

export const getSystemStats = async (req, res, next) => {
  try {
    const totalPatients = await User.countDocuments({ role: 'patient', isActive: true });
    const totalDoctors = await User.countDocuments({ role: 'doctor', isActive: true });

    const appointmentsPerDoctor = await Appointment.aggregate([
      { $match: { status: { $ne: 'cancelled' } } },
      { $group: { _id: '$doctorId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'doctorInfo'
        }
      },
      { $project: { doctorName: { $arrayElemAt: ['$doctorInfo.name', 0] }, count: 1 } }
    ]);

    const ticketsByPriority = await SupportTicket.aggregate([
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]);

    res.json({
      stats: {
        totalPatients,
        totalDoctors,
        appointmentsPerDoctor,
        ticketsByPriority
      }
    });
  } catch (error) {
    next(error);
  }
};

export const deactivateUser = async (req, res, next) => {
  try {
    const { userId } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { isActive: false },
      { new: true }
    );

    res.json({ message: 'User deactivated', user });
  } catch (error) {
    next(error);
  }
};
