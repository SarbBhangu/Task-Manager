import { useState } from "react";
import TaskList from "./components/TaskList/TaskList";
import TaskFilter from "./components/TaskFilter/TaskFilter";
import type { Task, TaskStatus } from "./types";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
  {
    id: "1",
    title: "Task 1",
    description: "Description for task 1",
    status: "pending",
    priority: "low",
    dueDate: "12-31-2025",
  },
  {
    id: "2",
    title: "Task 2",
    description: "Description for task 2",
    status: "in-progress",
    priority: "medium",
    dueDate: "11-15-2025",
  },
  {
    id: "3",
    title: "Task 3",
    description: "Description for task 3",
    status: "completed",
    priority: "high",
    dueDate: "01-14-2025",
  }
  ]);

  const [filters, setFilters] = useState<{
    status?: TaskStatus;
    priority?: "low" | "medium" | "high";
  }>({});

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
      task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const handleDelete = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const handleFilterChange = (newFilters: {
    status?: TaskStatus;
    priority?: "low" | "medium" | "high";
  }) => {
    setFilters(newFilters);
  };

  const filteredTasks = tasks.filter((task) => {
  const statusMatch = !filters.status || task.status === filters.status;
  const priorityMatch = !filters.priority || task.priority === filters.priority;
    return statusMatch && priorityMatch;
  });

  return (
    <div>
      <h1>Task Manager</h1>

      <TaskFilter onFilterChange={handleFilterChange} />

      <TaskList
        tasks={filteredTasks}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}
