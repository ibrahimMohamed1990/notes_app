import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import notes_router from "./routes/notes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors());
app.use(express.json()); // to access req.body
app.use(rateLimiter); // to limit requests

// custom Middleware
// app.use((req, res, next) => {
//   console.log(req.path, req.method);
//   next();
// });

// Routes
app.use("/api/notes", notes_router);
//app.use("/api/products", notes_router);

connectDB().then(() => {
  app.listen(PORT, () => console.log("Server running on port " + PORT));
});

export default app;
