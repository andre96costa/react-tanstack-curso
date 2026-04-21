"use client"

import { addPost, getPosts } from "@/utils/api";
import { usePost, usePosts } from "@/utils/queries";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function Home() {
  const [canLoadPosts, setCanLoadPosts] = useState(false);

  const posts = usePosts(canLoadPosts);
  const post = usePost(10);

  const handleLoadPostsButton = () => {
    setCanLoadPosts(true);
  }

  const addMutation = useMutation({
    mutationFn: addPost,
    onMutate: (data) => {
      console.log("aconteceu");
    },
    onError: (error, data, context) =>{
        console.log("Agora deu erro");
    },
    onSuccess(data, variables, onMutateResult, context) {
      console.log("deu bom mesmo.");
    },
    onSettled(data, error, variables, onMutateResult, context) {
      console.log("Roda no final indepentende do resto. Sempre executa");
    },
  });
  const handleAddPostButton = async () => {
    const retorno = await addMutation.mutateAsync({
      title: 'teste',
      body: 'corpo teste',
    });
  }

  return (
    <div className="container mx-auto">
        {posts.isLoading && "Carregando..."}
        {posts.isFetching && "Buscando os dados"}

        <p onClick={() => addMutation.reset()}>{addMutation.status}</p>
        <div className="border border-white p-3 my-3">
          <p>Adicionar novos posts</p>
          <button onClick={handleAddPostButton}>Adicioar</button>
        </div>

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
