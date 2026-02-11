import { Router } from 'express';
import {
  getMovimientos,
  createMovimiento,
  updateMovimiento,
  deleteMovimiento,
  getBalance,
  getEstadisticas,
  getResumenMensual,
} from '../controllers/movimientoController.js';
import {
  handleValidation,
  validateMovimiento,
} from '../middlewares/validations.js';

const router = Router();

/**
 * @openapi
 * /movimientos:
 *   get:
 *     summary: Obtener movimientos con filtros y paginación
 *     tags:
 *       - Movimientos
 *     parameters:
 *       - in: query
 *         name: tipo
 *         schema:
 *           type: string
 *           enum: [ingreso, gasto]
 *       - in: query
 *         name: categoria
 *         schema:
 *           type: string
 *       - in: query
 *         name: desde
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: hasta
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [fecha, cantidad]
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de movimientos con paginación
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Movimiento'
 *                 pagination:
 *                   $ref: '#/components/schemas/Pagination'
 */
router.get('/', getMovimientos);

/**
 * @openapi
 * /movimientos:
 *   post:
 *     summary: Crear un movimiento
 *     tags:
 *       - Movimientos
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MovimientoInput'
 *     responses:
 *       201:
 *         description: Movimiento creado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Movimiento'
 *       400:
 *         description: Error de validación
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationError'
 */
router.post('/', validateMovimiento, handleValidation, createMovimiento);

/**
 * @openapi
 * /movimientos/{id}:
 *   put:
 *     summary: Actualizar un movimiento
 *     tags:
 *       - Movimientos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MovimientoInput'
 *     responses:
 *       200:
 *         description: Movimiento actualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Movimiento'
 *       400:
 *         description: Error de validación
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationError'
 *       404:
 *         description: Movimiento no encontrado
 */
router.put('/:id', validateMovimiento, handleValidation, updateMovimiento);

/**
 * @openapi
 * /movimientos/{id}:
 *   delete:
 *     summary: Eliminar un movimiento
 *     tags:
 *       - Movimientos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Movimiento eliminado
 *       404:
 *         description: Movimiento no encontrado
 */
router.delete('/:id', deleteMovimiento);

/**
 * @openapi
 * /movimientos/balance:
 *   get:
 *     summary: Obtener balance total
 *     tags:
 *       - Movimientos
 *     responses:
 *       200:
 *         description: Balance global
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Balance'
 */
router.get('/balance', getBalance);

/**
 * @openapi
 * /movimientos/estadisticas:
 *   get:
 *     summary: Obtener total por categoría
 *     tags:
 *       - Movimientos
 *     responses:
 *       200:
 *         description: Totales por categoría
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/EstadisticaCategoria'
 */
router.get('/estadisticas', getEstadisticas);

/**
 * @openapi
 * /movimientos/resumen-mensual:
 *   get:
 *     summary: Obtener balance de un mes
 *     tags:
 *       - Movimientos
 *     parameters:
 *       - in: query
 *         name: mes
 *         required: true
 *         schema:
 *           type: string
 *           example: 2025-02
 *     responses:
 *       200:
 *         description: Resumen mensual
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ResumenMensual'
 *       400:
 *         description: Parámetro mes inválido
 */
router.get('/resumen-mensual', getResumenMensual);

export default router;
