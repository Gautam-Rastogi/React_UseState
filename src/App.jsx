import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Counter from './components/Counter'
import Loader from './components/Loader'
import Users from './components/Users'
import Alert from './components/Alert'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Counter /> */}
      {/* <Loader /> */}
      {/* <Users /> */}
      <Alert />
    </>
  )
}

export default App
