# Ejemplos de uso de la API

## 📌 Colección de ejemplos con curl

### 1. Health Check

```bash
curl http://localhost:3000/health
```

### 2. Crear tareas

#### Tarea simple

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Implementar login",
    "description": "Sistema de autenticación JWT",
    "priority": "High",
    "status": "Backlog",
    "estimate": 13
  }'
```

#### Tarea con subtarea

```bash
# Primero crea la tarea padre y guarda su ID
PARENT_ID=$(curl -s -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Feature: Dashboard",
    "estimate": 21
  }' | jq -r '.id')

# Luego crea la subtarea
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Diseñar componentes UI",
    "parentId": "'$PARENT_ID'",
    "estimate": 8,
    "priority": "Medium",
    "status": "Started"
  }'
```

### 3. Obtener tareas

#### Todas las tareas (paginadas)

```bash
curl "http://localhost:3000/api/tasks?page=1&limit=10"
```

#### Filtrar por estado

```bash
curl "http://localhost:3000/api/tasks?status=Started"
```

#### Filtrar por prioridad

```bash
curl "http://localhost:3000/api/tasks?priority=Urgent"
```

#### Ordenar por fecha de creación (descendente)

```bash
curl "http://localhost:3000/api/tasks?sortBy=createdAt&sortOrder=desc"
```

#### Combinación de filtros

```bash
curl "http://localhost:3000/api/tasks?status=Started&priority=High&sortBy=updatedAt&sortOrder=desc&limit=5"
```

#### Obtener tarea específica por ID

```bash
curl http://localhost:3000/api/tasks/YOUR_TASK_ID
```

### 4. Actualizar tareas

#### Actualizar estado

```bash
curl -X PUT http://localhost:3000/api/tasks/YOUR_TASK_ID \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Completed"
  }'
```

#### Actualizar múltiples campos

```bash
curl -X PUT http://localhost:3000/api/tasks/YOUR_TASK_ID \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Título actualizado",
    "description": "Nueva descripción",
    "priority": "Urgent",
    "estimate": 15
  }'
```

### 5. Eliminar tarea

```bash
curl -X DELETE http://localhost:3000/api/tasks/YOUR_TASK_ID
```

## 🧪 Escenario completo: Sprint Planning

```bash
# 1. Crear épica principal
EPIC_ID=$(curl -s -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Sprint 15 - User Management",
    "description": "Implementar sistema completo de gestión de usuarios",
    "priority": "High",
    "estimate": 55
  }' | jq -r '.id')

echo "Epic ID: $EPIC_ID"

# 2. Crear historia de usuario
STORY_ID=$(curl -s -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "US-001: Como admin quiero gestionar usuarios",
    "parentId": "'$EPIC_ID'",
    "estimate": 34,
    "status": "Started"
  }' | jq -r '.id')

echo "Story ID: $STORY_ID"

# 3. Crear subtareas técnicas
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Diseñar API endpoints",
    "parentId": "'$STORY_ID'",
    "estimate": 5,
    "priority": "High",
    "status": "Completed"
  }'

curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Implementar backend",
    "parentId": "'$STORY_ID'",
    "estimate": 13,
    "priority": "High",
    "status": "Started"
  }'

curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Crear componentes UI",
    "parentId": "'$STORY_ID'",
    "estimate": 8,
    "priority": "Medium",
    "status": "Unstarted"
  }'

curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Tests E2E",
    "parentId": "'$STORY_ID'",
    "estimate": 8,
    "priority": "Low",
    "status": "Backlog"
  }'

# 4. Ver el árbol completo con estimates
curl http://localhost:3000/api/tasks/$EPIC_ID | jq '.'

# 5. Ver tareas en progreso
curl "http://localhost:3000/api/tasks?status=Started" | jq '.tasks[] | {title, estimate, status}'

# 6. Actualizar tarea a completada
curl -X PUT http://localhost:3000/api/tasks/$STORY_ID \
  -H "Content-Type: application/json" \
  -d '{"status": "Completed"}'
```

## 📊 Interpretar Estimates

La respuesta incluye un objeto `estimates`:

```json
{
  "estimates": {
    "pending": 16, // Backlog + Unstarted
    "inProgress": 13, // Started
    "total": 34 // Suma total recursiva
  }
}
```

**Uso práctico:**

- `pending`: trabajo que falta por empezar
- `inProgress`: trabajo en curso
- `total`: esfuerzo total estimado (incluyendo completados)

## 🔄 Testing con diferentes estados

```bash
# Crear tarea en cada estado
for status in "Backlog" "Unstarted" "Started" "Completed" "Canceled"; do
  curl -X POST http://localhost:3000/api/tasks \
    -H "Content-Type: application/json" \
    -d '{
      "title": "Tarea en estado '$status'",
      "status": "'$status'",
      "estimate": 5
    }'
done

# Ver todas las tareas agrupadas por estado
for status in "Backlog" "Unstarted" "Started" "Completed" "Canceled"; do
  echo "=== $status ==="
  curl -s "http://localhost:3000/api/tasks?status=$status" | jq '.tasks[] | .title'
done
```

## 🐛 Testing de validaciones

```bash
# Error: título vacío
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": ""}'
# Expected: 400 Bad Request

# Error: estimate negativo
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Test", "estimate": -5}'
# Expected: 400 Bad Request

# Error: parent inexistente
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Test", "parentId": "fake-id"}'
# Expected: 400 Bad Request

# Error: tarea inexistente
curl http://localhost:3000/api/tasks/non-existent-id
# Expected: 404 Not Found
```

## 🎯 Postman Collection

Si prefieres usar Postman, importa esta colección:

```json
{
  "info": {
    "name": "Task API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Create Task",
      "request": {
        "method": "POST",
        "header": [{ "key": "Content-Type", "value": "application/json" }],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"title\": \"Nueva tarea\",\n  \"estimate\": 8\n}"
        },
        "url": "http://localhost:3000/api/tasks"
      }
    },
    {
      "name": "Get All Tasks",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/tasks"
      }
    },
    {
      "name": "Get Task by ID",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/tasks/:id"
      }
    },
    {
      "name": "Update Task",
      "request": {
        "method": "PUT",
        "header": [{ "key": "Content-Type", "value": "application/json" }],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"status\": \"Completed\"\n}"
        },
        "url": "http://localhost:3000/api/tasks/:id"
      }
    },
    {
      "name": "Delete Task",
      "request": {
        "method": "DELETE",
        "url": "http://localhost:3000/api/tasks/:id"
      }
    }
  ]
}
```
