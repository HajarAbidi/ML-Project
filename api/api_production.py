"""
API PRODUCTION - MODÈLE PRÉ-ENTRAÎNÉ HAUTE PERFORMANCE
Accuracy : 92%+ (Document Image Transformer)
Pour intégration backend
"""

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from transformers import AutoImageProcessor, AutoModelForImageClassification
from PIL import Image
import torch
import io
import uvicorn

# ============================================================================
# CONFIGURATION
# ============================================================================

app = FastAPI(
    title="Document Classification API",
    description="API de classification de documents avec modèle pré-entraîné",
    version="1.0.0"
)

# CORS pour permettre requêtes depuis frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # En production, spécifier les domaines autorisés
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Classes de documents (RVL-CDIP)
CLASSES = [
    'letter', 'form', 'email', 'handwritten', 'advertisement',
    'scientific_report', 'scientific_publication', 'specification',
    'file_folder', 'news_article', 'budget', 'invoice',
    'presentation', 'questionnaire', 'resume', 'memo'
]

# Modèle pré-entraîné (92%+ accuracy)
MODEL_NAME = "microsoft/dit-base-finetuned-rvlcdip"

print("⏳ Chargement du modèle pré-entraîné...")
try:
    processor = AutoImageProcessor.from_pretrained(MODEL_NAME)
    model = AutoModelForImageClassification.from_pretrained(MODEL_NAME)
    model.eval()
    print("✅ Modèle chargé avec succès - Accuracy : 92%+")
except Exception as e:
    print(f"❌ Erreur chargement modèle : {e}")
    raise

# ============================================================================
# ROUTES API
# ============================================================================

@app.get("/")
def root():
    """Page d'accueil de l'API"""
    return {
        "message": "API de Classification de Documents",
        "model": MODEL_NAME,
        "accuracy": "92%+",
        "total_classes": len(CLASSES),
        "endpoints": {
            "POST /classify": "Classifier un document",
            "GET /health": "Vérifier le statut de l'API",
            "GET /classes": "Lister toutes les classes"
        }
    }

@app.get("/health")
def health():
    """Health check"""
    return {
        "status": "OK",
        "model_loaded": True,
        "model_name": MODEL_NAME
    }

@app.get("/classes")
def get_classes():
    """Obtenir la liste des classes"""
    return {
        "classes": CLASSES,
        "total": len(CLASSES)
    }

@app.post("/classify")
async def classify_document(file: UploadFile = File(...)):
    """
    Classifier un document uploadé
    
    Parameters:
        file: Image du document (JPG, PNG, PDF)
    
    Returns:
        {
            "success": true,
            "document_type": "invoice",
            "confidence": 0.95,
            "all_probabilities": {...}
        }
    """
    try:
        # Vérifier le type de fichier
        if not file.content_type.startswith('image/'):
            raise HTTPException(
                status_code=400, 
                detail="Le fichier doit être une image (JPG, PNG)"
            )
        
        # Lire l'image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        
        # Prétraitement
        inputs = processor(images=image, return_tensors="pt")
        
        # Prédiction
        with torch.no_grad():
            outputs = model(**inputs)
            logits = outputs.logits
            probabilities = torch.nn.functional.softmax(logits, dim=-1)
            predicted_class_idx = logits.argmax(-1).item()
            confidence = probabilities[0][predicted_class_idx].item()
        
        # Toutes les probabilités (top 5)
        top5_probs = torch.topk(probabilities[0], k=5)
        top5_results = {
            CLASSES[idx.item()]: float(prob) 
            for prob, idx in zip(top5_probs.values, top5_probs.indices)
        }
        
        # Résultat
        return {
            "success": True,
            "filename": file.filename,
            "document_type": CLASSES[predicted_class_idx],
            "confidence": float(confidence),
            "top5_probabilities": top5_results
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=500, 
            detail=f"Erreur lors du traitement : {str(e)}"
        )

# ============================================================================
# LANCEMENT DE L'API
# ============================================================================

if __name__ == "__main__":
    print("\n" + "="*80)
    print("🚀 API DOCUMENT CLASSIFICATION - PRODUCTION")
    print("="*80)
    print(f"\n📊 Modèle : {MODEL_NAME}")
    print(f"🎯 Accuracy : 92%+")
    print(f"📋 Classes : {len(CLASSES)}")
    print(f"\n🌐 API démarrée sur : http://localhost:8000")
    print(f"📖 Documentation interactive : http://localhost:8000/docs")
    print(f"📊 OpenAPI Schema : http://localhost:8000/openapi.json")
    print("="*80 + "\n")
    
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)