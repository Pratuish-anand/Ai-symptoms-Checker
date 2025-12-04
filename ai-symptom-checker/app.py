from flask import Flask, render_template, request, jsonify
from model import predict

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def do_predict():
    data = request.get_json() or {}
    symptoms = data.get('symptoms', [])
    if not isinstance(symptoms, list):
        return jsonify({"error":"symptoms must be a list"}), 400
    predictions = predict(symptoms)
    # limit to top 5
    return jsonify({"predictions": predictions[:5]})

if __name__ == '__main__':
    app.run(debug=True)
