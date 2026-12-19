from tests.test_gemini import generate_questions

if __name__ == "__main__":
    note = input("Enter the note content: ")
    questions = generate_questions(note)
    print(questions)