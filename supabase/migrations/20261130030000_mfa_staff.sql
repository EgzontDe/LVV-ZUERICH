-- Two-step verification (TOTP, e.g. Google Authenticator) for staff accounts.
-- Once a person has activated a verified MFA factor, their staff rights only count in a session
-- that passed the second step (JWT "aal" = 'aal2'). With only the password (aal1) the account is
-- treated as an ordinary member, so a stolen password alone no longer opens the admin data.
-- Accounts without MFA work as before.

create or replace function private.my_role()
returns text
language sql
stable
security definer
set search_path to ''
as $$
  select case
    when r.role in ('member', 'deleted') then r.role
    when coalesce((select auth.jwt()) ->> 'aal', 'aal1') <> 'aal2'
         and exists (select 1 from auth.mfa_factors f
                      where f.user_id = (select auth.uid()) and f.status = 'verified')
      then 'member'
    else r.role
  end
  from (select coalesce(
          (select case when deleted_at is null then role else 'deleted' end
             from public.profiles where id = (select auth.uid())),
          'member') as role) r;
$$;

-- Edge Functions check the caller's role with the service key; this gives them the same answer as
-- private.my_role(): staff with an active authenticator but a password-only session count as 'member'.
create or replace function public.effective_role(p_user uuid, p_aal text)
returns text language sql stable security definer set search_path = '' as $$
  select case
    when r.role in ('member', 'deleted') then r.role
    when coalesce(p_aal, 'aal1') <> 'aal2'
         and exists (select 1 from auth.mfa_factors f where f.user_id = p_user and f.status = 'verified')
      then 'member'
    else r.role
  end
  from (select coalesce(
          (select case when deleted_at is null then role else 'deleted' end from public.profiles where id = p_user),
          'member') as role) r;
$$;
revoke all on function public.effective_role(uuid, text) from public, anon, authenticated;
grant execute on function public.effective_role(uuid, text) to service_role;
