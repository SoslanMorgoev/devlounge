export type User = {
  id: string;
  name: string;
  category: Category;
  status: string;
  created_at: string;
};
export type Message = {
  id: string;
  reply_to: string | null;
  sender_id: string;
  receiver_id: string;
  text: string;
  created_at: string;
};
export type NewMessage = {
  sender_id: string;
  reply_to: string | null;
  receiver_id: string;
  text: string;
};
export type Post = {
  id: string;
  user_id: string;
  image_url: string | null;
  text: string;
  created_at: string;
  profiles: { name: string };
};
export type NewPost = {
  image_url: string | null;
  text: string;
};
export type Category = "frontend" | "backend" | "fullstack";
export type CategoryFilter = Category | "all";
export type SelectedUser = User | null;
