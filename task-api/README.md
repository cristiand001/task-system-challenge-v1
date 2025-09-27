# Task Management API

API REST para gestión de tareas con soporte para subtareas multinivel, cálculo automático de estimates y filtrado/paginación.

## 🚀 Características

- ✅ CRUD completo de tareas
- 📊 Sistema de subtareas multinivel (recursivo)
- 📈 Cálculo automático de estimates por estado
- 🔍 Paginación, filtrado y ordenamiento
- ✨ Validaciones robustas
- 🧪 Tests unitarios con >80% coverage
- 🐳 Docker support
- 📝 TypeScript + ESLint + Prettier

## 📋 Requisitos

- Node.js 18+
- npm o yarn
- Docker (opcional)

## 🛠️ Instalación

### Opción 1: Local

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Modo desarrollo
npm run dev

# Build para producción
npm run build
npm start
```

### Opción 2: Docker

```bash
# Build y correr
docker-compose up --build

# En background
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

## 🧪 Testing

```bash
# Correr tests
npm test

# Tests en modo watch
npm test:watch

# Coverage report
npm test -- --coverage
```

## 🎯 API Endpoints

### Base URL: `http://localhost:3000/api/tasks`

### 1. Crear Tarea

```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Implementar feature",
  "description": "Descripción detallada",
  "priority": "High",
  "status": "Started",
  "estimate": 8,
  "parentId": "uuid-optional"
}
```

**Status disponibles:** `Backlog`, `Unstarted`, `Started`, `Completed`, `Canceled`  
**Priorities disponibles:** `Low`, `Medium`, `High`, `Urgent`

### 2. Obtener Todas las Tareas

```http
GET /api/tasks?page=1&limit=10&sortBy=createdAt&sortOrder=desc&status=Started&priority=High
```

**Query params opcionales:**

- `page` (default: 1)
- `limit` (default: 10)
- `sortBy`: `createdAt`, `updatedAt`, `priority`, `status`
- `sortOrder`: `asc`, `desc`
- `status`: filtrar por estado
- `priority`: filtrar por prioridad

**Response:**

```json
{
  "tasks": [...],
  "total": 50,
  "page": 1,
  "totalPages": 5
}
```

### 3. Obtener Tarea por ID

```http
GET /api/tasks/:id
```

**Response incluye:**

```json
{
  "id": "uuid",
  "title": "Tarea principal",
  "description": "...",
  "priority": "High",
  "status": "Started",
  "estimate": 10,
  "subtasks": [...],
  "estimates": {
    "pending": 15,
    "inProgress": 10,
    "total": 25
  },
  "createdAt": "2025-01-15T10:00:00Z",
  "updatedAt": "2025-01-20T15:30:00Z"
}
```

### 4. Actualizar Tarea

```http
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "Título actualizado",
  "status": "Completed",
  "estimate": 12
}
```

### 5. Eliminar Tarea

```http
DELETE /api/tasks/:id
```

### 6. Health Check

```http
GET /health
```

## 📊 Cálculo de Estimates

El sistema calcula automáticamente 3 tipos de estimates:

1. **Pending**: Suma de estimates en estados `Backlog` y `Unstarted`
2. **InProgress**: Suma de estimates en estado `Started`
3. **Total**: Suma total de todos los estimates (recursivo)

Los cálculos son **recursivos** e incluyen todas las subtareas en cualquier nivel de profundidad.

## 🏗️ Estructura del Proyecto

```
src/
├── types/
│   └── task.types.ts       # Interfaces y tipos
├── services/
│   └── task.service.ts     # Lógica de negocio
├── controllers/
│   └── task.controller.ts  # Controladores HTTP
├── routes/
│   └── task.routes.ts      # Definición de rutas
├── tests/
│   └── task.service.test.ts # Tests unitarios
├── app.ts                   # Configuración Express
└── server.ts               # Entry point

```

## 🔧 Scripts Disponibles

```bash
npm run dev          # Desarrollo con hot-reload
npm run build        # Build para producción
npm start            # Correr en producción
npm test             # Correr tests
npm test:watch       # Tests en modo watch
npm run lint         # Linter
npm run lint:fix     # Fix automático de lint
npm run format       # Formatear código con Prettier
```

## 📝 Ejemplos de Uso

### Crear tarea con subtareas

```bash
# 1. Crear tarea principal
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Desarrollo Feature X",
    "estimate": 20,
    "status": "Started"
  }'

# Response: { "id": "abc-123", ... }

# 2. Crear subtarea
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Diseñar API",
    "estimate": 8,
    "parentId": "abc-123",
    "status": "Completed"
  }'

# 3. Obtener tarea con estimates calculados
curl http://localhost:3000/api/tasks/abc-123
```

### Filtrar tareas urgentes en progreso

```bash
curl "http://localhost:3000/api/tasks?priority=Urgent&status=Started&limit=5"
```

## 🐳 Docker Commands

```bash
# Build imagen
docker build -t task-api .

# Correr contenedor
docker run -p 3000:3000 task-api

# Con docker-compose
docker-compose up --build
```

## 🧪 Testing Coverage

El proyecto incluye tests unitarios completos con coverage mínimo de 80%:

- ✅ Creación de tareas (root y subtasks)
- ✅ Lectura con paginación y filtros
- ✅ Actualización con validaciones
- ✅ Eliminación (recursiva)
- ✅ Cálculo de estimates
- ✅ Manejo de errores

## 🔒 Validaciones

- Title es obligatorio y no puede estar vacío
- Estimate debe ser >= 0
- ParentId debe existir si se especifica
- Status y Priority deben ser valores válidos

## 🚧 Limitaciones Actuales

- Persistencia en memoria (se pierde al reiniciar)
- No hay autenticación/autorización
- No hay rate limiting

## 📈 Próximas Mejoras

- [ ] Persistencia en base de datos (PostgreSQL/MongoDB)
- [ ] Autenticación JWT
- [ ] WebSockets para updates en tiempo real
- [ ] API Documentation con Swagger
- [ ] Rate limiting y caching

## 📄 Licencia

MIT
