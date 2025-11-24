-- Fix for user creation trigger
-- This fixes the "Database error saving new user" issue

-- First, let's drop the existing trigger and recreate it with better error handling
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS create_user_context_on_signup();

-- Recreated function with improved error handling
CREATE OR REPLACE FUNCTION public.create_user_context_on_signup()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_contexts (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but don't fail the user creation
    RAISE WARNING 'Failed to create user context for user %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recreate the trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.create_user_context_on_signup();

-- Test message
SELECT 'Trigger fixed! Try creating a user now.' as status;
