import { useState } from 'react';
import './App.css'

function App() {

  let [counter,setCounter]  = useState(15) //[vairable, fucntion to set variable] = (default value) //hooks are used to propagate changes in frontend in react

  //let counter = 5

  const addValue = () => {
    //counter = counter + 1;
    setCounter(counter+ 1);
    setCounter(counter+ 1);
    setCounter(counter+ 1); //their will be +1 only , no +3,  becaues fiber sends commands in batches , so will consider all these like repeated same commaands , to actually do this apply this syntex ->
    setCounter(prevCounter => prevCounter + 1);

    console.log("value added",Math.random());
  }

  const removeValue = () => {
    counter = counter - 1;
    setCounter(counter);
    console.log("value subtracted",Math.random());
  }

  return (
    <>
      <h1>chai aur react</h1>
      <h2>counter value: {counter}</h2>

      <button onClick={addValue}>add value</button>
      <br />
      <button onClick={removeValue}>remove value</button>
    </>
  )
}

export default App
