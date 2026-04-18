import { useQuery } from "@tanstack/react-query";
import { getPost, getPosts } from "./api";

export const usePosts = () => {
    return useQuery({ 
        queryKey: ['posts'],
        queryFn: getPosts
    });
}

export const usePost = (id: number) => {
    return useQuery({ 
        queryKey: ['posts', id],
        queryFn: () => getPost(id)
    });
}