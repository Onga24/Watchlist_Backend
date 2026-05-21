import express from 'express';
import moviesRoutes from './routes/movieRoutes.js';
import { connectDB, disconnectDB } from '../src/config/db.js';
import authRoutes from './routes/authRoutes.js';

connectDB();

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/", moviesRoutes);
app.use("/movies", moviesRoutes);
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT,() =>{
  console.log(`Server is running on port ${PORT}`);
});

process.on("unhandledRejection", async (err) => {
  console.error("Unhandled Rejection", err);
  server.close(async () => {
 await disconnectDB();
  process.exit(1);
  });
 
});

process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception", err);
  await disconnectDB();
  process.exit(1);
});

process.on("SIGINT", async () => {
  console.log("Shutting down the server...");
  await disconnectDB();
  process.exit(0);
});


export default server;