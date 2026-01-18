def classify_document(text: str) -> str:
    """
    Mock ML: classification simple basée sur mots-clés.
    Plus tard, remplacé par un vrai modèle Hugging Face.
    """
    if not text:
        return "unknown"
    text_lower = text.lower()
    if "iban" in text_lower or "rib" in text_lower:
        return "bank_rib"
    elif "facture" in text_lower or "total" in text_lower:
        return "invoice"
    elif "attestation" in text_lower:
        return "attestation"
    elif "nom" in text_lower and "date de naissance" in text_lower:
        return "id_card"
    else:
        return "unknown"
