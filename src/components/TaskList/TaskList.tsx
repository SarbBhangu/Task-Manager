import type { TaskListProps } from "../../types";

const TaskList = function(props: TaskListProps){
    return (
        <div>
            {props.tasks.map((task)=> {
            return (
                <div key={task.id}>
                    {task.title}
                </div>)
            })}
        </div>
    )
}



export default TaskList;
