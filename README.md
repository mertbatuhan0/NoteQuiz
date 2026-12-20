![NoteQuiz banner](docs/banner.svg?v=6)


![Status](https://img.shields.io/badge/status-in_development-orange)
> [!NOTE]
> This project is in development. Features may change.

# NoteQuiz

NoteQuiz turns study notes into quiz questions with Gemini.
This is a project I am building to ship.

## Current status

- [x] FastAPI setup
- [x] PostgreSQL connection
- [x] Save, list, get, update, and delete notes
- [x] Generate quiz questions from a note with Gemini and save them
- [x] List questions for a note and check a submitted answer
- [ ] Authentication and tests
- [ ] Deployment

The frontend was built with AI.


## Run

uv run uvicorn backend.app.main:app --reload

## Tech stack

Python, FastAPI, Pydantic, SQLAlchemy, PostgreSQL, Google Gemini, uv, HTML, CSS, JavaScript


