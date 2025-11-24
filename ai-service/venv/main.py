from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from PIL import Image
import io
import random

app = FastAPI()

# Allow CORS if needed
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # later restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "AI service running"}

@app.post("/analyze")
async def analyze_image(
    file: UploadFile = File(...),
    deviceType: str = Form(...)
):
    # Read image bytes
    image_bytes = await file.read()

    # (Optional) open with PIL
    image = Image.open(io.BytesIO(image_bytes))

    # ---- MOCK AI LOGIC FOR MVP ----
    possible_issues = {
        "fan": [
            ("Motor or coil issue", "medium", [300, 700]),
            ("Blade alignment issue", "minor", [100, 300]),
            ("Capacitor failure", "medium", [200, 500]),
        ],
        "mobile": [
            ("Screen damage", "major", [1500, 5000]),
            ("Battery issue", "medium", [800, 2000]),
            ("Charging port issue", "medium", [500, 1500]),
        ],
        "mixer": [
            ("Jar bearing issue", "minor", [200, 500]),
            ("Motor coil burn", "major", [1000, 2500]),
            ("Switch/connection issue", "minor", [150, 400]),
        ],
    }

    default_issue = ("General issue detected", "medium", [500, 1500])
    options = possible_issues.get(deviceType.lower(), [default_issue])
    issue, severity, price_range = random.choice(options)

    return {
        "deviceType": deviceType,
        "issue": issue,
        "severity": severity,
        "priceRange": price_range,
    }