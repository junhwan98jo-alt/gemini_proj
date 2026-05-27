import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, '../data/todos.json');

app.use(cors());
app.use(express.json());

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

// Helper to read data
const readTodos = (): Todo[] => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

// Helper to write data
const writeTodos = (todos: Todo[]) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
};

// GET all todos
app.get('/api/todos', (req: Request, res: Response) => {
  const todos = readTodos();
  res.json(todos);
});

// POST new todo
app.post('/api/todos', (req: Request, res: Response) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }
  const todos = readTodos();
  const newTodo: Todo = {
    id: uuidv4(),
    text,
    completed: false,
  };
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

// PATCH todo (toggle completed)
app.patch('/api/todos/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const todos = readTodos();
  const todoIndex = todos.findIndex((t) => t.id === id);
  if (todoIndex === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  const todo = todos[todoIndex];
  if (todo) {
    todo.completed = !todo.completed;
    writeTodos(todos);
    res.json(todo);
  } else {
    res.status(404).json({ error: 'Todo not found' });
  }
});

// DELETE todo
app.delete('/api/todos/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const todos = readTodos();
  const filteredTodos = todos.filter((t) => t.id !== id);
  writeTodos(filteredTodos);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
