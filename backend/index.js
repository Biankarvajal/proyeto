const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Configuraciones iniciales
dotenv.config();
const app = express();
app.use(express.json());

// ✅ Habilitar CORS
app.use(cors({
  origin: 'http://localhost:8080',
  credentials: true
}));

// Rutas
const usuariosRoutes = require('./routes/usuarios');
const pacientesRoutes = require('./routes/pacientes');
const recordatoriosRoutes = require('./routes/recordatorios');
const loginRoute = require('./routes/login');
app.use('/api/login', loginRoute);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/pacientes', pacientesRoutes);
app.use('/api/recordatorios', recordatoriosRoutes);

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
