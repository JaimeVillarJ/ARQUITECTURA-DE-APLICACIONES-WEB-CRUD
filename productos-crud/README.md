# API REST de Productos (CRUD) — Express + TypeScript + Sequelize + Supabase

Actividad sumativa, Unidad 2 — Arquitectura de Aplicaciones Web.

Backend con servicios RESTful que hace CRUD sobre la entidad **Producto** (`id`, `nombre`, `descripcion`, `precio`) en una base de datos PostgreSQL alojada en **Supabase**, usando el ORM **Sequelize**. Incluye un frontend en **React + TypeScript + Tailwind CSS** que consume la API.

## Tecnologías

| Capa | Tecnología |
|------|------------|
| Framework backend | Express 5 + TypeScript |
| ORM | Sequelize 6 (crea la tabla `productos` con `sync`, sin SQL manual) |
| Base de datos | PostgreSQL en Supabase (plan gratuito) |
| Validación | Zod |
| Documentación / pruebas | Swagger UI (`/api/docs`) y colección de Postman |
| Frontend | React 19 + Vite + Tailwind CSS 4 |

## Arquitectura (por capas)

```
backend/src/
├── config/          # Variables de entorno y conexión Sequelize → Supabase
├── models/          # Entidad Producto (ORM)
├── validators/      # Esquemas Zod (reglas de los datos de entrada)
├── middlewares/     # validate (validación) y errorHandler (errores centralizados)
├── errors/          # AppError, NotFoundError, ValidationError
├── services/        # Lógica de negocio: única capa que usa el ORM
├── controllers/     # Traducen HTTP ↔ servicio y fijan códigos de estado
├── routes/          # Definición de endpoints REST
├── docs/            # Especificación OpenAPI (Swagger)
├── app.ts           # Configuración de Express
└── server.ts        # Conecta a la BD, sincroniza modelos y levanta el servidor

frontend/src/
├── api/             # Cliente HTTP de la API
├── hooks/           # useProductos (estado + operaciones CRUD)
├── components/      # Formulario, tabla, diálogo de confirmación, notificaciones
└── types/           # Tipos TypeScript compartidos
```

Flujo de una petición: **Ruta → middleware de validación → Controlador → Servicio → Modelo (ORM) → Supabase**. Cualquier error sube al `errorHandler`, que responde siempre con el mismo formato JSON.

## Endpoints

Base: `http://localhost:3000/api`

| Método | Ruta | Descripción | Éxito | Errores |
|--------|------|-------------|-------|---------|
| GET | `/productos` | Listar productos | 200 | 503 |
| GET | `/productos/:id` | Obtener uno | 200 | 400, 404 |
| POST | `/productos` | Crear | 201 | 400 |
| PUT | `/productos/:id` | Actualizar | 200 | 400, 404 |
| DELETE | `/productos/:id` | Eliminar | 204 | 400, 404 |

Ejemplo de body (POST/PUT):

```json
{ "nombre": "Café molido 500 g", "descripcion": "Tostión media", "precio": 18900 }
```

Formato de error:

```json
{
  "error": "Datos inválidos",
  "detalles": [{ "campo": "precio", "mensaje": "El precio no puede ser negativo" }]
}
```

### Manejo de errores

| Caso | Código |
|------|--------|
| Campos faltantes o inválidos (nombre vacío, precio negativo o no numérico) | 400 |
| Id no numérico o negativo | 400 |
| JSON mal formado | 400 |
| Producto no existe | 404 |
| Ruta inexistente | 404 |
| Base de datos caída | 503 |
| Error no previsto | 500 |

## Puesta en marcha

### 1. Crear la base de datos en Supabase

1. Crea una cuenta en <https://supabase.com> y un proyecto nuevo (guarda la contraseña de la base de datos).
2. En el proyecto, pulsa **Connect** (o *Project Settings → Database*) y copia la cadena **URI** del **Session pooler**.
3. Reemplaza `[YOUR-PASSWORD]` por tu contraseña.

No hace falta crear tablas: Sequelize crea `productos` al arrancar el backend.

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env      # en Windows: copy .env.example .env
# edita .env y pega tu DATABASE_URL de Supabase
npm run dev
```

Verás:

```
✅ Conectado a la base de datos
✅ Modelos sincronizados
🚀 API en http://localhost:3000/api/productos
📄 Swagger en http://localhost:3000/api/docs
```

En Supabase → **Table Editor** ya aparece la tabla `productos`.

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Abre <http://localhost:5173>.

## Pruebas de los servicios

- **Swagger:** <http://localhost:3000/api/docs> → *Try it out* en cada método.
- **Postman / Insomnia:** importa `docs/productos-api.postman_collection.json`. Trae los 5 métodos en orden (POST, GET, GET por id, PUT, DELETE) y 3 casos de error.

## Subir a GitHub

```bash
# desde la carpeta raíz del proyecto
git init
git add .
git commit -m "API REST CRUD de productos con Express, Sequelize y Supabase"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/productos-crud.git
git push -u origin main
```

El `.gitignore` excluye `node_modules`, `dist` y `.env`: **la contraseña de Supabase nunca se sube** al repositorio.

## Guion sugerido para el video (≤ 15 min)

| Min | Contenido |
|-----|-----------|
| 0–1 | Presentación, objetivo y tecnologías |
| 1–4 | Recorrido por la arquitectura: config, models, services, controllers, routes, middlewares |
| 4–6 | Modelo Producto con Sequelize y cómo `sync` crea la tabla; mostrarla en Supabase |
| 6–7 | Manejo de errores: validación Zod y `errorHandler` |
| 7–11 | Pruebas en Postman o Swagger: POST, GET, GET por id, PUT, DELETE y casos de error 400/404 |
| 11–12 | Frontend React consumiendo la API (bono) |
| 12–14 | `git init`, `add`, `commit`, `push` y mostrar el repositorio y su URL en GitHub |
