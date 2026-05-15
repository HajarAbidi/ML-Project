# API de Classification de Documents

## 🎯 Description

API REST pour la classification automatique de documents utilisant un modèle pré-entraîné avec **92%+ d'accuracy**.

- **Modèle** : Microsoft DiT (Document Image Transformer)
- **Dataset d'entraînement** : RVL-CDIP (400,000 documents)
- **Accuracy** : 92%+
- **Classes** : 16 types de documents

## 📦 Installation
```bash
cd api
pip install -r requirements.txt
```

## 🚀 Lancement
```bash
python api_production.py
```

L'API démarre sur : `http://localhost:8000`

## 📖 Documentation

Documentation interactive : `http://localhost:8000/docs`

## 🔌 Endpoints

### `GET /`
Informations sur l'API

### `GET /health`
Health check

**Réponse :**
```json
{
  "status": "OK",
  "model_loaded": true,
  "model_name": "microsoft/dit-base-finetuned-rvlcdip"
}
```

### `GET /classes`
Liste des classes de documents

### `POST /classify`
Classifier un document

**Requête :**
```bash
curl -X POST "http://localhost:8000/classify" \
  -F "file=@document.jpg"
```

**Réponse :**
```json
{
  "success": true,
  "filename": "document.jpg",
  "document_type": "invoice",
  "confidence": 0.95,
  "top5_probabilities": {
    "invoice": 0.95,
    "form": 0.03,
    "letter": 0.01
  }
}
```

## 🧪 Tests
```bash
python test_api.py
```

## 🌐 Intégration Frontend

### JavaScript/React
```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

fetch('http://localhost:8000/classify', {
  method: 'POST',
  body: formData
})
.then(res => res.json())
.then(data => {
  console.log('Type:', data.document_type);
  console.log('Confiance:', data.confidence);
});
```

### Python
```python
import requests

with open('document.jpg', 'rb') as f:
    response = requests.post(
        'http://localhost:8000/classify',
        files={'file': f}
    )

result = response.json()
print(f"Type: {result['document_type']}")
print(f"Confiance: {result['confidence']}")
```

## 📊 Classes supportées

- letter
- form  
- email
- handwritten
- advertisement
- scientific_report
- scientific_publication
- specification
- file_folder
- news_article
- budget
- invoice
- presentation
- questionnaire
- resume
- memo

## 🔒 Sécurité

En production :
- Configurer CORS avec domaines spécifiques
- Ajouter authentification (API key, JWT)
- Limiter la taille des fichiers
- Ajouter rate limiting

## 📝 Licence

Projet académique - Master IA