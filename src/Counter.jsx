import { useState } from "react"

export default function Counter(){
   const [count, setCount] =useState(0);


   const handleAdd=()=>{
    // console.log('add btn ');
    const newCount =count +1;
    setCount(newCount);
   }

    const countStyle={
        border:'3px solid red',
        padding:'30px 100px'
    }
    const btnStyle={
        border:'2px solid aqua',
        padding:'10px 30px'
    }
    return(
        <div style={countStyle}>
            <h2>Count: {count}</h2>
            <button onClick={handleAdd} style={btnStyle}>Add</button>
        </div>
    )
}