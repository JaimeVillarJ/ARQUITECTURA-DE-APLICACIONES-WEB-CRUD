/** Documentación OpenAPI 3 para probar los endpoints desde /api/docs */
const productoInput = {
  type: 'object',
  required: ['nombre', 'precio'],
  properties: {
    nombre: { type: 'string', example: 'Café molido 500 g' },
    descripcion: { type: 'string', example: 'Café colombiano tostión media' },
    precio: { type: 'number', example: 18900 },
  },
};

const idParam = {
  name: 'id',
  in: 'path',
  required: true,
  schema: { type: 'integer', minimum: 1 },
};

const errorResp = (description: string) => ({
  description,
  content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
});

export const swaggerDocument = {
  openapi: '3.0.3',
  info: {
    title: 'API de Productos',
    version: '1.0.0',
    description: 'CRUD de productos con Express, TypeScript, Sequelize y Supabase (PostgreSQL)',
  },
  servers: [{ url: '/api' }],
  components: {
    schemas: {
      ProductoInput: productoInput,
      Producto: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          ...productoInput.properties,
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Error: {
        type: 'object',
        properties: {
          error: { type: 'string' },
          detalles: {
            type: 'array',
            items: {
              type: 'object',
              properties: { campo: { type: 'string' }, mensaje: { type: 'string' } },
            },
          },
        },
      },
    },
  },
  paths: {
    '/productos': {
      get: {
        tags: ['Productos'],
        summary: 'Listar todos los productos',
        responses: {
          200: {
            description: 'Lista de productos',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/Producto' } },
              },
            },
          },
        },
      },
      post: {
        tags: ['Productos'],
        summary: 'Crear un producto',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductoInput' } } },
        },
        responses: {
          201: {
            description: 'Producto creado',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Producto' } } },
          },
          400: errorResp('Datos inválidos'),
        },
      },
    },
    '/productos/{id}': {
      get: {
        tags: ['Productos'],
        summary: 'Obtener un producto por id',
        parameters: [idParam],
        responses: {
          200: {
            description: 'Producto encontrado',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Producto' } } },
          },
          400: errorResp('Id inválido'),
          404: errorResp('Producto no encontrado'),
        },
      },
      put: {
        tags: ['Productos'],
        summary: 'Actualizar un producto',
        parameters: [idParam],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductoInput' } } },
        },
        responses: {
          200: {
            description: 'Producto actualizado',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/Producto' } } },
          },
          400: errorResp('Datos inválidos'),
          404: errorResp('Producto no encontrado'),
        },
      },
      delete: {
        tags: ['Productos'],
        summary: 'Eliminar un producto',
        parameters: [idParam],
        responses: {
          204: { description: 'Producto eliminado' },
          404: errorResp('Producto no encontrado'),
        },
      },
    },
  },
};
