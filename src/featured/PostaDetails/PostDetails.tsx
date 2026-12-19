import { Link, useLocation, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import FeedItem from "../feed/Feeditem";

import Loading from "../../components/Loading";
import { getPostFn } from "../feed/PostsApi";

export default function PostDetails() {
  const { postId } = useParams();
  const location = useLocation();
  const fromFeed = location.state?.post;

  const { data, isLoading } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => getPostFn(postId as string),
    enabled: !fromFeed && !!postId,
  });

  const post = fromFeed ?? data?.data;

  if (!fromFeed && isLoading) return <Loading />;

  if (!post) {
    return (
      <div className="mx-auto max-w-[640px] px-4 py-10 text-center">
        <p className="text-gray-500">Post not found.</p>
        <Link to="/feed" className="text-sm text-blue-600 hover:underline">
          Back to feed
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="mx-auto max-w-[640px] px-4">
        <Link
          to="/feed"
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-gray-600 shadow-sm hover:bg-gray-100"
        >
          ← Back
        </Link>
        <FeedItem post={post} />
      </div>
    </div>
  );
}