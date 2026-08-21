import time
import json
from fastapi import APIRouter, Depends, HTTPException, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database.database import SessionLocal, get_db
from app.models.message import Message, MessageRole
from app.models.source import Source
from app.models.conversation import Conversation
from app.services.rag_service import RagService
from app.services.search_service import SearchService
from app.services.auth_service import AuthService
from app.services.user_service import UserService
from app.core.dependencies import get_current_user
from app.models.user import User

router = APIRouter()


class ChatRequest(BaseModel):
    conversation_id: int
    question: str


class SearchRequest(BaseModel):
    collection_id: int
    query: str
    top_k: int = 3


@router.websocket("/ws/chat")
async def chat_websocket(websocket: WebSocket):
    await websocket.accept()
    db = SessionLocal()
    conversation_id = None
    try:
        data_text = await websocket.receive_text()
        payload = json.loads(data_text)
        token = payload.get("token")
        conversation_id = payload.get("conversation_id")
        question = payload.get("question", "").strip()

        if not token or not question:
            await websocket.send_json({"type": "error", "detail": "Données requises manquantes (token, question)."})
            await websocket.close()
            return

        # Validation Token JWT
        try:
            token_data = AuthService.decode_token(token)
            user_id = token_data.get("sub")
            if not user_id:
                raise ValueError("Sub manquant")
            current_user = UserService.get_user(db, int(user_id))
            if not current_user:
                raise ValueError("Utilisateur introuvable")
        except Exception:
            await websocket.send_json({"type": "error", "detail": "Token d'authentification invalide ou expiré."})
            await websocket.close()
            return

        # Dynamically create conversation if not provided
        from app.models.conversation import Conversation
        if conversation_id is None:
            conversation = Conversation(
                title=question[:40] + "..." if len(question) > 40 else question,
                user_id=current_user.id
            )
            db.add(conversation)
            db.commit()
            db.refresh(conversation)
            conversation_id = conversation.id
            print(f"[ChatWS] Created new conversation dynamically: ID {conversation_id}")
        else:
            conversation = db.query(Conversation).filter(Conversation.id == conversation_id).first()
            if not conversation:
                await websocket.send_json({"type": "error", "detail": "Conversation introuvable."})
                await websocket.close()
                return

            # Mettre à jour le titre de la conversation si c'est le titre par défaut ou vide
            default_titles = ["Nouvelle discussion", "Nouvelle conversation", "New Chat", "New Conversation"]
            if not conversation.title or conversation.title.strip() in default_titles:
                conversation.title = question[:40] + "..." if len(question) > 40 else question
                db.commit()
                db.refresh(conversation)

        user_role = str(getattr(current_user.role, 'value', current_user.role))
        if user_role != "admin" and conversation.user_id != current_user.id:
            await websocket.send_json({"type": "error", "detail": "Accès refusé à cette conversation."})
            await websocket.close()
            return

        collection_name = None  
        if hasattr(conversation, "collection") and conversation.collection and conversation.collection.name:
            collection_name = conversation.collection.name

        messages = (
            db.query(Message)
            .filter(Message.conversation_id == conversation_id)
            .order_by(Message.created_at)
            .all()
        )
        history = [
            {"role": str(getattr(m.role, "value", m.role)), "content": m.content}
            for m in messages
        ]

        user_msg = Message(
            conversation_id=conversation_id,
            role=MessageRole.user,
            content=question,
        )
        db.add(user_msg)
        db.commit()

        from app.services.log_service import LogService
        LogService.create_log(
            db,
            action="CHAT_QUERY_WS",
            detail=f"Question WS de {current_user.email} (Conv #{conversation_id}) : '{question[:70]}...'",
            user_id=current_user.id,
            user_email=current_user.email,
            resource_type="conversation",
            resource_id=conversation_id,
        )

        rag_service = RagService()
        full_answer_parts = []
        final_sources = []
        final_confidence = 0.85
        final_confidence_label = "Élevée"
        final_response_time = 0.0

        for event in rag_service.ask_stream(question=question, collection_name=collection_name, history=history):
            event_type = event.get("type")
            if event_type == "status":
                await websocket.send_json(event)
            elif event_type == "token":
                token_text = event.get("content", "")
                full_answer_parts.append(token_text)
                await websocket.send_json({"type": "token", "content": token_text})
            elif event_type == "done":
                final_sources = event.get("sources", [])
                final_confidence = event.get("confidence", 0.85)
                final_confidence_label = event.get("confidence_label", "Élevée")
                final_response_time = event.get("response_time_ms", 0.0)

        full_answer = "".join(full_answer_parts)

        assistant_msg = Message(
            conversation_id=conversation_id,
            role=MessageRole.assistant,
            content=full_answer,
            is_answered=True,
            confidence=float(final_confidence) if isinstance(final_confidence, (int, float)) else 0.85,
            response_time_ms=int(final_response_time),
        )
        db.add(assistant_msg)
        db.commit()
        db.refresh(assistant_msg)

        try:
            from app.models.document import Document
            for src in final_sources:
                doc_id = src.get("document_id")
                if doc_id:
                    doc_exists = db.query(Document).filter(Document.id == doc_id).first()
                    if doc_exists:
                        db.add(
                            Source(
                                message_id=assistant_msg.id,
                                document_id=doc_id,
                                chunk_text=src.get("chunk_text") or src.get("text"),
                                page_number=src.get("page_number") or src.get("page"),
                                relevance_score=src.get("relevance_score") or src.get("score"),
                            )
                        )
            db.commit()
        except Exception as src_err:
            print(f"[ChatWS] Notice Erreur enregistrement sources: {src_err}")
            db.rollback()

        done_event = {
            "type": "done",
            "conversation_id": conversation_id,
            "message_id": assistant_msg.id,
            "full_answer": full_answer,
            "sources": final_sources,
            "confidence": final_confidence,
            "confidence_label": final_confidence_label,
            "response_time_ms": final_response_time,
        }
        await websocket.send_json(done_event)
        await websocket.close()

    except WebSocketDisconnect:
        print(f"[ChatWS] Client déconnecté (Conv #{conversation_id})")
    except Exception as e:
        print(f"[ChatWS] Erreur WebSocket: {e}")
        try:
            await websocket.send_json({"type": "error", "detail": str(e)})
            await websocket.close()
        except Exception:
            pass
    finally:
        db.close()


@router.post("/chat")
def chat(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    rag_service = RagService()

    # 1. Obtenir la conversation pour récupérer la collection associée si disponible
    conversation = (
        db.query(Conversation)
        .filter(Conversation.id == request.conversation_id)
        .first()
    )

    if not conversation:
        raise HTTPException(
            status_code=404,
            detail=f"Conversation {request.conversation_id} non trouvée."
        )

    # Mettre à jour le titre de la conversation si c'est le titre par défaut ou vide
    default_titles = ["Nouvelle discussion", "Nouvelle conversation", "New Chat", "New Conversation"]
    if not conversation.title or conversation.title.strip() in default_titles:
        conversation.title = request.question[:40] + "..." if len(request.question) > 40 else request.question
        db.commit()
        db.refresh(conversation)

    user_role = str(getattr(current_user.role, 'value', current_user.role))
    if user_role != "admin" and conversation.user_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Accès refusé à cette conversation"
        )

    collection_name = None  # None = recherche globale sur toutes les collections
    if hasattr(conversation, "collection") and conversation.collection and conversation.collection.name:
        collection_name = conversation.collection.name

    # 2. Récupérer l'historique de la conversation
    messages = (
        db.query(Message)
        .filter(Message.conversation_id == request.conversation_id)
        .order_by(Message.created_at)
        .all()
    )

    history = [
        {
            "role": str(getattr(message.role, "value", message.role)),
            "content": message.content,
        }
        for message in messages
    ]

    # 3. Enregistrer le message de l'utilisateur
    user_message = Message(
        conversation_id=request.conversation_id,
        role=MessageRole.user,
        content=request.question,
    )
    db.add(user_message)
    db.commit()

    from app.services.log_service import LogService
    LogService.create_log(
        db,
        action="CHAT_QUERY",
        detail=f"Question de {current_user.email} (Conv #{request.conversation_id}) : '{request.question[:70]}...'",
        user_id=current_user.id,
        user_email=current_user.email,
        resource_type="conversation",
        resource_id=request.conversation_id,
    )

    # 4. Exécuter le pipeline RAG (Retriever Qdrant/Postgres + Re-ranker + Ollama LLM)
    start_time = time.perf_counter()

    response = rag_service.ask(
        question=request.question,
        collection_name=collection_name,
        history=history,
    )

    elapsed_ms = int((time.perf_counter() - start_time) * 1000)

    # 5. Enregistrer le message de l'assistant IA
    conf = response.get("confidence")
    if isinstance(conf, (int, float)):
        numeric_confidence = float(conf)
    else:
        numeric_confidence = 0.85 if response.get("is_answered", True) else 0.3

    assistant_message = Message(
        conversation_id=request.conversation_id,
        role=MessageRole.assistant,
        content=response["answer"],
        is_answered=response.get("is_answered", True),
        confidence=numeric_confidence,
        response_time_ms=elapsed_ms,
    )

    db.add(assistant_message)
    db.commit()
    db.refresh(assistant_message)

    # 6. Enregistrer les sources citées
    try:
        from app.models.document import Document
        for src in response.get("sources", []):
            doc_id = src.get("document_id")
            if doc_id:
                doc_exists = db.query(Document).filter(Document.id == doc_id).first()
                if doc_exists:
                    db.add(
                        Source(
                            message_id=assistant_message.id,
                            document_id=doc_id,
                            chunk_text=src.get("chunk_text") or src.get("text"),
                            page_number=src.get("page_number") or src.get("page"),
                            relevance_score=src.get("relevance_score") or src.get("score"),
                        )
                    )
        db.commit()
    except Exception as src_err:
        print(f"[ChatRouter] Notice: Erreur lors de l'enregistrement des sources en BDD ({src_err})")
        db.rollback()

    response["response_time_ms"] = elapsed_ms
    return response


@router.post("/search")
def search(
    request: SearchRequest,
    db: Session = Depends(get_db),
):
    return SearchService.search(
        db=db,
        collection_id=request.collection_id,
        query=request.query,
        top_k=request.top_k,
    )