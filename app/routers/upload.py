from app.models.document import DocumentModel
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.storage import save_file
from app.services.ocr import extract_text
from app.services.ml import classify_document
from app.db.mongo import db
from app.utils.logger import logger



router = APIRouter()

@router.post("/")
async def upload_file(file: UploadFile = File(...)):
    data = await file.read()
    if len(data) > 10 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Fichier trop volumineux")

    path = save_file(data, file.filename)

    # OCR
    ocr_text = extract_text(path)

    # Classification ML
    doc_type = classify_document(ocr_text)

    # Statut métier
    status = "validated" if doc_type != "unknown" else "pending_review"

    logger.info(f"Uploaded file: {file.filename}, classified as {doc_type}")

    doc = {
        "filename": file.filename,
        "content_type": file.content_type,
        "size_bytes": len(data),
        "ocr_text": ocr_text,
        "document_type": doc_type,
        "status": status,
    }
    
    result = await db.documents.insert_one(doc)
    doc["id"] = str(result.inserted_id)
    doc.pop("_id", None) # ✅ supprime l’ObjectId brut
    return DocumentModel(**doc)
   


