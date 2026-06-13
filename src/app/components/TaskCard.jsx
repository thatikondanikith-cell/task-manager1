"use client";

import useTaskStore from "../store/taskStore";

export default function TaskCard({ task }) {
  const toggleDone = useTaskStore(
    (state) => state.toggleDone
  );

  const deleteTask = useTaskStore(
    (state) => state.deleteTask
  );

  return (
    <div className="border rounded p-4 shadow">
      <h2 className="font-bold text-lg">
        {task.title}
      </h2>

      <p>
        Priority:
        <span className="font-semibold">
          {" "}
          {task.priority}
        </span>
      </p>

      <p>
        Status:
        <span className="font-semibold">
          {" "}
          {task.status}
        </span>
      </p>

      <div className="mt-3 flex gap-2">
        <button
          onClick={() => toggleDone(task.id)}
          className="bg-green-600 text-white px-3 py-2 rounded"
        >
          Toggle Status
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="bg-red-600 text-white px-3 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}