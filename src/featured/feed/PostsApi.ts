
import axios from "axios";

export async function getPostFn(postId: string) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Login First");

  const headers = { Authorization: `Bearer ${token}` };

  try {
    const { data } = await axios.get(
      `https://route-posts.routemisr.com/posts/${postId}`,
      { headers }
    );
    return data;
  } catch {
    const { data } = await axios.get(
      "https://route-posts.routemisr.com/posts?limit=50",
      { headers }
    );
    const list = data?.data?.posts ?? data?.data ?? [];
    const found = list.find((p: any) => p._id === postId);
    if (!found) throw new Error("Post not found");
    return { success: true, message: "success", data: found, meta: {} };
  }
}


export async function likePostFn(postId: string) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Login First");

  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/like`,
    null,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return data;
}

export async function updatePostFn(postId: string, formData: FormData) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Login First");

  const { data } = await axios.put(
    `https://route-posts.routemisr.com/posts/${postId}`,
    formData,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return data;
}

export async function deletePostFn(postId: string) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Login First");

  const { data } = await axios.delete(
    `https://route-posts.routemisr.com/posts/${postId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return data;
}
export function getCurrentUserId(): string | null {
  const token = localStorage.getItem("userToken");
  if (!token) return null;
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    const id = payload.user ?? payload.userId ?? payload.id ?? payload._id;
    return typeof id === "string" ? id : (id?._id ?? null);
  } catch {
    return null;
  }
}