import { useState } from "react"

export default function Tdo(){
    let [todos, setTodos] = useState(["simple"]);
    let [task, setTask]= useState("");
    let add=()=>{
        setTodos([...todos, task])
    }
    let upd=(event)=>{
setTask(event.target.value)
    }
    return(
        <div>
            <input type="text" placeholder="enter task name" value={task} onChange={upd}/>
            <br /><br />
            <button onClick={add}> add task</button>
            <hr />
            <h3>task</h3>
            <ul>
{
    todos.map((todo)=>{
      return  <li>{todo}</li>
    })
}
            </ul>
        </div>
    )
}