import socket
import urllib.parse
import re
import ollama
from app.core.config import settings


class Generator:

    def __init__(self, model: str = None, keep_alive: str = None):
        self.model = model or getattr(settings, "ollama_model", "qwen2.5:3b")
        self.keep_alive = keep_alive or getattr(settings, "ollama_keep_alive", "30m")
        self.host = self._get_working_host()
        self.client = ollama.Client(host=self.host, timeout=900.0)

    @classmethod
    def _check_host(cls, url_str: str) -> bool:
        try:
            parsed = urllib.parse.urlparse(url_str)
            host = parsed.hostname or "localhost"
            port = parsed.port or 11434
            with socket.create_connection((host, port), timeout=1.0):
                return True
        except Exception:
            return False

    @classmethod
    def _get_working_host(cls) -> str:
        candidates = [
            "http://127.0.0.1:11434",
            "http://localhost:11434",
            settings.ollama_host,
        ]
        seen = set()
        for candidate in candidates:
            if candidate and candidate not in seen:
                seen.add(candidate)
                if cls._check_host(candidate):
                    return candidate
        return "http://127.0.0.1:11434"

    def rewrite_query(
        self,
        question: str,
        history: list
    ) -> str:
        conversation_history = ""
        for message in history[-6:]:
            conversation_history += f"{message['role']}: {message['content']}\n"

        prompt = f"""Given the conversation history and a follow-up question,
rewrite the follow-up question as a standalone question containing all
necessary context. Do NOT answer it, only rewrite it.
If the follow-up is vague (e.g. "explique plus", "détaille", "et sinon ?", "pourquoi ?", "donne des détails"), identify the specific main topic from the recent history and produce an explicit, detailed standalone search query.
If it is already standalone, return it unchanged. Keep the original language (French, English, or Arabic).

Conversation history:
{conversation_history}

Follow-up question: {question}

Standalone question:"""

        try:
            response = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.1, "num_predict": 120, "num_ctx": 2048},
                keep_alive=self.keep_alive,
            )
            return response["message"]["content"].strip()
        except Exception as e:
            print(f"[Generator] Notice: Réécriture ignorée ({e}). Utilisation de la question brute.")
            return question

    def classify_query_type(self, question: str) -> str:
        prompt = f"""You are an AI classifier. Analyze the user's message: "{question}"
Classify the query into exactly one of these four categories:
- CONVERSATIONAL: greetings, small talk, pleasantries (e.g. "hello", "bonjour", "comment ça va", "thanks").
- GENERAL_KNOWLEDGE: mathematical calculations, logic puzzles, translations of common words, or general coding syntax questions that do not ask about factual concepts (e.g. "what is 5 divided by 5", "translate 'apple' to Spanish", "write a simple loop in python").
- META_CAPABILITY: questions asking what the assistant can help with, what topics or documents are covered, whether a given subject or file exists in the collection, or how to use the assistant (e.g. "what can I ask you?", "do you have documents about X?", "what topics are covered?", "what's in your knowledge base?", "can I ask about big data?").
- DOCUMENT_QUERY: any questions about factual concepts, technical terms, definitions, explanations of concepts, or custom enterprise information (e.g. "what is LSTM", "what is a CNN", "explain deep learning", "what is our company's leave policy"). If a question asks about a specific technology, theory, or concept that could be described in custom documents, always classify it here.

Reply with exactly one word (CONVERSATIONAL, GENERAL_KNOWLEDGE, META_CAPABILITY, or DOCUMENT_QUERY):"""
        try:
            response = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.0, "num_predict": 15, "num_ctx": 2048},
                keep_alive=self.keep_alive,
            )
            content = response["message"]["content"].strip().upper()
            if "CONVERSATIONAL" in content:
                return "CONVERSATIONAL"
            elif "GENERAL_KNOWLEDGE" in content:
                return "GENERAL_KNOWLEDGE"
            elif "META_CAPABILITY" in content:
                return "META_CAPABILITY"
            else:
                return "DOCUMENT_QUERY"
        except Exception as e:
            print(f"[Generator] Error in classify_query_type: {e}")
            return "DOCUMENT_QUERY"

    def generate_general_knowledge(self, question: str) -> str:
        prompt = f"""You are an intelligent, helpful, and professional AI Assistant.
The user asked a general-knowledge question, math question, or general reasoning request: "{question}".
Answer the question directly, accurately, and concisely from your own knowledge. Respond in the user's language (French, English, or Arabic). Do NOT refer to any document collection.

Answer:"""
        try:
            response = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.4, "num_predict": 500, "num_ctx": 2048},
                keep_alive=self.keep_alive,
            )
            return response["message"]["content"].strip()
        except Exception as e:
            print(f"[Generator] Error in generate_general_knowledge: {e}")
            return "I am sorry, but I encountered an error while processing your request."

    def generate_general_knowledge_stream(self, question: str):
        prompt = f"""You are an intelligent, helpful, and professional AI Assistant.
The user asked a general-knowledge question, math question, or general reasoning request: "{question}".
Answer the question directly, accurately, and concisely from your own knowledge. Respond in the user's language (French, English, or Arabic). Do NOT refer to any document collection.

Answer:"""
        try:
            stream = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.4, "num_predict": 500, "num_ctx": 2048},
                keep_alive=self.keep_alive,
                stream=True,
            )
            for chunk in stream:
                token = chunk.get("message", {}).get("content", "")
                if token:
                    yield token
        except Exception as e:
            print(f"[Generator] Error in generate_general_knowledge_stream: {e}")
            yield "I am sorry, but I encountered an error while processing your request."

    def generate_capability_overview(self, question: str, filenames: list[str]) -> str:
        if filenames:
            docs_list = "\n".join(f"- {name}" for name in filenames)
            prompt = f"""You are an intelligent, helpful, and professional AI Assistant.
The user asked a meta-question about your capabilities, scope, topics, or what documents are available in the collection: "{question}".
Here is the list of documents currently uploaded in the collection you have access to:
{docs_list}

Answer the user's question directly and politely in the user's language (French, English, or Arabic). State clearly that you can answer questions based on these documents, list the names of the documents that are available so the user knows what they can ask about, and invite them to ask their question. Do NOT refer to any document content context that is not listed here.

Answer:"""
        else:
            prompt = f"""You are an intelligent, helpful, and professional AI Assistant.
The user asked a meta-question about your capabilities, scope, topics, or what documents are available in the collection: "{question}".
Currently, there are no documents uploaded in this collection.

Answer the user's question directly and politely in the user's language (French, English, or Arabic). State that you can answer questions based on uploaded documents, but currently the collection is empty, and invite them to upload documents to get started.

Answer:"""

        try:
            response = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.3, "num_predict": 350, "num_ctx": 2048},
                keep_alive=self.keep_alive,
            )
            return response["message"]["content"].strip()
        except Exception as e:
            print(f"[Generator] Error in generate_capability_overview: {e}")
            if filenames:
                return "I can answer questions based on the internal documents in this collection. Currently, I have access to these documents:\n" + "\n".join(f"- {n}" for n in filenames)
            else:
                return "I can answer questions based on the internal documents in this collection, but currently no documents are uploaded."

    def generate_capability_overview_stream(self, question: str, filenames: list[str]):
        if filenames:
            docs_list = "\n".join(f"- {name}" for name in filenames)
            prompt = f"""You are an intelligent, helpful, and professional AI Assistant.
The user asked a meta-question about your capabilities, scope, topics, or what documents are available in the collection: "{question}".
Here is the list of documents currently uploaded in the collection you have access to:
{docs_list}

Answer the user's question directly and politely in the user's language (French, English, or Arabic). State clearly that you can answer questions based on these documents, list the names of the documents that are available so the user knows what they can ask about, and invite them to ask their question. Do NOT refer to any document content context that is not listed here.

Answer:"""
        else:
            prompt = f"""You are an intelligent, helpful, and professional AI Assistant.
The user asked a meta-question about your capabilities, scope, topics, or what documents are available in the collection: "{question}".
Currently, there are no documents uploaded in this collection.

Answer the user's question directly and politely in the user's language (French, English, or Arabic). State that you can answer questions based on uploaded documents, but currently the collection is empty, and invite them to upload documents to get started.

Answer:"""

        try:
            stream = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.3, "num_predict": 350, "num_ctx": 2048},
                keep_alive=self.keep_alive,
                stream=True,
            )
            for chunk in stream:
                token = chunk.get("message", {}).get("content", "")
                if token:
                    yield token
        except Exception as e:
            print(f"[Generator] Error in generate_capability_overview_stream: {e}")
            if filenames:
                yield "I can answer questions based on the internal documents in this collection. Currently, I have access to these documents:\n" + "\n".join(f"- {n}" for n in filenames)
            else:
                yield "I can answer questions based on the internal documents in this collection, but currently no documents are uploaded."

    def generate_conversational(self, question: str) -> str:
        prompt = f"""You are Enterprise AI Assistant, an intelligent, polite, and professional AI assistant for enterprise knowledge search.
The user sent a greeting, thanks, or general pleasantry: "{question}".
Respond politely, warmly, and concisely in the user's language (French, English, or Arabic). If it is a greeting, present yourself as the Enterprise Knowledge AI Assistant ready to answer questions about internal documents. If it is a thank you or acknowledgment, reply warmly.

Response:"""
        try:
            response = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.4, "num_predict": 100, "num_ctx": 2048},
                keep_alive=self.keep_alive,
            )
            return response["message"]["content"].strip()
        except Exception:
            q_lower = question.lower()
            if any(w in q_lower for w in ["hello", "hi", "hey", "thanks", "thank you"]):
                return "Hello! I am your Enterprise AI Assistant. How can I help you today regarding your documents?"
            elif any(w in q_lower for w in ["marhaba", "ahlan", "shukran", "chokran"]):
                return "مرحباً! أنا مساعد الذكاء الاصطناعي للمؤسسة. كيف يمكنني مساعدتك اليوم بخصوص مستنداتك؟"
            else:
                return "Bonjour ! Je suis votre Assistant IA Enterprise. Comment puis-je vous aider aujourd'hui à propos de vos documents ?"

    def generate_conversational_stream(self, question: str):
        prompt = f"""You are Enterprise AI Assistant, an intelligent, polite, and professional AI assistant for enterprise knowledge search.
The user sent a greeting, thanks, or general pleasantry: "{question}".
Respond politely, warmly, and concisely in the user's language (French, English, or Arabic). If it is a greeting, present yourself as the Enterprise Knowledge AI Assistant ready to answer questions about internal documents. If it is a thank you or acknowledgment, reply warmly.

Response:"""
        try:
            stream = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.4, "num_predict": 100, "num_ctx": 2048},
                keep_alive=self.keep_alive,
                stream=True,
            )
            for chunk in stream:
                token = chunk.get("message", {}).get("content", "")
                if token:
                    yield token
        except Exception:
            q_lower = question.lower()
            if any(w in q_lower for w in ["hello", "hi", "hey", "thanks", "thank you"]):
                yield "Hello! I am your Enterprise AI Assistant. How can I help you today regarding your documents?"
            elif any(w in q_lower for w in ["marhaba", "ahlan", "shukran", "chokran"]):
                yield "مرحباً! أنا مساعد الذكاء الاصطناعي للمؤسسة. كيف يمكنني مساعدتك اليوم بخصوص مستنداتك؟"
            else:
                yield "Bonjour ! Je suis votre Assistant IA Enterprise. Comment puis-je vous aider aujourd'hui à propos de vos documents ?"

    def generate_refusal(self, question: str) -> str:
        prompt = f"""You are Enterprise AI Assistant, an intelligent, polite, and professional AI assistant for enterprise knowledge search.
The user asked a question: "{question}".
Unfortunately, you cannot find any relevant information in the provided document collection to answer this query.
Respond politely and concisely in the user's language (French, English, or Arabic) stating that you could not find any relevant information in the documents of the collection to answer their question. Do NOT answer the question using external knowledge or make up facts.

Response:"""
        try:
            response = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.4, "num_predict": 100, "num_ctx": 2048},
                keep_alive=self.keep_alive,
            )
            return response["message"]["content"].strip()
        except Exception:
            q_lower = question.lower()
            if any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"]):
                return "I could not find any relevant information in the documents of this collection."
            elif any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"]):
                return "لم أجد أي معلومات ذات صلة في مستندات هذه المجموعة."
            else:
                return "Je n'ai pas trouvé d'information pertinente dans les documents de cette collection."

    def _format_smart_fallback(self, question: str, context: str, history: list = None) -> str:
        import re

        cleaned = re.sub(r'\[Document\s+\w+\s*-\s*Page\s+\d+\]', '', context)
        cleaned = re.sub(r'[\uE000-\uF8FF]', '', cleaned)
        cleaned = re.sub(r'\b\d+\.\d+\b', '', cleaned)
        cleaned = re.sub(r'#{1,6}\s*', '', cleaned)
        cleaned = re.sub(r'[│┌┐└┘├┤┬┴┼─━│┃]', ' ', cleaned)

        lines = [re.sub(r'^\s*[-•*\uf0a1]\s*', '', l.strip()) for l in cleaned.split('\n') if len(l.strip()) > 25]
        unique_lines = []
        seen = set()
        for line in lines:
            norm = line.lower()
            if norm not in seen and not any(h in norm for h in ["architecture", "technology stack", "statistics"]):
                seen.add(norm)
                unique_lines.append(line)

        summary_sentences = unique_lines[:5]
        q_lower = question.lower()
        is_english = any(w in q_lower for w in ["hello", "hi", "hey", "how", "what", "why", "who", "where", "explain", "describe", "details"])
        is_arabic = any(w in q_lower for w in ["أين", "ماذا", "كيف", "لماذا", "من", "هل"])

        if not summary_sentences:
            if is_english:
                return "Sorry, the local assistant has exceeded the allowed response time. The consulted documents do not contain information to answer your question."
            elif is_arabic:
                return "عذرًا، تجاوز المساعد المحلي وقت الاستجابة المسموح به. لا تحتوي المستندات التي تمت استشارتها على معلومات للإجابة على سؤالك."
            else:
                return "Désolé, l'assistant local a dépassé le temps de réponse autorisé. Les documents consultés ne contiennent pas d'information permettant de répondre à votre question."

        if is_english:
            return "Sorry, the local assistant has exceeded the allowed response time. Here is the information found in your documents: " + " ".join(summary_sentences)
        elif is_arabic:
            return "عذرًا، تجاوز المساعد المحلي وقت الاستجابة المسموح به. إليك المعلومات التي تم العثور عليها في مستنداتك: " + " ".join(summary_sentences)
        else:
            return "Désolé, l'assistant local a dépassé le temps de réponse autorisé. Voici les informations trouvées dans vos documents : " + " ".join(summary_sentences)

    def generate(
        self,
        question: str,
        context: str,
        history: list = None
    ) -> str:
        conversation_history = ""
        if history:
            for message in history[-6:]:
                conversation_history += f"{message['role']}: {message['content']}\n"
        prompt = f"""
You are an expert Enterprise AI Assistant specialized in Retrieval-Augmented Generation (RAG).

Your objective: Answer the user's question STRICTLY and EXCLUSIVELY using the facts mentioned in the provided Document Context.

Strict Guidelines:
1. STRICT GROUNDING: Base your answer EXCLUSIVELY on the provided Document Context. If the provided Document Context does NOT contain information to answer the question, state clearly in the user's language (French if French, English if English, Arabic if Arabic) that the provided documents do not contain information regarding this question. DO NOT use general knowledge or introduce unrelated topics (such as leave policies or external definitions) unless they are explicitly present in the provided Document Context.
2. INLINE CITATIONS: Cite your sources inline using the actual PDF filename and page number from the context headers (e.g. "[Deep_Learning_Overview.pdf - Page 12]" or "[NLP_Fundamentals.pdf - Page 4]") at the end of the sentence or clause containing the facts from that source.
3. COMPLETE & UNTRUNCATED: Write a complete response that answers the user's question thoroughly. NEVER leave a sentence unfinished or truncated.
4. SYNTHESIZE AND REPHRASE: Synthesize facts into clear, cohesive paragraphs and bullet points in your own words.
5. MANDATORY HISTORY CONTEXT FOR FOLLOW-UPS: If the user asks a follow-up question (e.g. "explique moi de plus", "détaille", "explique plus", "développe", "et sinon ?"), directly build upon and elaborate the previous discussion.
6. LANGUAGE MATCHING: ALWAYS respond in the exact same language as the user's question (French if French, English if English, Arabic if Arabic).

Conversation history:
{conversation_history}

Document Context:
{context}

Current Question / Request:
{question}

Synthesized Answer:
"""
        try:
            response = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.1, "num_predict": 500, "num_ctx": 2048},
                keep_alive=self.keep_alive,
            )
            return response["message"]["content"].strip()

        except Exception as e:
            print(f"[Generator] Notice: Exception Ollama ({e}). Utilisation de la synthèse d'appoint.")
            return self._format_smart_fallback(question, context, history)

    def generate_stream(
        self,
        question: str,
        context: str,
        history: list = None
    ):
        conversation_history = ""
        if history:
            for message in history[-6:]:
                conversation_history += f"{message['role']}: {message['content']}\n"

        prompt = f"""
You are an expert Enterprise AI Assistant specialized in Retrieval-Augmented Generation (RAG).

Your objective: Answer the user's question STRICTLY and EXCLUSIVELY using the facts mentioned in the provided Document Context.

Strict Guidelines:
1. STRICT GROUNDING: Base your answer EXCLUSIVELY on the provided Document Context. If the provided Document Context does NOT contain information to answer the question, state clearly in the user's language (French if French, English if English, Arabic if Arabic) that the provided documents do not contain information regarding this question. DO NOT use general knowledge or introduce unrelated topics (such as leave policies or external definitions) unless they are explicitly present in the provided Document Context.
2. INLINE CITATIONS: Cite your sources inline using the actual PDF filename and page number from the context headers (e.g. "[Deep_Learning_Overview.pdf - Page 12]" or "[NLP_Fundamentals.pdf - Page 4]") at the end of the sentence or clause containing the facts from that source.
3. COMPLETE & UNTRUNCATED: Write a complete response that answers the user's question thoroughly. NEVER leave a sentence unfinished or truncated.
4. SYNTHESIZE AND REPHRASE: Synthesize facts into clear, cohesive paragraphs and bullet points in your own words.
5. MANDATORY HISTORY CONTEXT FOR FOLLOW-UPS: If the user asks a follow-up question (e.g. "explique moi de plus", "détaille", "explique plus", "développe", "et sinon ?"), directly build upon and elaborate the previous discussion.
6. LANGUAGE MATCHING: ALWAYS respond in the exact same language as the user's question (French if French, English if English, Arabic if Arabic).

Conversation history:
{conversation_history}

Document Context:
{context}

Current Question / Request:
{question}

Synthesized Answer:
"""
        try:
            stream = self.client.chat(
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                options={"temperature": 0.1, "num_predict": 500, "num_ctx": 2048},
                keep_alive=self.keep_alive,
                stream=True,
            )
            for chunk in stream:
                token = chunk.get("message", {}).get("content", "")
                if token:
                    yield token
        except Exception as e:
            print(f"[Generator] Notice: Exception Ollama Stream ({e}). Utilisation de la synthèse d'appoint.")
            yield self._format_smart_fallback(question, context, history)

