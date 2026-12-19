from pathlib import Path

from fastapi import FastAPI, Depends, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from backend.app.database import engine, Base, get_db
from backend.app.models import Notes, Questions, Users
from backend.app.llm import generate_questions
from backend.app.schemas import NoteCreate, SubmittedAnswers, NoteUpdate, NoteResponse, QuestionResponse,UserCreate,UserResponse

FRONTEND_DIR = Path(__file__).resolve().parents[2] / "frontend"
DOCS_DIR = Path(__file__).resolve().parents[2] / "docs"

app = FastAPI()
Base.metadata.create_all(bind=engine)
app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")
app.mount("/brand", StaticFiles(directory=DOCS_DIR), name="brand")


@app.middleware("http")
async def no_store_api(request, call_next):
    response = await call_next(request)
    if request.url.path.startswith("/notes") or request.url.path.startswith("/questions"):
        response.headers["Cache-Control"] = "no-store"
    return response


@app.get("/app")
async def serve_app():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.get("/notes")
async def read_notes(db: Session = Depends(get_db)):
    notes = db.query(Notes).all()
    return notes

@app.get("/notes/{note_id}", response_model=NoteResponse)
async def get_note(note_id:int,db: Session = Depends(get_db)):
    db_note = db.query(Notes).filter(Notes.id == note_id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    return db_note


@app.post("/notes", response_model=NoteResponse)
async def create_notes(note:NoteCreate, db: Session = Depends(get_db)):
    db_note = Notes(title=note.title, content=note.content)
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
    return db_note


@app.delete("/notes/{note_id}")
async def delete_note(note_id: int ,db:Session = Depends(get_db)):
    db_note = db.query(Notes).filter(Notes.id == note_id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    db.query(Questions).filter(Questions.note_id == note_id).delete()
    db.delete(db_note)
    db.commit()
    return {"message": "Note deleted successfully"}


@app.put("/notes/{note_id}", response_model=NoteResponse)
async def update_note(note_id:int,note:NoteUpdate, db: Session = Depends(get_db)):
    db_note =db.query(Notes).filter(Notes.id == note_id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    db_note.title = note.title
    db_note.content = note.content
    db.commit()
    db.refresh(db_note)
    return db_note

# -----------------generate questions endpoints ----------------


@app.post("/notes/{note_id}/generate_questions",response_model=list[QuestionResponse])
async def generate_quiz(note_id:int,db: Session = Depends(get_db)):
    db_note = db.query(Notes).filter(Notes.id == note_id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    try:
        questions = generate_questions(db_note.content)
    except Exception:
        raise HTTPException(status_code=502, detail="Questions could not be generated")

    for q in questions:
        db_question = Questions(
            note_id=note_id,
            question=q["question"],
            options=q["options"],
            answer=q["answer"],
        )
        db.add(db_question)

    db.commit()
    saved =  db.query(Questions).filter(Questions.note_id == note_id).all()
    return saved


@app.get("/questions/{note_id}/questions",response_model=list[QuestionResponse])
async def get_questions(note_id: int, db: Session = Depends(get_db)):
    get_db_questions = db.query(Questions).filter(Questions.note_id == note_id).all()

    if not get_db_questions:
        raise HTTPException(status_code=404, detail="No questions found")

    return get_db_questions


@app.post("/questions/{question_id}/answer")
async def submit_answers(question_id:int, submitted_answers:SubmittedAnswers, db: Session = Depends(get_db)):
    db_question = db.query(Questions).filter(Questions.id == question_id).first()

    if db_question is None:
        raise HTTPException(status_code=404, detail="Question not found")


    if submitted_answers.answer == db_question.answer:
        return {"message": "Correct answer!"}
    else:
        return {"message": "Incorrect answer. correct answer is: " + db_question.answer}


# ----------------- Auth ----------------------


