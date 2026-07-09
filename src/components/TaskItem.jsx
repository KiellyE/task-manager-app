import { styles } from "../App"

export default function TaskItem({

    task,
    onCompleteTask,
    onDeleteTask

}) {

    return (

        <div style={styles.taskCard}>

            <div style={{ flex: 1}}>

                <div
                    style={{
                        ...styles.taskTitle,
                        ...(task.completed && styles.completedTask)
                    }}
                >
                    {task.title}
                </div>

                <div style={styles.status}>
                    {task.completed
                        ? "Completed ✓"
                        : "Pending"}
                </div>

            </div>

            <div style={styles.btnGroup}>

                <button
                    onClick={() => onCompleteTask(task.id)}
                    style={styles.completeBtn}
                >
                    {task.completed
                        ? "Undo"
                        : "Complete"}
                </button>

                <button
                    onClick={() => onDeleteTask(task.id)}
                    style={styles.deleteBtn}
                >
                    Delete
                </button>

            </div>

        </div>

    )

}