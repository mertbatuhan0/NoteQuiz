import json
from dotenv import load_dotenv
from google import genai

load_dotenv()
client = genai.Client()

PROMPT_TEMPLATE = """
Aşağıdaki ders notundan 5 adet çoktan seçmeli soru üret.

Kurallar:
- Sorular sadece verilen nottaki bilgiye dayansın.
- Her sorunun 4 şıkkı olsun, sadece 1 tanesi doğru olsun.
- "answer" alanına doğru şıkkın metnini aynen yaz.
- Sadece JSON döndür. Başına ya da sonuna açıklama ya da ``` işareti ekleme.

Format:
[
  {
    "question": "Soru metni",
    "options": ["Şık 1", "Şık 2", "Şık 3", "Şık 4"],
    "answer": "Doğru şıkkın metni"
  }
]

Ders notu:
[DERS NOTU]
"""


def generate_questions(note_text):
    prompt = PROMPT_TEMPLATE.replace("[DERS NOTU]", note_text)

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt,
    )

    return json.loads(response.text)

if __name__ == "__main__":
    questions = generate_questions("Hücre zarı, hücreyi dış ortamdan ayıran ve madde geçişini kontrol eden yapıdır.")
    print(questions)