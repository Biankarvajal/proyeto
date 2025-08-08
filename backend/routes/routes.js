const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:8080', credentials: true }));

const usuariosRoutes = require('./routes/usuarios');
const pacientesRoutes = require('./routes/pacientes');
const recordatoriosRoutes = require('./routes/recordatorios'); 

app.use('/api/usuarios', usuariosRoutes);
app.use('/api/pacientes', pacientesRoutes);
app.use('/api/recordatorios', recordatoriosRoutes); 

app.get('/', (req, res) => res.send('Servidor funcionando 🟢'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
