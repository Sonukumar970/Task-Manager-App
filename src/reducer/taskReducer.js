// reducer/taskReducer.js

export const initialTasks = [
  {
    id: 1,
    title: "Learn React",
    completed: false,
  },
];

export function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return [
        ...state,
        {
          id: Date.now(),
          title: action.payload,
          completed: false,
        },
      ];

    case "DELETE_TASK":
      return state.filter(
        (task) => task.id !== action.payload
      );

      case "TOGGLE_TASK":
  return state.map((task) =>
    task.id === action.payload
      ? {
          ...task,
          completed: !task.completed,
        }
      : task
  );
    default:
      return state;
  }
}