# Contact Manager

A responsive Contact Management Web App built with React.js and plain CSS — no UI libraries, no Redux, no backend.

## Features

- **View contacts** — table on desktop, cards on mobile
- **Add / Edit contacts** — modal form with inline validation
- **Delete contacts** — confirmation dialog before removal
- **Search** — live search across name, email, phone, and company
- **Filter** — All / Active / Inactive tabs with live counts
- **Contact detail view** — full read-only modal for any contact
- **Responsive** — works at 320px, 375px, 425px, and 768px+
- **Empty states** — context-aware messages for search, filter, and empty list
- **Floating Action Button** — mobile-only add button so the header stays clean

## Tech Stack

- React 18
- Vite
- Plain CSS (no Tailwind, no CSS-in-JS)
- Local state only (`useState`, `useMemo`)
- Mock data (15 sample contacts)

## Setup

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`

## Build

```bash
npm run build
```

Output goes to `dist/`. Preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ContactDetail/
│   ├── ContactForm/
│   ├── ContactTable/
│   ├── DeleteConfirm/
│   ├── EmptyState/
│   ├── FilterTabs/
│   ├── Header/
│   ├── Modal/
│   ├── SearchBar/
│   └── StatusBadge/
├── data/
│   └── contacts.js       # 15 mock contacts
├── hooks/
│   └── useContacts.js    # all state & CRUD logic
├── styles/
│   ├── global.css
│   └── App.css
├── utils/
│   └── validation.js     # form validation
└── App.jsx
```
