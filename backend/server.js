import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Datos de ejemplo (mock = datos de prueba)
const products = [
  { id: 1, name: 'Lapicero', price: 1.5 },
  { id: 2, name: 'Cuaderno', price: 3.0 }
];

// Salud del servicio (endpoint = dirección que responde algo)
app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Lista de productos
app.get('/api/products', (_req, res) => res.json(products));

export default app;

// Levanta el servidor (si no estamos en modo test = pruebas)
if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`API en http://localhost:${PORT}`));
}
