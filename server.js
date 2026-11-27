
const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const db = new Database("tasks.db");

app.use(express.json());
app.use(express.static("public"));

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER DEFAULT 0
  )
`);

app.get("/api/tasks", (req, res) => {
  const tasks = db.prepare("SELECT * FROM tasks").all();
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Task required" });
  }

  const result = db.prepare(
    "INSERT INTO tasks (title) VALUES (?)"
  ).run(title.trim());

  res.json({
    id: result.lastInsertRowid,
    title: title.trim(),
    completed: 0
  });
});

app.put("/api/tasks/:id", (req, res) => {
  db.prepare(
    "UPDATE tasks SET completed = ? WHERE id = ?"
  ).run(req.body.completed ? 1 : 0, req.params.id);

  res.json({ success: true });
});

app.delete("/api/tasks/:id", (req, res) => {
  db.prepare("DELETE FROM tasks WHERE id = ?")
    .run(req.params.id);

  res.json({ success: true });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
