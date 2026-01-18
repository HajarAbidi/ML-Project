from fastapi import APIRouter,HTTPException
from bson import ObjectId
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

@router.get("/{doc_id}", response_model=DocumentModel) 
async def get_document(doc_id: str): 
    doc = await db.documents.find_one({"_id": ObjectId(doc_id)}) 
    if not doc: 
        raise HTTPException(status_code=404, detail="Document not found")
    doc["id"] = str(doc["_id"]) 
    doc.pop("_id", None) 
    return DocumentModel(**doc)