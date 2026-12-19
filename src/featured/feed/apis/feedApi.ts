import axios from "axios";
import type { FeedResponse } from "../types/feed.types";

export async function getFeed():Promise<FeedResponse> {
 const token = localStorage.getItem('userToken')
   if(!token)
        throw new Error('Login First')
 const{data} = await axios.get('https://route-posts.routemisr.com/posts',{
   headers:{
    AUTHORIZATION:`Bearer ${token}`        
    }
 })  
 return data
}