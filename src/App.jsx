
import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'

function App() {

  function handleClick(){
    alert ('I am clicked.')
  }
  const handleClick3=()=>{
    alert('I am clicked 3')
  }
  const handleAdd5=(num)=>{
    const newNum= num+ 5;
    alert(newNum)
  }

  const handleAdded=(nums)=>{
    const newNums= nums *11;
    alert(newNums)
  }

  return (
    <>
    <h3>Vite </h3>
    <Counter></Counter>
    <Batsman></Batsman>
    {/* <button onclick="handleClick()">Click Me</button> */}
    {/* (1) */}
    <button onClick={handleClick}>Click Me</button>

    {/* (2) */}
    <button onClick={function handleClick(){
      alert('clicked 2')
    }}>Click Me2</button>

    {/* (3) */}
    <button onClick={handleClick3}>Click Me 3</button>

    {/* (4) */}
    <button onClick={()=>alert ('click 4')}>Click Me 4</button>

    {/* (5) */}
    <button onClick={()=>handleAdd5 (11)}>Click me for more 5</button>
    
    {/* more try multiply-- */}
    <button onClick={()=>handleAdded(5)}>Click for total amount</button>

      
    </>
  )
}

export default App
