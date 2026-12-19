
import axios from "axios";

export async function createCommentFn(Id:string,formData:FormData) {
     const token = localStorage.getItem('userToken')
     if(!token)
        throw new Error('Login First')
    const{data} =await axios.post(`https://route-posts.routemisr.com/posts/${Id}/comments`,formData,{
     headers:{
         AUTHORIZATION:`Bearer ${token}`    

     }
    }
   
    )
    return data
}
export async function updateCommentFn(
  postId: string,
  commentId: string,
  formData: FormData
) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Login First");

  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    formData,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return data;
}

export async function deleteCommentFn(postId: string, commentId: string) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Login First");

  const { data } = await axios.delete(
    `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return data;
}
