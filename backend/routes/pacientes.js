const express = require('express');
const router = express.Router();
const db = require('../db');

// Crear nuevo paciente
router.post('/crear', (req, res) => {
  const { paciente_id, nombre, fecha_nacimiento, usuario_id, diagnóstico_TNC } = req.body;

  if (!paciente_id || !nombre || !fecha_nacimiento || !usuario_id || !diagnóstico_TNC) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const query = `
    INSERT INTO Paciente (paciente_id, nombre, fecha_nacimiento, usuario_id, diagnóstico_TNC)
    VALUES (?, ?, ?, ?, ?)
  `;
  const values = [paciente_id, nombre, fecha_nacimiento, usuario_id, diagnóstico_TNC];

  db.query(query, values, (err, results) => {
    if (err) {
      console.error('Error al insertar paciente:', err);
      return res.status(500).json({ error: 'Error en la base de datos' });
    }
    res.status(201).json({ mensaje: 'Paciente registrado exitosamente', paciente_id });
  });
});

module.exports = router;
