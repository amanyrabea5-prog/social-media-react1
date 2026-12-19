import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import CreateComments from "../comments/components/CreateComments";

import { getCommentFn } from "../comments/components/commentsApi";


import type { Post } from "./types/feed.types";
import {
  FaGlobeAmericas,
  FaRegHeart,
  FaRegComment,
  FaRetweet,
  FaEllipsisH,
  FaExternalLinkAlt,
} from "react-icons/fa";
import CommentItem from "../comments/components/CommentItems";
import { deletePostFn, getCurrentUserId, likePostFn, updatePostFn } from "./PostsApi";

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

function Avatar({ user, size = 40 }: { user?: Post["user"]; size?: number }) {
  return user?.photo ? (
    <img
      src={user.photo}
      alt={user.name}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-full object-cover"
    />
  ) : (
    <div
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600"
    >
      {user?.name?.charAt(0) ?? "?"}
    </div>
  );
}

export default function FeedItem({ post }: { post: Post }) {
  const shared = post.isShare ? post.sharedPost : null;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const myId = getCurrentUserId();
  const isMine = post.user?._id === myId;
  const isLiked = (post.likes ?? []).some((l: any) =>
    typeof l === "string" ? l === myId : l?._id === myId
  );

  const [showAll, setShowAll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [body, setBody] = useState(post.body ?? "");

  const { data, isLoading } = useQuery({
    queryKey: ["comments", post._id],
    queryFn: () => getCommentFn(post._id),
    select: (res: any) => res?.data?.comments ?? [],
  }); const { mutate: toggleLike, isPending: isLiking } = useMutation({
    mutationFn: () => likePostFn(post._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["post", post._id] });
    },
    onError: () => toast.error("Couldn't update the like"),
  });

  const { mutate: updatePost, isPending: isUpdating } = useMutation({
    mutationFn: (formData: FormData) => updatePostFn(post._id, formData),
    onSuccess: () => {
      setEditing(false);
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      toast.success("Post updated");
    },
    onError: () => toast.error("Couldn't update the post"),
  });

  const { mutate: deletePost, isPending: isDeleting } = useMutation({
    mutationFn: () => deletePostFn(post._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      toast.success("Post deleted");
      navigate("/feed");
    },
    onError: () => toast.error("Couldn't delete the post"),
  });

  function savePost() {
    if (!body.trim()) return;
    const formData = new FormData();
    formData.append("body", body);
    updatePost(formData);
  }

  return (
    <article className="mb-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <header className="flex items-start gap-3">
        <Avatar user={post.user} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-slate-900">{post.user?.name}</p>
          <p className="flex items-center gap-1 text-xs text-gray-500">
            <span>@{post.user?.username}</span>
            <span>·</span>
            <span>{timeAgo(post.createdAt)}</span>
            <span>·</span>
            <FaGlobeAmericas className="text-[11px]" />
            <span className="capitalize">{post.privacy}</span>
          </p>
        </div>

        {isMine ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-full p-2 text-gray-400 hover:bg-gray-100"
            >
              <FaEllipsisH />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-9 z-10 w-32 overflow-hidden rounded-xl border border-gray-200 bg-white text-xs shadow-lg">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setBody(post.body ?? "");
                    setEditing(true);
                  }}
                  className="block w-full px-3 py-2 text-left text-slate-700 hover:bg-gray-50"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    if (window.confirm("Delete this post?")) deletePost();
                  }}
                  disabled={isDeleting}
                  className="block w-full px-3 py-2 text-left text-red-500 hover:bg-gray-50 disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ) : (
          <button className="rounded-full p-2 text-gray-400 hover:bg-gray-100">
            <FaEllipsisH />
          </button>
        )}
      </header>{editing ? (
        <div className="mt-3">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={3}
            className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
          />
          <div className="mt-1 flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={savePost}
              disabled={isUpdating || !body.trim()}
              className="rounded-full bg-blue-500 px-3 py-1 text-white disabled:opacity-50"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-full bg-gray-200 px-3 py-1 text-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        post.body && (
          <p className="mt-3 whitespace-pre-line text-slate-800">{post.body}</p>
        )
      )}

      {shared ? (
        <div className="mt-3 rounded-2xl border border-gray-200 p-3">
          <div className="flex items-center gap-3">
            <Avatar user={shared.user} size={32} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900">
                {shared.user?.name}
              </p>
              <p className="text-xs text-gray-500">@{shared.user?.username}</p>
            </div>
            <Link
              to={`/posts/${shared._id}`}
              className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
            >
              Original Post <FaExternalLinkAlt className="text-[10px]" />
            </Link>
          </div>
          {shared.body && (
            <p className="mt-2 whitespace-pre-line text-slate-800">
              {shared.body}
            </p>
          )}
          {shared.image && (
            <img
              src={shared.image}
              alt=""
              className="mt-2 w-full rounded-xl object-cover"
            />
          )}
        </div>
      ) : (
        post.image && (
          <img
            src={post.image}
            alt=""
            className="mt-3 w-full rounded-xl object-cover"
          />
        )
      )}<div className="mt-3 flex items-center justify-between text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] text-white ${isLiked ? "bg-blue-600" : "bg-gray-400"
              }`}
          >
            <FaRegHeart />
          </span>
          {post.likesCount} likes
        </span>
        <div className="flex items-center gap-3">
          <span>{post.sharesCount} shares</span>
          <span>{post.commentsCount} comments</span>
          <Link
            to={`/posts/${post._id}`}
            state={{ post }}
            className="font-semibold text-blue-600 hover:underline"
          >
            View details
          </Link>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2 text-sm text-gray-600">
        <button
          type="button"
          onClick={() => toggleLike()}
          disabled={isLiking}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 hover:bg-gray-50 disabled:opacity-50 ${isLiked ? "font-semibold text-blue-600" : ""
            }`}
        >
          <FaRegHeart /> Like
        </button>
        <button className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 hover:bg-gray-50">
          <FaRegComment /> Comment
        </button>
        <button className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2 hover:bg-gray-50">
          <FaRetweet /> Share
        </button>
      </div>

      <div className="mt-3 space-y-3 border-t border-gray-100 pt-3">
        {isLoading && (
          <p className="text-xs text-gray-400">Loading comments...</p>
        )}

        {!isLoading && !data?.length && (
          <p className="text-xs text-gray-400">No comments yet. Be the first.</p>
        )}

        {(showAll ? data : data?.slice(0, 3))?.map((comment: any) => (
          <CommentItem
            key={comment._id}
            comment={comment}
            postId={post._id}
          />
        ))}

        {(data?.length ?? 0) > 3 && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="text-xs font-medium text-blue-500 hover:underline"
          >
            {showAll ? "Show less" : `View all comments (${data.length})`}
          </button>
        )}
      </div>

      <CreateComments postId={post._id} />
    </article>
  );
}