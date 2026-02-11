import Movimiento from '../models/Movimiento.js';
import { buildPaginationMeta, getPagination } from '../utils/pagination.js';

const parseDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const getMovimientos = async (req, res) => {
  try {
    const { tipo, desde, hasta, categoria, sort, order } = req.query;

    // Filtros dinámicos
    const filters = {};
    if (tipo) {
      if (!['ingreso', 'gasto'].includes(tipo)) {
        return res
          .status(400)
          .json({ message: "El tipo debe ser 'ingreso' o 'gasto'" });
      }
      filters.tipo = tipo;
    }
    if (categoria) {
      filters.categoria = categoria;
    }
    if (desde || hasta) {
      filters.fecha = {};
      if (desde) {
        const fechaDesde = parseDate(desde);
        if (!fechaDesde) {
          return res.status(400).json({ message: 'Fecha "desde" inválida' });
        }
        filters.fecha.$gte = fechaDesde;
      }
      if (hasta) {
        const fechaHasta = parseDate(hasta);
        if (!fechaHasta) {
          return res.status(400).json({ message: 'Fecha "hasta" inválida' });
        }
        filters.fecha.$lte = fechaHasta;
      }
    }

    // Ordenación por fecha o cantidad
    const sortBy = ['fecha', 'cantidad'].includes(sort) ? sort : 'fecha';
    const sortOrder = order === 'asc' ? 1 : -1;
    const sortOptions = { [sortBy]: sortOrder };

    // Paginación
    const { page, limit, skip } = getPagination(req.query);

    const [items, total] = await Promise.all([
      Movimiento.find(filters)
        .sort(sortOptions)
        .skip(skip)
        .limit(limit),
      Movimiento.countDocuments(filters),
    ]);

    res.json({
      items,
      pagination: buildPaginationMeta(page, limit, total),
    });
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener movimientos' });
  }
};

export const createMovimiento = async (req, res) => {
  try {
    const { concepto, cantidad, tipo, categoria, fecha } = req.body;
    const movimiento = await Movimiento.create({
      concepto,
      cantidad,
      tipo,
      categoria,
      fecha,
    });
    res.status(201).json(movimiento);
  } catch (err) {
    res.status(400).json({ message: 'Error al crear movimiento' });
  }
};

export const updateMovimiento = async (req, res) => {
  try {
    const { id } = req.params;
    const { concepto, cantidad, tipo, categoria, fecha } = req.body;

    const updates = { concepto, cantidad, tipo, categoria };
    if (fecha) {
      updates.fecha = fecha;
    }

    const movimiento = await Movimiento.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!movimiento) {
      return res.status(404).json({ message: 'Movimiento no encontrado' });
    }

    res.json(movimiento);
  } catch (err) {
    res.status(400).json({ message: 'Error al actualizar movimiento' });
  }
};

export const deleteMovimiento = async (req, res) => {
  try {
    const { id } = req.params;
    const movimiento = await Movimiento.findByIdAndDelete(id);
    if (!movimiento) {
      return res.status(404).json({ message: 'Movimiento no encontrado' });
    }
    res.json({ message: 'Movimiento eliminado' });
  } catch (err) {
    res.status(400).json({ message: 'Error al eliminar movimiento' });
  }
};

export const getBalance = async (req, res) => {
  try {
    const resumen = await Movimiento.aggregate([
      { $group: { _id: '$tipo', total: { $sum: '$cantidad' } } },
    ]);

    const totalIngresos =
      resumen.find((item) => item._id === 'ingreso')?.total || 0;
    const totalGastos =
      resumen.find((item) => item._id === 'gasto')?.total || 0;

    res.json({
      totalIngresos,
      totalGastos,
      balanceFinal: totalIngresos - totalGastos,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error al calcular balance' });
  }
};

export const getEstadisticas = async (req, res) => {
  try {
    // Total acumulado por categoría
    const estadisticas = await Movimiento.aggregate([
      { $group: { _id: '$categoria', total: { $sum: '$cantidad' } } },
      { $sort: { total: -1 } },
    ]);

    res.json(
      estadisticas.map((item) => ({
        categoria: item._id,
        total: item.total,
      }))
    );
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener estadísticas' });
  }
};

export const getResumenMensual = async (req, res) => {
  try {
    const { mes } = req.query;
    if (!mes || !/^\d{4}-\d{2}$/.test(mes)) {
      return res
        .status(400)
        .json({ message: 'El mes debe tener el formato YYYY-MM' });
    }

    const [yearStr, monthStr] = mes.split('-');
    const year = parseInt(yearStr, 10);
    const month = parseInt(monthStr, 10);

    if (month < 1 || month > 12) {
      return res.status(400).json({ message: 'Mes inválido' });
    }

    // Rango de fechas del mes solicitado
    const start = new Date(Date.UTC(year, month - 1, 1));
    const end = new Date(Date.UTC(year, month, 1));

    const resumen = await Movimiento.aggregate([
      { $match: { fecha: { $gte: start, $lt: end } } },
      { $group: { _id: '$tipo', total: { $sum: '$cantidad' } } },
    ]);

    const totalIngresos =
      resumen.find((item) => item._id === 'ingreso')?.total || 0;
    const totalGastos =
      resumen.find((item) => item._id === 'gasto')?.total || 0;

    res.json({
      mes,
      totalIngresos,
      totalGastos,
      balanceFinal: totalIngresos - totalGastos,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener resumen mensual' });
  }
};
