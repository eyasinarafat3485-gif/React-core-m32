import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'
import Users from './Users';
import { Suspense } from 'react';
import Friends from './Friends'
import Posts from './Posts';
import Todos from './Todos';

// const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
//   .then(res => res.json())

 const fetchFriends= async()=>{
  const res= await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
 }

// const fetchPosts= async()=>{
//   const res= await fetch('https://jsonplaceholder.typicode.com/posts');
//   return res.json();
// }

// const fetchTodos=async()=>{
//   const res= await fetch('https://jsonplaceholder.typicode.com/todos');
//   return res.json();
// }
function App() {
  const friendsPromise=fetchFriends();
  // const postsPromise= fetchPosts();
  // const todosPromise= fetchTodos();

  function handleClick() {
    alert('I am clicked.')
  }
  const handleClick3 = () => {
    alert('I am clicked 3')
  }
  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum)
  }

  const handleAdded = (nums) => {
    const newNums = nums * 11;
    alert(newNums)
  }

  return (
    <>
      <h3>Vite </h3>
      {/* <Suspense fallback={<h4>Todos now cooking....</h4>}>
      <Todos todosPromise={todosPromise}></Todos>
      </Suspense> */}

      {/* <Suspense fallback={<h4>Posts are comming.......</h4>}>
      <Posts postsPromise={postsPromise}></Posts>
      </Suspense> */}

      {/* <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUsers ={fetchUsers}></Users>
      </Suspense> */}

      <Suspense fallback={<h3>Friends for ever we are comming...</h3>}>
      <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>


      <Counter></Counter>
      <Batsman></Batsman>
      {/* <button onclick="handleClick()">Click Me</button> */}
      {/* (1) */}
      <button onClick={handleClick}>Click Me</button>

      {/* (2) */}
      <button onClick={function handleClick() {
        alert('clicked 2')
      }}>Click Me2</button>

      {/* (3) */}
      <button onClick={handleClick3}>Click Me 3</button>

      {/* (4) */}
      <button onClick={() => alert('click 4')}>Click Me 4</button>

      {/* (5) */}
      <button onClick={() => handleAdd5(11)}>Click me for more 5</button>

      {/* more try multiply-- */}
      <button onClick={() => handleAdded(5)}>Click for total amount</button>


    </>
  )
}

export default App
