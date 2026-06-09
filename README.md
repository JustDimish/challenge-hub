# Challenge Hub

A personal goal-tracking app for long-term measurable challenges — "Read 20 books", "Complete 100 workouts", "Build 12 projects". Track progress, hit milestones, and unlock achievements as numbers climb toward your goal.

**What problem it solves:** Most habit apps just ask "did you do it today?" — Challenge Hub asks "how close are you to finishing something real?"

## Stack

- **Frontend:** React + Vite + CSS Modules
- **Backend:** Express.js
- **Database:** SQLite (better-sqlite3)

## Run locally

```bash
npm run install:all   # install all dependencies once
npm run dev           # starts frontend (localhost:5173) + backend (localhost:3001)
```

## Features

- Dashboard with challenge cards, progress bars, and next milestone
- Challenge detail page with full progress history and add-progress form
- Auto milestones at 25 / 50 / 75 / 100% of target
- Achievement system: First Step, Quarter Way There, Halfway Hero, Consistent Contributor, Challenge Conqueror
- Stats page with category breakdown and 8-week activity chart
- Floating + button to create new challenges
