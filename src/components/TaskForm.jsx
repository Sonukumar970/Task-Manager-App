// components/TaskForm.jsx

import { useState } from "react";

function TaskForm({ addTask }) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    addTask(task);
    setTask("");
  };

  return (
    <form onSubmit={handleSubmit}>
  <input
    placeholder="Add a task"
    value={task}
    onChange={(e) =>
      setTask(e.target.value)
    }
  />

  <button
    type="submit"
    className="add-btn"
  >
    Add Task
  </button>
</form>
  );
}

export default TaskForm;