// pages/Tasks.jsx

import {
  useReducer,
  useState,
  useMemo,
  useCallback,
} from "react";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import Filter from "../components/Filter";

import {
  taskReducer,
  initialTasks,
} from "../reducer/taskReducer";

function Tasks() {
  const [tasks, dispatch] = useReducer(
    taskReducer,
    initialTasks
  );

  const [filter, setFilter] =
    useState("all");

  // Add Task
  const addTask = useCallback(
    (title) => {
      dispatch({
        type: "ADD_TASK",
        payload: title,
      });
    },
    []
  );

  // Delete Task
  const deleteTask = useCallback(
    (id) => {
      dispatch({
        type: "DELETE_TASK",
        payload: id,
      });
    },
    []
  );

  // Complete / Undo Task
  const toggleTask = useCallback(
    (id) => {
      dispatch({
        type: "TOGGLE_TASK",
        payload: id,
      });
    },
    []
  );

  // Filter Tasks
  const filteredTasks = useMemo(() => {
    if (filter === "completed") {
      return tasks.filter(
        (task) => task.completed
      );
    }

    if (filter === "pending") {
      return tasks.filter(
        (task) => !task.completed
      );
    }

    return tasks;
  }, [tasks, filter]);

  return (
  <div className="tasks-container">

    <div className="task-card-container">

      <h2>Tasks Page</h2>

      <TaskForm addTask={addTask} />

      <Filter
        filter={filter}
        setFilter={setFilter}
      />

      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

    </div>

  </div>
);
}

export default Tasks;