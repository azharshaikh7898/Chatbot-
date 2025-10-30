import firebase_admin
from firebase_admin import credentials, db
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def initialize_firebase():
    """Initialize Firebase connection if credentials are available"""
    try:
        # Check if Firebase is already initialized
        if not firebase_admin._apps:
            # Path to service account credentials file
            cred_path = os.getenv("FIREBASE_CREDENTIALS_PATH")
            db_url = os.getenv("FIREBASE_DATABASE_URL")
            
            if cred_path and db_url:
                cred = credentials.Certificate(cred_path)
                firebase_admin.initialize_app(cred, {
                    'databaseURL': db_url
                })
                return True
            else:
                print("Firebase credentials not found in environment variables")
                return False
        return True
    except Exception as e:
        print(f"Error initializing Firebase: {e}")
        return False

def save_chat(user_message, bot_response, subject):
    """Save chat history to Firebase if initialized"""
    try:
        if initialize_firebase():
            chat_ref = db.reference('chats').push()
            chat_ref.set({
                'user_message': user_message,
                'bot_response': bot_response,
                'subject': subject,
                'timestamp': {'.sv': 'timestamp'}
            })
            return True
        return False
    except Exception as e:
        print(f"Error saving chat to Firebase: {e}")
        return False

def get_chat_history(limit=10):
    """Retrieve recent chat history from Firebase"""
    try:
        if initialize_firebase():
            chats_ref = db.reference('chats')
            # Get the most recent chats, limited by the specified number
            chats = chats_ref.order_by_child('timestamp').limit_to_last(limit).get()
            return chats
        return None
    except Exception as e:
        print(f"Error retrieving chat history: {e}")
        return None