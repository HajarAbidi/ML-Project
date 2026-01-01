from fastapi import FastAPI
from app.routers.upload import router as upload_router
from app.routers.documents import router as documents_router

app = FastAPI(title="Document Recognition Backend", version="0.1.0")

app.include_router(upload_router, prefix="/upload", tags=["upload"])
app.include_router(documents_router, prefix="/documents", tags=["documents"])

@app.get("/health")
def health():
  return {"status": "ok"}
