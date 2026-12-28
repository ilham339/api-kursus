const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Data disimpan di memori: kembali ke awal jika server restart
let kursus = [
  { id: 1, judul: "React Native Dasar", deskripsi: "Belajar membuat aplikasi mobile" },
  { id: 2, judul: "REST API", deskripsi: "Belajar membuat API dengan Express" },
];
let nextId = 3;

const valid = (v) => typeof v === "string" && v.trim() !== "";
const cari = (id) => kursus.find((k) => k.id === Number(id));
const tidakAda = (res) => res.status(404).json({ message: "Kursus tidak ditemukan" });

app.get("/", (req, res) => res.json({ message: "API Kursus aktif" }));
app.get("/api/kursus", (req, res) => res.json(kursus));

app.get("/api/kursus/:id", (req, res) => {
  const item = cari(req.params.id);
  return item ? res.json(item) : tidakAda(res);
});

app.post("/api/kursus", (req, res) => {
  const { judul, deskripsi } = req.body || {};
  if (!valid(judul)) return res.status(400).json({ message: "Judul wajib diisi" });
  const baru = { id: nextId++, judul, deskripsi };
  kursus.push(baru);
  res.status(201).json(baru);
});

app.put("/api/kursus/:id", (req, res) => {
  const item = cari(req.params.id);
  if (!item) return tidakAda(res);
  const { judul, deskripsi } = req.body || {};
  if (!valid(judul)) return res.status(400).json({ message: "Judul wajib diisi" });
  Object.assign(item, { judul, deskripsi });
  res.json(item);
});

app.delete("/api/kursus/:id", (req, res) => {
  const item = cari(req.params.id);
  if (!item) return tidakAda(res);
  kursus = kursus.filter((k) => k !== item);
  res.json({ message: "Kursus dihapus" });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, "0.0.0.0", () => console.log(`API jalan di port ${PORT}`));
