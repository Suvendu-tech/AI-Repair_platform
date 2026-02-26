from tensorflow.keras.models import load_model
from PIL import Image
import numpy as np

model = load_model("fan_repair_model.h5")

classes = [
    "blade_damage",
    "dust_blockage",
    "motor_burn",
    "normal_fan",
    "wire_damage"
]

def predict_image(path):
    img = Image.open(path).resize((224, 224))
    arr = np.array(img) / 255.0
    arr = np.expand_dims(arr, axis=0)

    pred = model.predict(arr)
    return classes[np.argmax(pred)]

print(predict_image("test.jpg"))