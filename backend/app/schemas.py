
from pydantic import BaseModel

class NoteCreate(BaseModel):
    title: str
    content: str

class NoteUpdate(BaseModel):
    title: str
    content: str

class NoteResponse(BaseModel):
    id: int
    title: str
    content: str

    class Config:
        from_attributes = True

class SubmittedAnswers(BaseModel):
    answer: str

class TrialRequest(BaseModel):
    content: str

class QuestionResponse(BaseModel):
    id: int
    note_id: int
    question: str
    options: list[str]
    answer: str

    class Config:
        from_attributes = True


class UserCreate(BaseModel):
    username: str
    mail: str
    password: str


class UserResponse(BaseModel):
    id: int
    username: str
    mail: str

    class Config:
        from_attributes = True

class UserLogin(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse


