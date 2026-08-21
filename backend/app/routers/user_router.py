from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database.database import get_db
from app.core.dependencies import get_current_user, get_current_admin

from app.models.user import User
from app.schemas.user import UserOut, UserUpdate
from app.services.user_service import UserService

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


# ==========================
# Profil de l'utilisateur connecté
# ==========================

@router.get("/profile",response_model=UserOut,summary="Afficher mon profil")
def get_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user


from app.schemas.user import UserOut, UserUpdate, UserPasswordChange
from app.services.auth_service import AuthService
from app.services.log_service import LogService

@router.put(
    "/profile",
    response_model=UserOut, 
    summary="Modifier mon profil"
)
def update_profile(
    user_update: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    updated_user = UserService.update_user(
        db=db,
        user=current_user,
        user_update=user_update
    )

    LogService.create_log(
        db,
        action="PROFILE_UPDATED",
        detail=f"Mise à jour du profil de {current_user.email}",
        user_id=current_user.id,
        user_email=current_user.email,
        resource_type="user",
        resource_id=current_user.id,
    )

    return updated_user


@router.put(
    "/profile/password",
    summary="Changer mon mot de passe"
)
def change_password(
    pwd_data: UserPasswordChange,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not AuthService.verify_password(pwd_data.old_password, current_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Le mot de passe actuel est incorrect."
        )

    if len(pwd_data.new_password) < 4:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Le nouveau mot de passe doit contenir au moins 4 caractères."
        )

    current_user.hashed_password = AuthService.hash_password(pwd_data.new_password)
    db.commit()

    LogService.create_log(
        db,
        action="PASSWORD_CHANGED",
        detail=f"Changement de mot de passe pour {current_user.email}",
        user_id=current_user.id,
        user_email=current_user.email,
        resource_type="user",
        resource_id=current_user.id,
    )

    return {"message": "Mot de passe modifié avec succès"}



# ==========================
from app.schemas.user import UserOut, UserUpdate, UserCreateAdmin
from app.services.auth_service import AuthService
from app.models.user import RoleEnum

@router.post(
    "/",
    response_model=UserOut,
    status_code=status.HTTP_201_CREATED,
    summary="Créer un utilisateur (Admin)"
)
def create_user(
    user_in: UserCreateAdmin,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin),
):
    if UserService.email_exists(db, user_in.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un utilisateur avec cet email existe déjà."
        )

    hashed_pw = AuthService.hash_password(user_in.password)

    new_user = UserService.create_user(db, user_in, hashed_pw)
    if user_in.role and user_in.role != RoleEnum.user:
        new_user.role = user_in.role
        db.commit()
        db.refresh(new_user)

    LogService.create_log(
        db,
        action="USER_CREATED",
        detail=f"Création de l'utilisateur {new_user.email} ({new_user.role}) par {current_admin.email}",
        user_id=current_admin.id,
        user_email=current_admin.email,
        resource_type="user",
        resource_id=new_user.id,
    )

    return new_user


@router.get(
    "/",
    response_model=list[UserOut],
    summary="Lister tous les utilisateurs"
)
def list_users(
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin)
):

    return UserService.list_users(db)


# ==========================
# Obtenir un utilisateur par ID (Admin)
# ==========================

@router.get(
    "/{user_id}",
    response_model=UserOut,
    summary="Afficher un utilisateur"
)
def get_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin)
):

    user = UserService.get_user(db, user_id)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Utilisateur introuvable"
        )

    return user


# ==========================
# Modifier un utilisateur (Admin)
# ==========================

@router.put(
    "/{user_id}",
    response_model=UserOut,
    summary="Modifier un utilisateur"
)
def update_user(
    user_id: int,
    user_update: UserUpdate,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin)
):

    user = UserService.get_user(db, user_id)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Utilisateur introuvable"
        )

    old_role = str(getattr(user.role, 'value', user.role))
    updated_user = UserService.update_user(
        db=db,
        user=user,
        user_update=user_update
    )
    new_role = str(getattr(updated_user.role, 'value', updated_user.role))

    if old_role != new_role:
        action_name = "ROLE_CHANGED"
        detail_msg = f"Rôle de {updated_user.email} modifié de {old_role} vers {new_role} par {current_admin.email}"
    else:
        action_name = "USER_UPDATED"
        detail_msg = f"Mise à jour du compte utilisateur {updated_user.email} par {current_admin.email}"

    LogService.create_log(
        db,
        action=action_name,
        detail=detail_msg,
        user_id=current_admin.id,
        user_email=current_admin.email,
        resource_type="user",
        resource_id=updated_user.id,
    )

    return updated_user


# ==========================
# Supprimer un utilisateur (Admin)
# ==========================

@router.delete(
    "/{user_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Supprimer un utilisateur"
)
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin)
):

    user = UserService.get_user(db, user_id)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Utilisateur introuvable"
        )

    target_email = user.email
    target_id = user.id

    UserService.delete_user(
        db=db,
        user=user
    )

    LogService.create_log(
        db,
        action="USER_DELETED",
        detail=f"Compte utilisateur {target_email} (ID: {target_id}) supprimé par {current_admin.email}",
        user_id=current_admin.id,
        user_email=current_admin.email,
        resource_type="user",
        resource_id=target_id,
    )

    return None