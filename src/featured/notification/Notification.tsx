import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FaCheck } from "react-icons/fa";
import Loading from "../../components/Loading";
;
import {
  getNotificationsFn,
  getUnreadCountFn,
  markAllReadFn,
} from "./api/notificationApi";
import NotificationCard from "./NotificationItem";

export default function Notification() {
  const [tab, setTab] = useState<"all" | "unread">("all");
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["notifications", tab],
    queryFn: () => getNotificationsFn(tab === "unread", 1, 10),
  });

  const { data: countData } = useQuery({
    queryKey: ["unreadCount"],
    queryFn: getUnreadCountFn,
  });

  const { mutate: markAll, isPending } = useMutation({
    mutationFn: markAllReadFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["unreadCount"] });
    },
  });

  const notifications = data?.data?.notifications ?? [];
  const unreadCount = countData?.data?.count ?? 0;

  return (
    <div className="mx-auto max-w-[900px] px-4 py-6">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Notifications</h1>
            <p className="mt-1 text-sm text-gray-500">
              Realtime updates for likes, comments, shares, and follows.
            </p>
          </div>

          <button
            type="button"
            onClick={() => markAll()}
            disabled={isPending || unreadCount === 0}
            className="flex shrink-0 items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <FaCheck className="text-xs" /> Mark all as read
          </button>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("all")}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              tab === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            All
          </button>

          <button
            type="button"
            onClick={() => setTab("unread")}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
              tab === "unread"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Unread
            {unreadCount > 0 && (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] ${
                  tab === "unread"
                    ? "bg-white text-blue-600"
                    : "bg-blue-600 text-white"
                }`}
              >
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {isLoading && <Loading />}

          {!isLoading && !notifications.length && (
            <p className="py-10 text-center text-sm text-gray-400">
              {tab === "unread"
                ? "No unread notifications."
                : "You have no notifications yet."}
            </p>
          )}

          {notifications.map((n: any) => (
            <NotificationCard key={n._id} notification={n} />
          ))}
        </div>
      </div>
    </div>
  );
}