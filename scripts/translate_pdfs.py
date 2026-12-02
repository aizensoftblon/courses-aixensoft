import time
from pathlib import Path
import fitz  # PyMuPDF
from rapidocr_onnxruntime import RapidOCR
from deep_translator import GoogleTranslator

BASE_DIR = Path(__file__).resolve().parent.parent
SOURCE_PDF_DIR = BASE_DIR / "Curso de Resina Epoxica" / "E-Books"
OUTPUT_EN_DIR = BASE_DIR / "pdfs" / "en"
OUTPUT_FR_DIR = BASE_DIR / "pdfs" / "fr"

SCALE = 72.0 / 150.0


def safe_translate(text: str, translator: GoogleTranslator) -> str:
    if not text or not text.strip():
        return text
    time.sleep(0.5)
    try:
        translated = translator.translate(text.strip())
        return translated if translated else text
    except Exception:
        return text


def overlay_block(page: fitz.Page, rect: fitz.Rect, text: str):
    page.draw_rect(rect, color=(1, 1, 1), fill=(1, 1, 1))
    fontsize = max(6.0, min(14.0, rect.height * 0.7))
    page.insert_textbox(rect, text, fontsize=fontsize, color=(0, 0, 0), align=0)


def process_pdf(pdf_path: Path, ocr: RapidOCR, tr_en: GoogleTranslator, tr_fr: GoogleTranslator):
    doc_en = fitz.open(str(pdf_path))
    doc_fr = fitz.open(str(pdf_path))
    translated_blocks = 0

    for page_idx in range(len(doc_en)):
        page_en = doc_en[page_idx]
        page_fr = doc_fr[page_idx]

        pix = page_en.get_pixmap(dpi=150)
        img_bytes = pix.tobytes("png")
        result, _ = ocr(img_bytes)

        if not result:
            continue

        for item in result:
            box, text, _score = item
            if not text or not text.strip():
                continue

            xs = [pt[0] for pt in box]
            ys = [pt[1] for pt in box]
            rect = fitz.Rect(
                min(xs) * SCALE,
                min(ys) * SCALE,
                max(xs) * SCALE,
                max(ys) * SCALE,
            )

            en_text = safe_translate(text, tr_en)
            fr_text = safe_translate(text, tr_fr)

            overlay_block(page_en, rect, en_text)
            overlay_block(page_fr, rect, fr_text)
            translated_blocks += 1

    OUTPUT_EN_DIR.mkdir(parents=True, exist_ok=True)
    OUTPUT_FR_DIR.mkdir(parents=True, exist_ok=True)

    en_out = OUTPUT_EN_DIR / pdf_path.name
    fr_out = OUTPUT_FR_DIR / pdf_path.name

    doc_en.save(str(en_out), deflate=True)
    doc_fr.save(str(fr_out), deflate=True)
    doc_en.close()
    doc_fr.close()

    print(f"  -> {pdf_path.name}: {translated_blocks} blocks translated -> saved EN & FR", flush=True)


def main():
    if not SOURCE_PDF_DIR.exists():
        print(f"Source PDF directory not found: {SOURCE_PDF_DIR}", flush=True)
        return

    pdf_files = sorted(SOURCE_PDF_DIR.glob("*.pdf"))
    print(f"Found {len(pdf_files)} PDF manuals in {SOURCE_PDF_DIR}", flush=True)

    ocr = RapidOCR()
    tr_en = GoogleTranslator(source="es", target="en")
    tr_fr = GoogleTranslator(source="es", target="fr")

    for idx, pdf_path in enumerate(pdf_files, start=1):
        print(f"[{idx}/{len(pdf_files)}] Processing: {pdf_path.name}", flush=True)
        process_pdf(pdf_path, ocr, tr_en, tr_fr)

    print("PDF overlay translation complete.", flush=True)


if __name__ == "__main__":
    main()
