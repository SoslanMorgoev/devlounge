import { useState } from "react";
import type { Category, User } from "../types";
import { supabase } from "../lib/supabase";
import { useQueryClient } from "@tanstack/react-query";
import { Avatar } from "./Avatar";

export function AccountDraft({
  profile,
  onClose,
}: {
  profile: User;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();

  const [inputName, setInputName] = useState(profile.name);
  const [draftStatus, setDraftStatus] = useState(profile.status);
  const userName = inputName.trim();
  const [draftCategory, setDraftCategory] = useState<Category>(
    profile.category,
  );
  const [file, setFile] = useState<File | null>(null);
  return (
    <div className="accountDraft">
      <Avatar user={profile} />
      <ul>
        <li>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </li>
        <li>
          Name:
          <input
            required
            value={inputName}
            placeholder="Enter your new name..."
            onChange={(e) => setInputName(e.target.value)}
          />
        </li>
        <li>
          Position:
          <select
            value={draftCategory}
            onChange={(e) => setDraftCategory(e.target.value as Category)}
          >
            <option value={"frontend"}>Frontend</option>
            <option value={"backend"}>Backend</option>
            <option value={"fullstack"}>Fullstack</option>
          </select>
        </li>
        <li>
          Status:
          <label className={draftStatus.length > 50 ? "red" : "none"}>
            <input
              value={draftStatus}
              placeholder="Text about yourself..."
              onChange={(e) => setDraftStatus(e.target.value)}
            />
            {draftStatus.length}/60
          </label>
        </li>
      </ul>
      <div>
        <button
          onClick={async () => {
            if (!inputName.trim() || draftStatus.length > 60) return;
            let avatar_url = profile.avatar_url;
            if (file) {
              const ext = file.name.split(".").pop();
              const path = `${profile.id}/${Date.now()}.${ext}`;
              const { error: uploadError } = await supabase.storage
                .from("avatars")
                .upload(path, file);
              if (uploadError) return;

              const { data } = supabase.storage
                .from("avatars")
                .getPublicUrl(path);
              avatar_url = data.publicUrl;
            }
            const { error } = await supabase
              .from("profiles")
              .update({
                name: userName,
                category: draftCategory,
                status: draftStatus,
                avatar_url: avatar_url,
              })
              .eq("id", profile.id);
            if (error) {
              return;
            }
            queryClient.invalidateQueries({ queryKey: ["profiles"] });

            onClose();
          }}
        >
          Save
        </button>
        <button onClick={onClose}>Close</button>
      </div>

      {draftStatus.length > 60 && <p>You reached the limit of characters</p>}
    </div>
  );
}
