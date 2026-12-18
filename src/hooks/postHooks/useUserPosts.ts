import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useUserPosts({ id, postId }: { id: string; postId: string }) {
  return useQuery({
    queryKey: ["posts", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("id", postId);
      if (error) throw error;
      return data;
    },
  });
}
