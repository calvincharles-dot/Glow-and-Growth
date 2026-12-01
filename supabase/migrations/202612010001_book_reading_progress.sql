-- Good Time With: cloud-synced reading progress
-- Apply to Supabase project jjmfhqtdzaqrnqnfwnch.
create table if not exists public.book_reading_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  book_id uuid not null references public.library_books(id) on delete cascade,
  chapter_index integer not null default 0 check (chapter_index >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, book_id)
);

alter table public.book_reading_progress enable row level security;

drop policy if exists "Users can read their own book progress" on public.book_reading_progress;
create policy "Users can read their own book progress"
on public.book_reading_progress for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can create their own book progress" on public.book_reading_progress;
create policy "Users can create their own book progress"
on public.book_reading_progress for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own book progress" on public.book_reading_progress;
create policy "Users can update their own book progress"
on public.book_reading_progress for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

grant select, insert, update on public.book_reading_progress to authenticated;

create index if not exists book_reading_progress_book_id_idx on public.book_reading_progress (book_id);
