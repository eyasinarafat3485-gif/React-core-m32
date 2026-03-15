export default function Todo({todo}){
    return(
        <div className="card">
            <p>{todo.id}</p>
            <h3>{todo.title}</h3>
            
        </div>
    )
}