import React ,{useState} from "react";
import { useGetTodosQuery } from "../redux/apiSlice";
import Pagination from "../components/pagination";

const TodosPage=React.memo(()=>{
    const {data:todos=[],isLoading,error}=useGetTodosQuery();
    const [page,setPage]=useState(1);
    const itemsPerPage=10;

    if (isLoading) return <p>Loading Todos.....</p>
    if (error) return <p>Failed in fetch Todos....</p>

    const start=(page-1)*itemsPerPage;
    const paginatedTodos=todos.slice(start,start+itemsPerPage);

    return (
    <div className="todos-container">
      <h2>Todos</h2>
      <ul className="todos-list">
        {paginatedTodos.map(todo => (
          <li key={todo.id} className="todo-card">
            <input type="checkbox" checked={todo.completed} readOnly />
            <span>{todo.title}</span>
          </li>
        ))}
      </ul>
      <Pagination
        currentPage={page}
        totalItems={todos.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setPage}
      />
    </div>
  );
})

export default TodosPage;