-- Manually confirm user email
-- Run this in Supabase SQL Editor to confirm pauljinssan@gmail.com

UPDATE auth.users
SET email_confirmed_at = NOW()
WHERE email = 'pauljinssan@gmail.com';

SELECT
  email,
  email_confirmed_at,
  created_at
FROM auth.users
WHERE email = 'pauljinssan@gmail.com';
