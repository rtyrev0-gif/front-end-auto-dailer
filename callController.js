import Call from "../models/Call.js";
import { makeCall } from "../services/twilioService.js";

export const startCall = async (req, res) => {
  try {
    const { number } = req.body;
    const call = await Call.create({ number });
    await makeCall(number);
    res.json({ success: true, call });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
