# Task Manager API

A simple Node.js task manager API using `data.json` as storage.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open `http://localhost:3000`

## Docker

Build the image:
```bash
docker build -t task-manager-api .
```

Run the container:
```bash
docker run -p 3000:3000 task-manager-api
```

## API Endpoints

- `GET /` - API health check and root route.
- `GET /tasks` - List all tasks.
- `GET /tasks/:id` - Get a single task by ID.
- `POST /tasks` - Create a new task.
- `PUT /tasks/:id` - Update an existing task.
- `DELETE /tasks/:id` - Delete a task.

## curl examples for all endpoints

### Health check
```bash
curl http://localhost:3000/
```

### Get all tasks
```bash
curl http://localhost:3000/tasks
```

### Get a task by ID
```bash
curl http://localhost:3000/tasks/<task-id>
```

### Create a new task
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Create unit tests",
    "description": "Write tests for task creation and update routes.",
    "completed": false
  }'
```

### Update a task
```bash
curl -X PUT http://localhost:3000/tasks/<task-id> \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write API docs and examples",
    "completed": true
  }'
```

### Delete a task
```bash
curl -X DELETE http://localhost:3000/tasks/<task-id>
```

## Sample test data

Use this test data if you want to pre-populate `data.json` before calling endpoints.

```json
{
  "tasks": [
    {
      "id": "11111111-1111-1111-1111-111111111111",
      "title": "Write API documentation",
      "description": "Document endpoints, request bodies, and sample responses.",
      "completed": false,
      "createdAt": "2026-06-19T10:00:00.000Z",
      "updatedAt": "2026-06-19T10:00:00.000Z"
    },
    {
      "id": "22222222-2222-2222-2222-222222222222",
      "title": "Review task manager code",
      "description": "Check read/write operations, routes, and error handling.",
      "completed": false,
      "createdAt": "2026-06-19T10:05:00.000Z",
      "updatedAt": "2026-06-19T10:05:00.000Z"
    },
    {
      "id": "33333333-3333-3333-3333-333333333333",
      "title": "Complete deployment setup",
      "description": "Create Dockerfile and run API in a container.",
      "completed": true,
      "createdAt": "2026-06-19T10:10:00.000Z",
      "updatedAt": "2026-06-19T10:10:00.000Z"
    }
  ]
}
```

## Example requests

### 1. Health check

```bash
curl http://localhost:3000/
```

Expected response:

```json
{
  "message": "Task Manager API is running",
  "routes": ["/tasks"]
}
```

### 2. Get all tasks

```bash
curl http://localhost:3000/tasks
```

If there are no tasks yet:

```json
[]
```

If tasks exist, response example:

```json
[
  {
    "id": "11111111-1111-1111-1111-111111111111",
    "title": "Write API documentation",
    "description": "Document endpoints, request bodies, and sample responses.",
    "completed": false,
    "createdAt": "2026-06-19T10:00:00.000Z",
    "updatedAt": "2026-06-19T10:00:00.000Z"
  }
]
```

### 3. Create a new task

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Create unit tests",
    "description": "Write tests for task creation and update routes.",
    "completed": false
  }'
```

Response example:

```json
{
  "id": "<generated-uuid>",
  "title": "Create unit tests",
  "description": "Write tests for task creation and update routes.",
  "completed": false,
  "createdAt": "2026-06-19T10:15:00.000Z",
  "updatedAt": "2026-06-19T10:15:00.000Z"
}
```

### 4. Create a second task

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Fix bug in task delete route",
    "description": "Ensure deleted tasks are removed from data.json.",
    "completed": true
  }'
```

### 5. Get a task by ID

Replace `<task-id>` with a real ID returned from the create response.

```bash
curl http://localhost:3000/tasks/<task-id>
```

Response example:

```json
{
  "id": "11111111-1111-1111-1111-111111111111",
  "title": "Write API documentation",
  "description": "Document endpoints, request bodies, and sample responses.",
  "completed": false,
  "createdAt": "2026-06-19T10:00:00.000Z",
  "updatedAt": "2026-06-19T10:00:00.000Z"
}
```

### 6. Update an existing task

```bash
curl -X PUT http://localhost:3000/tasks/<task-id> \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write API docs and examples",
    "completed": true
  }'
```

Updated response example:

```json
{
  "id": "11111111-1111-1111-1111-111111111111",
  "title": "Write API docs and examples",
  "description": "Document endpoints, request bodies, and sample responses.",
  "completed": true,
  "createdAt": "2026-06-19T10:00:00.000Z",
  "updatedAt": "2026-06-19T10:20:00.000Z"
}
```

### 7. Delete a task

```bash
curl -X DELETE http://localhost:3000/tasks/<task-id>
```

Response example:

```json
{
  "message": "Task deleted.",
  "task": {
    "id": "11111111-1111-1111-1111-111111111111",
    "title": "Write API docs and examples",
    "description": "Document endpoints, request bodies, and sample responses.",
    "completed": true,
    "createdAt": "2026-06-19T10:00:00.000Z",
    "updatedAt": "2026-06-19T10:20:00.000Z"
  }
}
```

## Error examples

### Missing title when creating a task

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"description": "No title provided"}'
```

Response:

```json
{
  "error": "Task title is required and must be a string."
}
```

### Task not found

```bash
curl http://localhost:3000/tasks/unknown-id
```

Response:

```json
{
  "error": "Task not found."
}
```

## Quick test flow

1. Start the server.
2. Create a task with `POST /tasks`.
3. Verify it appears with `GET /tasks`.
4. Update it with `PUT /tasks/:id`.
5. Delete it with `DELETE /tasks/:id`.
6. Confirm deletion with `GET /tasks/:id` returning `404`.
