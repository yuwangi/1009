from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import os

db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    
    # Configuration
    app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL', 'sqlite:///app.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev_secret')
    
    # Extensions
    CORS(app)
    db.init_app(app)
    
    # Register Blueprints
    from app.routes import main_bp
    app.register_blueprint(main_bp)
    
    # Database Creation (Simple for this task)
    with app.app_context():
        try:
            db.create_all()
        except Exception as e:
            # Ignore table exists error usually handled by checking, but safe to pass if race condition
            pass
            
        # Seeding
        try:
            from app.models import ChatHistory
            if not ChatHistory.query.first():
                # Initial seed in Chinese
                seed_chat = ChatHistory(
                    role='assistant',
                    content='你好！我是您的AI助手，有什么可以帮您？'
                )
                db.session.add(seed_chat)
                db.session.commit()
        except Exception:
            db.session.rollback()
            pass
            
    return app
