const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const propiedadesRoutes = require('./routes/propiedadesRoutes');
const authRoutes = require('./routes/authRoutes');
const errorMiddleware = require('./middlewares/errorMiddleware');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', propiedadesRoutes);

app.get('/api/v1', (req, res) => {
  res.json({ mensaje: 'API de gestión de propiedades en funcionamiento' });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Servidor iniciado en el puerto ${PORT}. Accede a http://localhost:${PORT}/api/v1`);
});
