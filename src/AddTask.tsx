import styles from './AddTask.module.css';

export default function AddTask(){
    return (
        <div id={styles.container} >
            <input type='text' placeholder='New task...' id={styles.taskInput} />
            <button id={styles.button} >Add</button>
        </div>
    )
}