"use client";

import useTaskStore from "../store/taskStore";

export default function FilterBar() {
  const filter = useTaskStore((state) => state.filter);
  const setFilter = useTaskStore((state) => state.setFilter);

  return (
    <select
      className="border p-2 rounded w-full"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    >
      <option>All</option>
      <option>Pending</option>
      <option>Done</option>
    </select>
  );
}