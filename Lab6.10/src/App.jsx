import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(() => {
    const stored = localStorage.getItem("my_storage_key");
    return stored ? JSON.parse(stored) : [];
  });
  useEffect(() => {
    localStorage.setItem("my_storage_key", JSON.stringify(data));
  }, [data]);
  return (
    <ul>
      {data.map((item) => (<li key={item.id}>{item.text}</li>))}</ul>
  );
}

export default App
