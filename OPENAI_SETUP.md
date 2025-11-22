# OpenAI API Key Setup Guide

FocusPilot uses OpenAI's GPT-4 for the "What should I do now?" feature, dopamine filtering, and weekly planning. Here's how to get it set up.

## Step 1: Get Your OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click "Create new secret key"
4. Give it a name (e.g., "FocusPilot")
5. **Copy the key immediately** (you won't be able to see it again!)

## Step 2: Add API Key to FocusPilot

### Option A: Using .env.local file (Recommended for local development)

1. Open your FocusPilot project folder
2. Find the `.env.local` file (or copy from `.env.example`)
3. Open it in a text editor
4. Replace the placeholder with your actual API key:

```
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

5. Save the file
6. Restart your development server (`npm run dev`)

### Option B: Using Vercel (For deployment)

1. Go to your project on [Vercel Dashboard](https://vercel.com/dashboard)
2. Click on your FocusPilot project
3. Go to **Settings** → **Environment Variables**
4. Add a new variable:
   - **Key**: `OPENAI_API_KEY`
   - **Value**: Your OpenAI API key (starts with `sk-`)
   - **Environments**: Select all (Production, Preview, Development)
5. Click **Save**
6. Redeploy your project

## Step 3: Verify It Works

1. Open FocusPilot in your browser
2. Click the "Tell me what to do" button
3. If you see a response, it's working!
4. If you see an error about the API key, double-check your setup

## Pricing & Usage

### How much does it cost?

GPT-4 Turbo pricing (as of 2024):
- **Input**: ~$0.01 per 1K tokens (~750 words)
- **Output**: ~$0.03 per 1K tokens

For FocusPilot usage:
- Each "What should I do now?" request: ~$0.01-0.03
- **Estimated monthly cost**: $5-15 (depending on usage)

### Cost-saving tips

1. **Use it intentionally**: Don't spam the button - use it when you need guidance
2. **Start small**: Try it for a week and monitor usage at [OpenAI Usage Dashboard](https://platform.openai.com/usage)
3. **Set usage limits**: In your OpenAI account, set monthly spending limits

### Free tier & credits

- New OpenAI accounts often get $5-10 in free credits
- This is usually enough for 1-2 weeks of FocusPilot usage
- Check your account balance at [OpenAI Billing](https://platform.openai.com/account/billing/overview)

## Alternative: Use a Different Model

Want to save money? Edit `.env.local` to use GPT-3.5 Turbo instead:

```
OPENAI_MODEL=gpt-3.5-turbo
```

This is ~10x cheaper but slightly less intelligent for decision-making.

## Troubleshooting

### "OpenAI API key not configured"
- Make sure the key is in `.env.local` (local) or Vercel environment variables (production)
- Check that the key starts with `sk-`
- Restart your dev server after adding the key

### "Insufficient quota" or "Rate limit exceeded"
- Check your OpenAI account balance
- Add payment method at [OpenAI Billing](https://platform.openai.com/account/billing)
- Wait a few minutes if you hit rate limits

### "Invalid API key"
- The key might have been deleted from your OpenAI account
- Generate a new key and update your `.env.local`

## Security Best Practices

⚠️ **NEVER commit your API key to Git!**

The `.gitignore` file already excludes `.env.local`, but be careful:
- Don't share screenshots of your `.env.local` file
- Don't paste your key in public forums
- Regenerate your key if it's ever exposed

## Questions?

- OpenAI docs: [https://platform.openai.com/docs](https://platform.openai.com/docs)
- Pricing: [https://openai.com/pricing](https://openai.com/pricing)
- Support: [https://help.openai.com](https://help.openai.com)
