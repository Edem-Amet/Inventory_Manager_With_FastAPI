from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import models
from .database import engine
from .routers import book, user, auth

# Create all tables on startup if they don't already exist
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Book Inventory System",
    description="A simple FastAPI backend for managing a book inventory, "
                 "with JWT-protected admin routes for adding/editing/deleting books.",
    version="1.0.0"
)

app.include_router(book.router)
app.include_router(user.router)
app.include_router(auth.router)

# Allow the React frontend (running on a different origin/port) to call this API.
# In production, replace "*" with your actual deployed frontend URL(s).
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Welcome to the Book Inventory API"}
