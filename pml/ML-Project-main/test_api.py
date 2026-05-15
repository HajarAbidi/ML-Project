"""
Script de test de l'API
"""

import requests
from pathlib import Path

# Configuration
API_URL = "http://localhost:8000"

def test_health():
    """Tester le health check"""
    print("🧪 Test Health Check...")
    response = requests.get(f"{API_URL}/health")
    print(f"   Status: {response.status_code}")
    print(f"   Response: {response.json()}")
    print()

def test_classes():
    """Tester la liste des classes"""
    print("🧪 Test Liste des Classes...")
    response = requests.get(f"{API_URL}/classes")
    print(f"   Status: {response.status_code}")
    print(f"   Total classes: {response.json()['total']}")
    print()

def test_classify(image_path):
    """Tester la classification"""
    print(f"🧪 Test Classification : {image_path}")
    
    with open(image_path, 'rb') as f:
        files = {'file': f}
        response = requests.post(f"{API_URL}/classify", files=files)
    
    if response.status_code == 200:
        result = response.json()
        print(f"   ✅ Document type: {result['document_type']}")
        print(f"   📊 Confidence: {result['confidence']:.2%}")
        print(f"   🏆 Top 3 predictions:")
        for doc_type, prob in list(result['top5_probabilities'].items())[:3]:
            print(f"      - {doc_type}: {prob:.2%}")
    else:
        print(f"   ❌ Erreur: {response.status_code}")
        print(f"   {response.text}")
    print()

if __name__ == "__main__":
    print("="*80)
    print("🧪 TESTS DE L'API DOCUMENT CLASSIFICATION")
    print("="*80)
    print()
    
    # Test 1 : Health
    test_health()
    
    # Test 2 : Classes
    test_classes()
    
    # Test 3 : Classification
    # Utilisez un chemin vers une image de test
    test_image = Path("../data/synthetic_complete/test/cni_recto/cni_recto_0000.jpg")
    
    if test_image.exists():
        test_classify(test_image)
    else:
        print("⚠️  Image de test non trouvée")
        print(f"   Cherchée : {test_image}")
    
    print("="*80)
    print("✅ TESTS TERMINÉS")
    print("="*80)