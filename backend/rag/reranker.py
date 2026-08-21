import math
from sentence_transformers import CrossEncoder

reranker = CrossEncoder(
    "cross-encoder/ms-marco-MiniLM-L-6-v2"
)


def clean_query_for_rerank(query: str) -> str:
    import re
    q = query.strip()
    
    prefixes = [
        r"^explique[- ]moi le concept de[s ]*",
        r"^explique[- ]moi le concept du[ ]*",
        r"^explique[- ]moi le[ ]*",
        r"^explique[- ]moi[ ]*",
        r"^peux[- ]tu m[' ]?expliquer le concept de[s ]*",
        r"^peux[- ]tu m[' ]?expliquer le concept du[ ]*",
        r"^peux[- ]tu m[' ]?expliquer[ ]*",
        r"^qu[' ]?est[- ]ce que le concept de[s ]*",
        r"^qu[' ]?est[- ]ce que le concept du[ ]*",
        r"^c[' ]?est quoi le concept de[s ]*",
        r"^c[' ]?est quoi le concept du[ ]*",
        r"^c[' ]?est quoi[ ]*",
        r"^qu[' ]?est[- ]ce que[s ]*",
        r"^qu[' ]?est[- ]ce qu[' ]?un[e ]*",
        r"^qu[' ]?est[- ]ce que[ ]*",
        r"^dis[- ]moi ce qu[' ]?est[ ]*",
        r"^dis[- ]moi[ ]*",
        r"^parle[- ]moi de[s ]*",
        r"^parle[- ]moi du[ ]*",
        r"^donne[- ]moi une explication de[s ]*",
        r"^donne[- ]moi une définition de[s ]*",
        r"^définition de[s ]*",
        r"^definition de[s ]*",
    ]
    
    for prefix in prefixes:
        cleaned, count = re.subn(prefix, "", q, flags=re.IGNORECASE)
        if count > 0 and len(cleaned.strip()) >= 2:
            return cleaned.strip()
            
    return query


def rerank(question: str, chunks: list[dict]) -> list[dict]:

    if not chunks:
        return []

    cleaned_question = clean_query_for_rerank(question)

    pairs = [
        (cleaned_question, chunk.get("text", ""))
        for chunk in chunks
    ]

    scores = reranker.predict(pairs)

    for chunk, raw_score in zip(chunks, scores):
        # Conversion du logit CrossEncoder en probabilité sigmoïde [0.0 - 1.0]
        sigmoid_score = 1.0 / (1.0 + math.exp(-float(raw_score)))
        chunk["rerank_score"] = sigmoid_score
        chunk["score"] = round(sigmoid_score, 3)

    chunks.sort(
        key=lambda x: x.get("score", 0),
        reverse=True
    )

    return chunks