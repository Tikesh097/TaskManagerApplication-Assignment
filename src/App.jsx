import { useState } from "react";
import TaskColumn from "./components/TaskColumn";
import TaskForm from "./components/TaskForm";
import ExportButton from "./components/ExportButton";

function App() {

  const [tasks, setTasks] = useState([]);

  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      status: "todo",
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTask = (id, title) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title } : task
      )
    );
  };

  const moveTask = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-green-200 p-6">

      <h1 className="text-4xl font-bold text-center mb-10">
        Task Manager Application
      </h1>

      <TaskForm addTask={addTask} />

      <div className="grid grid-cols-3 gap-7 mt-8">

        <TaskColumn
          title="To Do"
          status="todo"
          tasks={tasks}
          deleteTask={deleteTask}
          updateTask={updateTask}
          moveTask={moveTask}
        />

        <TaskColumn
          title="In Progress"
          status="inprogress"
          tasks={tasks}
          deleteTask={deleteTask}
          updateTask={updateTask}
          moveTask={moveTask}
        />

        <TaskColumn
          title="Done"
          status="done"
          tasks={tasks}
          deleteTask={deleteTask}
          updateTask={updateTask}
          moveTask={moveTask}
        />

      </div>

      <div className="mt-10 text-center">
        <ExportButton tasks={tasks} />
      </div>

    </div>
  );
}

export default App;