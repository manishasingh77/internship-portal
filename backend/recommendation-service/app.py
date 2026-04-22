from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

internships = [
    { "id": 1, "company": "Google", "role": "Frontend Intern", "skills": ["React", "JavaScript", "CSS"] },
    { "id": 2, "company": "Microsoft", "role": "Backend Intern", "skills": ["Python", "SQL", "Django"] },
    { "id": 3, "company": "Flipkart", "role": "ML Intern", "skills": ["Python", "Machine Learning", "NumPy"] },
    { "id": 4, "company": "Amazon", "role": "DevOps Intern", "skills": ["Docker", "Linux", "AWS"] },
    { "id": 5, "company": "Razorpay", "role": "Fullstack Intern", "skills": ["React", "Node.js", "SQL"] },
    { "id": 6, "company": "Zomato", "role": "Data Intern", "skills": ["Python", "SQL", "Data Analysis"] },
]

def calculate_match(user_skills, internship_skills):
    user_set = set(s.lower() for s in user_skills)
    intern_set = set(s.lower() for s in internship_skills)
    if not intern_set:
        return 0
    common = user_set.intersection(intern_set)
    return round((len(common) / len(intern_set)) * 100)

@app.route('/')
def home():
    return jsonify({ "message": "Recommendation Engine is running!" })

@app.route('/api/recommend', methods=['POST'])
def recommend():
    data = request.get_json()
    user_skills = data.get('skills', [])

    if not user_skills:
        return jsonify({ "error": "No skills provided" }), 400

    results = []
    for internship in internships:
        score = calculate_match(user_skills, internship['skills'])
        if score > 0:
            results.append({
                **internship,
                "matchScore": score
            })

    results.sort(key=lambda x: x['matchScore'], reverse=True)
    return jsonify(results)

if __name__ == '__main__':
    app.run(port=5003, debug=True)
