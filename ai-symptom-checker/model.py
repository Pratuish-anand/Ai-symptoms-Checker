# model.py
# Simple rule-based predictor mapping symptom sets to diseases.
# Replace this with real ML model later.

from collections import Counter

DISEASE_DB = [
    {
        "disease": "Common Cold",
        "symptoms": {"runny nose", "sore throat", "cough"},
        "features": ["mild", "self-limited", "nasal congestion"],
        "steps": ["Rest", "Hydration", "OTC decongestants if needed", "See doctor if worsening"]
    },
    {
        "disease": "Influenza (Flu)",
        "symptoms": {"fever", "headache", "body ache", "fatigue", "cough"},
        "features": ["sudden onset", "high fever", "muscle pain"],
        "steps": ["Rest", "Hydration", "antiviral within 48hrs if severe", "seek medical help if breathing difficulty"]
    },
    {
        "disease": "COVID-19",
        "symptoms": {"fever", "cough", "loss of smell", "loss of taste", "shortness of breath"},
        "features": ["variable severity", "respiratory involvement"],
        "steps": ["Isolate", "RT-PCR/Antigen test", "seek medical attention if difficulty breathing"]
    },
    {
        "disease": "Gastroenteritis",
        "symptoms": {"nausea", "vomiting", "diarrhea", "fever"},
        "features": ["GI upset", "dehydration risk"],
        "steps": ["Oral rehydration", "avoid solid food briefly", "seek care if unable to keep fluids"]
    },
    {
        "disease": "Migraine",
        "symptoms": {"headache", "nausea", "dizziness", "light sensitivity"},
        "features": ["throbbing pain", "unilateral sometimes"],
        "steps": ["Rest in dark room", "pain reliever per guidance", "see neurologist if frequent"]
    }
]

def predict(symptoms):
    """
    symptoms: list of symptom strings
    returns: list of predictions with confidence, features, steps
    """
    sset = set(s.lower() for s in symptoms)
    matches = []
    for entry in DISEASE_DB:
        db_set = set(x.lower() for x in entry["symptoms"])
        common = sset & db_set
        # score = number of matching symptoms / total disease symptoms
        score = len(common) / max(1, len(db_set))
        if score > 0:
            matches.append({
                "disease": entry["disease"],
                "confidence": score,
                "features": entry["features"],
                "recommended_steps": entry["steps"]
            })
    # sort by confidence desc
    matches.sort(key=lambda x: x["confidence"], reverse=True)
    return matches
