import { useState } from 'react'
import './App.css'

const AlertBox = ({ type, message }) => {
  // Task: Create a variable that switches Tailwind classes
  // if type is "error" (red), "success" (green), or "warning" (yellow).
  return <div className={`p-4 rounded-lg ${
    type === 'error' ? 'bg-red-700 text-white' :
    type === 'success' ? 'bg-green-700 text-white' :
    type === 'warning' ? 'bg-yellow-500 text-white' :
    'bg-gray-100 text-gray-700'
  }`}>{message}</div>;
};


function App() {
  const [AlertType, setAlertType] = useState('');

  return (
    <div className="App">
      <h1 className="text-2xl font-bold mb-4">Alert Box Example</h1>
      <div className="mb-4">
        <select className="border p-2 rounded w-full mt-2" value={AlertType} onChange={(e) => setAlertType(e.target.value)}>
          <option value="">Default</option>
          <option value="error">Error</option>
          <option value="success">Success</option>
          <option value="warning">Warning</option>
        </select>
      </div>
      <AlertBox type={AlertType} message={"This is a text."} />
    </div>
  );

}

export default App
