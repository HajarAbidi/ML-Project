from app.services.ocr import extract_text

if __name__ == "__main__":
    path = "uploads/e.png"  # mets une image avec du texte
    text = extract_text(path)
    print("Texte extrait :")
    print(text)
