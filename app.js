import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import movimientoRoutes from './routes/movimientoRoutes.js';
import swaggerSpec from './config/swagger.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/movimientos', movimientoRoutes);

app.get('/', (req, res) => {
  res.json({ ok: true });
});

export default app;
