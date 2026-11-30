-- Detyrat sipas grupit (2026-11-24)
-- Problemi nga testi 22.11: çdo rol i stafit shihte dhe lëvizte TË GJITHA detyrat
-- (p.sh. Marrëdhëniet SP/VV lëvizi detyrat e Studentëve).
-- Tani çdo detyrë ka një "scope" (roli/grupi që e krijoi):
--   * admin / kryetar: shohin dhe menaxhojnë gjithçka
--   * stafi tjetër: vetëm detyrat e rolit të vet, ato që i krijoi vetë, ose që i janë caktuar
--   * anëtari: vetëm detyrat e caktuara (si më parë, përmes RPC set_my_task_col)

alter table public.tasks add column if not exists scope text;

-- Plotëso detyrat ekzistuese: grupi nga extra, përndryshe roli i krijuesit
update public.tasks t
   set scope = coalesce(t.extra ->> 'grupi',
                        (select case when p.role in ('admin','kryetar') then 'admin' else p.role end
                           from public.profiles p where p.id = t.created_by),
                        'admin')
 where t.scope is null;

create or replace function private.tasks_set_scope()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    if private.is_admin() then
      new.scope := coalesce(nullif(new.scope, ''), new.extra ->> 'grupi', 'admin');
    else
      new.scope := private.my_role();         -- stafi nuk mund të krijojë detyra për grupe të tjera
    end if;
  elsif not private.is_admin() then
    new.scope := old.scope;                   -- vetëm admin/kryetar e ndryshon scope-in
  end if;
  return new;
end; $$;

drop trigger if exists tasks_set_scope on public.tasks;
create trigger tasks_set_scope before insert or update on public.tasks
  for each row execute function private.tasks_set_scope();

drop policy if exists "tasks: staff or assignee read" on public.tasks;
drop policy if exists "tasks: staff insert" on public.tasks;
drop policy if exists "tasks: staff update" on public.tasks;
drop policy if exists "tasks: admin or creator delete" on public.tasks;

create policy "tasks: scoped read" on public.tasks for select to authenticated
  using ((select private.is_admin())
      or assignee = (select private.my_member_id())
      or created_by = (select auth.uid())
      or ((select private.is_staff()) and scope = (select private.my_role())));

create policy "tasks: staff insert" on public.tasks for insert to authenticated
  with check ((select private.is_staff()));

create policy "tasks: scoped update" on public.tasks for update to authenticated
  using ((select private.is_admin())
      or ((select private.is_staff()) and (created_by = (select auth.uid())
                                           or scope = (select private.my_role())
                                           or assignee = (select private.my_member_id()))))
  with check ((select private.is_staff()));

create policy "tasks: admin or creator delete" on public.tasks for delete to authenticated
  using ((select private.is_admin())
      or ((select private.is_staff()) and (created_by = (select auth.uid())
                                           or scope = (select private.my_role()))));

create index if not exists tasks_scope_idx on public.tasks(scope);
