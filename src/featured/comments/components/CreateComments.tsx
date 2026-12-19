import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { FaImage, FaPaperPlane, FaTimes } from "react-icons/fa";
import { createCommentFn } from "./CreateCommentApi";


type Props = {
  postId: string;
  onAdded?: () => void;
};

export default function CreateComment({ postId, onAdded }: Props) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const quiry =useQueryClient()

  const { mutate, isPending } = useMutation({
    mutationFn: (formData: FormData) => createCommentFn(postId, formData),
    onSuccess: () => {
      setContent("");
      removeImage();
      quiry.invalidateQueries({queryKey:['feed']});
      quiry.invalidateQueries({queryKey:['comments']})

      toast.success("تم إضافة الكومنت");
      onAdded?.();
    },
   
    onError: (error: any) => {
      console.log("ERR", error?.response?.status, error?.response?.data);
      toast.error(error?.response?.data?.message );
    },

  });

  function getImage(e: React.ChangeEvent<HTMLInputElement>) {
    const imgFile = e.target.files?.[0];
    if (!imgFile) return;

    if (imagePreview) URL.revokeObjectURL(imagePreview);

    setImage(imgFile);
    setImagePreview(URL.createObjectURL(imgFile));
    e.target.value = "";
  }

  function removeImage() {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImage(null);
    setImagePreview(null);
  }

  function submit() {
    if (!content.trim() || isPending) return;

    const formData = new FormData();
    formData.append("content", content);
    if (image) formData.append("image", image);

    mutate(formData);
  }

  return (
    <div className="flex items-start gap-3 rounded-2xl bg-gray-50 p-3">
      <div className="flex-1">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={2}
          placeholder="Add new comment"
          className="w-full resize-none rounded-xl border border-gray-200 bg-white p-3 text-sm outline-none focus:border-blue-500"
        />

        {imagePreview && (
          <div className="relative mt-3 w-1/3">
            <img
              src={imagePreview}
              alt=""
              className="w-full rounded-xl object-cover"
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

        <label className="mt-2 flex w-fit cursor-pointer items-center gap-2 text-sm text-gray-600">
          <FaImage className="text-green-600" />
          Photo/video
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={getImage}
          />
        </label>
      </div>

      <button
        type="button"
        onClick={submit}
        disabled={isPending || !content.trim()}
        className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-white disabled:opacity-50"
      >
        <FaPaperPlane />
      </button>
    </div>
  );
}