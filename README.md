# Split-the-Bill Calculator

A clean, professional bill-splitting calculator built with React + Vite. Enter the total bill, number of people, and tip percentage to instantly calculate each person's exact share.

## Features

- 💸 Calculate exact per-person share (bill + tip)
- 🎯 Quick-select tip presets (0%, 5%, 10%, 15%, 18%, 20%, 25%) or enter a custom %
- 👥 Individual person cards for groups up to 10
- 📊 Full breakdown: bill total, tip amount, grand total
- ✨ Animated, glassmorphism dark UI — mobile responsive
- 🚀 Ready to deploy to Vercel

## Author

**Rajam Keertha** · keerthana9100@gmail.com

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework preset: **Vite**
4. Click Deploy — done!

Or use the Vercel CLI:

```bash
npx vercel --prod
```

## Tech Stack

- React 18
- Vite 6
- Vanilla CSS (glassmorphism dark theme)
- Google Fonts (Inter + Outfit)
