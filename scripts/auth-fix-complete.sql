-- Complete Auth Fix for FocusOS
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/pxxqqfhocmkyeqqqclxf/sql/new

-- Step 1: Confirm existing user's email
UPDATE auth.users
SET
  email_confirmed_at = NOW(),
  confirmed_at = NOW()
WHERE email = 'pauljinssan@gmail.com'
  AND email_confirmed_at IS NULL;

-- Step 2: Verify the user is now confirmed
SELECT
  id,
  email,
  email_confirmed_at,
  confirmed_at,
  created_at,
  CASE
    WHEN email_confirmed_at IS NOT NULL THEN '✅ CONFIRMED'
    ELSE '❌ NOT CONFIRMED'
  END as status
FROM auth.users
WHERE email = 'pauljinssan@gmail.com';

-- Success message
SELECT '✅ Auth fix complete! Try logging in at http://localhost:3000/login' as message;
