const express = require('express');
const router = express.Router();

// POST /api/pacientes
router.post('/', (req, res) => {
  const {
    paciente_id,
    nombre,
    edad,
    telefono,
    fecha_nacimiento,
    usuario_id,
    diagnóstico_TNC,
    historial,
    tnc,
    sintomas,
    cedula,
    tipo_sangre,
    operaciones_recientes,
    centro_medico,
    proxima_cita
  } = req.body;

  // Validación básica
  if (!nombre || !edad || !cedula || !usuario_id) {
    return res.status(400).json({ error: "Faltan campos obligatorios" });
  }

  // Simulación de guardado (puedes conectar a una base de datos aquí)
  const nuevoPaciente = {
    paciente_id,
    nombre,
    edad,
    telefono,
    fecha_nacimiento,
    usuario_id,
    diagnóstico_TNC,
    historial,
    tnc,
    sintomas,
    cedula,
    tipo_sangre,
    operaciones_recientes,
    centro_medico,
    proxima_cita
  };

  console.log("Paciente recibido:", nuevoPaciente);

  res.status(200).json({
    mensaje: "Paciente creado exitosamente",
    paciente: nuevoPaciente
  });
});

module.exports = router;
