-- Security: a logged-in account is not automatically a member.
-- Before: events, announcements, polls, documents, settings and confirmed donations were readable
-- by ANY authenticated user (policy "true"), so a stranger who signed up via the public Auth API
-- could read private events, the TWINT number, documents etc.
-- Now: only accounts linked to a member record, or with a staff role, can read them.

create or replace function private.is_member()
returns boolean
language sql
stable
security definer
set search_path to ''
as $$
  select private.my_role() <> 'deleted'
     and (private.my_member_id() is not null or private.my_role() <> 'member');
$$;

revoke all on function private.is_member() from public, anon;
grant execute on function private.is_member() to authenticated;

alter policy "events: read"        on public.events        using ((select private.is_member()));
alter policy "announcements: read" on public.announcements using ((select private.is_member()));
alter policy "polls: read"         on public.polls         using ((select private.is_member()));
alter policy "documents: read"     on public.documents     using ((select private.is_member()));
alter policy "settings: read"      on public.settings      using ((select private.is_member()));
alter policy "donations: read"     on public.donations     using (
  ((status = 'konfirmuar') and (select private.is_member()))
  or (select private.has_perm('donations'))
  or (member_id = (select private.my_member_id()))
);
