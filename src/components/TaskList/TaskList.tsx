import type { TaskListProps } from "../../types";
import TaskItem from "../TaskItem/TaskItem";

export const TaskList = (props: TaskListProps) => {
  return (
    <div>
      {props.tasks.map((task) => {
        return (
          <TaskItem
            key={task.id}
            task={task}
            onStatusChange={props.onStatusChange}
            onDelete={props.onDelete}
          />
        );
      })}
    </div>
  );
};

export default TaskList;

