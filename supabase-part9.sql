insert into storage.buckets (id, name, public) values ('lessons','lessons',false) on conflict (id) do nothing;
drop policy if exists "lessons files read" on storage.objects; create policy "lessons files read" on storage.objects for select to authenticated using (bucket_id = 'lessons' and public.has_access(split_part(name,'/',1)));
drop policy if exists "lessons files add" on storage.objects; create policy "lessons files add" on storage.objects for insert to authenticated with check (bucket_id = 'lessons' and public.is_admin());
drop policy if exists "lessons files edit" on storage.objects; create policy "lessons files edit" on storage.objects for update to authenticated using (bucket_id = 'lessons' and public.is_admin());
drop policy if exists "lessons files remove" on storage.objects; create policy "lessons files remove" on storage.objects for delete to authenticated using (bucket_id = 'lessons' and public.is_admin());
