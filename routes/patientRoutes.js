const express = require("express");
const router = express.Router();
const authMiddleware = require("../MiddleWare/authMiddleware");

const {
  createPatientProfile,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
} = require("../controllers/patientController");



 router.post("/", authMiddleware, createPatientProfile);

 router.get("/", authMiddleware ,getAllPatients);

 router.get("/:id", authMiddleware, getPatientById);

 router.put("/:id", authMiddleware, updatePatient);

 router.delete("/:id", authMiddleware, deletePatient);

 

module.exports = router;