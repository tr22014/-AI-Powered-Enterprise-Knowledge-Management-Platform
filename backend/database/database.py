from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from app.core.config import settings
from sqlalchemy import text

# URL de connexion PostgreSQL
DATABASE_URL = settings.database_url


def create_resilient_engine():
    # Helper to check if psycopg2/postgresql
    connect_args = {}
    if "postgresql" in DATABASE_URL:
        connect_args = {"connect_timeout": 2}

    try:
        eng = create_engine(DATABASE_URL, pool_pre_ping=True, connect_args=connect_args)
        with eng.connect() as conn:
            conn.execute(text("SELECT 1"))
        return eng
    except Exception:
        pass

    # Try localhost postgres if configured host (e.g., 'postgres' in docker) failed
    if "@postgres:" in DATABASE_URL:
        alt_url = DATABASE_URL.replace("@postgres:", "@localhost:")
        try:
            eng = create_engine(alt_url, pool_pre_ping=True, connect_args=connect_args)
            with eng.connect() as conn:
                conn.execute(text("SELECT 1"))
            return eng
        except Exception:
            pass

    # Fallback to local SQLite DB for standalone local development/tests
    print("[Database] PostgreSQL non joignable. Utilisation de la base SQLite locale pour les tests/développement.")
    sqlite_url = "sqlite:///./rag_chatbot.db"
    return create_engine(sqlite_url, connect_args={"check_same_thread": False})


engine = create_resilient_engine()

# Fabrique de sessions  
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


# Classe de base pour les modèles
Base = declarative_base()

def get_db():
    """
    Crée une session de base de données pour chaque requête
    et la ferme automatiquement à la fin.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()