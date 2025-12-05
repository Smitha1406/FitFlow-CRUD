import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import workoutsRouter from "./routes/workouts.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("FitFlow API running"));

// mount API
app.use("/api/workouts", workoutsRouter);

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
