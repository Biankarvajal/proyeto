const express = require('express');
const router = express.Router();
const db = require('../db');

// Crear nuevo usuario
router.post('/crear', (req, res) => {
  const { usuario_id, nombre, contraseña, correo, cantidad_paciente } = req.body;

  if (!usuario_id || !nombre || !contraseña || !correo || cantidad_paciente == null) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const query = 'INSERT INTO Usuario (usuario_id, nombre, contraseña, correo, cantidad_paciente) VALUES (?, ?, ?, ?, ?)';
  const values = [usuario_id, nombre, contraseña, correo, cantidad_paciente];

  db.query(query, values, (err, results) => {
    if (err) {
      console.error('Error al insertar usuario:', err);
      return res.status(500).json({ error: 'Error en la base de datos' });
    }
    res.status(201).json({ mensaje: 'Usuario creado exitosamente', usuario_id });
  });
});

module.exports = router;
