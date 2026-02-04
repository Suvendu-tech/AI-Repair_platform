from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from io import BytesIO

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "AI service running ✅"}

@app.post("/analyze")
async def analyze_image(
    file: UploadFile = File(...),
    deviceType: str = Form(...)
):
    # Read image file
    image_bytes = await file.read()
    image = Image.open(BytesIO(image_bytes))

    # Mock AI issue detection
    issues = {
        "fan": ("Motor issue", "medium", [300, 700]),
        "mobile": ("Screen damage", "major", [1500, 5000]),
        "mixer": ("Coil burn", "major", [1000, 2500]),
    }

    issue, severity, priceRange = issues.get(
        deviceType.lower(),
        ("Unknown issue", "medium", [500, 1500])
    )

    return {
        "deviceType": deviceType,
        "issue": issue,
        "severity": severity,
        "priceRange": priceRange,
    }