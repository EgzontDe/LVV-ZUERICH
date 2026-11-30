-- Push notifications on the phone + automatic notifications for new events, announcements and polls.
--
-- 1. push_subscriptions: one row per device that pressed "Aktivizo njoftimet" (Web Push).
-- 2. Every new row in public.notifications calls the Edge Function send-push (pg_net), which sends
--    a Web Push to the member's devices and, for the yearly fee reminder in January and February,
--    also an email. The function only handles a notification once (pushed_at) and only fresh ones.
-- 3. New event / announcement / poll for all members (not group-only or unapproved ones) creates a
--    notification for every active member -> bell + push.
-- The VAPID keys live in Supabase Vault; only the service role can read them (public.push_config).

create extension if not exists pg_net with schema extensions;

create table if not exists public.push_subscriptions (
  id bigserial primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  member_id bigint,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  user_agent text,
  created_at timestamptz not null default now()
);
create index if not exists push_subscriptions_member_idx on public.push_subscriptions(member_id);
alter table public.push_subscriptions enable row level security;

create policy "push: own read" on public.push_subscriptions for select to authenticated
  using (user_id = (select auth.uid()));
create policy "push: own insert" on public.push_subscriptions for insert to authenticated
  with check (user_id = (select auth.uid()) and member_id is not distinct from (select private.my_member_id()));
create policy "push: own delete" on public.push_subscriptions for delete to authenticated
  using (user_id = (select auth.uid()));
grant select, insert, delete on public.push_subscriptions to authenticated;
grant usage on sequence public.push_subscriptions_id_seq to authenticated;

-- member_id is always the caller's own member (cannot subscribe to someone else's notifications)
create or replace function private.push_sub_owner()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.user_id := auth.uid();
  new.member_id := private.my_member_id();
  return new;
end; $$;
drop trigger if exists push_sub_owner on public.push_subscriptions;
create trigger push_sub_owner before insert on public.push_subscriptions
  for each row execute function private.push_sub_owner();

alter table public.notifications add column if not exists pushed_at timestamptz;

-- VAPID public key is not secret; the private key is stored in Vault by hand (see below).
create or replace function public.push_config()
returns json language sql stable security definer set search_path = '' as $$
  select json_build_object(
    'public',  (select decrypted_secret from vault.decrypted_secrets where name = 'vapid_public'),
    'private', (select decrypted_secret from vault.decrypted_secrets where name = 'vapid_private'),
    'twint',   (select value #>> '{}' from public.settings where key = 'twint_number'));
$$;
revoke all on function public.push_config() from public, anon, authenticated;
grant execute on function public.push_config() to service_role;

-- Atomically take a notification for sending (once, and only if it is less than 10 minutes old).
create or replace function public.claim_push(p_id bigint)
returns setof public.notifications language sql security definer set search_path = '' as $$
  update public.notifications set pushed_at = now()
   where id = p_id and pushed_at is null and created_at > now() - interval '10 minutes'
  returning *;
$$;
revoke all on function public.claim_push(bigint) from public, anon, authenticated;
grant execute on function public.claim_push(bigint) to service_role;

create or replace function private.dispatch_push()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform net.http_post(
    url := 'https://qpwqjbdarbkhsohlmbru.supabase.co/functions/v1/send-push',
    body := jsonb_build_object('id', new.id),
    headers := '{"Content-Type":"application/json"}'::jsonb,
    timeout_milliseconds := 10000);
  return new;
exception when others then
  return new;            -- a push problem must never block the notification itself
end; $$;
drop trigger if exists dispatch_push on public.notifications;
create trigger dispatch_push after insert on public.notifications
  for each row execute function private.dispatch_push();

-- New content for all members -> one notification per active member.
create or replace function private.notify_members_content()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  x jsonb := coalesce(new.extra, '{}'::jsonb);
  v_group text := nullif(x ->> 'grupi', '');
  v_kind text; v_title text; v_body text;
begin
  -- unapproved group events are not shown to anyone yet
  if coalesce(x ->> 'miratuar', 'true') = 'false' then return new; end if;
  if v_group = 'marredheniet' then v_group := null; end if;    -- SP/VV joint events are for everyone
  if tg_op = 'UPDATE' then
    -- only when a group event has just been approved
    if tg_table_name <> 'events' or coalesce(old.extra ->> 'miratuar', 'true') <> 'false' then return new; end if;
  end if;

  if tg_table_name = 'events' then
    v_kind := 'event_i_ri';
    v_title := 'Event i ri: ' || new.title;
    v_body := concat_ws(' · ', nullif(x ->> 'date', ''), nullif(x ->> 'time', ''), nullif(x ->> 'place', ''));
  elsif tg_table_name = 'announcements' then
    v_kind := 'njoftim_i_ri';
    v_title := 'Njoftim i ri: ' || new.title;
    v_body := left(coalesce(x ->> 'body', ''), 140);
  else
    if coalesce(new.status, '') <> 'aktiv' then return new; end if;
    v_kind := 'sondazh_i_ri';
    v_title := 'Sondazh i ri — voto';
    v_body := left(new.question, 140);
  end if;

  insert into public.notifications (member_id, kind, title, body)
  select m.id, v_kind, v_title, coalesce(nullif(v_body, ''), 'Shiko në platformë.')
    from public.members m
   where m.status = 'aktiv'
     and (v_group is null
       -- Studentët / Rinia content only to that group (same rule as public.my_groups)
       or (v_group = 'studentet' and exists (select 1 from public.member_details d where d.member_id = m.id
             and (d.data ->> 'punesimi' = 'Student/e' or coalesce(d.data ->> 'universiteti', '') <> '')))
       or (v_group = 'rinia' and coalesce(m.extra ->> 'dob', '') ~ '^\d{1,2}\.\d{1,2}\.\d{4}$'
             and date_part('year', age(to_date(m.extra ->> 'dob', 'DD.MM.YYYY'))) between 14 and 30));
  return new;
end; $$;

drop trigger if exists notify_members_event on public.events;
create trigger notify_members_event after insert or update of extra on public.events
  for each row execute function private.notify_members_content();
drop trigger if exists notify_members_announcement on public.announcements;
create trigger notify_members_announcement after insert on public.announcements
  for each row execute function private.notify_members_content();
drop trigger if exists notify_members_poll on public.polls;
create trigger notify_members_poll after insert on public.polls
  for each row execute function private.notify_members_content();

-- Vault (run once by hand, values are not in git):
--   select vault.create_secret('<public key>',  'vapid_public');
--   select vault.create_secret('<private key>', 'vapid_private');
