import os
import json
from pypdf import PdfReader

folder = 'ARTICULOS ALFIO'
articles = []

for f in os.listdir(folder):
    if f.endswith('.pdf') and not f.startswith('0-'):
        path = os.path.join(folder, f)
        try:
            reader = PdfReader(path)
            text = "\n".join(page.extract_text() for page in reader.pages)
            articles.append({"filename": f, "text": text})
            print(f"Extracted: {f}")
        except Exception as e:
            print(f"Error reading {f}: {e}")

with open('articles_data.json', 'w', encoding='utf-8') as out:
    json.dump(articles, out, ensure_ascii=False, indent=2)

print(f"Extracted {len(articles)} articles to articles_data.json")
