const express = require("express");
const router = express.Router();
const db = require("../db");

// 📄 Obtener todos los recordatorios de un usuario
router.get("/:usuario_id", (req, res) => {
  const { usuario_id } = req.params;
  db.query("SELECT * FROM Recordatorio WHERE usuario_id = ?", [usuario_id], (err, results) => {
    if (err) {
      console.error("[GET] Error al obtener recordatorios:", err);
      return res.status(500).json({ error: "Error interno al consultar recordatorios" });
    }
    res.json(results);
  });
});

// 🆕 Agregar un nuevo recordatorio (¡con categoría!)
router.post("/agregar", (req, res) => {
  const { usuario_id, titulo, descripcion, fecha, categoria } = req.body;

  console.log("[POST] Body recibido:", req.body);

  if (!usuario_id || !titulo || !fecha) {
    return res.status(400).json({ error: "usuario_id, título y fecha son obligatorios" });
  }

  const query = "INSERT INTO Recordatorio (usuario_id, titulo, descripcion, fecha, categoria) VALUES (?, ?, ?, ?, ?)";
  const values = [usuario_id, titulo, descripcion || "", fecha, categoria || null];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("[POST] Error al agregar recordatorio:", err);
      return res.status(500).json({ error: "No se pudo guardar el recordatorio" });
    }

    const nuevoRecordatorio = {
      id: result.insertId,
      usuario_id,
      titulo,
      descripcion: descripcion || "",
      fecha,
      categoria: categoria || null
    };

    res.status(201).json({ mensaje: "Recordatorio guardado exitosamente", recordatorio: nuevoRecordatorio });
  });
});

// 🗑️ Eliminar un recordatorio por ID
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM Recordatorio WHERE id = ?", [id], (err) => {
    if (err) {
      console.error("[DELETE] Error al eliminar recordatorio:", err);
      return res.status(500).json({ error: "No se pudo eliminar el recordatorio" });
    }
    res.json({ mensaje: "Recordatorio eliminado exitosamente" });
  });
});

// ✏️ Editar un recordatorio existente (¡con categoría!)
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, fecha, categoria } = req.body;

  if (!titulo || !fecha) {
    return res.status(400).json({ error: "Título y fecha son requeridos para actualizar" });
  }

  const query = `
    UPDATE Recordatorio SET titulo = ?, descripcion = ?, fecha = ?, categoria = ?
    WHERE id = ?
  `;
  const values = [titulo, descripcion || "", fecha, categoria || null, id];

  db.query(query, values, (err) => {
    if (err) {
      console.error("[PUT] Error al actualizar recordatorio:", err);
      return res.status(500).json({ error: "No se pudo actualizar el recordatorio" });
    }

    res.json({ mensaje: "Recordatorio actualizado correctamente" });
  });
});

module.exports = router;
