import requests
import os
import logging

logger = logging.getLogger(__name__)

class DeepseekService:
    BASE_URL = "https://api.ywzxkj.com/v1/chat/completions" # User provided custom endpoint
    # Note: Deepseek usually offers OpenAI compatible API. 
    # Let's assume the standard chat completion endpoint structure.
    
    @staticmethod
    def chat(messages):
        api_key = os.environ.get('DEEPSEEK_API_KEY')
        if not api_key:
            logger.error("DEEPSEEK_API_KEY is not set")
            return "Server Error: API Key missing."
            
        headers = {
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}"
        }
        
        # Deepseek specifics might vary, but assuming standard OpenAI format
        payload = {
            "model": "deepseek-chat",
            "messages": messages,
            "stream": False 
        }
        
        try:
            # Note: The user prompt mentions "Deepseek API".
            # The URL https://api.deepseek.com/chat/completions is standard for their v3/r1.
            response = requests.post(DeepseekService.BASE_URL, json=payload, headers=headers, timeout=300)
            response.raise_for_status()
            data = response.json()
            return data['choices'][0]['message']['content']
        except Exception as e:
            logger.error(f"Deepseek API Error: {str(e)}")
            return f"Error connecting to AI: {str(e)}"
