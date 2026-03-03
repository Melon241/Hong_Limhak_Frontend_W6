import { useState } from 'react'
import './App.css'

const TaskForm = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    // Task: Call onAdd with an object { id: Date.now(), text: inputValue }
    // Task: Clear the input after adding 
   // Task: Save the list to the localstorage
   onAdd({id: Date.now(), text: inputValue})
   setInputValue("")
  }

  return (
    <div>
      <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder='Enter your value'/>
      <button onClick={handleSubmit}>Add item</button>
    </div>
  )
};


function App() {
  const [tasks, setTasks] = useState(() => {
    const data = localStorage.getItem("item_data");
    return data ? JSON.parse(data) : [];
  })

  function handleadd(task){
    const newList = [task,...tasks]
    setTasks(newList)
    localStorage.setItem("item_data", JSON.stringify(newList))
  }
  
  return (
    <div>
      <TaskForm onAdd={handleadd}/>
      {tasks.map((t) => 
        <div key={t.id}>{t.text}</div>
      )}
    </div>
  )
}

export default App
