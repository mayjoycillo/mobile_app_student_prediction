import json
import io
import csv
from flask import Blueprint, request, jsonify, render_template, Response
from app.models.database import Prediction
from app import db, socketio
from app.services.ml_service import ml_pipeline

api_bp = Blueprint('api', __name__)

@api_bp.route('/predict', methods=['POST'])
def predict():
    data = request.json
    if not data:
        return jsonify({"error": "No input data provided"}), 400

    try:
        # Run ML inference
        result = ml_pipeline.predict(data)
        
        # Save to database
        new_pred = Prediction(
            input_data=json.dumps(data),
            prediction_label=result['prediction'],
            confidence=result['confidence']
        )
        db.session.add(new_pred)
        db.session.commit()
        
        response_payload = new_pred.to_dict()
        response_payload['feature_importance'] = result.get('feature_importance', {})
        
        # Emit WebSocket event for real-time updates
        socketio.emit('new_prediction', response_payload)
        
        return jsonify(response_payload), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@api_bp.route('/predictions', methods=['GET'])
def get_predictions():
    limit = request.args.get('limit', 100, type=int)
    predictions = Prediction.query.order_by(Prediction.timestamp.desc()).limit(limit).all()
    return jsonify([p.to_dict() for p in predictions]), 200

@api_bp.route('/save', methods=['POST'])
def save_prediction():
    # This explicit save can be used if predict endpoint doesn't save by default
    pass

@api_bp.route('/export', methods=['GET'])
def export_csv():
    predictions = Prediction.query.all()
    
    output = io.StringIO()
    writer = csv.writer(output)
    
    # Header
    writer.writerow(['ID', 'Timestamp', 'Prediction', 'Confidence', 'Inputs'])
    
    for p in predictions:
        writer.writerow([p.id, p.timestamp.isoformat(), p.prediction_label, p.confidence, p.input_data])
        
    return Response(
        output.getvalue(),
        mimetype="text/csv",
        headers={"Content-disposition": "attachment; filename=predictions.csv"}
    )
