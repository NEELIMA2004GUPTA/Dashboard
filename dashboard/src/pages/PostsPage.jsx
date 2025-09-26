import React ,{useState,useMemo,useCallback} from "react";
import { useGetPostsQuery,useGetUsersQuery } from "../redux/apiSlice";
import Pagination from "../components/pagination";
import SearchBar from "../components/SearchBar";
import UserFilter from "../components/UserFilter";
import "../App.css";

const PostsPage = React.memo(()=>{
    const {data:posts=[]}=useGetPostsQuery();
    const {data:users=[]}=useGetUsersQuery();
    const [search,setSearch]=useState("");
    const [selectedUser,setSelectedUser]=useState("")
    const [page,setPage]=useState(1);
    const itemsPerPage=10;

    const filteredPosts=useMemo(()=>{
        return posts.filter(post=>{
            const matchesUser=selectedUser?post.userId===Number(selectedUser):true;
            const matchesSearches=post.title.toLowerCase().includes(search.toLowerCase());
            return matchesUser && matchesSearches;
        });
    },[posts,search,selectedUser]);

    const paginatedPosts=useMemo(()=>{
        const start =(page-1)*itemsPerPage;
        return filteredPosts.slice(start,start+itemsPerPage);
    },[filteredPosts,page]);

    const handleSearch=useCallback((value)=>{
        setSearch(value);
        setPage(1);
    },[]);

    const handleUserFilter=useCallback((value)=>{
        setSelectedUser(value);
        setPage(1);
    },[]);

    return (
        <div className="posts-container">
            <h2>Posts</h2>
            <div className="filters-container">
                <SearchBar onSearch={handleSearch} />
                <UserFilter users={users} onFilter={handleUserFilter} />
            </div>
            <ul>
                {paginatedPosts.map(post=>(
                    <li key={post.id}><strong>{post.title}</strong> - {post.body}</li>
                ))}
            </ul>
            <div className="pagination">
              <Pagination 
                  currentPage={page}
                  totalItems={filteredPosts.length}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setPage} 
              />
            </div>
        </div>
    )
})

export default PostsPage;
