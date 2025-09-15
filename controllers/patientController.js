const Patient = require('../models/patient');
const Consultation = require('../models/consultation');

// Create new patient
exports.createPatient = async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Soft delete patient
exports.deletePatient = async (req, res) => {
  try {
    const patientId = req.params.id;
    await Patient.findByIdAndUpdate(patientId, { isActive: false });
    await Consultation.updateMany({ patientId }, { isActive: false });
    res.json({ message: "Patient and related consultations deactivated." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get doctors consulted by this patient
exports.getPatientDoctors = async (req, res) => {
  try {
    const patientId = req.params.id;
    const consultations = await Consultation.find({ patientId, isActive: true })
      .populate({
        path: 'doctorId',
        match: { isActive: true },
        select: 'name specialization'
      });

    const doctors = consultations.map(c => c.doctorId).filter(Boolean);
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get active male patients
exports.getActiveMalePatients = async (req, res) => {
  try {
    const patients = await Patient.find({ gender: "Male", isActive: true });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
