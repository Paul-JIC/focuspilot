# FocusOS - Complete Setup Guide

## What We Just Built ✅

### 1. Multi-User Support

- ✅ Each user has their own account
- ✅ Data is completely separated (RLS policies)
- ✅ Custom categories per user
- ✅ Individual schedules and preferences

### 2. Context-Aware AI Navigator

- ✅ Considers current time and day of week
- ✅ Respects work hours vs family time
- ✅ Aware of weekends
- ✅ Matches tasks to energy levels
- ✅ Won't suggest work tasks during family time
- ✅ Won't suggest business tasks on weekends (unless high priority)
- ✅ Category-aware (your JoineryOS tasks != wife's tasks)

## Step-by-Step Setup (5 Minutes)

### Step 1: Fix Your Login (30 seconds)

1. Open Supabase SQL Editor:
   https://supabase.com/dashboard/project/pxxqqfhocmkyeqqqclxf/sql/new

2. Copy and paste this SQL:

   ```sql
   UPDATE auth.users
   SET email_confirmed_at = NOW(), confirmed_at = NOW()
   WHERE email = 'pauljinssan@gmail.com';

   SELECT email, email_confirmed_at FROM auth.users WHERE email = 'pauljinssan@gmail.com';
   ```

3. Click "Run"

4. You should see your email with a timestamp - you're confirmed! ✅

### Step 2: Login and Test (1 minute)

1. Go to: http://localhost:3000/login
2. Enter:
   - Email: `pauljinssan@gmail.com`
   - Password: (what you set during signup)
3. Click "Sign In"
4. You should be logged in! 🎉

### Step 3: Setup Your Context (2 minutes)

Once logged in, you'll see FocusOS dashboard. Let's customize it:

1. **Add a task** using voice or typing
2. **Set your energy** (High/Low button)
3. **Click "Tell me what to do"** - AI will suggest based on:
   - Current time
   - Day of week
   - Your energy
   - Work vs family time

### Step 4: Test Context Awareness

Try this at different times:

**During Work Hours (9 AM - 5 PM):**

- Add a business task
- Click "Tell me what to do"
- Should suggest work tasks ✅

**During Family Time (6 PM - 9 PM):**

- Same tasks list
- Click "Tell me what to do"
- Should tell you to stop working and be with family! ✅

**On Weekend:**

- Should prioritize family/personal over business ✅

## Step 5: Add Your Wife (2 minutes)

### Option A: She Signs Up Herself

1. Open incognito window
2. Go to: http://localhost:3000/signup
3. She creates her account
4. You run this SQL to confirm her:
   ```sql
   UPDATE auth.users
   SET email_confirmed_at = NOW(), confirmed_at = NOW()
   WHERE email = 'her-email@example.com';
   ```
5. She logs in!

### Option B: You Create Her Account

1. Supabase Dashboard: https://supabase.com/dashboard/project/pxxqqfhocmkyeqqqclxf/auth/users
2. Click "Add user"
3. Enter her email
4. Set "Auto Confirm User" = YES
5. She gets email, sets password, logs in!

## How It's Different for Each User

### You (Paul):

- Categories: JoineryOS, business, factory, family, health
- Work hours: 9 AM - 5 PM
- Navigator suggests JoineryOS tasks during work hours
- Won't see wife's tasks

### Your Wife:

- Categories: (whatever she wants - health, personal, family, etc.)
- Work hours: (her schedule)
- Navigator suggests her tasks based on her context
- Won't see your tasks

## The AI Is Now Smarter 🧠

Before:

- Just looked at task priority
- Suggested work tasks anytime
- Not time-aware

Now:

- ✅ Knows it's Tuesday vs Saturday
- ✅ Knows it's 2 PM vs 8 PM
- ✅ Won't suggest "Review JoineryOS project" at 7 PM
- ✅ Respects family time
- ✅ Matches energy (high energy task → high energy time)
- ✅ Each user gets personalized suggestions

## Next Steps (Optional)

### 1. Disable Email Confirmation (Recommended)

So future users don't need manual confirmation:

1. Go to: https://supabase.com/dashboard/project/pxxqqfhocmkyeqqqclxf/auth/providers
2. Click "Email"
3. UNCHECK "Confirm email"
4. Save

### 2. Add Onboarding Flow

Create a welcome screen that asks new users:

- What are your main life categories?
- What are your work hours?
- When is your family time?

### 3. Deploy to Vercel

Make it accessible from anywhere:

- Push to GitHub
- Connect to Vercel
- Add environment variables
- Deploy!

## Testing Multi-User (Right Now)

1. **You**: Login at http://localhost:3000
   - Add task: "Review Smith kitchen quote" (business)
   - Add task: "Order new saw blades" (factory)
   - Click "Tell me what to do" at 2 PM → Should suggest business task

2. **Wife**: Login in incognito window
   - Add task: "Plan family dinner" (family)
   - Add task: "Doctor appointment" (health)
   - Click "Tell me what to do" at 2 PM → Should suggest her tasks, not yours!

3. **Verify Separation**:
   - She cannot see your JoineryOS tasks
   - You cannot see her health tasks
   - Each gets AI suggestions based on their context

## Troubleshooting

**Can't login?**

- Run the SQL to confirm your email
- Check password is correct
- Check Supabase logs

**AI not working?**

- Check OPENAI_API_KEY in .env.local
- Check browser console for errors

**Wrong suggestions?**

- Check work hours in user context
- Verify current time detection
- Check task categories match yours

## Success Criteria ✅

You'll know it's working when:

- ✅ You both can login with separate accounts
- ✅ You each see only your own tasks
- ✅ AI suggests work tasks during work hours
- ✅ AI protects family time (6-9 PM)
- ✅ Weekend suggestions differ from weekday
- ✅ Voice input captures tasks properly

## What's Next?

Once this is working:

1. Use it for a week
2. Note what needs improvement
3. Deploy to Vercel for mobile access
4. Add more AI features (weekly planning, dopamine filter)
5. Invite others if you want!

---

Built for ADHD brains. Simple. Focused. Context-aware. 🎯
