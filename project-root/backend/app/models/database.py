from datetime import datetime
from app import db

class Prediction(db.Model):
    __tablename__ = 'predictions'

    id = db.Column(db.Integer, primary_key=True)
    input_data = db.Column(db.String, nullable=False) # Store JSON as string
    prediction_label = db.Column(db.String(50), nullable=False)
    confidence = db.Column(db.Float, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        import json
        return {
            'id': self.id,
            'input_data': json.loads(self.input_data) if self.input_data else {},
            'prediction': self.prediction_label,
            'confidence': self.confidence,
            'timestamp': self.timestamp.isoformat()
        }
