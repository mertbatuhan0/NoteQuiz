import json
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

    return json.loads(response.text)

if __name__ == "__main__":
    questions = generate_questions("Hücre zarı, hücreyi dış ortamdan ayıran ve madde geçişini kontrol eden yapıdır.")
    print(questions)