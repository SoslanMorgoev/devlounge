# DevLounge

A small community app for developers: find people, share posts with photos, discuss them in comments, chat in real time, and read dev news.

**Live demo:** https://devlounge-mu.vercel.app

![DevLounge](./screenshot.png)

## Features

**Account and profile**

- Sign up and log in with email and password
- Profile with an avatar, position, status and a grid of the user's posts
- Edit your own profile and upload an avatar
- Pages are only available after logging in (except News and Login)

**Members**

- Members list with search and a filter by position (frontend / backend / fullstack)
- Quick member card with buttons to open the profile or start a chat

**Posts and comments**

- Feed of posts from all users, newest first
- Create a post with a photo; delete your own posts (the photo is removed from storage too)
- Comments under each post, with replies grouped into threads ("see more" / "see less")
- Edit and delete your own comments

**Chat**

- Private messages that appear in real time, without reloading the page
- Reply to a message (the original is shown as a quote), edit and delete your own messages
- Chats list with the last message of each conversation
- Counter of new messages in the header, with a sound when a message arrives

**News**

- News feed from dev.to with search by tag
- Choose a default tag for the news feed

## Tech stack

| Technology         | Why I used it                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------ |
| React + TypeScript | UI built from components; TypeScript catches mistakes before the app runs                                          |
| React Router       | Every page has its own URL (`/chats`, `/profile/:id`, ...)                                                         |
| Zustand            | Shared state for many components without passing props, e.g. the logged-in user. Settings are saved with `persist` |
| React Query        | Loads data from Supabase and dev.to, caches it, and gives ready loading / error states                             |
| Supabase           | Backend without writing my own server: database, authentication, realtime updates and file storage for photos      |
| Vercel             | Hosting; every push to GitHub deploys a new version                                                                |

## A decision I made myself

- **Debounce in the news search.** The search waits 500 ms after the last key press before sending a request. Without it, typing "react" would send five requests: `r`, `re`, `rea`, `reac`, `react`. I built it with `useEffect` and `setTimeout`, and `clearTimeout` in the cleanup.

## What I learned

- **Rules of Hooks.** React remembers hooks by their order. I got the error "change in the order of Hooks" twice because I returned early (`if (isPending) return ...`) before some hooks. Now my components follow one order: hooks → early returns → calculations → JSX.

## Run locally

1. Install dependencies:
   ```
   npm install
   ```
2. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in its SQL Editor. It creates the tables and the access rules.
   In Storage, create two public buckets: `post-images` and `avatars`.
3. Create a file `.env.local` in the project root with your Supabase keys:
   ```
   VITE_SUPABASE_URL=your-project-url
   VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   ```
4. Start the dev server:
   ```
   npm run dev
   ```
