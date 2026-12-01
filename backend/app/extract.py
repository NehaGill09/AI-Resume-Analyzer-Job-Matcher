import fitz

def extract_pdf(data: bytes) -> str:
    try:
        with fitz.open(stream=data, filetype="pdf") as doc:
            if doc.is_encrypted:
                raise ValueError("Encrypted PDFs are not supported. Please upload an unlocked PDF.")
            text = "\\n".join(page.get_text("text") for page in doc)
            return text[:100_000]
    except ValueError:
        raise
    except Exception as exc:
        raise ValueError("Could not read PDF. Please check the file and try again.") from exc
