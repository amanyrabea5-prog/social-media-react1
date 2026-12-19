import { useState } from "react";
import {
  FaGlobeAmericas,
  FaImage,
  FaRegSmile,
  FaPaperPlane,
  FaChevronDown,
  FaTimes,
} from "react-icons/fa";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPostFn } from "../apis/create-postApi";

type Props = {
  user?: { name?: string; photo?: string };
  onCreated?: () => void;
};

export default function CreatePost({ user, onCreated }: Props) {
  const [body, setBody] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [privacy, setPrivacy] = useState("public");

  const query =useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationFn: createPostFn,
    onSuccess: () => {
      toast.success("post created successfully");
      clearAll();
      onCreated?.();
      query.invalidateQueries({queryKey:['feed']})
    },
    onError: (err:any) => toast.error(err?.response?.data?.message||'some thing wrong'),
  });
  function removeImage() {
  if (imagePreview) URL.revokeObjectURL(imagePreview);
  setImage(null);
  setImagePreview(null);
}

  function getImage(e: React.ChangeEvent<HTMLInputElement>) {
    const imgFile = e.target.files?.[0];
    if (!imgFile) return;

    if (imagePreview) URL.revokeObjectURL(imagePreview);

    setImage(imgFile);
    setImagePreview(URL.createObjectURL(imgFile));
    e.target.value = "";
  }

  function clearAll() {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setBody("");
    setImage(null);
    setImagePreview(null);
    setPrivacy("public");
  }

  function addPost() {
    const formData = new FormData();
    formData.append("body", body);
    if (image) formData.append("image", image);
    mutate(formData);
  } 
  return (
    <div className="mb-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        {user?.photo ? (
          <img
            src={user.photo}
            alt={user.name}
            className="h-12 w-12 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
            {user?.name?.charAt(0) ?? "?"}
          </div>
        )}

        <div className="flex-1">
          <p className="font-semibold text-slate-900">{user?.name}</p>

          <div className="relative mt-1 inline-flex items-center">
            <FaGlobeAmericas className="pointer-events-none absolute left-2 text-xs text-gray-500" />
            <select
              value={privacy}
              onChange={(e) => setPrivacy(e.target.value)}
              className="appearance-none rounded-full bg-gray-100 py-1 pl-7 pr-7 text-xs font-semibold text-gray-700"
            >
              <option value="public">Public</option>
              <option value="private">Only me</option>
            </select>
            <FaChevronDown className="pointer-events-none absolute right-2 text-[10px] text-gray-500" />
          </div>
        </div>
      </div>

      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
        placeholder={`What's on your mind, ${user?.name ?? ""}?`}
        className="mt-3 w-full resize-none rounded-xl border border-gray-200 p-3 text-slate-800 outline-none focus:border-blue-500"
      />

       {imagePreview && (
  <div className="relative mt-3 ">
    <img
      src={imagePreview}
      alt=""
      className="max-h-64 rounded-xl w-full mx-auto"
    />
    <button
      type="button"
      onClick={removeImage}
      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
    >
      <FaTimes />
    </button>
  </div>
)}

      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <label className="flex cursor-pointer items-center gap-2">
            <FaImage className="text-green-600" />
            Photo/video
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={getImage}
            />
          </label>

          <button type="button" className="flex items-center gap-2">
            <FaRegSmile className="text-yellow-500" />
            Feeling/activity
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clearAll}
            className="flex h-9 items-center gap-1 rounded-lg border border-gray-200 px-3 text-sm text-gray-500 transition hover:bg-gray-50 hover:text-red-500"
          >
            <FaTimes /> cancel
          </button>

          <button
            type="button"
            onClick={addPost}
            disabled={isPending || !body.trim()}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition disabled:opacity-50"
          >
            {isPending ? "Posting..." : "Post"}
            <FaPaperPlane />
          </button>
        </div>
      </div>
    </div>
  );
}