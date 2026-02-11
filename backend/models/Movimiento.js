import mongoose from 'mongoose';

const movimientoSchema = new mongoose.Schema(
  {
    concepto: { type: String, required: true, trim: true },
    cantidad: { type: Number, required: true },
    tipo: { type: String, enum: ['ingreso', 'gasto'], required: true },
    categoria: { type: String, required: true, trim: true },
    fecha: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

export default mongoose.model('Movimiento', movimientoSchema);
