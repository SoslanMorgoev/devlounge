import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";
import type { NewPost } from "../../types";
import { useAuthStore } from "../../store/authStore";

export function useCreatePost() {
  const queryClient = useQueryClient();
  const me = useAuthStore((state) => state.user);
  return useMutation({
    mutationFn: async ({ text, file }: { text: string; file: File | null }) => {
      let image_url: string | null = null;
      if (file && me) {
        const ext = file.name.split(".").pop();
        const path = `${me.id}/${Date.now()}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("post-images")
          .upload(path, file);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage
          .from("post-images")
          .getPublicUrl(path);
        image_url = data.publicUrl;
      }
      const post: NewPost = { text, image_url };
      const { error } = await supabase.from("posts").insert(post);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
