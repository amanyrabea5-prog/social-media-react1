import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { changePasswordFn } from "./ChangePasswordApi";


export default function ChangePassword() {
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: () => changePasswordFn({ password, newPassword }),
    onSuccess: (res: any) => {
      const newToken = res?.data?.token;
      if (newToken) localStorage.setItem("userToken", newToken);
      toast.success("Password changed");
      navigate("/profile");
    },
    onError: (error: any) =>
      toast.error(
        error?.response?.data?.message || "Couldn't change the password"
      ),
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!password || !newPassword) return;
    mutate();
  }

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="mb-6 text-xl font-bold text-slate-900">Change password</h1>

      <form
        onSubmit={submit}
        className="space-y-4 rounded-2xl bg-white p-5 shadow-sm"
      >
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Current password"
          className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
        />
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="New password"
          className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          disabled={isPending || !password || !newPassword}
          className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Change password"}
        </button>
      </form>
    </div>
  );
}
