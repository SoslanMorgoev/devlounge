import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";
import type { Post } from "../../types";

export function useDeletePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (post: Post) => {
      const { error } = await supabase.from("posts").delete().eq("id", post.id);
      if (error) throw error;
      if (post.image_url) {
        const path = post.image_url.split("/post-images/")[1];
        await supabase.storage.from("post-images").remove([path]);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
