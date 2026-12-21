import axios from "axios";
import type {
  NotificationsRes,
  UnreadCountRes,
} from "../interface/notificationInterface";

const baseUrl = "https://route-posts.routemisr.com";

function authHeaders() {
  const token = localStorage.getItem("userToken");
  if (!token) throw new Error("Login First");
  return { Authorization: `Bearer ${token}` };
}

export async function getNotificationsFn(
  unread = false,
  page = 1,
  limit = 10
): Promise<NotificationsRes> {
  const { data } = await axios.get(
    `${baseUrl}/notifications?unread=${unread}&page=${page}&limit=${limit}`,
    { headers: authHeaders() }
  );

  return data;
}

export async function getUnreadCountFn(): Promise<UnreadCountRes> {
  const { data } = await axios.get(`${baseUrl}/notifications/unread-count`, {
    headers: authHeaders(),
  });

  return data;
}

export async function markReadFn(notificationId: string) {
  const { data } = await axios.patch(
    `${baseUrl}/notifications/${notificationId}/read`,
    null,
    { headers: authHeaders() }
  );

  return data;
}

export async function markAllReadFn() {
  const { data } = await axios.patch(
    `${baseUrl}/notifications/read-all`,
    null,
    { headers: authHeaders() }
  );

  return data;
}