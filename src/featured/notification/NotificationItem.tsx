import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  FaHeart,
  FaRegComment,
  FaRetweet,
  FaUserPlus,
  FaCheck,
} from "react-icons/fa";
import type { NotificationItemType } from "./interface/notificationInterface";
import { markReadFn } from "./api/notificationApi";


function timeAgo(iso: string) {
  const m = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return "now";
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `${mo}mo`;
  return `${Math.floor(mo / 12)}y`;
}

function actionText(type: string) {
  switch (type) {
    case "like":
      return "liked your post";
    case "comment":
      return "commented on your post";
    case "share":
      return "shared your post";
    case "follow":
      return "started following you";
    default:
      return "sent you a notification";
  }
}

function TypeIcon({ type }: { type: string }) {
  if (type === "like") return <FaHeart className="text-red-400" />;
  if (type === "comment") return <FaRegComment className="text-blue-400" />;
  if (type === "share") return <FaRetweet className="text-green-500" />;
  return <FaUserPlus className="text-purple-500" />;
}

export default function NotificationCard({
  notification,
}: {
  notification: NotificationItemType;
}) {
  const queryClient = useQueryClient();

  const { mutate: markRead, isPending } = useMutation({
    mutationFn: () => markReadFn(notification._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["unreadCount"] });
    },
  });

  const preview = notification.entity?.content ?? notification.entity?.body;

  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border p-4 transition ${
        notification.isRead
          ? "border-gray-200 bg-white"
          : "border-blue-200 bg-blue-50"
      }`}
    >
      <img
        src={notification.actor?.photo}
        alt={notification.actor?.name}
        className="h-10 w-10 shrink-0 rounded-full object-cover"
      />

      <div className="min-w-0 flex-1">
        <p className="text-sm text-slate-800">
          <span className="font-semibold">{notification.actor?.name}</span>{" "}
          {actionText(notification.type)}
        </p>

        {preview && (
          <p className="mt-1 truncate text-sm text-gray-500">{preview}</p>
        )}

        <div className="mt-2 flex items-center gap-3 text-[11px] text-gray-400">
          <span className="flex items-center gap-1">
            <TypeIcon type={notification.type} />
          </span>

          {!notification.isRead && (
            <button
              type="button"
              onClick={() => markRead()}
              disabled={isPending}
              className="flex items-center gap-1 rounded-full bg-white px-2 py-1 font-medium text-blue-600 shadow-sm hover:bg-blue-100 disabled:opacity-50"
            >
              <FaCheck className="text-[9px]" /> Mark as read
            </button>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 text-[11px] text-gray-400">
        <span>{timeAgo(notification.createdAt)}</span>
        {!notification.isRead && (
          <span className="h-2 w-2 rounded-full bg-blue-600" />
        )}
      </div>
    </div>
  );
}