const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "USER", 
    required: true,
    unique: true
  },
  specialty: {
    type: String,
    trim: true,
    required: true
  },
  experienceYears: { 
    type: Number,
    required: true,
  }
}, { timestamps: true });

const Doctor = mongoose.model("Doctor", doctorSchema);
module.exports = Doctor;