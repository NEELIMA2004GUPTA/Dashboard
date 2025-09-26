import {createApi,fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export const apiSlice=createApi({
    reducerPath:'api',
    baseQuery:fetchBaseQuery({baseUrl:'https://jsonplaceholder.typicode.com/'}),
    tagTypes:['Posts','Users','Todos'],
    endpoints:(builder)=>({
        getPosts:builder.query({
            query:()=>"posts",
            providesTags:["Posts"],
        }),
        getUsers:builder.query({
            query:()=>"users",
            providesTags:["Users"],
        }),
        getTodos:builder.query({
            query:()=>'todos',
            providesTags:['Todos'],
        })
    })
})

export const {useGetPostsQuery, useGetUsersQuery,useGetTodosQuery}=apiSlice