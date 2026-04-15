import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import callRoutes from "./routes/callRoutes.js";

dotenv.config();

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get("/", (req, res) => res.send("Backend Running 🚀"));

app.use("/api/calls", callRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
