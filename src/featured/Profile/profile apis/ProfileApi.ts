import axios from "axios";
import type { ProfileRes } from "../interface/profileInterface";


export async function getProfile():Promise<ProfileRes> {
    const token = localStorage.getItem('userToken')
    const {data} =await axios.get('https://route-posts.routemisr.com/users/profile-data',{headers:{
        'Authorization':`Bearer ${token}`
    }})

    return data
}
export async function getMyPostsFn() {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Login First");

  const { data } = await axios.get(
    "https://route-posts.routemisr.com/posts/feed?only=me&page=1&limit=10",
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return data;
}
