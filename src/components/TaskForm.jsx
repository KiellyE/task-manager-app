import { styles } from "../App"

export default function TaskForm({

    taskTitle,  //Current input value.
    onTaskTitleChange,  //Updates the input.
    onAddTask

}) {

    function handleSubmit(e) {
        e.preventDefault() //Stops the page from refreshing.
        onAddTask()
    }

    return (

        <form
            onSubmit={handleSubmit}
            style={styles.form}
        >

            <input
                type="text"
                placeholder="Enter a task..."
                value={taskTitle}
                onChange={(e) => onTaskTitleChange(e.target.value)}
                style={styles.input}
            />

            <button
                type="submit"
                style={styles.addBtn}
            >
                Add Task
            </button>

        </form>

    )

}