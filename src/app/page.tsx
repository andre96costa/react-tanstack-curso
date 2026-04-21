"use client"

import { getPosts } from "@/utils/api";
import { usePost, usePosts } from "@/utils/queries";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function Home() {
  const [canLoadPosts, setCanLoadPosts] = useState(false);

  const posts = usePosts(canLoadPosts);
  const post = usePost(10);

  const handleLoadPostsButton = () => {
    setCanLoadPosts(true);
  }

  return (
    <div className="container mx-auto">
        {posts.isLoading && "Carregando..."}
        {posts.isFetching && "Buscando os dados"}

        <button onClick={handleLoadPostsButton} className="border border-white p-3 rounded-md m-3">Carregar Posts</button>
        {posts.data && 
          <ul>
            { posts.data.map((item: any) => (
              <li key={item.id}>{item.title}</li> 
            ))}
          </ul>
        }
    </div>
  );
}
