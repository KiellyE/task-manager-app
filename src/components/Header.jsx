import { styles } from "../App"

export default function Header({ totalTasks }) {

    return (
        <header style={styles.header}>
            <h1 style={styles.title}>
                Task Manager ({totalTasks})
            </h1>

            <p style={styles.subtitle}>
                Organize your daily tasks efficiently.
            </p>
        </header>
    )

}