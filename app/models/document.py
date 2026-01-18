from typing import Optional, List
from pydantic import BaseModel, Field

class FieldBBox(BaseModel):
    text: str
    bbox: List[int] = Field(default_factory=list)  # [x1, y1, x2, y2]

class DocumentModel(BaseModel):
    id: Optional[str] = None
    filename: str
    content_type: str
    size_bytes: int
    document_type: Optional[str] = None  # "id_card" | "bank_rib" | "invoice" | "attestation"
    ocr_text: Optional[str] = None
    status: Optional[str] = None
    fields: Optional[dict] = None  # {"iban": "...", "total": "..."}
    boxes: Optional[List[FieldBBox]] = None
