# Hospital Appointment & Support Platform

RESTful backend system for managing hospital appointments, doctor schedules, and support tickets.

## Tech Stack
- **Node.js & Express.js** - REST API framework
- **MongoDB & Mongoose** - Database and ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Database Schema

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "patient" | "doctor" | "admin",
  specialization: String (doctor only),
  medicalHistory: [{ appointmentId, diagnosis, notes, date }],
  isActive: Boolean,
  createdAt: Date
}
```

### Appointment Schema
```javascript
{
  patientId: ObjectId (ref User),
  doctorId: ObjectId (ref User),
  appointmentDate: Date,
  status: "booked" | "completed" | "cancelled",
  symptoms: String,
  prescription: String,
  createdAt: Date
}
```

### Support Ticket Schema
```javascript
{
  title: String,
  description: String,
  priority: "low" | "medium" | "high",
  status: "open" | "in-progress" | "resolved",
  patientId: ObjectId (ref User),
  assignedDoctorId: ObjectId (ref User),
  createdAt: Date,
  closedAt: Date
}
```

## Relationships
- User ↔ Appointments (1:N)
- Doctor ↔ Appointments (1:N)
- Patient ↔ Support Tickets (1:N)
- Doctor ↔ Support Tickets (1:N)

## Project Structure
```
src/
├── config/
│   └── database.js
├── models/
│   ├── User.js
│   ├── Appointment.js
│   └── SupportTicket.js
├── controllers/
│   ├── authController.js
│   ├── appointmentController.js
│   ├── ticketController.js
│   └── adminController.js
├── routes/
│   ├── authRoutes.js
│   ├── appointmentRoutes.js
│   ├── ticketRoutes.js
│   └── adminRoutes.js
├── middlewares/
│   ├── auth.js
│   └── errorHandler.js
├── app.js
└── index.js
```

## API Endpoints

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
```

### Appointments
```
POST   /api/appointments/book              (Patient)
GET    /api/appointments/patient           (Patient)
GET    /api/appointments/doctor            (Doctor)
PUT    /api/appointments/prescription      (Doctor)
PUT    /api/appointments/cancel            (Patient)
```

### Support Tickets
```
POST   /api/tickets/raise                  (Patient)
GET    /api/tickets/patient                (Patient)
GET    /api/tickets/doctor                 (Doctor)
PUT    /api/tickets/assign                 (Admin/Doctor)
PUT    /api/tickets/resolve                (Doctor/Admin)
```

### Admin
```
GET    /api/admin/users                    (Admin)
GET    /api/admin/stats                    (Admin)
PUT    /api/admin/deactivate-user          (Admin)
```

## Sample API Payloads

### Register
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "patient"
}
```

### Login
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Book Appointment
```json
{
  "doctorId": "507f1f77bcf86cd799439011",
  "appointmentDate": "2024-02-15T10:00:00Z",
  "symptoms": "Headache and fever"
}
```

### Raise Support Ticket
```json
{
  "title": "Billing Issue",
  "description": "Charged twice for last appointment",
  "priority": "high"
}
```

### Update Prescription
```json
{
  "appointmentId": "507f1f77bcf86cd799439011",
  "prescription": "Paracetamol 500mg - twice daily"
}
```

## Business Rules
- Only patients can book appointments
- Doctors cannot have overlapping appointments
- Only doctors can update prescriptions
- Cancelling appointment adds record to medical history
- Closed tickets cannot be edited
- Users can be soft-deleted (isActive=false)
- Only active users can login

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string and JWT secret

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

5. Server runs on `http://localhost:5000`

## Authentication

Include JWT token in request headers:
```
Authorization: Bearer <your_jwt_token>
```

## Health Check
```
GET /health
```

Returns:
```json
{
  "status": "Server is running"
}
```
