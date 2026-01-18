import pytesseract
from PIL import Image
import os

def extract_text(image_path: str) -> str:
    """
    Extrait le texte d'une image avec Tesseract OCR.
    """
    if not os.path.exists(image_path):
        return ""
    try:
        img = Image.open(image_path)
        text = pytesseract.image_to_string(img, lang="fra")  # "fra" pour français, "eng" pour anglais
        return text.strip()
    except Exception as e:
        return f"Erreur OCR: {e}"
