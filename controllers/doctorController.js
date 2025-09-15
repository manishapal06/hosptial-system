const Doctor = require('../models/doctor');
const Consultation = require('../models/consultation');

// Create new doctor
exports.createDoctor = async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Soft delete doctor
exports.deleteDoctor = async (req, res) => {
  try {
    const doctorId = req.params.id;
    await Doctor.findByIdAndUpdate(doctorId, { isActive: false });
    await Consultation.updateMany({ doctorId }, { isActive: false });
    res.json({ message: "Doctor and related consultations deactivated." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get patients consulted by this doctor
exports.getDoctorPatients = async (req, res) => {
  try {
    const doctorId = req.params.id;
    const consultations = await Consultation.find({ doctorId, isActive: true })
      .populate({
        path: 'patientId',
        match: { isActive: true },
        select: 'name age gender'
      })
      .sort({ consultedAt: -1 })
      .limit(10); // or any n you want

    const patients = consultations.map(c => c.patientId).filter(Boolean);
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Count total consultations of this doctor
exports.getDoctorConsultationCount = async (req, res) => {
  try {
    const doctorId = req.params.id;
    const count = await Consultation.countDocuments({ doctorId, isActive: true });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
