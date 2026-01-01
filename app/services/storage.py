import os
from datetime import datetime
from app.config import UPLOAD_DIR

os.makedirs(UPLOAD_DIR, exist_ok=True)

def save_file(file_bytes: bytes, original_name: str) -> str:
    timestamp = datetime.utcnow().strftime("%Y%m%d_%H%M%S_%f")
    base, ext = os.path.splitext(original_name)
    safe_name = f"{base}_{timestamp}{ext}".replace(" ", "_")
    path = os.path.join(UPLOAD_DIR, safe_name)
    with open(path, "wb") as f:
        f.write(file_bytes)
    return path
