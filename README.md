# Fatoora AI

A web app prototype that reads invoices with Google Gemini and organises them for review. The interface works in Arabic and English.

![Dashboard in Arabic](screenshots/dashboard-ar.png)

## What works

- Reading an uploaded PDF or image invoice with Gemini: supplier, dates, VAT, totals and line items
- Review and approval screens, reports, team and settings pages
- A built-in assistant for questions about invoices
- VAT rates and currencies for several countries

## What is still a demo

- Login, team members and the starting invoices are sample data.
- Invoices are kept in the browser's memory and disappear after a reload. There is no database yet.
- The four sample invoices return made-up data, so you can try the screens without a key.

## Run it

Needs Node.js 20 or newer.

```
npm install
copy .env.example .env
npm run dev
```

Put your key from [Google AI Studio](https://aistudio.google.com/apikey) in `.env` as `GEMINI_API_KEY`, then open http://localhost:3000.

`.env` is ignored by git. Never commit a key. If one is ever pushed, delete it in AI Studio and make a new one.

For production: `npm run build`, then `npm start` with `NODE_ENV=production`.

## Files

- `server.ts`: the Express server and the Gemini calls
- `src/components/pages/`: one file per screen
- `src/locales/`: Arabic and English text

Built with React, TypeScript, Vite and Express. Started in Google AI Studio.

Made by Hanan Dahi, AI student at Delta University.
