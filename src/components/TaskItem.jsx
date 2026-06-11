import React from "react";

function TaskItem({
  task,
  deleteTask,
  toggleTask,
}) {
  return (
    <li className="task-item">
      <span
        className={
          task.completed
            ? "completed"
            : "pending"
        }
      >
        {task.title}
      </span>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <button
          className="complete-btn"
          onClick={() =>
            toggleTask(task.id)
          }
        >
          {task.completed
            ? "Undo"
            : "Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() =>
            deleteTask(task.id)
          }
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default React.memo(TaskItem);