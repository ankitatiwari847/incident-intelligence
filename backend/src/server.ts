import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import incidentsRoutes from "./routes/incidents.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Register incidents API
app.use("/api/incidents", incidentsRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Incident Intelligence API is running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});