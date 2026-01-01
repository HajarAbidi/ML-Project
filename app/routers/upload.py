from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.storage import save_file
from app.db.mongo import db
from app.models.document import DocumentModel

router = APIRouter()

@router.post("/", response_model=DocumentModel)
async def upload_file(file: UploadFile = File(...)):
    if file.content_type not in {"image/png", "image/jpeg", "application/pdf"}:
        raise HTTPException(status_code=400, detail="Type de fichier non supporté (png, jpg, pdf)")
    data = await file.read()
    path = save_file(data, file.filename)
    doc = {
        "filename": path.split("/")[-1],
        "content_type": file.content_type,
        "size_bytes": len(data),
        "document_type": None,
        "ocr_text": None,
        "fields": None,
        "boxes": None,
    }
    result = await db.documents.insert_one(doc)
    doc["id"] = str(result.inserted_id)
    return DocumentModel(**doc)
