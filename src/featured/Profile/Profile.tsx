import { useQuery } from "@tanstack/react-query";
import FeedItem from "../feed/Feeditem";
import Loading from "../../components/Loading";
import { getMyPostsFn, getProfile } from "./profile apis/ProfileApi";


function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-gray-200 px-5 py-3 text-center">
      <p className="text-[11px] font-semibold text-gray-500">
        {label.toUpperCase()}
      </p>
      <p className="text-lg font-bold text-slate-900">{value}</p>
    </div>
  );
}

export default function Profile() {
  const { data: profileData, isLoading: profileLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });

  const { data: postsData, isLoading: postsLoading } = useQuery({
    queryKey: ["myPosts"],
    queryFn: getMyPostsFn,
  });

  const user = profileData?.data?.user;
  const posts = postsData?.data?.posts ?? [];

  if (profileLoading) return <Loading />;

  if (!user) {
    return (
      <p className="p-6 text-center text-gray-500">
        Couldn't load your profile.
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-[900px] px-4 py-6">
      <div className="h-40 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-800 to-slate-400">
        {user.cover && (
          <img src={user.cover} alt="" className="h-full w-full object-cover" />
        )}
      </div>

      <div className="-mt-14 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start gap-4">
          {user.photo ? (
            <img
              src={user.photo}
              alt={user.name}
              className="h-28 w-28 shrink-0 rounded-full border-4 border-white object-cover"
            />
          ) : (
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-3xl font-bold text-blue-600">
              {user.name?.charAt(0)}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
            <p className="text-sm text-gray-500">@{user.username}</p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
              Route Posts member
            </span>
          </div>

          <div className="flex gap-3">
            <Stat label="Followers" value={user.followersCount} />
            <Stat label="Following" value={user.followingCount} />
            <Stat label="Bookmarks" value={user.bookmarksCount} />
          </div>
        </div><div className="mt-5 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 p-4 md:col-span-2">
            <p className="text-sm font-semibold text-slate-800">About</p>
            <p className="mt-2 text-sm text-gray-600">{user.email}</p>
            <p className="mt-1 text-sm text-gray-600">Active on Route Posts</p>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-[11px] font-semibold text-blue-600">
                MY POSTS
              </p>
              <p className="text-2xl font-bold text-slate-900">{posts.length}</p>
            </div>
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-[11px] font-semibold text-blue-600">
                SAVED POSTS
              </p>
              <p className="text-2xl font-bold text-slate-900">
                {user.bookmarksCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-sm font-semibold text-slate-800">My Posts</h2>

        {postsLoading && (
          <p className="text-sm text-gray-400">Loading posts...</p>
        )}

        {!postsLoading && !posts.length && (
          <p className="text-sm text-gray-400">
            You haven't posted anything yet.
          </p>
        )}

        <div className="space-y-4">
          {posts.map((p: any) => (
            <FeedItem key={p._id} post={p} />
          ))}
        </div>
      </div>
    </div>
  );
}