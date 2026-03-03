import { useState } from 'react'
import './App.css'

function App() {
  const [items, setItems] = useState([]); // Toggle between [] and ["Task"] to test

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold">Inbox</h1>
      {items.length === 0 ? <p>No messages found</p> : items.map((item, index) => <p key={index}>{item}</p>)}

    </div>
  );
}


export default App
