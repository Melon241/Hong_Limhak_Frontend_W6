
import React, { useState } from "react";
const TaskItem = ({ data, onToggle }) => {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={data.isCompleted}
        onChange={() => onToggle(data.id)}
      />
      <span className={data.isCompleted ? "line-through text-gray-400" : ""}>
        {data.text}
      </span>
    </div>
  );
};
function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Buy groceries", isCompleted: false },
    { id: 2, text: "Walk the dog", isCompleted: false },
  ]);

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task)
    );
  };
  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task.id} data={task} onToggle={handleToggle} />
      ))}
    </div>
  );
}
export default App