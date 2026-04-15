import express from "express";
import { startCall } from "../controllers/callController.js";

const router = express.Router();
router.post("/start", startCall);

export default router;
