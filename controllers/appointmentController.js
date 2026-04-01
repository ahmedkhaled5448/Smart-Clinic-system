const Appointment = require("../modles/Appointment");
const Doctor = require("../modles/Doctor");
const User = require("../modles/User")
const PatientProfile = require("../modles/PatientProfile");

 
const createAppointment = async (req, res) => {
  try {

    console.log(req.user);
    
    if (req.user.role !== "patient") {
      return res.status(403).json({ message: "Only patients can create appointments" });
    }

    const { doctorId, date, time } = req.body;
     

 const doctor = await User.findOne({ _id: doctorId });   
 console.log(doctor);
      
   if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }


     const patientProfile = await PatientProfile.findOne({ userId: req.user.id });
    if (!patientProfile) {
      return res.status(404).json({ message: "Patient profile not found" });
    }


    const appointment = await Appointment.create({
      doctorId,
      patientId: patientProfile._id,
      date,
      time,
      status: "Pending",
    });

    res.status(201).json({
      message: "Appointment created successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

 const getAppointments = async (req, res) => {
  try {
    let filter = {};

    if (req.user.role === "patient") {
      const patientProfile = await PatientProfile.findOne({ userId: req.user.id });
      filter.patientId = patientProfile._id;
    } else if (req.user.role === "doctor") {
      const doctor = await Doctor.findOne({ userId: req.user.id });
      filter.doctorId = doctor._id;
    }

    const appointments = await Appointment.find(filter)
      .populate("doctorId", "userId specialty")
      .populate("patientId", "userId age gender");

    res.status(200).json({
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

 const updateAppointmentStatus = async (req, res) => {
  try {
    if (req.user.role !== "doctor") {
      return res.status(403).json({ message: "Only doctors can update status" });
    }

    const doctor = await Doctor.findOne({ userId: req.user.id });
    const { status } = req.body;  

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.status = status;
    await appointment.save();

    res.status(200).json({
      message: `Appointment status updated to ${status}`,
      appointment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

 const cancelAppointment = async (req, res) => {
  try {
    if (req.user.role !== "patient") {
      return res.status(403).json({ message: "Only patients can cancel appointments" });
    }

    const patientProfile = await PatientProfile.findOne({ userId: req.user.id });

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (appointment.patientId.toString() !== patientProfile._id.toString()) {
      return res.status(403).json({ message: "Cannot cancel appointment of another patient" });
    }

    appointment.status = "Cancelled";
    await appointment.save();

    res.status(200).json({
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
  cancelAppointment,
};