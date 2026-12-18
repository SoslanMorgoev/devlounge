import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";
import type { Comment } from "../../types";

export function useComments(postId: string) {
  return useQuery<Comment[]>({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("comments")
        .select("*,profiles(name)")
        .eq("post_id", postId)
        .order("created_at");
      if (error) throw error;
      return data;
    },
  });
}
