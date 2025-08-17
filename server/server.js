// import 'dotenv/config';
// import express from 'express'
// import cors from 'cors'
// import userRouter from './routes/userRoutes.js';
// import connectDB from './configs/mongodb.js';
// import imageRouter from './routes/imageRoutes.js';

// // App Config
// const PORT = process.env.PORT || 4000
// const app = express();
// await connectDB()

// // Intialize Middlewares
// app.use(express.json())
// app.use(cors())

// // API routes
// app.use('/api/user',userRouter)
// app.use('/api/image',imageRouter)

// app.get('/', (req,res) => res.send("API Working"))

// app.listen(PORT, () => console.log('Server running on port ' + PORT));


// import 'dotenv/config';
// import express from 'express'
// import cors from 'cors'
// import userRouter from './routes/userRoutes.js';
// import connectDB from './configs/mongodb.js';
// import imageRouter from './routes/imageRoutes.js';

// App Config
// const PORT = process.env.PORT || 4000
// const app = express();
// await connectDB()

// Initialize Middlewares
// app.use(express.json())

// app.use(cors({
//   origin: [
//     "http://localhost:5173",   // frontend local port (Vite default)
//     "http://localhost:5180",   // kabhi kabhi Vite dusra port use kare
//     "https://bg-remover-mern-x4gm.vercel.app", // ✅ vercel frontend domain
//     "https://bg-remover-mern-wk76.vercel.app"  // ✅ alternate vercel deployment
//   ],
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   credentials: true
// }));

// app.use(cors({
//     origin: [
//       "http://localhost:5173",   // Vite dev server
//       "http://localhost:5180",   // Tere port
//       "https://bg-remover-mern-wk76.vercel.app", // Deployed frontend
//       "https://bg-remover-mern-x4gm.vercel.app"
//     ],
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     credentials: true
//   }));
  

// API routes
// app.use('/api/user', userRouter)
// app.use('/api/image', imageRouter)

// app.get('/', (req,res) => res.send("API Working"))

// app.listen(PORT, () => console.log('Server running on port ' + PORT));
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import userRouter from './routes/userRoutes.js';
import connectDB from './configs/mongodb.js';
import imageRouter from './routes/imageRoutes.js';

// App Config
const PORT = process.env.PORT || 4000;
const app = express();
await connectDB();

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
app.use(express.json());

// ✅ Custom CORS middleware
app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps / curl)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      return callback(new Error('CORS policy blocked: ' + origin), false);
    }
    return callback(null, true);
  },
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization", "token"], // 👈 token bhi allow kar
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}));

// API routes
app.use('/api/user', userRouter);
app.use('/api/image', imageRouter);

app.get('/', (req, res) => res.send("API Working"));

app.listen(PORT, () => console.log('Server running on port ' + PORT));
