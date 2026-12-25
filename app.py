
import os
import uuid
from pathlib import Path

from fastapi import FastAPI, UploadFile, File, HTTPException, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

app = FastAPI(title="Drop2USB")

USB_DRIVE = Path("D:/")
USB_FOLDER = USB_DRIVE / "Drop2USB" / "Photos"

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")


def is_usb_connected():
    return USB_DRIVE.exists()


@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={}
    )


# USB CONNECTION STATUS
@app.get("/usb-status")
async def usb_status():
    connected = is_usb_connected()

    return {
        "connected": connected,
        "drive": "D:",
        "destination": str(USB_FOLDER)
    }


# UPLOAD PHOTOS
@app.post("/upload")
async def upload_photos(files: list[UploadFile] = File(...)):

    if not is_usb_connected():
        raise HTTPException(
            status_code=503,
            detail="USB drive D: is not connected"
        )

    USB_FOLDER.mkdir(parents=True, exist_ok=True)

    uploaded_files = []

    for file in files:
        extension = Path(file.filename or "").suffix.lower()

        if extension not in ALLOWED_EXTENSIONS:
            continue

        filename = f"{uuid.uuid4().hex}{extension}"
        destination = USB_FOLDER / filename

        with open(destination, "wb") as buffer:
            while chunk := await file.read(1024 * 1024):
                buffer.write(chunk)

        uploaded_files.append(filename)

        await file.close()

    return {
        "message": "Photos uploaded successfully!",
        "uploaded": uploaded_files
    }
