import { useState } from 'react'
import './App.css'

function App() {
  const [productName, setProductName] = useState("");
  const [tasks, setTasks] = useState(() => {
    // Task: Check localStorage for 'todo_data'.
    // Remember to use JSON.parse() safely! 
    const storedData = localStorage.getItem('todo_data');
    return storedData ? JSON.parse(storedData) : [];
  });

  function addProduct(name){
    setTasks([name, ...tasks]);
    localStorage.setItem("todo_data", JSON.stringify(tasks))
  }
  return (
    <div className='app'>
      <h1>Items List</h1>
      <input 
      type="text"
      placeholder='Enter your task'
      value={productName}
      onChange={(e) => setProductName(e.target.value)}
       />

       <button onClick={() => {
        addProduct(productName);
        setProductName("");
        }}>
          Add task
       </button>
       <div className='display'>
          {tasks.map((task, index) => // uh, hi
            <div key={index} className='itm'>
              {task}
            </div>
          )}
       </div>
    </div>
  )

  
}


export default App
