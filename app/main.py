from fastapi import FastAPI
from app.schemas import NoteCreate

app = FastAPI()
list_of_notes = []  # Initialize an empty list to store notes

@app.get("/")
async def read_root():
    return {"NoteCreate": "Welcome to the NoteQuiz API!"}


@app.get("/notes")
async def read_notes():
   return list_of_notes


@app.post("/notes")
async def create_note(note: NoteCreate):
    list_of_notes.append(note)
    return {"NoteCreate": f"Note with title '{note.title}' and content '{note.content}' has been created."}
