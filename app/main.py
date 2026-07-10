from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.auth import router as auth_router
from app.api.routes.contacts import router as contacts_router
from app.api.routes.etiquettes import router as etiquettes_router
from app.api.routes.groupes import router as groupes_router
from app.core.config import settings

app = FastAPI(title="Hr Contact API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(contacts_router)
app.include_router(etiquettes_router)
app.include_router(groupes_router)


@app.get("/")
def root():
    return {"message": "Hr Contact API", "status": "ok"}
