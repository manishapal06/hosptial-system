const Consultation = require('../models/consultation');
const Doctor = require('../models/doctor');
const Patient = require('../models/patient');

// Add consultation
exports.addConsultation = async (req, res) => {
  try {
    const { doctorId, patientId, notes } = req.body;

    const doctor = await Doctor.findById(doctorId);
    const patient = await Patient.findById(patientId);

    if (!doctor || !patient || !doctor.isActive || !patient.isActive) {
      return res.status(400).json({ error: "Doctor or patient inactive or not found." });
    }

    const consultation = new Consultation({ doctorId, patientId, notes });
    await consultation.save();

    res.status(201).json(consultation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get last 5 active consultations
exports.getRecentConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find({ isActive: true })
      .sort({ consultedAt: -1 })
      .limit(5)
      .populate('doctorId', 'name')
      .populate('patientId', 'name');

    res.json(consultations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
