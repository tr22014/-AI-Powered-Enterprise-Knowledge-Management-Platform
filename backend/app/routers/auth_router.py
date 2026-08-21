from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from database.database import get_db
from app.core.dependencies import get_current_user

from app.models.user import User
from app.schemas.user import UserCreate, UserOut
from app.schemas.token import Token
from app.services.auth_service import AuthService

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


from app.services.log_service import LogService

# ==========================
# Inscription
# ==========================
@router.post(
    "/register",
    response_model=UserOut,
    status_code=status.HTTP_201_CREATED
)
def register(
    user: UserCreate,
    db: Session = Depends(get_db)
):
    try:
        new_user = AuthService.register(db, user)
        LogService.create_log(
            db,
            action="USER_REGISTERED",
            detail=f"Création du compte utilisateur {new_user.email}",
            user_id=new_user.id,
            user_email=new_user.email,
            resource_type="user",
            resource_id=new_user.id,
        )
        return new_user
    except ValueError as e:
        LogService.create_log(
            db,
            action="REGISTRATION_FAILED",
            detail=f"Échec création de compte pour {user.email} ({str(e)})",
            user_email=user.email,
        )
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )


# ==========================
# Connexion
# ==========================
@router.post("/login", response_model=Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
):
    try:
        user = AuthService.authenticate_user(
            db=db,
            email=form_data.username,
            password=form_data.password,
        )

        if user is None:
            LogService.create_log(
                db,
                action="LOGIN_FAILED",
                detail=f"Identifiants incorrects pour l'adresse {form_data.username}",
                user_email=form_data.username,
            )
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Email ou mot de passe incorrect",
            )

        access_token = AuthService.create_access_token(user)

        LogService.create_log(
            db,
            action="LOGIN",
            detail=f"Connexion réussie de l'utilisateur {user.email}",
            user_id=user.id,
            user_email=user.email,
        )

        return {
            "access_token": access_token,
            "token_type": "bearer",
        }
    except HTTPException:
        raise
    except Exception as e:
        print(f"[AuthRouter] Unexpected login error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Erreur d'authentification: {str(e)}"
        )


# ==========================
# Déconnexion
# ==========================
@router.post("/logout", status_code=status.HTTP_200_OK)
def logout(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    LogService.create_log(
        db,
        action="LOGOUT",
        detail=f"Déconnexion de {current_user.email}",
        user_id=current_user.id,
        user_email=current_user.email,
    )
    return {"message": "Déconnexion enregistrée"}


# ==========================
# Utilisateur connecté
# ==========================
@router.get(
    "/me",
    response_model=UserOut
)
def me(
    current_user: User = Depends(get_current_user)
):
    return current_user