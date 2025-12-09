import type { TaskFilterProps } from "../../types";

const TaskFilter = (props: TaskFilterProps) => {

    return (
    <ul>
        <li onClick={() => props.onFilterChange({})}>All</li>
        <li onClick={() => props.onFilterChange({ status: "pending" })}>Pending</li>
        <li onClick={() => props.onFilterChange({ status: "in-progress" })}>In Progress</li>
        <li onClick={() => props.onFilterChange({ status: "completed" })}>Completed</li>
        <li onClick={() => props.onFilterChange({ priority: "low" })}>Low</li>
        <li onClick={() => props.onFilterChange({ priority: "medium" })}>Medium</li>
        <li onClick={() => props.onFilterChange({ priority: "high" })}>High</li>
    </ul>

    )
}

export default TaskFilter;
