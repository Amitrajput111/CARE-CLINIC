const mongoose = require('mongoose');

let memoryMongoServer = null;

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/care_clinic';
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.warn(`Local MongoDB connection failed (${error.message}). Starting In-Memory MongoDB for seamless Demo/Development...`);
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      memoryMongoServer = await MongoMemoryServer.create();
      const uri = memoryMongoServer.getUri();
      const conn = await mongoose.connect(uri);
      console.log(`In-Memory MongoDB Connected: ${uri}`);

      // Auto seed initial doctors and services
      const Doctor = require('../models/Doctor');
      const docCount = await Doctor.countDocuments();
      if (docCount === 0) {
        console.log('Auto-seeding demo data into memory database...');
        const User = require('../models/User');
        const Service = require('../models/Service');
        const Appointment = require('../models/Appointment');
        const ContactMessage = require('../models/ContactMessage');
        const { doctorsData, servicesData } = require('../seed/seedData');

        const adminUser = await User.create({
          name: 'Dr. Anand Verma (Medical Director)',
          email: 'admin@careclinic.in',
          password: 'Admin@123password',
          phone: '+91 98765 43210',
          role: 'admin'
        });

        const demoPatient = await User.create({
          name: 'Rohan Sharma',
          email: 'patient@example.com',
          password: 'Patient@123',
          phone: '+91 98111 22334',
          role: 'patient'
        });

        const doctors = await Doctor.insertMany(doctorsData);
        const services = await Service.insertMany(servicesData);

        const today = new Date().toISOString().split('T')[0];
        const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

        await Appointment.insertMany([
          {
            bookingId: 'CC-2026-881901',
            patientName: 'Rohan Sharma',
            patientEmail: 'patient@example.com',
            patientPhone: '+91 98111 22334',
            patientAge: 38,
            patientGender: 'Male',
            doctor: doctors[0]._id,
            service: services[0]._id,
            appointmentDate: today,
            appointmentTime: '10:00 AM',
            status: 'confirmed',
            consultationType: 'in-person',
            symptoms: 'Annual executive cardiac checkup and lipid monitoring.',
            fee: 2499,
            user: demoPatient._id
          },
          {
            bookingId: 'CC-2026-881902',
            patientName: 'Meera Nambiar',
            patientEmail: 'meera.nambiar@example.com',
            patientPhone: '+91 98222 33445',
            patientAge: 29,
            patientGender: 'Female',
            doctor: doctors[2]._id,
            service: services[2]._id,
            appointmentDate: today,
            appointmentTime: '11:30 AM',
            status: 'confirmed',
            consultationType: 'in-person',
            symptoms: 'Routine antenatal checkup (Second trimester).',
            fee: 2999
          },
          {
            bookingId: 'CC-2026-881903',
            patientName: 'Kabir Mehta',
            patientEmail: 'kabir.mehta@example.com',
            patientPhone: '+91 98333 44556',
            patientAge: 6,
            patientGender: 'Male',
            doctor: doctors[1]._id,
            service: services[4]._id,
            appointmentDate: tomorrow,
            appointmentTime: '09:30 AM',
            status: 'confirmed',
            consultationType: 'in-person',
            symptoms: 'MMR Booster and growth check.',
            fee: 950
          }
        ]);

        await ContactMessage.insertMany([
          {
            name: 'Pooja Hegde',
            email: 'pooja.hegde@example.com',
            phone: '+91 97123 45678',
            subject: 'Corporate Health Checkup Tie-ups',
            message: 'Hello CARE CLINIC team, we would like to arrange executive annual health checkups for our 65 Bangalore office employees. Kindly share your corporate wellness catalog.',
            status: 'unread'
          }
        ]);

        console.log('In-Memory demo database seeded successfully!');
      }

      return conn;
    } catch (memErr) {
      console.error('Failed to initialize in-memory fallback:', memErr);
    }
  }
};

module.exports = connectDB;
