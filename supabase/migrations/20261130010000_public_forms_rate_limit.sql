-- Security: the two public forms (applications, "Dua të informohem" / outreach_signup) had no limits.
-- Anyone could submit thousands of rows per minute; every application also triggers emails
-- (notify-application: a "thank you" to the given address + one to the board) from our Gmail,
-- so a flood would spam the board and could get the Gmail account blocked.
-- Now: per IP, per email and global limits for anonymous submissions, plus size/format checks.

create table if not exists private.form_submissions (
  id bigserial primary key,
  kind text not null,
  ip text,
  email text,
  at timestamptz not null default now()
);
create index if not exists form_submissions_at_idx on private.form_submissions (kind, at);

create or replace function private.client_ip()
returns text
language sql
stable
set search_path to ''
as $$
  select nullif(trim(split_part(coalesce(
    (current_setting('request.headers', true)::json) ->> 'cf-connecting-ip',
    (current_setting('request.headers', true)::json) ->> 'x-forwarded-for',
    ''), ',', 1)), '');
$$;

-- Raises 'too_many_requests' when a public form is used too often. Staff are not limited.
create or replace function private.check_form_rate(p_kind text, p_email text)
returns void
language plpgsql
security definer
set search_path to ''
as $$
declare v_ip text := private.client_ip();
        v_email text := lower(trim(coalesce(p_email, '')));
begin
  if (select auth.uid()) is not null and private.is_staff() then return; end if;

  delete from private.form_submissions where at < now() - interval '2 days';

  if v_ip is not null and (select count(*) from private.form_submissions
      where kind = p_kind and ip = v_ip and at > now() - interval '1 hour') >= 20 then
    raise exception 'too_many_requests' using errcode = '54000';
  end if;
  if v_email <> '' and (select count(*) from private.form_submissions
      where kind = p_kind and email = v_email and at > now() - interval '24 hours') >= 3 then
    raise exception 'too_many_requests' using errcode = '54000';
  end if;
  if (select count(*) from private.form_submissions
      where kind = p_kind and at > now() - interval '1 hour') >= 100 then
    raise exception 'too_many_requests' using errcode = '54000';
  end if;

  insert into private.form_submissions (kind, ip, email) values (p_kind, v_ip, nullif(v_email, ''));
end;
$$;
revoke all on function private.check_form_rate(text, text) from public, anon, authenticated;

-- Applications: limits + basic validation (runs before the other BEFORE INSERT triggers: "a_" sorts first).
create or replace function private.guard_application()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
declare v_sig text := coalesce(new.extra ->> 'nenshkrimi', '');
begin
  new.name := trim(coalesce(new.name, ''));
  new.email := lower(trim(coalesce(new.email, '')));
  if length(new.name) < 2 or length(new.name) > 120 then
    raise exception 'invalid name' using errcode = '22023';
  end if;
  if length(new.email) > 200 or new.email !~ '^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$' then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if octet_length(coalesce(new.extra, '{}'::jsonb)::text) > 200000 then
    raise exception 'too large' using errcode = '22023';
  end if;
  -- The signature must be a drawn PNG, never an outside link (it is shown as <img> to the board).
  if v_sig <> '' and v_sig !~ '^data:image/png;base64,[A-Za-z0-9+/=]+$' then
    raise exception 'invalid signature' using errcode = '22023';
  end if;
  perform private.check_form_rate('application', new.email);
  return new;
end;
$$;

drop trigger if exists a_guard_application on public.applications;
create trigger a_guard_application before insert on public.applications
  for each row execute function private.guard_application();

-- "Dua të informohem" (studentet / rinia): same limits.
create or replace function private.guard_outreach_signup()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
begin
  if new.created_by is null and coalesce(new.extra ->> 'burimi', '') = 'formulari' then
    perform private.check_form_rate('outreach', new.email);
  end if;
  return new;
end;
$$;

drop trigger if exists a_guard_outreach_signup on public.outreach_contacts;
create trigger a_guard_outreach_signup before insert on public.outreach_contacts
  for each row execute function private.guard_outreach_signup();
