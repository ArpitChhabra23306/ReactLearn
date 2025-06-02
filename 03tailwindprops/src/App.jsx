import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

function App() {  

  return (
    <>
      <h1 className='bg-green-500 text-blue-800 p-5 rounded-xl'>tailwind test</h1>

      <Card username="chaiaurcode" btnText="click me"/>
      <Card /> //same car but different data , that is done by props

    </>
  )
}

export default App
