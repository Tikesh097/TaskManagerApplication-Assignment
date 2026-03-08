import { useState } from "react";

function TaskCard({ task, deleteTask, updateTask, moveTask }) {

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const saveEdit = () => {
    updateTask(task.id, title);
    setEditing(false);
  };

  return (
    <div className="border p-3 rounded mb-3 bg-gray-50">

      {editing ? (
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-1 w-full mb-2"
        />
      ) : (
        <p className="font-medium">{task.title}</p>
      )}

      <div className="flex flex-wrap gap-2 mt-2 text-sm">

        {editing ? (
          <button
            onClick={saveEdit}
            className="text-green-600"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="text-blue-600"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => deleteTask(task.id)}
          className="text-red-600"
        >
          Delete
        </button>

        {task.status !== "todo" && (
          <button
            onClick={() => moveTask(task.id, "todo")}
            className="text-purple-600"
          >
            To Do
          </button>
        )}

        {task.status !== "inprogress" && (
          <button
            onClick={() => moveTask(task.id, "inprogress")}
            className="text-purple-600"
          >
            In Progress
          </button>
        )}

        {task.status !== "done" && (
          <button
            onClick={() => moveTask(task.id, "done")}
            className="text-purple-600"
          >
            Done
          </button>
        )}

      </div>

    </div>
  );
}

export default TaskCard;