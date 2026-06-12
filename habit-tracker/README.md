# Habit Tracker

A simple React + Vite habit tracker with daily check-ins, streaks, and a 30-day heatmap. Data persists in the browser via localStorage.

## Run locally
```
npm install
npm run dev
```

## Deploy to Vercel (free)
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Vite (auto-detected). Click Deploy.
4. Vercel gives you a live URL like `habit-tracker.vercel.app`.

## Deploy to Netlify (free, alternative)
1. Push to GitHub.
2. netlify.com → Add new site → Import from Git.
3. Build command: `npm run build`, publish directory: `dist`.
4. Deploy.

## Deploy without GitHub (drag and drop)
1. Run `npm install && npm run build` locally — creates a `dist/` folder.
2. Go to app.netlify.com/drop and drag the `dist` folder in.
