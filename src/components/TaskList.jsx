import { styles } from "../App"
import TaskItem from "./TaskItem"

export default function TaskList({

    tasks,
    onCompleteTask,
    onDeleteTask

}) {

    if (tasks.length === 0) {

        return (

            <div style={styles.empty}>

                <h3>No tasks available.</h3>

                <p>
                    Add your first task to get started.
                </p>

            </div>

        )

    }

    return (

        <div style={styles.list}>

            {tasks.map(task => (

                <TaskItem
                    key={task.id}
                    task={task}
                    onCompleteTask={onCompleteTask}
                    onDeleteTask={onDeleteTask}
                />

            ))}

        </div>

    )

}