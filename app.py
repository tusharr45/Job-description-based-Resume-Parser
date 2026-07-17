from flask import Flask, request, jsonify
from pathlib import Path
from resume import analyze_resume, analyze_job_description

app = Flask(__name__)

UPLOAD_FOLDER = Path("uploads")
current_job = None
UPLOAD_FOLDER.mkdir(exist_ok=True)

from flask import render_template

@app.route("/")
def home():
    return render_template("index.html")
@app.route("/analyze-jd", methods=["POST"])
def analyze_jd():

    global current_job

    data = request.get_json()

    if not data or "job_description" not in data:
        return jsonify({"error": "Job description is required"}), 400

    current_job = analyze_job_description(data["job_description"])

    return jsonify({
        "message": "Job Description analyzed successfully."
    })

@app.route("/upload", methods=["POST"])
def upload_resume():

    global current_job

    if current_job is None:
        return jsonify({
            "error": "Analyze Job Description first."
        }), 400

    if "resume" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["resume"]

    if file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    save_path = UPLOAD_FOLDER / file.filename

    file.save(save_path)

    result = analyze_resume(save_path, current_job)

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)