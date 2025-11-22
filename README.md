# FocusOS - Your ADHD Operating System

An external executive function system designed specifically for managing ADHD. FocusOS helps you stay focused, prioritize tasks, and make decisions without overwhelming your cognitive load.

**Executive Function, Externalized.**

## ✨ Key Features

- **🧭 AI Navigator**: "What should I do now?" - GPT-4 picks your next action based on energy, time, and priorities
- **✅ Daily Limit**: Maximum 3 tasks per day (ADHD-friendly, prevents overwhelm)
- **💡 Idea Parking Lot**: Capture ideas without context-switching
- **📁 One Active Module Rule**: Prevents working on multiple JoineryOS projects simultaneously
- **⚡ Energy-Aware**: Matches tasks to your current energy level
- **🛡️ Dopamine Filter**: AI helps identify impulsive ideas vs genuine priorities
- **📱 Mobile-First**: Large touch targets, clear visual hierarchy

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up OpenAI API Key

1. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
3. Add your API key to `.env.local`:
   ```
   OPENAI_API_KEY=sk-your-api-key-here
   ```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 How to Use

### Daily Workflow

1. **Start your day**: Open FocusOS
2. **Add 1-3 tasks**: More than 3 is overwhelming
3. **Click "What should I do now?"**: AI picks your next action
4. **Complete the task**: Mark it done
5. **Repeat**: Let the AI guide you through your day

### Idea Management

- Got a new idea? Park it in the Idea Parking Lot
- Review ideas weekly
- Convert promising ideas to tasks (one at a time!)

### JoineryOS Module Management

- Start one module at a time
- Park it if you need to switch contexts
- Complete it before starting another

## 🛠️ Tech Stack

- **Framework**: Next.js 15 + React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand with localStorage persistence
- **AI**: OpenAI GPT-4
- **Deployment**: Vercel

## 📂 Project Structure

```
app/
├── api/gpt/              # AI endpoints
│   ├── navigator/        # "What should I do now?"
│   ├── dopamine-filter/  # Impulse detection
│   └── weekly-plan/      # Weekly planning
├── components/
│   ├── ui/               # Reusable UI components
│   └── features/         # Feature components
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and helpers
├── store/                # Zustand store
└── types/                # TypeScript definitions
```

## 🎨 ADHD-Friendly Design Principles

1. **One Thing at a Time**: Max 3 tasks visible
2. **Clear Visual Hierarchy**: Large text, obvious buttons
3. **Large Touch Targets**: Minimum 44px for mobile
4. **Simple Color Coding**: Category and priority badges
5. **Immediate Feedback**: Actions happen instantly
6. **No Overwhelming Choices**: AI makes decisions for you

## 🚢 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add `OPENAI_API_KEY` to Environment Variables
4. Deploy!

### Manual Deployment

```bash
npm run build
npm start
```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |
| `OPENAI_MODEL` | Model to use (default: gpt-4-turbo-preview) | No |

## 🔮 Future Features (V2+)

- [ ] Voice input for hands-free capture
- [ ] Calendar integration
- [ ] Family mode (shared household tasks)
- [ ] Accountability partner portal
- [ ] Progress analytics
- [ ] Mobile app (React Native)
- [ ] Pomodoro timer integration

## 🤝 Contributing

This is a personal tool built for Paul's ADHD management. Feel free to fork and adapt for your own needs!

## 📄 License

MIT

## 💡 Philosophy

FocusOS is built on the principle that **external structure replaces internal executive function**. Instead of trying to fix ADHD, we build systems that work *with* how ADHD brains operate.

**Your brain runs on FocusOS. Simple. Focused. One thing at a time.**
