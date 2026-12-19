import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { FaRegHeart, FaEllipsisH } from "react-icons/fa";
import type { CommentInter } from "./interfaces/interfacComment";
import { deleteCommentFn, updateCommentFn } from "./CreateCommentApi";


function getCurrentUserId(): string | null {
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

export default function CommentItem({
  comment,
  postId,
}: {
  comment: CommentInter;
  postId: string;
}) {
  const [editing, setEditing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [text, setText] = useState(comment.content);
  const queryClient = useQueryClient();

  const isMine = comment.commentCreator._id === getCurrentUserId();

  const { mutate: update, isPending: isUpdating } = useMutation({
    mutationFn: (formData: FormData) =>
      updateCommentFn(postId, comment._id, formData),
    onSuccess: () => {
      setEditing(false);
      queryClient.invalidateQueries({ queryKey: ["comments"] });
      toast.success("Comment updated");
    },
    onError: () => toast.error("Couldn't update the comment"),
  });

  const { mutate: remove, isPending: isDeleting } = useMutation({
    mutationFn: () => deleteCommentFn(postId, comment._id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
      toast.success("Comment deleted");
    },
    onError: () => toast.error("Couldn't delete the comment"),
  });

  function save() {
    if (!text.trim()) return;
    const formData = new FormData();
    formData.append("content", text);
    update(formData);
  }return (
    <div className="flex items-start gap-2">
      {comment.commentCreator.photo ? (
        <img
          src={comment.commentCreator.photo}
          alt={comment.commentCreator.name}
          className="h-8 w-8 shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
          {comment.commentCreator.name?.charAt(0)}
        </div>
      )}

      <div className="min-w-0 flex-1 rounded-2xl bg-gray-50 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <p className="text-sm font-semibold text-slate-800">
            {comment.commentCreator.name}
          </p>
          <span className="text-[11px] text-gray-400">
            @{comment.commentCreator.username}
          </span>

          {isMine && !editing && (
            <div className="relative ml-auto">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="flex h-6 w-6 items-center justify-center rounded-full text-gray-400 hover:bg-gray-200"
              >
                <FaEllipsisH className="text-[11px]" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-7 z-10 w-28 overflow-hidden rounded-xl border border-gray-200 bg-white text-xs shadow-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setText(comment.content);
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
                      if (window.confirm("Delete this comment?")) remove();
                    }}
                    disabled={isDeleting}
                    className="block w-full px-3 py-2 text-left text-red-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {editing ? (
          <div className="mt-1">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={2}
              className="w-full resize-none rounded-lg border border-gray-200 bg-white p-2 text-sm outline-none focus:border-blue-500"
            />
            <div className="mt-1 flex items-center gap-2 text-[11px]">
              <button
                type="button"
                onClick={save}
                disabled={isUpdating || !text.trim()}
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
          comment.content && (
            <p className="mt-0.5 text-sm text-slate-700">{comment.content}</p>
          )
        )}

        <div className="mt-1 flex items-center gap-3 text-[11px] text-gray-400">
          <span>{comment.repliesCount} replies</span>
          <span className="flex items-center gap-1">
            <FaRegHeart /> {comment.likes?.length ?? 0}
          </span>
        </div>
      </div>
    </div>
  );
}