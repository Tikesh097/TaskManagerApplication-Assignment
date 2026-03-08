import TaskCard from "./TaskCard";

function TaskColumn({
  title,
  status,
  tasks,
  deleteTask,
  updateTask,
  moveTask,
}) {

  const filteredTasks = tasks.filter(
    (task) => task.status === status
  );

  return (
    <div className="bg-white p-4 rounded shadow">

      <h2 className="text-xl font-semibold mb-4">
        {title}
      </h2>

      {filteredTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          updateTask={updateTask}
          moveTask={moveTask}
        />
      ))}

    </div>
  );
}

export default TaskColumn;