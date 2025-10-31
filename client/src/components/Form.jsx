import React, { useState } from 'react'
import { QueryClient, useMutation, useQueryClient } from '@tanstack/react-query';

const Form = () => {
  const createTodo = (text)=>{
    return fetch('http://localhost:8000/todo/create',{
      method : 'POST',
      headers : {
        'Content-Type' : 'application/json'
      },
      body : JSON.stringify({title :text})
    })
  }
  
  const   [text ,setText] = useState();
  const    queryClient = useQueryClient();
  const todoMutation = useMutation({
    mutationFn: createTodo, 
    onSuccess : ()=>{
      console.log("Todo Created Successfully");
      queryClient.invalidateQueries({queryKey : ['todo']});

      
    },
    onError : (error)=>{
      console.log("Error Creating Todo", error);
    }
  });
  return (
    <div>
        <input onChange={(e)=>setText(e.target.value)} value={text} type="text" />
       <input onClick={(e)=> todoMutation.mutate(text)} type="submit" value="Submit" />
       
       </div>
  )
}

export default Form