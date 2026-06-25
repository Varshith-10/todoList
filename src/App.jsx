import { useState } from 'react'
import './App.css'

const App = () =>{
  const todoList=[
    {
      id: 1,
      name: "task-1"
    },
  ]
  const [todos, updateTodo] = useState(todoList);
  const [todo, setTodo] = useState("");
 
  const addTodo = (e)=>{
    e.preventDefault();
    if(!todo.trim()) return;
    const newTodo = {
      id: Date.now(),
      name: todo,
    };
     
    updateTodo([...todos, newTodo]);
    setTodo("")
  }

  const deleteTodo = (id)=>{
    const deletedTodoList = todos.filter((eachTodo)=>
      eachTodo.id !== id
    )
    updateTodo(deletedTodoList);
  }

  return(
  <div>
   <form onSubmit={addTodo}>
      <input placeholder='add task' value={todo} onChange={(e)=> setTodo(e.target.value)}/>
      <button type="submit">submit</button>
    </form>
    <ol>
      {todos.map((eachTodo)=>(
        <li key={eachTodo.id}>
          <p>{eachTodo.name}</p>
          <button onClick={()=>deleteTodo(eachTodo.id)}>Delete</button>
        </li>
      ))}
    </ol>
  </div>
  )
}

export default App 