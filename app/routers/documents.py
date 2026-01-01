from fastapi import APIRouter
from app.db.mongo import db
from app.models.document import DocumentModel

router = APIRouter()

@router.get("/", response_model=list[DocumentModel])
async def list_documents():
    docs = []
    async for d in db.documents.find().sort("_id", -1).limit(50):
        d["id"] = str(d["_id"])
        d.pop("_id", None)
        docs.append(DocumentModel(**d))
    return docs
