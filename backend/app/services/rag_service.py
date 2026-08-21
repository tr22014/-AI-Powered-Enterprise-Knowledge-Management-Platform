import time
from rag.retriever import Retriever
from app.services.generator import Generator


MIN_SCORE_THRESHOLD = 0.10
CONFIDENCE_HIGH = 0.70
CONFIDENCE_MEDIUM = 0.30


class RagService:

    def __init__(self):
        self.retriever = Retriever()
        self.generator = Generator()

    def get_query_type(self, question: str) -> str:
        # First layer: quick keyword check for instant greeting routing (0ms)
        q = question.strip().lower().rstrip(".!?,")
        greetings = [
            "bonjour", "salut", "hello", "hi", "coucou", "bonsoir", "hey",
            "comment vas tu", "comment vas-tu", "comment allez vous", "comment allez-vous",
            "ca va", "ça va", "how are you", "super", "parfait", "d'accord", "ok", "daccord",
            "qui es tu", "qui es-tu", "qui etes vous", "qui êtes-vous",
            "presente toi", "présente toi", "présente-toi",
            "merci", "merci beaucoup", "thanks", "thank you", "chokran", "ahlan", "marhaba", "salam"
        ]
        if q in greetings or any(f" {g} " in f" {q} " for g in greetings):
            return "CONVERSATIONAL"

        # Check for meta capability keywords
        meta_keywords = [
            "what can i ask", "what topics do you", "do you have any document",
            "do you have anything on", "what's in your knowledge base", "what is in your knowledge base",
            "what do you cover", "what can you do", "que puis-je te demander",
            "que puis-je vous demander", "quels sujets", "quels documents",
            "qu'est-ce que tu peux faire", "qu'est-ce que vous pouvez faire",
            "can i ask you about"
        ]
        if any(kw in q for kw in meta_keywords):
            return "META_CAPABILITY"

        # Second layer: Ollama 4-way classification
        return self.generator.classify_query_type(question)

    def is_greeting(self, question: str) -> bool:
        return self.get_query_type(question) == "CONVERSATIONAL"

    def is_followup(self, question: str) -> bool:
        q = question.strip().lower()
        keywords = [
            "explique", "détaille", "detailler", "détail", "details", "détails",
            "donne plus", "en savoir plus", "continue", "dis moi", "dis-moi",
            "peux tu", "peux-tu", "plus d'informations", "plus d infos",
            "plus d'info", "plus d'infos", "tell me more", "explain", "elaborate",
            "et sinon", "et aussi", "pourquoi", "comment", "exemple", "exemples",
            "développe", "developpe", "plus de", "de plus",
            "ce concept", "ce sujet", "ce projet", "ce terme", "cette", "ces", "cet",
            "et ", "il ", "elle ", "ils ", "elles ", "quand ", "qui ", "inventé", "invente",
            "créé", "cree", "fondé", "fonde"
        ]
        return any(k in q for k in keywords)

    def get_status_message(self, question: str, stage: str) -> str:
        q_lower = question.lower()
        is_english = any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"])
        is_arabic = any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"])

        stages = {
            "greeting": {
                "fr": "Génération de la salutation...",
                "en": "Generating greeting...",
                "ar": "جاري إنشاء الترحيب..."
            },
            "retrieving": {
                "fr": "Recherche dans la base de connaissances...",
                "en": "Searching the knowledge base...",
                "ar": "جاري البحث في قاعدة المعرفة..."
            },
            "generating": {
                "fr": "Synthèse de la réponse...",
                "en": "Synthesizing answer...",
                "ar": "جاري تجميع الإجابة..."
            }
        }

        lang = "en" if is_english else ("ar" if is_arabic else "fr")
        return stages.get(stage, {}).get(lang, "")

    def ask(
        self,
        question: str,
        collection_name: str,
        history: list = None,
    ):
        t_total_start = time.perf_counter()
        history = history or []

        query_type = self.get_query_type(question)

        if query_type == "CONVERSATIONAL":
            t_gen_start = time.perf_counter()
            conversational_answer = self.generator.generate_conversational(question)
            t_gen_end = time.perf_counter()
            total_ms = round((t_gen_end - t_total_start) * 1000, 2)
            print(f"[PERF] Conversational Generation: {round((t_gen_end - t_gen_start) * 1000, 2)} ms")
            print(f"[PERF] Total: {total_ms} ms")
            return {
                "question": question,
                "answer": conversational_answer,
                "sources": [],
                "confidence": 1.0,
                "confidence_label": "Élevée",
                "is_answered": True,
                "response_time_ms": total_ms,
            }

        elif query_type == "META_CAPABILITY":
            t_gen_start = time.perf_counter()
            
            filenames = []
            from database.database import SessionLocal
            from app.models.document import Document
            from app.models.collection import Collection
            
            db_session = SessionLocal()
            try:
                if collection_name:
                    docs = (
                        db_session.query(Document)
                        .join(Collection)
                        .filter(Collection.name == collection_name)
                        .all()
                    )
                else:
                    docs = db_session.query(Document).all()
                filenames = [doc.filename for doc in docs if doc.filename]
            except Exception as e:
                print(f"[RAG] Error fetching document list: {e}")
            finally:
                db_session.close()
                
            cap_answer = self.generator.generate_capability_overview(question, filenames)
            t_gen_end = time.perf_counter()
            total_ms = round((t_gen_end - t_total_start) * 1000, 2)
            
            # Localize confidence label
            q_lower = question.lower()
            is_english = any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"])
            is_arabic = any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"])
            lbl = "High" if is_english else ("مرتفعة" if is_arabic else "Élevée")

            return {
                "question": question,
                "answer": cap_answer,
                "sources": [],
                "confidence": 1.0,
                "confidence_label": lbl,
                "is_answered": True,
                "response_time_ms": total_ms,
            }

        # ==========================
        # 1. Reformuler la question (seulement si relance sémantique ou contextuelle)
        # ==========================
        search_query = question
        if history and self.is_followup(question):
            print(f"[RAG] Utilisation de l'historique pour reformuler la question : '{question}'")
            try:
                rewritten = self.generator.rewrite_query(question, history)
                if rewritten and rewritten.strip():
                    print(f"[RAG] Question reformulée : '{rewritten}'")
                    search_query = rewritten
            except Exception as e:
                print(f"[RAG] Échec de la réécriture : {e}")

        # ==========================
        # 2. Recherche RAG Hybride (Top 10 -> Rerank -> Top 3)
        # ==========================
        chunks, perf_timings = self.retriever.retrieve_with_perf(
            question=search_query,
            collection_name=collection_name,
        )

        top_score = max(
            (chunk.get("score", 0) for chunk in chunks),
            default=0,
        )

        # Log des scores pour diagnostic
        print(f"[RAG DEBUG] Question: '{question[:60]}'")
        print(f"[RAG DEBUG] top_score: {top_score:.4f} | MIN_THRESHOLD: {MIN_SCORE_THRESHOLD}")
        for i, c in enumerate(chunks[:3]):
            print(f"[RAG DEBUG] chunk[{i}] score={c.get('score',0):.4f} | text={c.get('text','')[:60]!r}")

        # Aucun résultat ou pertinence insuffisante dans les documents téléversés
        if not chunks or top_score < MIN_SCORE_THRESHOLD:
            is_gk = False
            try:
                cls = self.generator.classify_query_type(question)
                is_gk = (cls == "GENERAL_KNOWLEDGE")
            except Exception as e:
                print(f"[RAG] Error classifying on empty search results: {e}")

            t_total_end = time.perf_counter()
            total_ms = round((t_total_end - t_total_start) * 1000, 2)
            print(f"[PERF] Embedding: {perf_timings.get('embedding_ms', 0)} ms")
            print(f"[PERF] Qdrant/Hybrid Search: {perf_timings.get('search_ms', 0)} ms")
            print(f"[PERF] CrossEncoder: {perf_timings.get('rerank_ms', 0)} ms")
            print(f"[PERF] Total: {total_ms} ms")

            if is_gk:
                gk_answer = self.generator.generate_general_knowledge(question)
                q_lower = question.lower()
                is_english = any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"])
                is_arabic = any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"])
                lbl = "High" if is_english else ("مرتفعة" if is_arabic else "Élevée")

                return {
                    "question": question,
                    "answer": gk_answer,
                    "sources": [],
                    "confidence": 1.0,
                    "confidence_label": lbl,
                    "is_answered": True,
                    "response_time_ms": total_ms,
                }
            else:
                refusal_answer = self.generator.generate_refusal(question)
                return {
                    "question": question,
                    "answer": refusal_answer,
                    "sources": [],
                    "confidence": 0.0,
                    "confidence_label": "Faible",
                    "is_answered": False,
                    "response_time_ms": total_ms,
                }

        # ==========================
        # 3. Contexte réservé uniquement aux 3 meilleurs chunks pertinents
        # ==========================
        t_ctx_start = time.perf_counter()
        
        doc_map = {}
        from database.database import SessionLocal
        from app.models.document import Document
        db_session = SessionLocal()
        try:
            for chunk in chunks:
                doc_id = chunk.get("document_id")
                if doc_id and doc_id not in doc_map:
                    doc = db_session.query(Document).filter(Document.id == doc_id).first()
                    doc_map[doc_id] = doc.filename if doc else f"Document #{doc_id}"
        except Exception as e:
            print(f"[RAG] Error pre-building doc_map: {e}")
        finally:
            db_session.close()

        context = self.retriever.build_context(chunks, doc_map=doc_map)
        t_ctx_end = time.perf_counter()
        context_ms = round((t_ctx_end - t_ctx_start) * 1000, 2)

        # ==========================
        # 4. Inférence LLM
        # ==========================
        t_ollama_start = time.perf_counter()
        answer = self.generator.generate(
            question=question,
            context=context,
            history=history,
        )
        t_ollama_end = time.perf_counter()
        ollama_ms = round((t_ollama_end - t_ollama_start) * 1000, 2)

        t_total_end = time.perf_counter()
        total_ms = round((t_total_end - t_total_start) * 1000, 2)

        print(f"[PERF] Embedding: {perf_timings.get('embedding_ms', 0)} ms")
        print(f"[PERF] Qdrant/Hybrid Search: {perf_timings.get('search_ms', 0)} ms")
        print(f"[PERF] CrossEncoder: {perf_timings.get('rerank_ms', 0)} ms")
        print(f"[PERF] Context: {context_ms} ms")
        print(f"[PERF] Ollama: {ollama_ms} ms")
        print(f"[PERF] Total: {total_ms} ms")

        # ==========================
        # 5. Extraction des Sources
        # ==========================
        sources = []
        for chunk in chunks:
            doc_id = chunk.get("document_id")
            sources.append(
                {
                    "document_id": doc_id,
                    "filename": doc_map.get(doc_id, f"Document #{doc_id}"),
                    "page_number": chunk.get("page", 1),
                    "relevance_score": round(chunk.get("score", 0), 3),
                    "chunk_text": chunk.get("text", ""),
                    # Legacy compatibility
                    "page": chunk.get("page", 1),
                    "score": round(chunk.get("score", 0), 3),
                    "text": chunk.get("text", "")[:400],
                }
            )

        # Select confidence label based on language
        q_lower = question.lower()
        is_english = any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"])
        is_arabic = any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"])

        if is_english:
            labels = {"high": "High", "medium": "Medium", "low": "Low"}
        elif is_arabic:
            labels = {"high": "مرتفعة", "medium": "متوسطة", "low": "منخفضة"}
        else:
            labels = {"high": "Élevée", "medium": "Moyenne", "low": "Faible"}

        confidence = float(top_score)
        if confidence >= CONFIDENCE_HIGH:
            confidence_label = labels["high"]
        elif confidence >= CONFIDENCE_MEDIUM:
            confidence_label = labels["medium"]
        else:
            confidence_label = labels["low"]

        return {
            "question": question,
            "answer": answer,
            "sources": sources,
            "confidence": confidence,
            "confidence_label": confidence_label,
            "is_answered": True,
            "response_time_ms": total_ms,
        }

    def ask_stream(
        self,
        question: str,
        collection_name: str,
        history: list = None,
    ):
        t_total_start = time.perf_counter()
        history = history or []
        query_type = self.get_query_type(question)

        if query_type == "CONVERSATIONAL":
            status_msg = self.get_status_message(question, "greeting")
            yield {"type": "status", "stage": "generating", "message": status_msg}
            tokens = []
            for token in self.generator.generate_conversational_stream(question):
                tokens.append(token)
                yield {"type": "token", "content": token}
            answer = "".join(tokens)
            t_total_end = time.perf_counter()
            total_ms = round((t_total_end - t_total_start) * 1000, 2)

            q_lower = question.lower()
            is_english = any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"])
            is_arabic = any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"])
            lbl = "High" if is_english else ("مرتفعة" if is_arabic else "Élevée")

            yield {
                "type": "done",
                "full_answer": answer,
                "sources": [],
                "confidence": 1.0,
                "confidence_label": lbl,
                "is_answered": True,
                "response_time_ms": total_ms,
            }
            return

        elif query_type == "META_CAPABILITY":
            # Localize status message for capability generation
            q_lower = question.lower()
            is_english = any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"])
            is_arabic = any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"])
            
            if is_english:
                status_msg = "Listing capabilities..."
                lbl = "High"
            elif is_arabic:
                status_msg = "جاري استرجاع مستندات المجموعة..."
                lbl = "مرتفعة"
            else:
                status_msg = "Génération de la vue d'ensemble..."
                lbl = "Élevée"

            yield {"type": "status", "stage": "generating", "message": status_msg}
            
            filenames = []
            from database.database import SessionLocal
            from app.models.document import Document
            from app.models.collection import Collection
            
            db_session = SessionLocal()
            try:
                if collection_name:
                    docs = (
                        db_session.query(Document)
                        .join(Collection)
                        .filter(Collection.name == collection_name)
                        .all()
                    )
                else:
                    docs = db_session.query(Document).all()
                filenames = [doc.filename for doc in docs if doc.filename]
            except Exception as e:
                print(f"[RAG Stream] Error fetching document list: {e}")
            finally:
                db_session.close()
                
            tokens = []
            for token in self.generator.generate_capability_overview_stream(question, filenames):
                tokens.append(token)
                yield {"type": "token", "content": token}
            answer = "".join(tokens)
            t_total_end = time.perf_counter()
            total_ms = round((t_total_end - t_total_start) * 1000, 2)

            yield {
                "type": "done",
                "full_answer": answer,
                "sources": [],
                "confidence": 1.0,
                "confidence_label": lbl,
                "is_answered": True,
                "response_time_ms": total_ms,
            }
            return

        retrieving_msg = self.get_status_message(question, "retrieving")
        yield {"type": "status", "stage": "retrieving", "message": retrieving_msg}

        search_query = question
        if history and self.is_followup(question):
            print(f"[RAG Stream] Utilisation de l'historique pour reformuler la question : '{question}'")
            try:
                rewritten = self.generator.rewrite_query(question, history)
                if rewritten and rewritten.strip():
                    print(f"[RAG Stream] Question reformulée : '{rewritten}'")
                    search_query = rewritten
            except Exception as e:
                print(f"[RAG Stream] Échec de la réécriture : {e}")

        chunks, perf_timings = self.retriever.retrieve_with_perf(
            question=search_query,
            collection_name=collection_name,
        )

        top_score = max((chunk.get("score", 0) for chunk in chunks), default=0)

        # Aucun résultat ou pertinence insuffisante
        if not chunks or top_score < MIN_SCORE_THRESHOLD:
            is_gk = False
            try:
                cls = self.generator.classify_query_type(question)
                is_gk = (cls == "GENERAL_KNOWLEDGE")
            except Exception as e:
                print(f"[RAG Stream] Error classifying on empty search results: {e}")

            t_total_end = time.perf_counter()
            total_ms = round((t_total_end - t_total_start) * 1000, 2)
            q_lower = question.lower()
            is_english = any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"])
            is_arabic = any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"])

            if is_gk:
                generating_msg = self.get_status_message(question, "generating")
                yield {"type": "status", "stage": "generating", "message": generating_msg}
                
                tokens = []
                for token in self.generator.generate_general_knowledge_stream(question):
                    tokens.append(token)
                    yield {"type": "token", "content": token}
                answer = "".join(tokens)
                
                lbl = "High" if is_english else ("مرتفعة" if is_arabic else "Élevée")
                yield {
                    "type": "done",
                    "full_answer": answer,
                    "sources": [],
                    "confidence": 1.0,
                    "confidence_label": lbl,
                    "is_answered": True,
                    "response_time_ms": total_ms,
                }
            else:
                no_info = self.generator.generate_refusal(question)
                yield {"type": "token", "content": no_info}
                lbl = "Low" if is_english else ("منخفضة" if is_arabic else "Faible")
                yield {
                    "type": "done",
                    "full_answer": no_info,
                    "sources": [],
                    "confidence": 0.0,
                    "confidence_label": lbl,
                    "is_answered": False,
                    "response_time_ms": total_ms,
                }
            return

        doc_map = {}
        from database.database import SessionLocal
        from app.models.document import Document
        db_session = SessionLocal()
        try:
            for chunk in chunks:
                doc_id = chunk.get("document_id")
                if doc_id and doc_id not in doc_map:
                    doc = db_session.query(Document).filter(Document.id == doc_id).first()
                    doc_map[doc_id] = doc.filename if doc else f"Document #{doc_id}"
        except Exception as e:
            print(f"[RAG Stream] Error pre-building doc_map: {e}")
        finally:
            db_session.close()

        context = self.retriever.build_context(chunks, doc_map=doc_map)

        sources = []
        for chunk in chunks:
            doc_id = chunk.get("document_id")
            sources.append(
                {
                    "document_id": doc_id,
                    "filename": doc_map.get(doc_id, f"Document #{doc_id}"),
                    "page_number": chunk.get("page", 1),
                    "relevance_score": round(chunk.get("score", 0), 3),
                    "chunk_text": chunk.get("text", ""),
                    # Legacy compatibility
                    "page": chunk.get("page", 1),
                    "score": round(chunk.get("score", 0), 3),
                    "text": chunk.get("text", "")[:400],
                }
            )

        # Select confidence label based on language
        q_lower = question.lower()
        is_english = any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"])
        is_arabic = any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"])

        if is_english:
            labels = {"high": "High", "medium": "Medium", "low": "Low"}
        elif is_arabic:
            labels = {"high": "مرتفعة", "medium": "متوسطة", "low": "منخفضة"}
        else:
            labels = {"high": "Élevée", "medium": "Moyenne", "low": "Faible"}

        confidence = float(top_score)
        if confidence >= CONFIDENCE_HIGH:
            confidence_label = labels["high"]
        elif confidence >= CONFIDENCE_MEDIUM:
            confidence_label = labels["medium"]
        else:
            confidence_label = labels["low"]

        generating_msg = self.get_status_message(question, "generating")
        yield {
            "type": "status",
            "stage": "generating",
            "message": generating_msg,
            "sources": sources,
            "confidence": confidence,
            "confidence_label": confidence_label,
        }

        full_answer_parts = []
        for token in self.generator.generate_stream(question, context, history):
            full_answer_parts.append(token)
            yield {"type": "token", "content": token}

        t_total_end = time.perf_counter()
        total_ms = round((t_total_end - t_total_start) * 1000, 2)
        full_answer = "".join(full_answer_parts)

        yield {
            "type": "done",
            "full_answer": full_answer,
            "sources": sources,
            "confidence": confidence,
            "confidence_label": confidence_label,
            "is_answered": True,
            "response_time_ms": total_ms,
        }