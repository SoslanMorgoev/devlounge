import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";
import type { Post } from "../../types";

export function useUserPosts(userId: string) {
  return useQuery<Post[]>({
    queryKey: ["posts", "user", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*,profiles(name)")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}
