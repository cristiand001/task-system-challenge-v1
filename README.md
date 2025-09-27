# Task Management System

Sistema completo de gestión de tareas con soporte para subtareas multinivel, cálculo automático de estimates y arquitectura full-stack.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Arquitectura](#arquitectura)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Ejecución](#ejecución)
- [Testing](#testing)
- [API Endpoints](#api-endpoints)
- [Docker](#docker)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Tecnologías](#tecnologías)

---

## ✨ Características

### Backend

- API RESTful completa con CRUD de tareas
- Sistema de subtareas multinivel (ilimitado)
- Cálculo automático de estimates por estado
- Paginación, filtrado y ordenamiento
- Validaciones robustas
- Tests unitarios (>80% coverage)
- Containerización con Docker

### Frontend

- Interfaz moderna con React + TypeScript
- Gestión de estado con React Query
- Formularios con validación (React Hook Form)
- Diseño responsive con Tailwind CSS
- Edición inline de subtareas
- Filtros en tiempo real

### Funcionalidades Principales

- Crear, leer, actualizar y eliminar tareas
- Agregar subtareas ilimitadas (árbol multinivel)
- Cambiar estado de tareas y subtareas
- Calcular estimates automáticamente:
  - **Pending**: Tareas en Backlog/Unstarted
  - **In Progress**: Tareas en Started
  - **Completed**: Tareas completadas
  - **Total**: Suma recursiva de todos los estimates
- Filtrar por estado y prioridad
- Ordenar por fecha, prioridad, estado

---

## 🏗️ Arquitectura

```
┌─────────────────┐
│   Frontend      │
│  React + TS     │
│  (Port 5173)    │
└────────┬────────┘
         │ HTTP
         ↓
┌─────────────────┐
│   Backend       │
│  Express + TS   │
│  (Port 3000)    │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  In-Memory DB   │
│   (Map/Array)   │
└─────────────────┘
```

### Backend - Arquitectura en Capas

```
Controller → Service → Types
   ↓           ↓         ↓
  HTTP      Business   Data
 Handling    Logic     Models
```

---

## 📋 Requisitos

- Node.js 18+
- npm 9+
- Docker (opcional)

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone <tu-repo-url>
cd task-management-system
```

### 2. Instalar dependencias del backend

```bash
cd task-api
npm install
```

### 3. Instalar dependencias del frontend

```bash
cd ../task-frontend
npm install
```

---

## ⚙️ Configuración

### Backend

Crea un archivo `.env` en `task-api/`:

```env
PORT=3000
NODE_ENV=development
```

### Frontend

Crea un archivo `.env` en `task-frontend/`:

```env
VITE_API_URL=http://localhost:3000/api/tasks
```

---

## 🎯 Ejecución

### Opción 1: Desarrollo Local

**Terminal 1 - Backend:**

```bash
cd task-api
npm run dev
# Servidor en http://localhost:3000
```

**Terminal 2 - Frontend:**

```bash
cd task-frontend
npm run dev
# Aplicación en http://localhost:5173
```

### Opción 2: Docker (solo backend)

```bash
cd task-api
docker-compose up --build
# API disponible en http://localhost:3000
```

Luego corre el frontend normalmente:

```bash
cd task-frontend
npm run dev
```

---

## 🧪 Testing

### Backend

```bash
cd task-api

# Correr tests
npm test

# Tests con coverage
npm test -- --coverage

# Tests en modo watch
npm test:watch

# Linting
npm run lint

# Format
npm run format
```

**Coverage esperado:** >80%

**Tests incluidos:**

- Creación de tareas y subtareas
- Actualización con validaciones
- Eliminación recursiva
- Cálculo de estimates multinivel
- Paginación y filtros
- Manejo de errores

### Frontend

```bash
cd task-frontend

# Build de producción
npm run build

# Linting
npm run lint
```

---

## 📡 API Endpoints

### Base URL: `http://localhost:3000/api/tasks`

#### 1. Crear Tarea

```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Implementar login",
  "description": "Sistema de autenticación",
  "priority": "High",
  "status": "Started",
  "estimate": 8,
  "parentId": "uuid-opcional"
}
```

**Response:** `201 Created`

#### 2. Obtener Todas las Tareas

```http
GET /api/tasks?page=1&limit=10&sortBy=createdAt&sortOrder=desc&status=Started&priority=High
```

**Query Parameters:**

- `page` (default: 1)
- `limit` (default: 10)
- `sortBy`: createdAt, updatedAt, priority, status
- `sortOrder`: asc, desc
- `status`: Backlog, Unstarted, Started, Completed, Canceled
- `priority`: Low, Medium, High, Urgent

**Response:**

```json
{
  "tasks": [...],
  "total": 50,
  "page": 1,
  "totalPages": 5
}
```

#### 3. Obtener Tarea por ID

```http
GET /api/tasks/:id
```

**Response:**

```json
{
  "id": "uuid",
  "title": "Tarea principal",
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

#### 4. Actualizar Tarea

```http
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "Título actualizado",
  "status": "Completed",
  "estimate": 12
}
```

#### 5. Eliminar Tarea

```http
DELETE /api/tasks/:id
```

**Response:** `204 No Content`

#### 6. Health Check

```http
GET /health
```

### Estados Disponibles

- `Backlog` - Por hacer
- `Unstarted` - Sin empezar
- `Started` - En progreso
- `Completed` - Completado
- `Canceled` - Cancelado

### Prioridades Disponibles

- `Low` - Baja
- `Medium` - Media
- `High` - Alta
- `Urgent` - Urgente

---

## 🐳 Docker

### Comandos Útiles

```bash
# Construir y correr
docker-compose up --build

# Correr en background
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down

# Ver estado
docker-compose ps
```

### Dockerfile

El backend usa una imagen Alpine optimizada con:

- Multi-stage build implícito
- Build de TypeScript
- Eliminación de dependencias dev
- Health check integrado

---

## 📁 Estructura del Proyecto

```
task-management-system/
├── task-api/                   # Backend
│   ├── src/
│   │   ├── types/
│   │   │   └── task.types.ts   # Interfaces y tipos
│   │   ├── services/
│   │   │   └── task.service.ts # Lógica de negocio
│   │   ├── controllers/
│   │   │   └── task.controller.ts
│   │   ├── routes/
│   │   │   └── task.routes.ts
│   │   ├── tests/
│   │   │   └── task.service.test.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── package.json
│   ├── tsconfig.json
│   ├── jest.config.js
│   └── README.md
│
├── task-frontend/              # Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   └── TaskDetail.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   │   └── task.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── README.md
│
├── .gitignore
└── README.md                   # Este archivo
```

---

## 🛠️ Tecnologías

### Backend

- **Runtime:** Node.js 20
- **Framework:** Express.js
- **Lenguaje:** TypeScript
- **Testing:** Jest
- **Validación:** Custom validations
- **Seguridad:** Helmet, CORS
- **Logging:** Morgan
- **Code Quality:** ESLint, Prettier
- **Containerización:** Docker, Docker Compose

### Frontend

- **Framework:** React 18
- **Lenguaje:** TypeScript
- **Build Tool:** Vite
- **Estilos:** Tailwind CSS
- **State Management:** React Query (TanStack Query)
- **Formularios:** React Hook Form
- **HTTP Client:** Axios
- **Iconos:** Lucide React
- **Code Quality:** ESLint

---

## 📊 Cálculo de Estimates

El sistema calcula automáticamente los estimates de forma **recursiva**:

```javascript
// Pending: Backlog + Unstarted
pending = suma(tareas en Backlog) + suma(tareas en Unstarted)

// In Progress: Started
inProgress = suma(tareas en Started)

// Completed: Completed + Canceled
completed = suma(tareas en Completed) + suma(tareas en Canceled)

// Total: Suma recursiva de todos
total = suma de todos los estimates (incluyendo subtareas)
```

**Ejemplo:**

```
Épica (estimate: 50, Backlog)
├── Historia (estimate: 20, Started)
│   └── Subtarea (estimate: 5, Backlog)
└── Historia 2 (estimate: 10, Completed)

Cálculo:
- Pending: 50 + 5 = 55h
- In Progress: 20h
- Completed: 10h
- Total: 85h
```

---

## 🔐 Validaciones

### Backend

- Title es obligatorio
- Estimate debe ser >= 0
- ParentId debe existir si se especifica
- Status debe ser un valor válido
- Priority debe ser un valor válido

### Frontend

- Formularios con React Hook Form
- Validación en tiempo real
- Mensajes de error claros

---

## 🚀 Deployment

### Backend

```bash
# Build
npm run build

# Producción
npm start

# Con Docker
docker-compose up -d
```

### Frontend

```bash
# Build
npm run build

# Los archivos están en dist/
# Deployar a Vercel/Netlify/etc
```

**Variables de entorno en producción:**

- Frontend: `VITE_API_URL=https://tu-api.com/api/tasks`
- Backend: `PORT`, `NODE_ENV=production`

---

## 📄 Licencia

MIT

---

## 👤 Autor

[Cristian Jimenez]

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-feature`)
3. Commit cambios (`git commit -m 'feat: agregar nueva feature'`)
4. Push a la rama (`git push origin feature/nueva-feature`)
5. Abre un Pull Request
