"use client";

import useTaskStore from "../store/taskStore";
import TaskCard from "./TaskCard";

export default function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);
  const filter = useTaskStore((state) => state.filter);

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  return (
    <div className="grid gap-4 mt-6">
      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
          />
        ))
      ) : (
        <p>No tasks found</p>
      )}
    </div>
  );
}