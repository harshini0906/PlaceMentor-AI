import fitz


def extract_text(pdf_path):

    text = ""

    try:

        with fitz.open(pdf_path) as doc:

            for page in doc:

                try:

                    page_text = page.get_text("text")

                    if page_text:
                        text += page_text + "\n"

                except Exception:
                    continue

        # Clean the extracted text
        text = text.replace("\x00", "")
        text = text.replace("\r", "\n")
        text = text.strip()

        return text

    except Exception as e:

        print("PDF Extraction Error:", e)

        return ""