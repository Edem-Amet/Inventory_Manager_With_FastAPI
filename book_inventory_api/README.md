# Book Inventory System — FastAPI

A backend-only Book Inventory API built with **FastAPI**, **PostgreSQL**, and **SQLAlchemy ORM**, with JWT-based authentication protecting the write operations (an "admin panel" style setup — anyone can view the inventory, only logged-in users can add/edit/delete books).

---

## 1. System Overview

The system exposes a REST API for managing a book inventory:

- **Public** — anyone can list all books or fetch a single book by id.
- **Protected (admin)** — a client must register and log in to get a JWT access token before they can add, edit, or delete books.

**Request flow:**

1. A client (Postman, a script, or later a React frontend) sends an HTTP request to a FastAPI route.
2. For protected routes, FastAPI's `Depends(oauth2.get_current_user)` reads the `Authorization: Bearer <token>` header, decodes the JWT, and loads the corresponding user from PostgreSQL. If the token is missing/invalid/expired, the request is rejected with `401 Unauthorized` before it ever reaches the route logic.
3. The route handler uses a SQLAlchemy `Session` to run the requested operation against the `books` (or `users`) table in PostgreSQL.
4. The ORM result is serialized through a Pydantic response schema and returned as JSON.

### Architecture diagram

```
                        ┌────────────────────┐
                        │       Client        │
                        │ (Postman / React /  │
                        │   curl / Swagger)   │
                        └─────────┬────────────┘
                                  │ HTTPS (JSON)
                                  ▼
                        ┌────────────────────┐
                        │   FastAPI App       │
                        │   (Uvicorn server)  │
                        ├────────────────────┤
                        │  Routers:           │
                        │   /login  (auth)    │
                        │   /users  (auth)    │
                        │   /books  (CRUD)    │
                        └─────────┬────────────┘
                                  │
                 ┌────────────────┼────────────────┐
                 ▼                                  ▼
      ┌─────────────────────┐          ┌─────────────────────────┐
      │  oauth2.py           │          │  Pydantic schemas        │
      │  JWT create/verify   │          │  request/response models │
      │  get_current_user()  │          └─────────────────────────┘
      └─────────┬────────────┘
                 │ validates token, loads user
                 ▼
      ┌─────────────────────────────────────────┐
      │        SQLAlchemy ORM (models.py)         │
      │        Session via database.py            │
      └─────────────────┬───────────────────────┘
                         ▼
               ┌───────────────────┐
               │   PostgreSQL DB    │
               │  tables: books,    │
               │           users    │
               └───────────────────┘
```

---

## 2. Database Design

**`books` table**

| Column        | Type      | Constraints                  |
|---------------|-----------|-------------------------------|
| id            | Integer   | Primary Key                   |
| title         | String    | Not Null                      |
| author        | String    | Not Null                      |
| num_of_pages  | Integer   | Not Null                      |
| created_at    | Timestamp | Not Null, default `now()`     |

**`users` table** (supports the login/admin panel)

| Column      | Type      | Constraints                    |
|-------------|-----------|----------------------------------|
| id          | Integer   | Primary Key                      |
| email       | String    | Not Null, Unique                 |
| password    | String    | Not Null (bcrypt hash, never plain text) |
| created_at  | Timestamp | Not Null, default `now()`        |

There's no foreign key between `books` and `users` — every logged-in user manages the same shared inventory, rather than owning individual books, since the assignment describes one inventory rather than per-user collections.

---

## 3. API Design

| Operation      | Method | Endpoint       | Auth required | Request body                                | Success response |
|----------------|--------|----------------|----------------|----------------------------------------------|-------------------|
| Register       | POST   | `/users/`      | No             | `{ "email": str, "password": str }`          | `201` + user (no password) |
| Login          | POST   | `/login`       | No             | form fields: `username` (email), `password`  | `200` + `{ access_token, token_type }` |
| Get all books  | GET    | `/books/`      | No             | —                                              | `200` + list of books |
| Get one book   | GET    | `/books/{id}`  | No             | —                                              | `200` + book, or `404` |
| Add a book     | POST   | `/books/`      | **Yes**        | `{ "title": str, "author": str, "num_of_pages": int }` | `201` + created book |
| Edit a book    | PUT    | `/books/{id}`  | **Yes**        | `{ "title": str, "author": str, "num_of_pages": int }` | `200` + updated book, or `404` |
| Delete a book  | DELETE | `/books/{id}`  | **Yes**        | —                                              | `204`, or `404` |

Protected routes expect an `Authorization: Bearer <token>` header, using the token returned by `/login`.

Full interactive docs (auto-generated by FastAPI) are available at `/docs` (Swagger UI) and `/redoc` once the server is running.

---

## 4. Project Structure

```
book_inventory_api/
├── app/
│   ├── main.py          # creates the FastAPI app, includes routers, creates DB tables
│   ├── database.py       # SQLAlchemy engine, session, get_db() dependency
│   ├── models.py         # ORM models: Book, User
│   ├── schemas.py        # Pydantic request/response schemas
│   ├── utils.py           # password hashing (bcrypt)
│   ├── oauth2.py          # JWT creation/verification, get_current_user() dependency
│   └── routers/
│       ├── book.py        # /books CRUD endpoints
│       ├── user.py        # /users registration endpoint
│       └── auth.py        # /login endpoint
├── requirements.txt
├── .env.example           # copy to .env and fill in your own values
└── README.md
```

This mirrors a standard layered FastAPI setup: **routers** (HTTP layer) → **schemas** (validation) → **models** (ORM/DB layer), with **database.py** and **oauth2.py** as shared infrastructure.

---

## 5. Running it locally

```bash
# 1. Create and activate a virtual environment
python -m venv venv
source venv/bin/activate        # on Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure environment variables
cp .env.example .env
# edit .env with your PostgreSQL credentials and a real SECRET_KEY

# 4. Make sure PostgreSQL is running and the database in .env exists

# 5. Run the API (tables are auto-created on startup)
uvicorn app.main:app --reload
```

Then visit `http://127.0.0.1:8000/docs` for interactive Swagger docs.

### Quick test flow
1. `POST /users/` — register with an email + password.
2. `POST /login` — log in (form fields `username`/`password`) to get an `access_token`.
3. In Swagger, click **Authorize** and paste the token, or add `Authorization: Bearer <token>` manually.
4. `POST /books/` — add a book.
5. `GET /books/` — confirm it shows up (works without a token too).

---

## Notes on scope / next steps

This implementation covers exactly what the assignment asks for (CRUD on a `Book` entity, clean project structure) plus a JWT login/register layer as an extra, since an admin-style panel needs a way to distinguish "anyone can view" from "only logged-in users can edit". It does **not** yet include Kafka, since that wasn't part of the assignment — that's a good next layer to add on top of this once the core CRUD is submitted (e.g. publishing an event to Kafka whenever a book is added/edited/deleted, for something else to consume later).
