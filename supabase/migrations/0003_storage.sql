-- ============================================================================
-- 0003_storage.sql — Storage buckets
--   trade-charts : public-read chart screenshots (admin upload only)
--   certificates : payout certificates / verifications (admin only)
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('trade-charts', 'trade-charts', true, 5242880,
   array['image/png', 'image/jpeg', 'image/webp']),
  ('certificates', 'certificates', false, 10485760,
   array['image/png', 'image/jpeg', 'image/webp', 'application/pdf'])
on conflict (id) do nothing;

-- Anyone can view chart screenshots (bucket is public, this covers the API).
create policy "trade_charts_public_read" on storage.objects
  for select using (bucket_id = 'trade-charts');

-- Only admins can manage chart screenshots.
create policy "trade_charts_admin_insert" on storage.objects
  for insert with check (bucket_id = 'trade-charts' and public.is_admin());
create policy "trade_charts_admin_update" on storage.objects
  for update using (bucket_id = 'trade-charts' and public.is_admin());
create policy "trade_charts_admin_delete" on storage.objects
  for delete using (bucket_id = 'trade-charts' and public.is_admin());

-- Certificates: fully private to admins.
create policy "certificates_admin_all" on storage.objects
  for all using (bucket_id = 'certificates' and public.is_admin())
  with check (bucket_id = 'certificates' and public.is_admin());
