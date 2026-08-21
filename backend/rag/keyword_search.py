import re
from sqlalchemy import text
from database.database import SessionLocal


def keyword_search(question: str, limit: int = 10, document_id: int | None = None) -> list[dict]:
    db = SessionLocal()
    results = []
    seen_ids = set()

    try:
        # Clean query terms for fallback ILIKE
        clean_terms = [
            term for term in re.split(r'\W+', question)
            if len(term) > 2
        ]

        dialect = db.bind.dialect.name if db.bind else "postgresql"
        doc_filter_sql = " AND document_id = :doc_id" if document_id else ""

        # 1. PostgreSQL Full-Text Search (ts_rank + tsvector)
        if dialect == "postgresql":
            sql_fts = text(f"""
                SELECT
                    id,
                    content,
                    document_id,
                    page_number,
                    GREATEST(
                        ts_rank(
                            to_tsvector('french', content),
                            plainto_tsquery('french', :query)
                        ),
                        ts_rank(
                            to_tsvector('english', content),
                            plainto_tsquery('english', :query)
                        )
                    ) AS score
                FROM chunks
                WHERE (
                    to_tsvector('french', content) @@ plainto_tsquery('french', :query)
                    OR
                    to_tsvector('english', content) @@ plainto_tsquery('english', :query)
                ) {doc_filter_sql}
                ORDER BY score DESC
                LIMIT :limit
            """)

            params = {"query": question, "limit": limit}
            if document_id:
                params["doc_id"] = document_id

            try:
                rows = db.execute(sql_fts, params)
                for row in rows:
                    seen_ids.add(row.id)
                    results.append({
                        "chunk_id": row.id,
                        "score": float(row.score) if row.score else 0.5,
                        "text": row.content,
                        "document_id": row.document_id,
                        "page": row.page_number or 1,
                    })
            except Exception as fts_err:
                print(f"[KeywordSearch] FTS Error: {fts_err}")

        # 2. Keyword Search Fallback (ILIKE on Postgres, LOWER(...) LIKE on SQLite)
        if len(results) < limit and clean_terms:
            if dialect == "postgresql":
                like_clauses = " OR ".join([f"content ILIKE :term_{idx}" for idx in range(len(clean_terms))])
            else:
                like_clauses = " OR ".join([f"LOWER(content) LIKE LOWER(:term_{idx})" for idx in range(len(clean_terms))])

            sql_like = text(f"""
                SELECT id, content, document_id, page_number
                FROM chunks
                WHERE ({like_clauses}) {doc_filter_sql}
                LIMIT :limit
            """)

            like_params = {"limit": limit}
            if document_id:
                like_params["doc_id"] = document_id

            for idx, term in enumerate(clean_terms):
                like_params[f"term_{idx}"] = f"%{term}%"

            try:
                like_rows = db.execute(sql_like, like_params)
                for row in like_rows:
                    if row.id not in seen_ids:
                        seen_ids.add(row.id)
                        results.append({
                            "chunk_id": row.id,
                            "score": 0.4,
                            "text": row.content,
                            "document_id": row.document_id,
                            "page": row.page_number or 1,
                        })
            except Exception as like_err:
                print(f"[KeywordSearch] LIKE Error: {like_err}")


    finally:
        db.close()

    return results[:limit]