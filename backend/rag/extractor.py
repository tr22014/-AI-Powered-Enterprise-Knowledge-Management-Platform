import fitz  # PyMuPDF
import base64
import io
import json
import os
import requests
from PIL import Image
import pytesseract

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


class ExtractionError(Exception):
    """Levée quand un fichier ne peut pas être extrait correctement."""
    pass


def extract_image_ocr(image: Image.Image, lang: str = "fra+eng") -> str:
    """Effectue l'OCR Tesseract sur une instance PIL Image."""
    try:
        text = pytesseract.image_to_string(image, lang=lang).strip()
        return text
    except Exception as e:
        print(f"[OCR] Exception pytesseract avec langue '{lang}': {e}. Essai par défaut...")
        try:
            return pytesseract.image_to_string(image).strip()
        except Exception as e2:
            print(f"[OCR] Échec complet OCR: {e2}")
            return ""


def extract_image_vision_llm(image_bytes: bytes, prompt: str = None) -> str:
    """Utilise un Vision LLM (ex: LLaVA via Ollama) pour décoder graphiques, schémas et tableaux."""
    try:
        from app.core.config import settings
        if not getattr(settings, "enable_vision_llm", True):
            return ""

        ollama_url = getattr(settings, "ollama_host", "http://ollama:11434").rstrip("/")
        vision_model = getattr(settings, "vision_model", "llava")

        if not prompt:
            prompt = (
                "Analyse cette image ou page de document en français. "
                "Retranscris le texte, décris les tableaux structurés, "
                "et explique les schémas, graphiques ou diagrammes présents."
            )

        base64_img = base64.b64encode(image_bytes).decode("utf-8")

        response = requests.post(
            f"{ollama_url}/api/generate",
            json={
                "model": vision_model,
                "prompt": prompt,
                "images": [base64_img],
                "stream": False,
            },
            timeout=45,
        )

        if response.status_code == 200:
            result = response.json().get("response", "").strip()
            return result
        else:
            print(f"[Vision LLM] Statut Ollama Vision ({response.status_code}): modèle non prêt ou en chargement")
            return ""
    except Exception as e:
        print(f"[Vision LLM] Notice Ollama Vision non joignable (serveur non démarré ou option désactivée): {e}")
        return ""


def extract_image_file(filepath: str, document_id: int) -> list[dict]:
    """Extrait le texte d'un fichier image (PNG, JPG, JPEG, etc.) via OCR et Vision LLM."""
    ocr_text = ""
    image_bytes = None

    try:
        with open(filepath, "rb") as f:
            image_bytes = f.read()

        with Image.open(io.BytesIO(image_bytes)) as img:
            ocr_text = extract_image_ocr(img)
    except Exception as e:
        raise ExtractionError(f"Impossible d'ouvrir l'image: {e}")

    # Complément / Fallback Vision LLM si disponible
    vision_text = ""
    if image_bytes:
        vision_text = extract_image_vision_llm(image_bytes)

    full_content_parts = []
    if ocr_text:
        full_content_parts.append(ocr_text)
    if vision_text:
        full_content_parts.append(f"\n--- Description & Analyse Vision LLM ---\n{vision_text}")

    final_text = "\n\n".join(full_content_parts).strip()

    if not final_text or len(final_text) < 5:
        raise ExtractionError("L'image ne contient aucun texte ni analyse lisible")

    return [{
        "page_number": 1,
        "document_id": document_id,
        "text": final_text,
    }]


def extract_pdf_pages(filepath: str, document_id: int) -> list[dict]:
    """Extrait le texte d'un PDF avec texte natif, OCR et Vision LLM en fallback."""
    try:
        doc = fitz.open(filepath)
    except Exception as e:
        raise ExtractionError(f"Impossible d'ouvrir le PDF: {e}")

    pages = []

    for page_index in range(len(doc)):
        page = doc[page_index]
        native_text = page.get_text("text").strip()

        # Si le texte natif est suffisant (> 10 caractères)
        if native_text and len(native_text) >= 10:
            pages.append({
                "page_number": page_index + 1,
                "document_id": document_id,
                "text": native_text,
            })
        else:
            # Page scannée / schéma : fallback OCR + Vision LLM
            try:
                pix = page.get_pixmap(dpi=150)
                img_bytes = pix.tobytes("png")
                img = Image.open(io.BytesIO(img_bytes))

                ocr_text = extract_image_ocr(img)
                vision_text = extract_image_vision_llm(img_bytes)

                combined_parts = []
                if ocr_text:
                    combined_parts.append(ocr_text)
                if vision_text:
                    combined_parts.append(f"\n--- Analyse Vision LLM (Schéma/Tableau) ---\n{vision_text}")

                page_content = "\n\n".join(combined_parts).strip()

                if page_content and len(page_content) >= 5:
                    pages.append({
                        "page_number": page_index + 1,
                        "document_id": document_id,
                        "text": page_content,
                    })
            except Exception as ocr_err:
                print(f"[PDF OCR/Vision] Erreur page {page_index + 1}: {ocr_err}")

    doc.close()

    if not pages:
        raise ExtractionError("Le PDF ne contient aucun texte utilisable (OCR et Vision LLM sans résultat)")

    return pages


def extract_text_file(filepath: str, document_id: int) -> list[dict]:
    try:
        with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
            content = f.read().strip()
    except Exception as e:
        raise ExtractionError(f"Impossible de lire le fichier texte: {e}")

    if not content:
        raise ExtractionError("Le fichier texte est vide")

    return [{
        "page_number": 1,
        "document_id": document_id,
        "text": content,
    }]


def extract_docx_file(filepath: str, document_id: int) -> list[dict]:
    try:
        import docx
        doc = docx.Document(filepath)
        text_blocks = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
        full_text = "\n\n".join(text_blocks)
    except Exception as e:
        raise ExtractionError(f"Impossible de lire le fichier DOCX: {e}")

    if not full_text:
        raise ExtractionError("Le document DOCX est vide")

    return [{
        "page_number": 1,
        "document_id": document_id,
        "text": full_text,
    }]


def extract_document_pages(filepath: str, document_id: int, file_type: str | None = None) -> list[dict]:
    if not file_type:
        ext = os.path.splitext(filepath)[1].lower()
        file_type = ext.lstrip(".")

    file_type = file_type.lower()

    if file_type == "pdf":
        return extract_pdf_pages(filepath, document_id)
    elif file_type in ["png", "jpg", "jpeg", "bmp", "tiff", "webp"]:
        return extract_image_file(filepath, document_id)
    elif file_type in ["txt", "md", "csv", "json"]:
        return extract_text_file(filepath, document_id)
    elif file_type in ["docx", "doc"]:
        return extract_docx_file(filepath, document_id)
    else:
        # Fallback to text file reading
        return extract_text_file(filepath, document_id)


def is_scanned_pdf(pages: list[dict], min_chars_threshold: int = 20) -> bool:
    if not pages:
        return True

    empty_pages = sum(1 for p in pages if len(p.get("text", "")) < min_chars_threshold)
    return (empty_pages / len(pages)) > 0.7