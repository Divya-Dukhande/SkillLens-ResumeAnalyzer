import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import resumeRoutes from "./routes/resumeRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log(err);
    });

// app.get("/", (req, res) => {
//     res.send("SkillLens API Running");
// });

app.get("/test", (req, res) => {
    res.send("TEST ROUTE WORKING");
});

app.use("/api/resume", resumeRoutes);
app.use("/api/history", historyRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server Running on ${process.env.PORT}`);
});