from fastapi import FastAPI

app = FastAPI(title="ProgramPilot", version="0.1.0")


@app.get("/health")
def health() -> dict[str, str]:
    """Report that the API process is up.

    Chapter 1 does not touch PostgreSQL. The database is present in
    Docker Compose so later chapters can store the program model there.
    """
    return {"status": "ok"}
