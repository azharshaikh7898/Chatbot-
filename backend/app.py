from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import openai
from dotenv import load_dotenv
from firebase_utils import save_chat, get_chat_history

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Set up OpenAI API
openai.api_key = os.getenv("OPENAI_API_KEY")

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get('message', '')
    subject = data.get('subject', 'General')
    
    if not user_message:
        return jsonify({"error": "No message provided"}), 400
    
    try:
        # Call OpenAI API
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": f"You are an educational assistant specialized in {subject}. Provide accurate, helpful, and concise responses to student questions."},
                {"role": "user", "content": user_message}
            ],
            max_tokens=500,
            temperature=0.7
        )
        
        # Extract the response text
        bot_response = response.choices[0].message.content
        
        # Save to Firebase if available
        save_chat(user_message, bot_response, subject)
        
        return jsonify({
            "response": bot_response,
            "subject": subject
        })
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/history', methods=['GET'])
def history():
    limit = request.args.get('limit', 10, type=int)
    chat_history = get_chat_history(limit)
    return jsonify({"history": chat_history or {}})

@app.route('/api/subjects', methods=['GET'])
def get_subjects():
    # List of subjects the chatbot can assist with
    subjects = ["Mathematics", "Science", "Computer Science", "General"]
    return jsonify({"subjects": subjects})

if __name__ == '__main__':
    app.run(debug=True)