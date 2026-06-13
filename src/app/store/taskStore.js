"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

const useTaskStore = create(
  persist(
    (set) => ({
      tasks: [],
      filter: "All",

      addTask: (task) =>
        set((state) => ({
          tasks: [...state.tasks, task],
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter(
            (task) => task.id !== id
          ),
        })),

      toggleDone: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status:
                    task.status === "Pending"
                      ? "Done"
                      : "Pending",
                }
              : task
          ),
        })),

      setFilter: (filter) =>
        set({
          filter,
        }),
    }),
    {
      name: "task-storage",
    }
  )
);

export default useTaskStore;