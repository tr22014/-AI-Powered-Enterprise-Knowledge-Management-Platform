from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.formparsers import MultiPartParser

# Configure MultiPartParser to allow uploads up to 100 MB
MultiPartParser.max_part_size = 100 * 1024 * 1024
MultiPartParser.spool_max_size = 100 * 1024 * 1024

from app.routers.auth_router import router as auth_router
from app.routers.user_router import router as user_router
from app.routers.document_router import router as document_router
from app.routers.collection_router import router as collection_router
from app.routers.conversation_router import router as conversation_router
from app.routers.admin_router import router as admin_router
from app.routers.log_router import router as log_router
from app.routers.search_router import router as search_router
from app.routers.chat_router import router as chat_router
from app.routers.analytics_router import router as analytics_router

from database.database import Base, engine
import app.models

# Assure la création automatique des tables en base de données au démarrage
try:
    Base.metadata.create_all(bind=engine)
except Exception as e:
    print(f"[Main] Notice lors de la création des tables: {e}")

app = FastAPI(title="Enterprise AI RAG API")

# Configuration CORS pour autoriser le frontend (http://localhost:3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:8000", "http://127.0.0.1:8000"],
    allow_origin_regex=r"https?://.*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    max_age=600,
)




import threading

def preload_models_bg():
    # 1. Preload Embedding Model
    try:
        print("[Startup] Préchargement du modèle d'embedding...")
        from rag.embedder import get_model
        get_model()
        print("[Startup] Modèle d'embedding préchargé avec succès !")
    except Exception as e:
        print(f"[Startup] Échec du préchargement du modèle d'embedding : {e}")

    # 2. Preload Ollama LLM Model
    try:
        print("[Startup] Préchargement du modèle LLM Ollama...")
        from app.services.generator import Generator
        gen = Generator()
        # Send an empty chat message with keep_alive to load the model into memory
        gen.client.chat(model=gen.model, messages=[], keep_alive=gen.keep_alive)
        print(f"[Startup] Modèle LLM Ollama ({gen.model}) préchargé avec succès !")
    except Exception as e:
        print(f"[Startup] Échec du préchargement du modèle LLM Ollama : {e}")

@app.on_event("startup")
def startup_event():
    # Run preloading in a background thread to prevent blocking FastAPI startup
    threading.Thread(target=preload_models_bg, daemon=True).start()


@app.get("/")
def home():
    return {"message": "RAG API is running"}


app.include_router(auth_router)
app.include_router(user_router)
app.include_router(document_router)
app.include_router(collection_router)
app.include_router(conversation_router)
app.include_router(admin_router)
app.include_router(log_router)
app.include_router(search_router)
app.include_router(chat_router)
app.include_router(analytics_router)