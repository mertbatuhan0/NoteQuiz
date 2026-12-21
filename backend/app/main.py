from pathlib import Path

from fastapi import FastAPI, Depends, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from backend.app.auth import hash_password, verify_password,create_access_token, token_response,get_current_user
from backend.app.database import engine, Base, get_db
from backend.app.models import Notes, Questions, Users
from backend.app.llm import generate_questions
from backend.app.schemas import NoteCreate, SubmittedAnswers, NoteUpdate, NoteResponse, QuestionResponse, UserCreate,UserResponse, UserLogin, TokenResponse, TrialRequest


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


@app.post("/trial/generate")
async def trial_generate(payload: TrialRequest):
    content = payload.content.strip()
    if len(content) < 20:
        raise HTTPException(status_code=400, detail="Note is too short")
    try:
        return generate_questions(content)
    except Exception:
        raise HTTPException(status_code=502, detail="Questions could not be generated")


@app.get("/notes")
async def read_notes(db: Session = Depends(get_db),current_user: Users = Depends(get_current_user)):
    notes = db.query(Notes).filter(Notes.user_id == current_user.id).all()
    return notes

@app.get("/notes/{note_id}", response_model=NoteResponse)
async def get_note(note_id:int,current_user: Users = Depends(get_current_user), db: Session = Depends(get_db)):
    db_note = db.query(Notes).filter(Notes.id == note_id, Notes.user_id == current_user.id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    return db_note


@app.post("/notes", response_model=NoteResponse)
async def create_notes(note:NoteCreate,current_user: Users = Depends(get_current_user), db: Session = Depends(get_db)):
    db_note = Notes(title=note.title, content=note.content, user_id=current_user.id)
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
    return db_note


@app.delete("/notes/{note_id}")
async def delete_note(note_id: int ,current_user: Users = Depends(get_current_user), db:Session = Depends(get_db)):
    db_note = db.query(Notes).filter(Notes.id == note_id, Notes.user_id == current_user.id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    db.query(Questions).filter(Questions.note_id == note_id).delete()
    db.delete(db_note)
    db.commit()
    return {"message": "Note deleted successfully"}


@app.put("/notes/{note_id}", response_model=NoteResponse)
async def update_note(note_id:int,note:NoteUpdate,current_user: Users = Depends(get_current_user), db: Session = Depends(get_db)):
    db_note =db.query(Notes).filter(Notes.id == note_id, Notes.user_id == current_user.id).first()

    if db_note is None:
        raise HTTPException(status_code=404, detail="Note not found")

    db_note.title = note.title
    db_note.content = note.content
    db.commit()
    db.refresh(db_note)
    return db_note

# -----------------generate questions endpoints ----------------


@app.post("/notes/{note_id}/generate_questions",response_model=list[QuestionResponse])
async def generate_quiz(note_id:int,current_user: Users = Depends(get_current_user), db: Session = Depends(get_db)):
    db_note = db.query(Notes).filter(Notes.id == note_id, Notes.user_id == current_user.id).first()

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
async def get_questions(note_id: int,current_user: Users = Depends(get_current_user), db: Session = Depends(get_db)):
    db_questions = db.query(Notes).filter(Notes.id == note_id,Notes.user_id == current_user.id).first()

    if not db_questions:
        raise HTTPException(status_code=404, detail="Questions not found")

    db_questions = db.query(Questions).filter(Questions.note_id == note_id).all()

    if not db_questions:
        raise HTTPException(status_code=404, detail="Questions not found")

    return db_questions



@app.post("/questions/{question_id}/answer")
async def submit_answers(question_id:int, submitted_answers: SubmittedAnswers, current_user: Users = Depends(get_current_user), db: Session = Depends(get_db)):
    db_question = db.query(Questions).filter(Questions.id == question_id).first()

    if db_question is None:
        raise HTTPException(status_code=404, detail="Question not found")

    db_notes= db.query(Notes).filter(Notes.id == db_question.note_id,Notes.user_id == current_user.id).first()

    if db_notes is None:
        raise HTTPException(status_code=404, detail="Question not found")

    if submitted_answers.answer == db_question.answer:
        return {"message": "Correct answer!"}
    else:
        return {"message": "Incorrect answer. correct answer is: " + db_question.answer}


# ----------------- Auth ----------------------

@app.post("/users/signup", response_model=UserResponse)
async def signup(user: UserCreate, db: Session = Depends(get_db)):

    if username_exists := db.query(Users).filter(Users.username == user.username).first():
        raise HTTPException(status_code=400, detail=f"{username_exists.username} Username already exists")

    if mail_exists := db.query(Users).filter(Users.mail == user.mail).first():
        raise HTTPException(status_code=400, detail=f"{mail_exists.mail} Mail already exists")

    hashed_password = hash_password(user.password)
    db_user = Users(username=user.username, mail=user.mail, password_hash=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


@app.post("/users/login", response_model=TokenResponse)
async def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(Users).filter(Users.username == user.username).first()

    if not db_user:
        raise HTTPException(status_code=400, detail="Invalid username or password")

    if not verify_password(user.password, db_user.password_hash):
        raise HTTPException(status_code=400, detail="Invalid username or password")


    access_token = create_access_token(data={"sub": db_user.username})
    return token_response(access_token, db_user)

@app.get("/users/me", response_model=UserResponse)
async def read_me(current_user: Users = Depends(get_current_user)):
    return current_user

