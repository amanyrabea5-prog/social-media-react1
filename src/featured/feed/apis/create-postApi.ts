import axios from "axios";

export async function createPostFn(formData:FormData) {
     const token = localStorage.getItem('userToken')
     if(!token)
        throw new Error('Login First')
    const{data} =await axios.post('https://route-posts.routemisr.com/posts',formData,{
     headers:{
         AUTHORIZATION:`Bearer ${token}`    

     }
    }
   
    )
    return data
}