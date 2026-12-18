import { useQuery } from "@tanstack/react-query";
import type { Post } from "../../types";
import { supabase } from "../../lib/supabase";

export function usePosts() {
  return useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select("*,profiles(name)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}
