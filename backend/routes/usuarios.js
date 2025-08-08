const express = require('express');
const router = express.Router();
const db = require('../db');

// Crear nuevo usuario (con AUTO_INCREMENT)
router.post('/crear', (req, res) => {
  const { nombre, contraseña, correo, cantidad_paciente } = req.body;

  if (!nombre || !contraseña || !correo || cantidad_paciente == null) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const insertQuery = 'INSERT INTO Usuario (nombre, contraseña, correo, cantidad_paciente) VALUES (?, ?, ?, ?)';
  const values = [nombre, contraseña, correo, cantidad_paciente];

  db.query(insertQuery, values, (err, results) => {
    if (err) {
      console.error('Error al insertar usuario:', err);
      return res.status(500).json({ error: 'Error en la base de datos' });
    }

    // ✅ usuario_id generado automáticamente
    res.status(201).json({
      mensaje: 'Usuario creado exitosamente',
      usuario_id: results.insertId
    });
  });
});

// Inicio de sesión
router.post('/login', (req, res) => {
  const { correo, contraseña } = req.body;

  if (!correo || !contraseña) {
    return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
  }

  const query = 'SELECT usuario_id, nombre, correo FROM Usuario WHERE correo = ? AND contraseña = ?';
  const values = [correo, contraseña];

  db.query(query, values, (err, results) => {
    if (err) {
      console.error('Error al verificar credenciales:', err);
      return res.status(500).json({ error: 'Error del servidor' });
    }

    if (results.length > 0) {
      const usuario = results[0];
      res.json({
        usuario_id: usuario.usuario_id,
        nombre: usuario.nombre,
        correo: usuario.correo
      });
    } else {
      res.status(401).json({ error: 'Credenciales inválidas' });
    }
  });
});

module.exports = router;
