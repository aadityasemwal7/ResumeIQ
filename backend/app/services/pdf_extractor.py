"""
Service: extract plain text from an uploaded PDF resume.
"""

import pdfplumber
import io


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """
    Takes raw PDF bytes and returns extracted text.
    Raises ValueError if no extractable text is found
    (e.g. the PDF is a scanned image with no OCR layer).
    """
    text_chunks = []

    with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text_chunks.append(page_text)

    full_text = "\n".join(text_chunks).strip()

    if not full_text:
        raise ValueError(
            "Could not extract text from this PDF. "
            "It may be a scanned image without selectable text."
        )

    return full_text
