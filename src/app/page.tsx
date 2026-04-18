"use client"

import { getPosts } from "@/utils/api";
import { usePosts } from "@/utils/queries";
import { useQuery } from "@tanstack/react-query";

export default function Home() {

  const posts = usePosts();

  return (
    <div className="container mx-auto">
        {posts.isLoading && "Carregando..."}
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
