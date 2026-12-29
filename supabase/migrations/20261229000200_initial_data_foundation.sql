-- Ndeletik initial data foundation
-- Applies only when this migration is run against a database.
-- Public reads are limited to published profile content and short-link redirects.

begin;

create table if not exists public.accounts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts (id) on delete cascade,
  slug text not null unique,
  display_name text not null,
  bio text,
  avatar_url text,
  is_published boolean not null default false,
  theme_config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_slug_format check (
    slug = lower(slug)
    and slug ~ '^[a-z0-9][a-z0-9_.-]{1,28}[a-z0-9]$'
  ),
  constraint profiles_display_name_length check (
    char_length(btrim(display_name)) between 1 and 80
  ),
  constraint profiles_bio_length check (bio is null or char_length(bio) <= 500),
  constraint profiles_avatar_url_length check (avatar_url is null or char_length(avatar_url) <= 2048),
  constraint profiles_account_id_id_unique unique (account_id, id)
);

create table if not exists public.profile_links (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null,
  profile_id uuid not null,
  title text not null,
  url text not null,
  position integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profile_links_profile_account_fk
    foreign key (account_id, profile_id)
    references public.profiles (account_id, id) on delete cascade,
  constraint profile_links_title_length check (
    char_length(btrim(title)) between 1 and 100
  ),
  constraint profile_links_url_format check (
    char_length(url) <= 2048 and url ~* '^https?://'
  ),
  constraint profile_links_position_nonnegative check (position >= 0)
);

create table if not exists public.short_links (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.accounts (id) on delete cascade,
  slug text not null unique,
  destination_url text not null,
  is_active boolean not null default true,
  redirect_status smallint not null default 302,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint short_links_slug_format check (
    slug = lower(slug)
    and slug ~ '^[a-z0-9][a-z0-9_.-]{1,28}[a-z0-9]$'
  ),
  constraint short_links_destination_url_format check (
    char_length(destination_url) <= 2048 and destination_url ~* '^https?://'
  ),
  constraint short_links_redirect_status check (redirect_status in (301, 302, 307, 308))
);

-- Every identifier ever assigned to a short link stays in this registry.
-- The current slug is marked primary; former slugs remain permanent aliases.
create table if not exists public.short_link_identifiers (
  slug text primary key,
  short_link_id uuid not null references public.short_links (id) on delete restrict,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  constraint short_link_identifiers_slug_format check (
    slug = lower(slug)
    and slug ~ '^[a-z0-9][a-z0-9_.-]{1,28}[a-z0-9]$'
  )
);

create unique index if not exists short_link_identifiers_one_primary_per_link
  on public.short_link_identifiers (short_link_id)
  where is_primary;

create index if not exists profiles_account_id_idx on public.profiles (account_id);
create index if not exists profile_links_profile_position_idx
  on public.profile_links (profile_id, position);
create index if not exists profile_links_account_id_idx
  on public.profile_links (account_id);
create index if not exists short_links_account_id_idx on public.short_links (account_id);
create index if not exists short_link_identifiers_short_link_id_idx
  on public.short_link_identifiers (short_link_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger accounts_set_updated_at
before update on public.accounts
for each row execute function public.set_updated_at();

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create trigger profile_links_set_updated_at
before update on public.profile_links
for each row execute function public.set_updated_at();

create trigger short_links_set_updated_at
before update on public.short_links
for each row execute function public.set_updated_at();

create or replace function public.create_account_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.accounts (owner_id, display_name)
  values (
    new.id,
    nullif(btrim(new.raw_user_meta_data ->> 'display_name'), '')
  )
  on conflict (owner_id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created_create_account
after insert on auth.users
for each row execute function public.create_account_for_new_user();

create or replace function public.register_short_link_identifier()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.short_link_identifiers (slug, short_link_id, is_primary)
    values (new.slug, new.id, true);
  elsif new.slug is distinct from old.slug then
    update public.short_link_identifiers
      set is_primary = false
      where short_link_id = old.id and is_primary = true;

    insert into public.short_link_identifiers (slug, short_link_id, is_primary)
    values (new.slug, new.id, true);
  end if;

  return new;
end;
$$;

create trigger short_links_register_identifier
after insert or update of slug on public.short_links
for each row execute function public.register_short_link_identifier();

create or replace function public.prevent_short_link_identifier_deletion()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception 'Short-link identifiers are permanent and cannot be deleted.';
end;
$$;

create trigger short_link_identifiers_are_permanent
before delete on public.short_link_identifiers
for each row execute function public.prevent_short_link_identifier_deletion();

alter table public.accounts enable row level security;
alter table public.profiles enable row level security;
alter table public.profile_links enable row level security;
alter table public.short_links enable row level security;
alter table public.short_link_identifiers enable row level security;

create policy accounts_select_own
on public.accounts for select to authenticated
using (owner_id = (select auth.uid()));

create policy accounts_update_own
on public.accounts for update to authenticated
using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()));

create policy profiles_select_published_or_owned
on public.profiles for select to anon, authenticated
using (
  is_published
  or exists (
    select 1 from public.accounts a
    where a.id = profiles.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy profiles_insert_own
on public.profiles for insert to authenticated
with check (
  exists (
    select 1 from public.accounts a
    where a.id = profiles.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy profiles_update_own
on public.profiles for update to authenticated
using (
  exists (
    select 1 from public.accounts a
    where a.id = profiles.account_id
      and a.owner_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1 from public.accounts a
    where a.id = profiles.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy profiles_delete_own
on public.profiles for delete to authenticated
using (
  exists (
    select 1 from public.accounts a
    where a.id = profiles.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy profile_links_select_active_published_or_owned
on public.profile_links for select to anon, authenticated
using (
  (
    is_active
    and exists (
      select 1 from public.profiles p
      where p.id = profile_links.profile_id
        and p.is_published = true
    )
  )
  or exists (
    select 1 from public.accounts a
    where a.id = profile_links.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy profile_links_insert_own
on public.profile_links for insert to authenticated
with check (
  exists (
    select 1 from public.accounts a
    where a.id = profile_links.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy profile_links_update_own
on public.profile_links for update to authenticated
using (
  exists (
    select 1 from public.accounts a
    where a.id = profile_links.account_id
      and a.owner_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1 from public.accounts a
    where a.id = profile_links.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy profile_links_delete_own
on public.profile_links for delete to authenticated
using (
  exists (
    select 1 from public.accounts a
    where a.id = profile_links.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy short_links_select_own
on public.short_links for select to authenticated
using (
  exists (
    select 1 from public.accounts a
    where a.id = short_links.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy short_links_insert_own
on public.short_links for insert to authenticated
with check (
  exists (
    select 1 from public.accounts a
    where a.id = short_links.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy short_links_update_own
on public.short_links for update to authenticated
using (
  exists (
    select 1 from public.accounts a
    where a.id = short_links.account_id
      and a.owner_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1 from public.accounts a
    where a.id = short_links.account_id
      and a.owner_id = (select auth.uid())
  )
);

create policy short_link_identifiers_select_own
on public.short_link_identifiers for select to authenticated
using (
  exists (
    select 1
    from public.short_links sl
    join public.accounts a on a.id = sl.account_id
    where sl.id = short_link_identifiers.short_link_id
      and a.owner_id = (select auth.uid())
  )
);

revoke all on public.accounts, public.profiles, public.profile_links,
  public.short_links, public.short_link_identifiers from anon, authenticated;

grant select, update on public.accounts to authenticated;
grant select on public.profiles to anon, authenticated;
grant insert, update, delete on public.profiles to authenticated;
grant select on public.profile_links to anon, authenticated;
grant insert, update, delete on public.profile_links to authenticated;
grant select, insert, update on public.short_links to authenticated;
grant select on public.short_link_identifiers to authenticated;

create or replace function public.get_public_profile(p_slug text)
returns boolean
language sql
stable
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.slug = lower(btrim(p_slug))
      and p.is_published = true
  );
$$;

create or replace function public.resolve_short_link(p_slug text)
returns table (destination_url text, redirect_status smallint)
language sql
stable
security definer
set search_path = ''
as $$
  select sl.destination_url, sl.redirect_status
  from public.short_link_identifiers i
  join public.short_links sl on sl.id = i.short_link_id
  where i.slug = lower(btrim(p_slug))
    and sl.is_active = true
  limit 1;
$$;

revoke all on function public.get_public_profile(text) from public;
revoke all on function public.resolve_short_link(text) from public;
grant execute on function public.get_public_profile(text) to anon, authenticated;
grant execute on function public.resolve_short_link(text) to anon, authenticated;

commit;
