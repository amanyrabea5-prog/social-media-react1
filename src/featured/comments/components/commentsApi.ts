
import axios from "axios";
import type { CommentInterface } from "./interfaces/interfacComment";

export async function getCommentFn(Id:string):Promise<CommentInterface> {
     const token = localStorage.getItem('userToken')
     if(!token)
        throw new Error('Login First')
    const{data} =await axios.get(`https://route-posts.routemisr.com/posts/${Id}/comments?page=1&limit=10`,{
     headers:{
         AUTHORIZATION:`Bearer ${token}`    

     }
    }
   
    )
    return data
}