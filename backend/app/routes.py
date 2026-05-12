from flask import Blueprint, request, jsonify
from app import db
from app.models import ChatHistory
from app.services.deepseek import DeepseekService
import logging

main_bp = Blueprint('main', __name__, url_prefix='/api')
logger = logging.getLogger(__name__)

@main_bp.route('/chat', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get('message')
    
    if not user_message:
        return jsonify({'error': 'Message is required'}), 400
        
    # Save User Message
    user_chat = ChatHistory(role='user', content=user_message)
    db.session.add(user_chat)
    db.session.commit()
    
    # Get History for context (Last 10 messages)
    history = ChatHistory.query.order_by(ChatHistory.created_at.desc()).limit(10).all()
    history.reverse() # Oldest first
    
    messages = [{'role': h.role, 'content': h.content} for h in history]
    
    # Call AI
    ai_response_content = DeepseekService.chat(messages)
    
    # Save AI Response
    ai_chat = ChatHistory(role='assistant', content=ai_response_content)
    db.session.add(ai_chat)
    db.session.commit()
    
    return jsonify({
        'response': ai_response_content,
        'history': [h.to_dict() for h in history] + [ai_chat.to_dict()]
    })

@main_bp.route('/history', methods=['GET'])
def get_history():
    history = ChatHistory.query.order_by(ChatHistory.created_at.asc()).all()
    return jsonify([h.to_dict() for h in history])

@main_bp.route('/clear', methods=['POST'])
def clear_history():
    try:
        ChatHistory.query.delete()
        db.session.commit()
        return jsonify({'message': 'History cleared'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500
