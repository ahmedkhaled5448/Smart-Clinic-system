const express = require("express");
const router = express.Router();
const authMiddleware = require("../MiddleWare/authMiddleware");

const {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
  cancelAppointment,
} = require("../controllers/appointmentController");

 router.post("/", authMiddleware, createAppointment);

 router.get("/", authMiddleware, getAppointments);

 router.put("/status/:id", authMiddleware, updateAppointmentStatus);

 router.put("/cancel/:id", authMiddleware, cancelAppointment);

module.exports = router;