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


import 'dotenv/config';
import express from 'express'
import cors from 'cors'
import userRouter from './routes/userRoutes.js';
import connectDB from './configs/mongodb.js';
import imageRouter from './routes/imageRoutes.js';

// App Config
const PORT = process.env.PORT || 4000
const app = express();
await connectDB()

// Initialize Middlewares
app.use(express.json())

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

app.use(cors({
    origin: [
      "http://localhost:5173",   // Vite dev server
      "http://localhost:5180",   // Tere port
      "https://bg-remover-mern-wk76.vercel.app", // Deployed frontend
      "https://bg-remover-mern-x4gm.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true
  }));
  

// API routes
app.use('/api/user', userRouter)
app.use('/api/image', imageRouter)

app.get('/', (req,res) => res.send("API Working"))

app.listen(PORT, () => console.log('Server running on port ' + PORT));
