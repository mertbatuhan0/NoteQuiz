from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import engine, Base, get_db
from app.models import Notes
from app.schemas import NoteCreate

app = FastAPI()
Base.metadata.create_all(bind=engine)


@app.get("/")
async def read_root():
    return {"NoteCreate": "Welcome to the NoteQuiz API!"}

@app.get("/notes")
async def read_notes(db: Session = Depends(get_db)):
    notes = db.query(Notes).all()
    return notes

@app.get("/notes/{note_id}")
async def get_note(note_id:int,db: Session = Depends(get_db)):
    db_note = db.query(Notes).filter(Notes.id == note_id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    return db_note


@app.post("/notes")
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


@app.put("/notes/{note_id}")
async def update_note(note_id:int,note:NoteCreate, db: Session = Depends(get_db)):
    db_note =db.query(Notes).filter(Notes.id == note_id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    db_note.title = note.title
    db_note.content = note.content
    db.commit()
    db.refresh(db_note)
    return {"message": "Note updated successfully"}