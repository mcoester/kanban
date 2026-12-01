import styles from './TaskContainer.module.css';
import type { ReactNode } from 'react';

interface props{
    children?: ReactNode
}

export default function TaskContainer({ children }: props){
    return (
        <>
            <div id={styles.taskContainer} >{ children }</div>
        </>
    )
}