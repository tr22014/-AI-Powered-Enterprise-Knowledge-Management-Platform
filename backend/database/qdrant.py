import os
from qdrant_client import QdrantClient, models

QDRANT_HOST = os.getenv("QDRANT_HOST", "qdrant")
QDRANT_PORT = int(os.getenv("QDRANT_PORT", 6333))
EMBEDDING_DIM = 768


def get_qdrant_client():
    # Attempt 1: Configured host (e.g., 'qdrant' in Docker)
    try:
        c = QdrantClient(host=QDRANT_HOST, port=QDRANT_PORT, timeout=2)
        c.get_collections()
        return c
    except Exception:
        pass

    # Attempt 2: Localhost (if running outside Docker)
    if QDRANT_HOST != "localhost":
        try:
            c = QdrantClient(host="localhost", port=QDRANT_PORT, timeout=2)
            c.get_collections()
            return c
        except Exception:
            pass

    # Attempt 3: In-memory fallback for local dev/testing without active Qdrant daemon
    print("[Qdrant] Utilisation du moteur vectoriel Qdrant In-Memory pour les tests / dev local")
    return QdrantClient(location=":memory:")


client = get_qdrant_client()


def ensure_collection(collection_name: str) -> None:
    """Crée la collection Qdrant si elle n'existe pas déjà."""
    try:
        if not client.collection_exists(collection_name):
            client.create_collection(
                collection_name=collection_name,
                vectors_config=models.VectorParams(
                    size=EMBEDDING_DIM,
                    distance=models.Distance.COSINE,
                ),
            )
    except Exception as e:
        print(f"[Qdrant] Erreur ensure_collection ({collection_name}): {e}")