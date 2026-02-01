# core_triage_engine.py - Basic triage engine structure
from flask import Flask, render_template, request
import hashlib
import os
import mimetypes

app = Flask(__name__)
UPLOAD_FOLDER = "uploads"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

# Heuristic indicators
SUSPICIOUS_EXTENSIONS = [".exe", ".dll", ".bat", ".ps1", ".js", ".vbs"]
SUSPICIOUS_KEYWORDS = ["powershell", "cmd.exe", "wget", "curl", "password"]

def calculate_hash(file_path):
    sha256 = hashlib.sha256()
    with open(file_path, "rb") as f:
        while chunk := f.read(8192):
            sha256.update(chunk)
    return sha256.hexdigest()

def keyword_scan(file_path):
    findings = []
    try:
        with open(file_path, "r", errors="ignore") as f:
            content = f.read().lower()
            for k in SUSPICIOUS_KEYWORDS:
                if k in content:
                    findings.append(k)
    except:
        pass
    return findings

@app.route("/", methods=["GET", "POST"])
def index():
    result = None

    if request.method == "POST":
        file = request.files["file"]
        file_path = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
        file.save(file_path)

        # File type (basic)
        extension = os.path.splitext(file.filename)[1]
        mime_type = mimetypes.guess_type(file_path)[0]

        # Hash
        file_hash = calculate_hash(file_path)

        # Keyword-based scan
        keywords = keyword_scan(file_path)

        # Risk scoring
        score = 0
        if extension in SUSPICIOUS_EXTENSIONS:
            score += 40
        if keywords:
            score += 40
        if mime_type and "application" in mime_type:
            score += 20

        if score >= 60:
            risk = "High"
        elif score >= 30:
            risk = "Medium"
        else:
            risk = "Low"

        result = {
            "filename": file.filename,
            "extension": extension,
            "mime_type": mime_type,
            "sha256": file_hash,
            "keywords": keywords,
            "risk": risk,
            "score": score
        }

    return render_template("index.html", result=result)

if __name__ == "__main__":
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    app.run(debug=True)
