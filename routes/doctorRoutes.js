const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');

router.post('/', doctorController.createDoctor);
router.delete('/:id', doctorController.deleteDoctor);
router.get('/:id/patients', doctorController.getDoctorPatients);
router.get('/:id/consultations/count', doctorController.getDoctorConsultationCount);

module.exports = router;
