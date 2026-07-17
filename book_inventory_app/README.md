# Stacks — Book Inventory Frontend

A React (Vite + Tailwind) frontend for the [Book Inventory FastAPI backend](../book_inventory_api), styled around the same conventions as your other apps (Tailwind, `rounded-3xl` cards, dark mode via a `dark` class, Framer Motion, Lucide icons).

## Design notes

- **Palette** — pulled from Apple Music's brand colors: `#EC0C6D` (pink) → `#FC3C44` (red) → `#FF7A45` (amber), used as the `spine-gradient` for the hero banner, primary buttons, and logo mark.
- **Type** — Playfair Display for headings (book titles, the hero headline) paired with Inter for UI text, so titles read like a book cover while the interface itself stays clean and legible.
- **Signature element** — the hero banner's right edge renders a row of bars at varying heights, echoing a shelf of book spines (a nod to the Apple Music promo tile you shared, reinterpreted for a library rather than reproducing its artwork/logo).
- Respects `prefers-reduced-motion`, and every interactive element has a visible focus ring.

## What's wired up

- **Auth** — register, login, JWT stored in `localStorage`, attached to every request automatically. A 401 response clears the stored token.
- **Books** — list (public), search/filter client-side, add / edit / delete (only visible and only possible once signed in, matching the backend's permissions).
- Loading skeletons, empty states, and error states with a retry button if the API is unreachable.

## Running it locally

```bash
# 1. Install dependencies
npm install

# 2. Point the frontend at your backend
cp .env.example .env
# edit .env if your API isn't running on http://127.0.0.1:8000

# 3. Start the dev server
npm run dev
```

Then visit `http://localhost:5173`. Make sure the FastAPI backend is running too (`uvicorn app.main:app --reload` from the backend project) — its `main.py` now includes CORS middleware so it accepts requests from this dev server.

## Project structure

```
src/
├── api/client.js          # axios instance + all backend calls (auth + books)
├── context/AuthContext.jsx # token state, sign in/up/out
├── components/
│   ├── Navbar.jsx
│   ├── BookCard.jsx
│   ├── BookModal.jsx       # add/edit form
│   ├── ConfirmDialog.jsx   # delete confirmation
│   └── ProtectedRoute.jsx  # available for any future admin-only pages
├── pages/
│   ├── Library.jsx         # main screen: hero, search, book list
│   ├── Login.jsx
│   ├── Register.jsx
│   └── NotFound.jsx
├── App.jsx                 # routes + dark mode toggle
└── main.jsx
```

## Next steps

- **Docker** — once you're happy with the app, I can add a `Dockerfile` (multi-stage build served via nginx) for this frontend alongside one for the FastAPI backend, plus a `docker-compose.yml` tying frontend + backend + Postgres together.
- **Deployment** — for hosting, this static build works well on Vercel/Netlify/Render/S3+CloudFront; the backend needs somewhere that runs a persistent process (Render, Railway, a VPS, etc.) plus a managed Postgres instance.

Just say the word when you're ready for either.
