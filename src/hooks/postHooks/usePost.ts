import { useQuery } from "@tanstack/react-query";
import type { Post } from "../../types";
import { supabase } from "../../lib/supabase";

export function usePost(id: string) {
  return useQuery<Post>({
    queryKey: ["posts", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*,profiles(name)")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data;
    },
  });
}
