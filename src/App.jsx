import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>My Todo app</h1>
    <p> created with react</p>
    <Myc/>
    </>
  )
}
  const Myc= () => {
    return<h1> 
      Hello world
    </h1>
  }

export default App
