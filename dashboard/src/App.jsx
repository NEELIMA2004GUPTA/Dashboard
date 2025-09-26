import React ,{Suspense,lazy} from "react";
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";

const PostsPage=lazy(()=>import("./pages/PostsPage"));
const UsersPage=lazy(()=>import("./pages/UsersPage"));
const TodosPage=lazy(()=>import("./pages/TodosPage"));

function App(){
  return(
    <BrowserRouter>
      <nav>
        <h1>Dashboard</h1>
        <div className="links">
          <Link to="/">Posts</Link>
          <Link to="/users">Users</Link>
          <Link to="/todos">Todos</Link>
        </div>
      </nav>
      <Suspense fallback={<p>Loading......</p>}>
        <Routes>
          <Route path="/" element={<PostsPage/>}></Route>
          <Route path="/users" element={<UsersPage/>}></Route>
          <Route path="/todos" element={<TodosPage/>}></Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App;