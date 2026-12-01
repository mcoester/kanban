import { useState } from 'react'
import styles from './App.module.css';
import TaskList from './TaskList.tsx';

export interface TaskList{
  title: string,
  listId: number,
  tasks: Task[]
}

export interface Task{
  name: string,
  taskId: number,
  listId: number
}

const startingList: TaskList = {
  title: '',
  listId: 1,
  tasks: []
}
function App() {

  const [firstList, setFirstList] = useState<TaskList>(startingList)

  return (
    <>
      <main className={styles.main} >
        <button id={styles.button}>+ Neue Spalte</button>
        <TaskList firstList={firstList} setFirstList={setFirstList} />
      </main>
    </>
  )
}

export default App
