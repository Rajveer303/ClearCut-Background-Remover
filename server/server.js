import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./configs/mongodb.js";
import useRouter from "./routes/userRoutes.js";
import imageRouter from "./routes/imageRoutes.js";

const PORT = process.env.PORT || 6000;
const app = express();

// Middlewares
app.use(express.json({ limit: "10mb" }));
app.use(cors());

// Routes
app.get("/", (req, res) => res.send("API is working"));
app.use("/api/user", useRouter);
app.use("/api/image", imageRouter);

// Start server after DB connection
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => console.log("Server running on port: ", PORT));
  } catch (error) {
    console.log("DB Connection Error: ", error.message);
  }
};

startServer();
