import mongoose from "mongoose";

const mahasiswaSchema = new mongoose.Schema({
  name: String,
  email: String,
  jurusan: String,
  angkatan: Number,
});

export default mongoose.model("Mahasiswa", mahasiswaSchema, "Mahasiswa");
