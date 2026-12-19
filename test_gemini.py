import json
import re
from dotenv import load_dotenv
from google import genai

load_dotenv()
client = genai.Client()

TOPIC_PROMPT_TEMPLATE = """
Generate multiple-choice questions based on the user's request.

Rules:
- Each question must have exactly 4 options, and only 1 correct option.
- Write the "answer" field as the exact text of the correct option.
- Write the questions and options in the same language as the user's request.
- If the user does not specify a number, generate 5 questions.
- Write math in plain text, for example x^2, integral of 4x^3, sin(x). Do not use LaTeX or backslashes.
- Return ONLY JSON. Do not add any explanation, title, or ``` markers before or after it.

Format:
[
  {
    "question": "Question text",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "answer": "Text of the correct option"
  }
]

User's request:
[REQUEST]
"""


def generate_questions(note_text):
    prompt = TOPIC_PROMPT_TEMPLATE.replace("[REQUEST]", note_text)

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt,
    )

    return parse_questions(response.text)


def parse_questions(text):
    cleaned = (text or "").strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        repaired = re.sub(r'\\(?!["\\/]|u[0-9a-fA-F]{4})', r"\\\\", cleaned)
        return json.loads(repaired)

if __name__ == "__main__":
    questions = generate_questions("Hücre zarı, hücreyi dış ortamdan ayıran ve madde geçişini kontrol eden yapıdır.")
    print(questions)