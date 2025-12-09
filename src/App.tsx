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
    dueDate: "2025-12-31",
  },
  {
    id: "2",
    title: "Task 2",
    description: "Description for task 2",
    status: "in-progress",
    priority: "medium",
    dueDate: "2025-11-15",
  },
  {
    id: "3",
    title: "Task 3",
    description: "Description for task 3",
    status: "completed",
    priority: "high",
    dueDate: "2025-10-01",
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


  return (
    <>
      App
    </>
  );
}
