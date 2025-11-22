# FocusPilot - Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Get Your OpenAI API Key (2 minutes)

1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy the key (starts with `sk-`)

### Step 2: Add API Key to FocusPilot (1 minute)

Open `.env.local` and paste your key:

```
OPENAI_API_KEY=sk-your-key-here
```

Save the file.

### Step 3: Start the App (2 minutes)

```bash
npm run dev
```

Open http://localhost:3000

## ✅ You're Ready!

Try these first steps:

1. **Add a task**: Click "Add Task"
2. **Ask for guidance**: Click "What should I do now?"
3. **Park an idea**: Use the Idea Parking Lot

## 📱 Mobile Tip

Add FocusPilot to your phone's home screen:
- **iPhone**: Open in Safari → Share → Add to Home Screen
- **Android**: Chrome menu → Add to Home Screen

## 🚢 Deploy to Vercel (Optional)

1. Push code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add `OPENAI_API_KEY` to environment variables
5. Deploy!

## 💡 Tips for ADHD Success

- **Use the AI Navigator**: When stuck, click "What should I do now?"
- **Respect the 3-task limit**: More tasks = overwhelm
- **Park ideas immediately**: Don't let shiny ideas derail you
- **One module at a time**: Finish or park before starting new JoineryOS work

## 🆘 Troubleshooting

**"OpenAI API key not configured"**
→ Check `.env.local` has your key and restart dev server

**Build errors**
→ Delete `.next` folder and `node_modules`, then `npm install` again

**Can't add more than 3 tasks**
→ That's by design! Complete one first.

## 📚 Full Documentation

- Setup guide: `OPENAI_SETUP.md`
- Full README: `README.md`

---

**Remember: Simple. Focused. One thing at a time.**
