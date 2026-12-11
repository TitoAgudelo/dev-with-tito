-- The server reads and writes leads with the service_role key.
-- Newer Supabase projects don't grant table privileges to the API roles automatically,
-- so without these grants the panel fails with "permission denied for table leads".
-- RLS stays enabled with no policies: anon and authenticated still can't touch these tables.

grant usage on schema public to service_role;
grant select, insert, update, delete on table public.leads to service_role;
grant select, insert, update, delete on table public.lead_notes to service_role;
grant usage on type public.lead_status to service_role;
