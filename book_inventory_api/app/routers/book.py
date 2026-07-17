from fastapi import APIRouter, status, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from .. import models, schemas, oauth2

router = APIRouter(
    prefix="/books",
    tags=["books"]
)


# ==========================
# Get all books
# ==========================
@router.get(
    "/",
    status_code=status.HTTP_200_OK,
    response_model=list[schemas.BookOut]
)
def get_books(db: Session = Depends(get_db)):
    books = db.query(models.Book).all()
    return books


# ==========================
# Get a single book by id
# ==========================
@router.get(
    "/{id}",
    status_code=status.HTTP_200_OK,
    response_model=schemas.BookOut
)
def get_book(id: int, db: Session = Depends(get_db)):
    book = db.query(models.Book).filter(models.Book.id == id).first()

    if book is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Book with id {id} was not found"
        )

    return book


# ==========================
# Add a new book (admin only)
# ==========================
@router.post(
    "/",
    status_code=status.HTTP_201_CREATED,
    response_model=schemas.BookOut
)
def create_book(
    new_book: schemas.BookCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(oauth2.get_current_user)
):
    book = models.Book(**new_book.dict())
    db.add(book)
    db.commit()
    db.refresh(book)
    return book


# ==========================
# Edit an existing book (admin only)
# ==========================
@router.put(
    "/{id}",
    status_code=status.HTTP_200_OK,
    response_model=schemas.BookOut
)
def update_book(
    id: int,
    updated_book: schemas.BookUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(oauth2.get_current_user)
):
    book_query = db.query(models.Book).filter(models.Book.id == id)
    book = book_query.first()

    if book is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Book with id {id} was not found"
        )

    book_query.update(updated_book.dict(), synchronize_session=False)
    db.commit()

    return book_query.first()


# ==========================
# Delete a book (admin only)
# ==========================
@router.delete(
    "/{id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_book(
    id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(oauth2.get_current_user)
):
    book_query = db.query(models.Book).filter(models.Book.id == id)
    book = book_query.first()

    if book is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Book with id {id} was not found"
        )

    book_query.delete(synchronize_session=False)
    db.commit()

    return
