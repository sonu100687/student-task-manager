
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

async function loadTasks() {
  const response = await fetch("/api/tasks");
  const tasks = await response.json();

  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.title;

    if (task.completed) {
      span.classList.add("done");
    }

    span.onclick = async () => {
      await fetch(`/api/tasks/${task.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          completed: !task.completed
        })
      });

      loadTasks();
    };

    const button = document.createElement("button");
    button.textContent = "Delete";
    button.className = "delete";

    button.onclick = async () => {
      await fetch(`/api/tasks/${task.id}`, {
        method: "DELETE"
      });

      loadTasks();
    };

    li.append(span, button);
    list.appendChild(li);
  });
}

form.onsubmit = async (event) => {
  event.preventDefault();

  const title = input.value.trim();
  if (!title) return;

  await fetch("/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title })
  });

  input.value = "";
  loadTasks();
};

loadTasks();
