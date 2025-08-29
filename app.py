from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import joblib

# Load the model and vectorizer
with open('vectorizer.pkl', 'rb') as f:
    vectorizer = pickle.load(f)

model = joblib.load('rf_model.pkl')

app = Flask(__name__)
CORS(app)  # Allow all origins

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    text = data.get('text', '')
    print(f"🔹 Received text: {text}")
    
    X = vectorizer.transform([text])    
    print(f"🔹 Vectorized text shape: {X.shape}")
    
    prediction = model.predict(X)[0]
    print(f"✅ Model Prediction: {prediction}")  
    
    
    return jsonify({"prediction": prediction})

if __name__ == '__main__':
    app.run(debug=True)
