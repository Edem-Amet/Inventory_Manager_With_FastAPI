from datetime import datetime
from pydantic import BaseModel, EmailStr, Field, ConfigDict


# ==========================
# Book schemas
# ==========================

# Shared fields used for both create and update requests
class BookBase(BaseModel):
    title: str
    author: str
    num_of_pages: int = Field(gt=0, description="Number of pages must be positive")


# Payload for creating a book (POST)
class BookCreate(BookBase):
    pass


# Payload for editing a book (PUT) - same shape as create
class BookUpdate(BookBase):
    pass


# Shape returned to the client
class BookOut(BookBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# ==========================
# User / auth schemas
# ==========================

class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: EmailStr
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    user_id: int | None = None
