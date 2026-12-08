
import express from "express";
import registrationRoutes from "./routes/registrationRoutes.js";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
<<<<<<< Updated upstream


dotenv.config();
=======
import { ensureSafeUniqueIndexes } from "./models/Registration.js";
import adminRoutes from "./routes/adminRoutes.js";
dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });
>>>>>>> Stashed changes

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://localhost:5176"
  ]
}));

app.use(express.json());
app.use("/api/registrations", registrationRoutes);

app.get("/", (req, res) => {
  res.send("HIVE 2K27 Backend is Running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
