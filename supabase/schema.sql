-- Profiles: one row per user, linked to Supabase Auth by id
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  category text not null default 'frontend'
    check (category in ('frontend', 'backend', 'fullstack')),
  status text default '',
  created_at timestamptz default now()
);

alter table profiles enable row level security;

create policy "Logged in users can see profiles"
  on profiles for select
  to authenticated
  using (true);

create policy "Users can create their own profile"
  on profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "Users can update their own profile"
  on profiles for update
  to authenticated
  using ((select auth.uid()) = id);

-- Messages between two users
create table messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references profiles(id) on delete cascade,
  receiver_id uuid not null references profiles(id) on delete cascade,
  text text not null check (char_length(text) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table messages enable row level security;

create policy "Users can read their own messages"
  on messages for select
  to authenticated
  using ((select auth.uid()) in (sender_id, receiver_id));

create policy "Users can send messages as themselves"
  on messages for insert
  to authenticated
  with check ((select auth.uid()) = sender_id);

-- Send realtime notifications about new messages
alter publication supabase_realtime add table messages;

alter table messages add column reply_to uuid references messages(id) on delete set null;


create table posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references profiles(id) on delete cascade,
  text text not null check (char_length(text) between 1 and 2000),
  created_at timestamptz not null default now()
);

alter table posts enable row level security;

create policy "Logged in users can see posts"
  on posts for select
  to authenticated
  using (true);

create policy "Users can create their own posts"
  on posts for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own posts"
  on posts for delete
  to authenticated
  using ((select auth.uid()) = user_id);

  create policy "Users upload to own folder"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

create policy "Users delete own files"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'post-images'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );
  
  alter table posts add column image_url text;

create table comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references posts(id) on delete cascade,
  user_id uuid not null default auth.uid() references profiles(id) on delete cascade,
  reply_to uuid references comments(id) on delete cascade,
  text text not null check (char_length(text) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table comments enable row level security;

create policy "Logged in users can see comments"
  on comments for select to authenticated using (true);

create policy "Users can create their own comments"
  on comments for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own comments"
  on comments for delete to authenticated
  using ((select auth.uid()) = user_id);

  create policy "Users can update their own comments"
  on comments for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);


create policy "Users can edit their own messages"
  on messages
  for update
  to authenticated
  using ((select auth.uid()) = sender_id)
  with check ((select auth.uid()) = sender_id);

  alter table profiles add column avatar_url text;

create policy "Users upload own avatar"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

create policy "Users delete own avatar"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );

create policy "Users see own files"
  on storage.objects for select
  to authenticated
  using (
    bucket_id in ('avatars', 'post-images')
    and (storage.foldername(name))[1] = (select auth.uid()::text)
  );