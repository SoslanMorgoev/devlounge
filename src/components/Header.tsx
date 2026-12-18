import { NavLink } from "react-router";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router";
import { supabase } from "../lib/supabase";
import { useNotificationStore } from "../store/notificationStore";
import {
  ChatsIcon,
  NewsIcon,
  PostsIcon,
  SettingsIcon,
  UsersIcon,
} from "./Icons";

export function Header() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const unread = useNotificationStore((state) => state.unread);

  return (
    <header className="header">
      <h1 className="logo">
        Dev<span>Lounge</span>
        <span id="version">v_0.6</span>
      </h1>
      <div>
        <nav>
          <ul className="navigationList">
            <li>
              <NavLink to="/">
                <UsersIcon />
                Users
              </NavLink>
            </li>
            <li>
              <NavLink to="/posts">
                <PostsIcon />
                Posts
              </NavLink>
            </li>
            <li>
              <NavLink to="/chats">
                <ChatsIcon />
                Chats
                {unread > 0 && <span className="badge">{unread}</span>}
              </NavLink>
            </li>
            <li>
              <NavLink to="/news">
                <NewsIcon />
                News
              </NavLink>
            </li>
            <li>
              <NavLink to="/settings">
                <SettingsIcon />
                Settings
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>

      {user ? (
        <div className="logout">
          <NavLink to={`/profile/${user.id}`}>{user.email}</NavLink>

          <button
            onClick={async () => {
              await supabase.auth.signOut();
              navigate("/login");
            }}
          >
            LogOut
          </button>
        </div>
      ) : (
        <NavLink to="/login">LogIn</NavLink>
      )}
    </header>
  );
}
