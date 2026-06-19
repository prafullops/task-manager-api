const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const { randomUUID } = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(express.json());

async function readData() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return { tasks: [] };
    }
    throw error;
  }
}

async function writeData(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

app.get('/', (req, res) => {
  res.json({ message: 'Task Manager API is running', routes: ['/tasks'] });
});

app.get('/tasks', async (req, res) => {
  try {
    const data = await readData();
    res.json(data.tasks);
  } catch (error) {
    res.status(500).json({ error: 'Unable to read tasks.' });
  }
});

app.get('/tasks/:id', async (req, res) => {
  try {
    const data = await readData();
    const task = data.tasks.find((item) => item.id === req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found.' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Unable to read task.' });
  }
});

app.post('/tasks', async (req, res) => {
  try {
    const { title, description, completed = false } = req.body;

    if (!title || typeof title !== 'string') {
      return res.status(400).json({ error: 'Task title is required and must be a string.' });
    }

    const newTask = {
      id: randomUUID(),
      title: title.trim(),
      description: description ? description.trim() : '',
      completed: Boolean(completed),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const data = await readData();
    data.tasks.push(newTask);
    await writeData(data);

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Unable to create task.' });
  }
});

app.put('/tasks/:id', async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    const data = await readData();
    const taskIndex = data.tasks.findIndex((item) => item.id === req.params.id);

    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const existing = data.tasks[taskIndex];
    const updated = {
      ...existing,
      title: typeof title === 'string' ? title.trim() : existing.title,
      description: typeof description === 'string' ? description.trim() : existing.description,
      completed: typeof completed === 'boolean' ? completed : existing.completed,
      updatedAt: new Date().toISOString(),
    };

    data.tasks[taskIndex] = updated;
    await writeData(data);

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Unable to update task.' });
  }
});

app.delete('/tasks/:id', async (req, res) => {
  try {
    const data = await readData();
    const taskIndex = data.tasks.findIndex((item) => item.id === req.params.id);

    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const [deletedTask] = data.tasks.splice(taskIndex, 1);
    await writeData(data);

    res.json({ message: 'Task deleted.', task: deletedTask });
  } catch (error) {
    res.status(500).json({ error: 'Unable to delete task.' });
  }
});

app.listen(PORT, async () => {
  try {
    const initialData = await readData();
    if (!initialData.tasks) {
      await writeData({ tasks: [] });
    }
  } catch (error) {
    console.error('Failed to initialize data store:', error);
  }
  console.log(`Task Manager API listening on http://localhost:${PORT}`);
});
