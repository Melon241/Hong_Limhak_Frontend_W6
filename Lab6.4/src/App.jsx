import { useState } from 'react'
import './App.css'

const SmartImage = ({ src }) => {
  // Task: If src is null/empty, show a gray placeholder div with "No Image".
  // If src exists, render the <img> with Tailwind 'object-cover'.
  return <div className="w-full h-50 bg-gray-200">
    {src ? <img src={src} alt="Smart" className="w-full h-full object-cover"/> : <p className="text-gray-500 text-center pt-16">No Image</p>}
  </div>
};


function App() {
  const [ImageSrc, setImageSrc] = useState('');

  return (
    <div className='app'>
      <div>
        <h1>Image generator</h1>
        <input type="text" value={ImageSrc} onChange={(e) => setImageSrc(e.target.value)} className="border p-2 rounded w-full mt-2"/>
      </div>
      <SmartImage src={ImageSrc}/>
    </div>
  );
}

export default App
