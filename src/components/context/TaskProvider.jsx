import { createContext, useState } from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }){

    const [tasks, setTasks] = useState([])

    const addTasks = (description) => {
        setTasks(oldState => {
            return [
                ...oldState,
                {
                    description,
                    id: oldState.length + 1
                }
            ]
        })
    }

    const toogleTaskCompleted = (id) => {
        setTasks(oldState => 
            oldState.map(t => {
               if (t.id === id){
                    t.completed = !t.completed;
               }
               return
            })
        )
    }

    const deleteTask = (id) => {
        setTasks(oldState => 
            oldState.filter(
                t => t.id !== id))
    }


    return(
        <TaskContext.Provider value={{ 
            tasks,
            addTasks,
            toogleTaskCompleted,
            deleteTask
        }}>
            { children }
        </TaskContext.Provider>
    )
}