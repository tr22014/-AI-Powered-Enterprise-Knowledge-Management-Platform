from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Base de données
    database_url: str = "postgresql://postgres:root@localhost:5432/Rag_Chatbot"

    # Authentification
    secret_key: str = "1c2f0c95656bfd68028710247fab332d5045d55dad31787a00b938fa3d94c9c7"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60

    # Upload
    upload_dir: str = "uploads"

    # Embeddings
    embedding_model_name: str = "sentence-transformers/paraphrase-multilingual-mpnet-base-v2"
    embedding_dimension: int = 768

    # Chunking
    chunk_size: int = 500
    chunk_overlap: int = 50

    # Redis (Celery)
    redis_url: str = "redis://redis:6379/0"

    # Qdrant
    qdrant_url: str = "http://localhost:6333"

    # Ollama
    ollama_host: str = "http://ollama:11434"
    ollama_base_url: str = "http://ollama:11434/"
    ollama_model: str = "qwen2.5:3b"
    ollama_keep_alive: str = "30m"

    # Vision LLM
    enable_vision_llm: bool = True
    vision_model: str = "llava"

    # RAG Retrieval & Reranking Settings
    retrieval_top_k: int = 10
    rerank_top_k: int = 3

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()