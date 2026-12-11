-- Apply after 001_initial_schema.sql. Only users with app_metadata.role = 'admin'
-- can manage CMS records. app_metadata must only be changed by trusted admins.
do $$
declare
  table_name text;
  table_names text[] := array[
    'profiles',
    'projects',
    'experiences',
    'skills',
    'certifications',
    'education',
    'blog_posts',
    'blog_categories',
    'site_settings',
    'social_links'
  ];
  admin_check text := '(auth.jwt() -> ''app_metadata'' ->> ''role'') = ''admin''';
begin
  foreach table_name in array table_names loop
    execute format(
      'drop policy if exists %I on public.%I',
      'Authenticated users manage ' || table_name,
      table_name
    );
    execute format(
      'create policy %I on public.%I for all to authenticated using (%s) with check (%s)',
      'Portfolio admins manage ' || table_name,
      table_name,
      admin_check,
      admin_check
    );
  end loop;
end
$$;

drop policy if exists "Authenticated users read messages" on public.contact_messages;
drop policy if exists "Portfolio admins read messages" on public.contact_messages;
drop policy if exists "Anyone can submit contact message" on public.contact_messages;
create policy "Portfolio admins read messages" on public.contact_messages
  for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
