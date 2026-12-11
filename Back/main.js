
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

app.use("/Doctors", DoctorsRouter);
app.use("/Patients", PatientsRouter);
app.use("/Appointments", AppointRouter);
app.use("/Form", registerRouter);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("connected Successfully");

    app.listen(process.env.PORT || 4000, () => {
        console.log("yes ilistend");
    });

})
.catch((error) => {
    console.error("MongoDB connection error:", error);
});
