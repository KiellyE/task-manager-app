import { styles } from "../App"

export default function TaskStats({

    total,
    completed,
    pending

}) {

    return (

        <div style={styles.stats}>

            <div>
                <strong>Total</strong>
                <p>{total}</p>
            </div>

            <div>
                <strong>Completed</strong>
                <p>{completed}</p>
            </div>

            <div>
                <strong>Pending</strong>
                <p>{pending}</p>
            </div>

        </div>

    )

}