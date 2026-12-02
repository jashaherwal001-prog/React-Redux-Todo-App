import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { MdDeleteForever } from 'react-icons/md';
import { addTask,deleteTask } from './Store';
function Todo() {
    const [task,setTask]=useState("")
    const  tasks=useSelector(state=>state.task)
    console.log(tasks);

    const dispatch=useDispatch();
   const handleformSubmit=(e)=>{
    e.preventDefault();
     dispatch(addTask(task));
     return setTask("");
    }
    const handleTaskDelete=(id)=>{
        return dispatch(deleteTask(id));
    }
  return (
    <div>
        <div className="todo">
            <div className="todo_box">
                <form onSubmit={handleformSubmit}>
                <input type="text"
                placeholder='enter your task'
                value={task}
                onChange={(e)=>setTask(e.target.value)}
                />
                <button type='submit'>Add Task</button>
                </form>
            </div>
            <ul>
            {
                tasks.map((currentEle,index)=>{
                    return(
                    <li key={currentEle.id}>
                    <p>
                    {index}:{currentEle}
                    </p>
                    <div>
                        <MdDeleteForever size={20} 
                        onClick={()=>handleTaskDelete(index)}/>
                    </div>
                    </li>
                      
                    )
                })
            }

            </ul>
        </div>
    </div>
  )
}

export default Todo
