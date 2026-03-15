import { use } from "react";
import Todo from "./Todo";

export default function Todos({todosPromise}){
    const todos= use(todosPromise);
    console.log(todos)
    return(
        <div>
            <h2>Todos are here: {todos.length}</h2>
            {
                todos.map(todo=> <Todo todo={todo}></Todo>)
            }
        </div>
    )
}