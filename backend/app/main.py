from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.app.database import engine, Base, get_db
from backend.app.models import Notes,Questions
from backend.app.llm import generate_questions
from backend.app.schemas import NoteCreate, SubmittedAnswers, NoteUpdate, NoteResponse, QuestionResponse

app = FastAPI()
Base.metadata.create_all(bind=engine)


@app.get("/")
async def read_root():
    return {"NoteCreate": "Welcome to the NoteQuiz API!"}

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


@app.post("/notes/{note_id}/generate_questions",response_model=QuestionResponse)
async def generate_quiz(note_id:int,db: Session = Depends(get_db)):
    db_note = db.query(Notes).filter(Notes.id == note_id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    questions = generate_questions(db_note.content)

    for q in questions:
        db_question = Questions(
            note_id=note_id,
            question=q["question"],
            options=q["options"],
            answer=q["answer"],
        )
        db.add(db_question)

    db.commit()
    return {"message": "Questions generated successfully", "questions": questions}


@app.get("/questions/{note_id}/questions",response_model=QuestionResponse)
async def get_questions(note_id: int, db: Session = Depends(get_db)):
    get_db_questions = db.query(Questions).filter(Questions.note_id == note_id).all()

    if not get_db_questions:
        raise HTTPException(status_code=404, detail="No questions found")

    return get_db_questions


@app.post("/quesitons/{question_id}/answer")
async def submit_answers(question_id:int, submitted_answers:SubmittedAnswers, db: Session = Depends(get_db)):
    db_question = db.query(Questions).filter(Questions.id == question_id).first()

    if db_question is None:
        raise HTTPException(status_code=404, detail="Question not found")


    if submitted_answers.answer == db_question.answer:
        return {"message": "Correct answer!"}
    else:
        return {"message": "Incorrect answer. correct answer is: " + db_question.answer}






