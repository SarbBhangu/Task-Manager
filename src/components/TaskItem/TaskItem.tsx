import type { TaskItemProps } from "../../types";

const TaskItem = (props: TaskItemProps) => {
    return (
        <div>
            <h3>{props.task.title}</h3>
            <p>{props.task.description}</p>
            <p>{props.task.status}</p>
            <p>{props.task.priority}</p>
            <p>{props.task.dueDate}</p>
        </div>
    )
}

export default TaskItem;