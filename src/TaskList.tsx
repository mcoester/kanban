import styles from './TaskList.module.css';
import type { TaskList, Task } from './App.tsx';
import type { ChangeEvent, Dispatch, SetStateAction } from 'react';
import TaskContainer from './TaskContainer.tsx';
import AddTask from './AddTask.tsx';


interface props{
    firstList: TaskList,
    setFirstList: Dispatch<SetStateAction<TaskList>>
}


export default function TaskList({ firstList, setFirstList }: props){

    function changeListener(e: React.ChangeEvent<HTMLInputElement>){
        setFirstList((prev: TaskList) =>{
            const formerList = {...prev};
            formerList.title = e.target.value;
            return formerList;
        })
    }

    return (
        <div id={styles.taskList}>
            <input id={styles.input} type='text' value={firstList.title} onChange={(e) =>{changeListener(e)}} placeholder='title' />
            {/* Tasks rendern */}
            <TaskContainer>
                <AddTask />
            </TaskContainer>
        </div>
    )
}