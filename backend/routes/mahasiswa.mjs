import express from "express";
import Mahasiswa from "../models/Mahasiswa.mjs";

const router = express.Router();

// GET semua data mahasiswa
router.get("/", async (req, res) => {
  try {
    const data = await Mahasiswa.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
