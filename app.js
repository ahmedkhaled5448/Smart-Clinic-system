
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const userRoutes = require("./routes/userRoutes");
const patientRoutes = require("./routes/patientRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");


app.use("/api", userRoutes);
app.use("/api/patients", patientRoutes);  
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);


const port = process.env.PORT || 5000;

async function dbConnect() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Database connected successfully");
  } catch (err) {
    console.error("Database connection error:", err);
  }
}





dbConnect();

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${port}`);
});
 