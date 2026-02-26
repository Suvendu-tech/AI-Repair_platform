from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from tensorflow.keras.models import load_model
from PIL import Image
from io import BytesIO
import numpy as np

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Load trained fan AI model
model = load_model("fan_repair_model.h5")
print("Fan AI model loaded successfully!")

# Classes (must match training dataset folders)
classes = [
    "blade_damage",
    "dust_blockage",
    "motor_burn",
    "normal_fan",
    "wire_damage"
]


@app.get("/")
def root():
    return {"message": "AI service running ✅"}


@app.post("/analyze")
async def analyze_image(
    file: UploadFile = File(...),
    deviceType: str = Form(...)
):

    # Only fan supported currently
    if deviceType.lower() != "fan":
        return {"error": "Currently only FAN detection supported"}

    # Read uploaded image
    image_bytes = await file.read()
    image = Image.open(BytesIO(image_bytes)).convert("RGB")
    image = image.resize((224, 224))

    # Prepare image for AI model
    img_array = np.array(image) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    # Predict fault
    prediction = model.predict(img_array)
    class_index = np.argmax(prediction)
    issue = classes[class_index]

    # Severity mapping
    severity_map = {
        "normal_fan": "none",
        "dust_blockage": "minor",
        "blade_damage": "medium",
        "wire_damage": "medium",
        "motor_burn": "major"
    }

    # Estimated repair price
    price_map = {
        "normal_fan": [0, 0],
        "dust_blockage": [100, 300],
        "blade_damage": [200, 600],
        "wire_damage": [300, 800],
        "motor_burn": [800, 2000]
    }

    return {
        "deviceType": "fan",
        "issue": issue,
        "severity": severity_map[issue],
        "priceRange": price_map[issue]
    }