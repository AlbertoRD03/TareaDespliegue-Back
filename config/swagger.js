import swaggerJSDoc from 'swagger-jsdoc';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'API Control de Gastos',
    version: '1.0.0',
    description: 'Documentación de la API para la app de control de gastos.',
  },
  servers: [
    {
      url: 'http://localhost:5000',
      description: 'Servidor local',
    },
  ],
  components: {
    schemas: {
      Movimiento: {
        type: 'object',
        required: ['concepto', 'cantidad', 'tipo', 'categoria'],
        properties: {
          _id: { type: 'string', example: '65f0b3b1f2a3a1c9b2e1d123' },
          concepto: { type: 'string', example: 'Compra supermercado' },
          cantidad: { type: 'number', example: 42.5 },
          tipo: { type: 'string', enum: ['ingreso', 'gasto'] },
          categoria: { type: 'string', example: 'Alimentación' },
          fecha: { type: 'string', format: 'date-time' },
        },
      },
      MovimientoInput: {
        type: 'object',
        required: ['concepto', 'cantidad', 'tipo', 'categoria'],
        properties: {
          concepto: { type: 'string', example: 'Salario' },
          cantidad: { type: 'number', example: 1200 },
          tipo: { type: 'string', enum: ['ingreso', 'gasto'] },
          categoria: { type: 'string', example: 'Ingresos' },
          fecha: { type: 'string', format: 'date-time' },
        },
      },
      Balance: {
        type: 'object',
        properties: {
          totalIngresos: { type: 'number', example: 2000 },
          totalGastos: { type: 'number', example: 500 },
          balanceFinal: { type: 'number', example: 1500 },
        },
      },
      EstadisticaCategoria: {
        type: 'object',
        properties: {
          categoria: { type: 'string', example: 'Transporte' },
          total: { type: 'number', example: 120 },
        },
      },
      ResumenMensual: {
        type: 'object',
        properties: {
          mes: { type: 'string', example: '2025-02' },
          totalIngresos: { type: 'number', example: 1800 },
          totalGastos: { type: 'number', example: 650 },
          balanceFinal: { type: 'number', example: 1150 },
        },
      },
      Pagination: {
        type: 'object',
        properties: {
          page: { type: 'number', example: 1 },
          limit: { type: 'number', example: 10 },
          total: { type: 'number', example: 35 },
          totalPages: { type: 'number', example: 4 },
          hasNextPage: { type: 'boolean', example: true },
          hasPrevPage: { type: 'boolean', example: false },
        },
      },
      ValidationError: {
        type: 'object',
        properties: {
          message: { type: 'string', example: 'Validación fallida' },
          errors: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                type: { type: 'string', example: 'field' },
                msg: { type: 'string', example: 'El concepto es obligatorio' },
                path: { type: 'string', example: 'concepto' },
                location: { type: 'string', example: 'body' },
              },
            },
          },
        },
      },
    },
  },
};

const swaggerOptions = {
  definition: swaggerDefinition,
  apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

export default swaggerSpec;
