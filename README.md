# CS 5356 — Building Startup Systems

My coursework for CS 5356. It starts with small HTML/Bulma and Firebase exercises and ends with AlignAI, a team task-tracking app built on react-admin and Firebase.

Each folder is its own project with its own dependencies and git history, so install and run them one at a time.

## AlignAI (final project)

`milestone-3-alignai/` is the main one. A manager creates tasks, assigns them, and asks for dated progress updates; everything is stored in Firestore. The stack is React + TypeScript (Vite), react-admin, Firebase Auth, and Firestore. Setup and the data model are in its own README.

```bash
cd milestone-3-alignai
npm install
npm run dev
```

## What's in here

- `milestone-1-KKKKSHI30/` — static site on Firebase Hosting
- `milestone-2-KKKKSHI30/` — Next.js app with NextAuth and a few API tests
- `milestone-3-alignai/` — the AlignAI app (final project)
- `milestone-3-passed9-9/` — an earlier milestone-3 attempt
- `2.14/`, `2.19/` — lab exercises on Firebase Hosting
- `3.11/` — a Next.js lab
- `nextjs-firebase-auth*/` — Firebase auth experiments in Next.js

The PDFs and Word docs at the root are the course handouts and my milestone write-ups.

Most projects need Node 18+. Run `npm install` inside whichever folder you're working on.
