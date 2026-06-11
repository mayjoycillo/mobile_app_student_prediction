import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app import create_app
from app.services.ml_service import ml_pipeline

print("Loaded models:", ml_pipeline.loaded)

res = ml_pipeline.predict({
    "feature_1": 1.0,
    "feature_2": 2.5,
    "feature_3": 0.5,
    "feature_4": 3.0,
    "feature_5": 10.0
})
print("Result:", res)
