import AllCards from './component/AllCards/AllCards';
import HeaderCard from './component/HeaderCard/HeaderCard';
import './app.css'
import { useState } from 'react';
function App() {
  const [select , setSelect] = useState('Daily')
  return (
  <div className="container">
    <HeaderCard setSelect={setSelect} select={select}/>
    <AllCards select={select}/>
  </div>
  )
}

export default App
