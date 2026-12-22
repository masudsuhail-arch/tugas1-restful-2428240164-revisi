const express = require("express");
const app = express();

const NPM = "2428240164";

app.use(express.json());

let toys = [
  {
    id: 1,
    nama: "Lego Classic",
    kategoriUsia: "4-7",
    harga: 250000,
    stok: 10
  },
  {
    id: 2,
    nama: "Hot Wheels Track",
    kategoriUsia: "6+",
    harga: 150000,
    stok: 5
  },
  {
    id: 3,
    nama: "Boneka Edukasi",
    kategoriUsia: "4-7",
    harga: 120000,
    stok: 8
  }
];

function isValidToyPayload(body) {
  if (!body || typeof body !== "object") return false;
  const { nama, kategoriUsia, harga, stok } = body;
  if (typeof nama !== "string" || nama.trim() === "") return false;
  if (typeof kategoriUsia !== "string" || kategoriUsia.trim() === "") return false;
  if (harga === undefined || harga === null || Number.isNaN(Number(harga)) || Number(harga) < 0) {
    return false;
  }
  if (stok === undefined || stok === null || Number.isNaN(Number(stok)) || Number(stok) < 0) {
    return false;
  }
  return true;
}

app.get("/", (req, res) => {
  res.status(200).json({
    status: "ok",
    npm: NPM,
    topik: "Toko Mainan",
    endpoints: [
      "GET /toys",
      "GET /toys?kategoriUsia=4-7",
      "GET /toys/:id",
      "POST /toys",
      "PUT /toys/:id",
      "DELETE /toys/:id"
    ]
  });
});

app.get("/toys", (req, res) => {
  const { kategoriUsia } = req.query;
  if (kategoriUsia) {
    const filtered = toys.filter((toy) => toy.kategoriUsia === String(kategoriUsia));
    return res.status(200).json({
      npm: NPM,
      total: filtered.length,
      data: filtered
    });
  }
  return res.status(200).json({
    npm: NPM,
    total: toys.length,
    data: toys
  });
});

app.get("/toys/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "ID mainan tidak valid" });
  }
  const toy = toys.find((item) => item.id === id);
  if (!toy) {
    return res.status(404).json({ message: "Mainan tidak ditemukan" });
  }
  return res.status(200).json({ npm: NPM, data: toy });
});

app.post("/toys", (req, res) => {
  if (!isValidToyPayload(req.body)) {
    return res.status(400).json({
      message: "Payload tidak valid. Wajib isi nama, kategoriUsia, harga (>= 0), dan stok (>= 0)"
    });
  }

  const nextId = toys.length > 0 ? Math.max(...toys.map((item) => item.id)) + 1 : 1;
  const newToy = {
    id: nextId,
    nama: req.body.nama.trim(),
    kategoriUsia: req.body.kategoriUsia.trim(),
    harga: Number(req.body.harga),
    stok: Number(req.body.stok)
  };

  toys.push(newToy);
  return res.status(201).json({
    message: "Mainan berhasil ditambahkan",
    npm: NPM,
    data: newToy
  });
});

app.put("/toys/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "ID mainan tidak valid" });
  }

  const index = toys.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Mainan tidak ditemukan" });
  }

  if (!isValidToyPayload(req.body)) {
    return res.status(400).json({
      message: "Payload tidak valid. Wajib isi nama, kategoriUsia, harga (>= 0), dan stok (>= 0)"
    });
  }

  const updatedToy = {
    id,
    nama: req.body.nama.trim(),
    kategoriUsia: req.body.kategoriUsia.trim(),
    harga: Number(req.body.harga),
    stok: Number(req.body.stok)
  };

  toys[index] = updatedToy;
  return res.status(200).json({
    message: "Mainan berhasil diperbarui",
    npm: NPM,
    data: updatedToy
  });
});

app.delete("/toys/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "ID mainan tidak valid" });
  }

  const index = toys.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Mainan tidak ditemukan" });
  }

  const [deletedToy] = toys.splice(index, 1);
  return res.status(200).json({
    message: "Mainan berhasil dihapus",
    npm: NPM,
    data: deletedToy
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: "Endpoint tidak ditemukan",
    npm: NPM
  });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;