
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");

app.use(cors());
app.use(express.json());

const DoctorsRouter = require("./Routers/DoctorsRouter");
const PatientsRouter = require("./Routers/PatientsRouter");
const AppointRouter = require("./Routers/AppointsRouter");
const registerRouter = require("./Routers/RegisterRouter");

// Connect to MongoDB
const dbConnection = mongoose.connect(process.env.MONGO_URI);

// Wait for database connection before handling requests
app.use(async (req, res, next) => {
    try {
        await dbConnection;
        next();
    } catch (error) {
        console.error("MongoDB connection error:", error);
        res.status(500).json({ message: "Database connection failed" });
    }
});

// Routes
app.use("/Doctors", DoctorsRouter);
app.use("/Patients", PatientsRouter);
app.use("/Appointments", AppointRouter);
app.use("/Form", registerRouter);

// Export Express app for Vercel
module.exports = app;
