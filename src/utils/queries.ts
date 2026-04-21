import { useQuery } from "@tanstack/react-query";
import { getPost, getPosts } from "./api";

export const usePosts = (enabled?: boolean) => {
    return useQuery({ 
        queryKey: ['posts'],
        queryFn: getPosts,
        networkMode: 'online',
        staleTime: 2000, // Tempo para executar a próxima requisição.
        enabled
    });
}

export const usePost = (id: number) => {
    return useQuery({ 
        queryKey: ['posts', 4],
        queryFn: () => getPost(id)
    });
}