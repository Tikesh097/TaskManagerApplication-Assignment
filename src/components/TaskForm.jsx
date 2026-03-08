import { useState } from "react";

function TaskForm({ addTask }) {

  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    addTask(title);
    setTitle("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 justify-center"
    >

      <input
        type="text"
        placeholder="Enter task..."
        className="border p-2 rounded w-64"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Task
      </button>

    </form>
  );
}

export default TaskForm;