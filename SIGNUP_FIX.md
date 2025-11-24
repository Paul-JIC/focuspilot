# Signup Issue Fix

## Problem

Getting "Database error saving new user" when trying to sign up.

## Quick Fix Options

### Option 1: Disable Email Confirmation (Easiest for Testing)

1. Go to Supabase Dashboard: https://supabase.com/dashboard/project/pxxqqfhocmkyeqqqclxf/auth/providers
2. Scroll to "Auth Providers" → Email
3. **UNCHECK** "Confirm email"
4. Save
5. Try signing up again - should work instantly!

### Option 2: Check Supabase Logs (Debug the Error)

1. Go to: https://supabase.com/dashboard/project/pxxqqfhocmkyeqqqclxf/logs/explorer
2. Look for errors from the last few minutes
3. The trigger error will show what went wrong

### Option 3: Manually Create User (Temporary)

1. Go to: https://supabase.com/dashboard/project/pxxqqfhocmkyeqqqclxf/auth/users
2. Click "Add user" (top right)
3. Enter:
   - Email: pauljinssan@gmail.com
   - Password: (whatever you want)
   - Auto Confirm User: YES (check this!)
4. Click "Create user"
5. Go back to http://localhost:3000/login
6. Login with those credentials

## Recommended: Option 1

For your use case (just you and wife), disable email confirmation. It's simpler and you both can sign up instantly without needing to check email.

Once you're in, you can re-enable it later if needed.
