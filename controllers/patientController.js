const PatientProfile = require("../modles/PatientProfile");
const User = require("../modles/User");

 const createPatientProfile = async (req, res) => {
  try {

    

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can create patient profile" });
    }

    const { userId, phone, age, gender, medicalHistory } = req.body;

    const foundUser = await User.findById(userId);


    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }
 
    if (foundUser.role !== "patient") {
      return res.status(400).json({ message: "User is not a patient" });
    }

    const existingProfile = await PatientProfile.findOne({ userId });
    if (existingProfile) {
      return res.status(400).json({ message: "Patient profile already exists" });
    }

    const profile = await PatientProfile.create({
      userId,
      phone,
      age,
      gender,
      medicalHistory,
    });

    res.status(201).json({
      message: "Patient profile created successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

 const getAllPatients = async (req, res) => {
  try {
 
    
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can view all patients" });
    }

    const patients = await PatientProfile.find().populate("userId", "name email");

    res.status(200).json({
      count: patients.length,
      patients,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
 
const getPatientById = async (req, res) => {
  try {
    const profile = await PatientProfile.findById(req.params.id).populate("userId", "name email");

    if (!profile) {
      return res.status(404).json({ message: "Patient not found" });
    }

     if (req.user.role === "patient" && req.user.id !== profile.userId._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

 
const updatePatient = async (req, res) => {
  try {
    const profile = await PatientProfile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Patient not found" });
    }
 
    if (req.user.role !== "admin" && req.user.id !== profile.userId.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    Object.assign(profile, req.body);
    await profile.save();

    res.status(200).json({
      message: "Patient updated successfully",
      profile,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

 const deletePatient = async (req, res) => {
  try {
    const profile = await PatientProfile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Patient not found" });
    }

       
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admin can delete patient profile" });
    }

    await profile.remove();

    res.status(200).json({
      message: "Patient profile deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPatientProfile,
  getAllPatients,
  getPatientById,
  updatePatient,
  deletePatient,
};