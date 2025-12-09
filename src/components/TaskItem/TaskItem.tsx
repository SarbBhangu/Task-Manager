import type { TaskItemProps, TaskStatus } from "../../types";

export const TaskItem = (props: TaskItemProps) => {
  return (
    <div>
      <h3>{props.task.title}</h3>
      <p>{props.task.description}</p>
      <p>Priority: {props.task.priority}</p>
      <p>Due: {props.task.dueDate}</p>

      <select
        value={props.task.status}
        onChange={(e) =>
          props.onStatusChange(props.task.id, e.target.value as TaskStatus)
        }
      >
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <button onClick={() => props.onDelete(props.task.id)}>Delete</button>
    </div>
  );
};

export default TaskItem;
