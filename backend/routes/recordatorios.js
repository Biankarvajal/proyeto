const express = require("express");
const router = express.Router();
const db = require("../db");

// Obtener recordatorios por usuario_id
router.get("/:usuario_id", (req, res) => {
  const { usuario_id } = req.params;
  const query = "SELECT * FROM Recordatorio WHERE usuario_id = ?";

  db.query(query, [usuario_id], (err, results) => {
    if (err) {
      console.error("Error al obtener recordatorios:", err);
      return res.status(500).json({ error: "Error al obtener recordatorios" });
    }

    res.json(results);
  });
});

module.exports = router;
