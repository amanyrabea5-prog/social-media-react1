import { useEffect, useState } from "react";
import { getFeed } from "./apis/feedApi";
import FeedSidebar from "./FeedSideBar";
import type {  Post } from "./types/feed.types";
import FeedItem from "./Feeditem";

import LoadingPosts from "./components/LoadingPosts";
import { useQuery } from "@tanstack/react-query";
import CreatePost from "./components/CreatePost";


export default function Feed() {
 const {data,isError,isFetching,isLoading,error}=  useQuery({queryKey:['feed'],queryFn:getFeed,staleTime:5000,refetchOnMount:false,refetchOnWindowFocus:false});

  // const[postsList,setPosts]=useState<null|Post[]>(null)
  // const[isLoading,setLoading]=useState<boolean>(false)
  // const[err,setErr]=useState<null|string>(null)


  // async function getFeedFun() {
  //   setLoading(true)
  //   try {
  //     const payload = await getFeed()
  //     setPosts(payload?.data?.posts);
  //     console.log(payload.data.posts);
      
  //     setErr(null)
      
  //   } catch (error:any) {
  //     setErr(error.response.data.message);
      
  //   }
  //   finally{
  //     setLoading(false)
  //   }
    
  // }
  // useEffect(()=>{
  //   getFeedFun()
  // },[])
  return (

   <div className="container mx-auto px-20 py-5">
      <div className="flex items-start gap-6">
        <div className="w-1/4 sticky top-4">
          <FeedSidebar />
        </div>
        <div className="w-3/5 mx-auto">
        <CreatePost/>
          {isLoading && <LoadingPosts></LoadingPosts>}
          {isError && <p className="text-red-600">{error.message}</p>}
     
          {data?.data?.posts.map((post) => (
            <FeedItem key={post._id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
  
