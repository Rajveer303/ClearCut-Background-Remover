import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./configs/mongodb.js";
import useRouter from "./routes/userRoutes.js";
import imageRouter from "./routes/imageRoutes.js";

// App Config
const PORT = process.env.PORT || 4000;
const app = express();
await connectDB();

<<<<<<< HEAD
// ✅ Allowed origins (frontend ka domain + local dev)
// const allowedOrigins = [
//   "http://localhost:5173",   // vite local
//   "http://localhost:5183",   // tera current local port
//   "https://bg-remover-mern-wk76.vercel.app", // vercel frontend
//   "https://bg-remover-mern-x4gm.vercel.app"  // agar dusra domain use kare
// ];
const allowedOrigins = [
  "http://localhost:5173",   // vite local
  "https://bg-remover-mern-client-phi.vercel.app/" // agar dusra domain use kare
];

// Initialize Middlewares
=======
// Initialized Middlewares
>>>>>>> 4f72bd1 (Initial commit: added Clerk & Razorpay API code)
app.use(express.json());
app.use(cors());

// API Routes
app.get("/", (req, res) => res.send("API is working"));
app.use("/api/user", useRouter);
app.use("/api/image", imageRouter);

app.listen(PORT, () => console.log("Server running on port: ", PORT));