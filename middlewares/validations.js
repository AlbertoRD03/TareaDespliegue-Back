import { body, validationResult } from 'express-validator';

// Validaciones de entrada para crear/actualizar movimientos
export const validateMovimiento = [
  body('concepto')
    .trim()
    .notEmpty()
    .withMessage('El concepto es obligatorio'),
  body('cantidad')
    .isFloat({ gt: 0 })
    .withMessage('La cantidad debe ser mayor que 0'),
  body('tipo')
    .isIn(['ingreso', 'gasto'])
    .withMessage("El tipo debe ser 'ingreso' o 'gasto'"),
  body('categoria')
    .trim()
    .notEmpty()
    .withMessage('La categoría es obligatoria'),
];

export const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validación fallida',
      errors: errors.array(),
    });
  }
  next();
};
