import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-6">
          Task Manager
        </h1>

        <TaskForm />
        <div className="mt-6">
          <FilterBar />
        </div>
        <TaskList />
      </div>
    </main>
  );
}