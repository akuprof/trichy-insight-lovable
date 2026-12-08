alter table public.news_posts
  add column if not exists author_name text,
  add column if not exists original_reporting boolean not null default false,
  add column if not exists sponsored boolean not null default false,
  add column if not exists source_url text check (source_url ~* '^https?://');
