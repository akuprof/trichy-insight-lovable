-- Push notification subscriptions table
-- Run this in the Supabase SQL Editor to enable push notifications

CREATE TABLE IF NOT EXISTS public.push_subscriptions (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  endpoint      text NOT NULL UNIQUE,
  p256dh        text NOT NULL,
  auth          text NOT NULL,
  expiration_time bigint,
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.push_subscriptions ENABLE ROW LEVEL SECURITY;

-- Allow the service role full access (API server uses service role key)
CREATE POLICY "service_role_all" ON public.push_subscriptions
  FOR ALL USING (true) WITH CHECK (true);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_push_subs_endpoint ON public.push_subscriptions (endpoint);
