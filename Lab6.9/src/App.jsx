import { useState } from 'react'
import './App.css'
function App() {
  const [items, setItems] = useState(() => {
  const stored = localStorage.getItem("my_items");
  return stored ? JSON.parse(stored) : [];
  });
  const deleteItem = (id) => {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    localStorage.setItem("my_items", JSON.stringify(updated));
  };
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.text}
          <button onClick={() => deleteItem(item.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );}
export default App
