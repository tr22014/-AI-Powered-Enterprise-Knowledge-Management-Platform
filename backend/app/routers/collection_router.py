from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.collection import CollectionCreate, CollectionUpdate, CollectionOut
from app.services.collection_service import CollectionService
from app.services.log_service import LogService

router = APIRouter(
    prefix="/collections",
    tags=["Collections"]
)


@router.post("/", response_model=CollectionOut, status_code=status.HTTP_201_CREATED)
def create_collection(
    collection: CollectionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    created = CollectionService.create_collection(db, collection)
    LogService.create_log(
        db,
        action="COLLECTION_CREATED",
        detail=f"Collection '{created.name}' créée par {current_user.email}",
        user_id=current_user.id,
        user_email=current_user.email,
        resource_type="collection",
        resource_id=created.id,
    )
    return created


@router.get("/", response_model=list[CollectionOut])
def list_collections(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return CollectionService.list_collections(db)


@router.get("/{collection_id}", response_model=CollectionOut)
def get_collection(
    collection_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    collection = CollectionService.get_collection(db, collection_id)

    if collection is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Collection introuvable")

    return collection


@router.put("/{collection_id}", response_model=CollectionOut)
def update_collection(
    collection_id: int,
    collection_update: CollectionUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    collection = CollectionService.get_collection(db, collection_id)

    if collection is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Collection introuvable")

    updated = CollectionService.update_collection(db, collection, collection_update)
    LogService.create_log(
        db,
        action="COLLECTION_UPDATED",
        detail=f"Collection '{updated.name}' modifiée par {current_user.email}",
        user_id=current_user.id,
        user_email=current_user.email,
        resource_type="collection",
        resource_id=updated.id,
    )
    return updated


@router.delete("/{collection_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_collection(
    collection_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    collection = CollectionService.get_collection(db, collection_id)

    if collection is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Collection introuvable")

    col_name = collection.name
    col_id = collection.id

    CollectionService.delete_collection(db, collection)

    LogService.create_log(
        db,
        action="COLLECTION_DELETED",
        detail=f"Collection '{col_name}' (ID: {col_id}) supprimée par {current_user.email}",
        user_id=current_user.id,
        user_email=current_user.email,
        resource_type="collection",
        resource_id=col_id,
    )
    return None