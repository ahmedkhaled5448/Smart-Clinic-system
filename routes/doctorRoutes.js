const express = require("express");
const router = express.Router();
const authMiddleware = require("../MiddleWare/authMiddleware");

const {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/doctorController");


 
router.post("/", authMiddleware, createDoctor);

 
router.get("/", authMiddleware, getAllDoctors);

 
router.get("/:id", authMiddleware, getDoctorById);

 
router.put("/:id", authMiddleware, updateDoctor);

 
router.delete("/:id", authMiddleware, deleteDoctor);


module.exports = router;