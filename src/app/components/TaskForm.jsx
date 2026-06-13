"use client";

import { useState } from "react";
import useTaskStore from "../store/taskStore";

export default function TaskForm() {
  const addTask = useTaskStore((state) => state.addTask);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = () => {
    if (!title.trim()) return;

    addTask({
      id: Date.now(),
      title,
      priority,
      status: "Pending",
    });

    setTitle("");
    setPriority("Medium");
  };

  return (
    <div className="space-y-4">
      <input
        className="border p-2 rounded w-full"
        placeholder="Enter Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        className="border p-2 rounded w-full"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button
        onClick={handleSubmit}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Add Task
      </button>
    </div>
  );
}