import axios from "axios";

export async function changePasswordFn(values: {
  password: string;
  newPassword: string;
}) {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Login First");

  const { data } = await axios.patch(
    "https://route-posts.routemisr.com/users/change-password",
    values,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return data;
}
