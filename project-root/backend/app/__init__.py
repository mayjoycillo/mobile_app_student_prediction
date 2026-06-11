import os
import io
from flask import Flask
from flask_cors import CORS
from flask_socketio import SocketIO
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv

# Initialize Extensions
db = SQLAlchemy()
socketio = SocketIO(cors_allowed_origins="*")

def create_app():
    load_dotenv()
    app = Flask(__name__)
    
    # Configuration
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'default_secret')
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URI', 'sqlite:///app.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    # Initialize Plugins
    CORS(app)
    db.init_app(app)
    socketio.init_app(app)

    with app.app_context():
        # Setup extensions
        from app.models.database import Prediction
        db.create_all()

        # Register Blueprints
        from app.routes.api import api_bp
        app.register_blueprint(api_bp, url_prefix='/api')

    return app
