from google import genai
from dotenv import load_dotenv
import os
import json

load_dotenv()

print("Loaded Gemini Key:", os.getenv("GEMINI_API_KEY")[:15])

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def analyze_resume(resume_text):

    prompt = f"""
    Analyze the following resume.

    Return ONLY valid JSON in this format:

    {{
      "resume_score": 0,
      "ats_score": 0,
      "placement_readiness": 0,
      "strengths": [],
      "weaknesses": [],
      "recommendations": [],
      "recommended_jobs": [],
      "missing_skills": [],
      "interview_questions": []
    }}

    Resume:
    {resume_text}
    """

    try:

        response = client.models.generate_content(
            model="gemini-2.0-flash",
            contents=prompt
        )

        result = response.text

        result = result.replace("```json", "")
        result = result.replace("```", "")
        result = result.strip()

        return json.loads(result)

    except Exception as e:

        import traceback
        traceback.print_exc()

        return {
            "resume_score": 0,
            "ats_score": 0,
            "placement_readiness": 0,
            "strengths": [],
            "weaknesses": [],
            "recommendations": [],
            "recommended_jobs": [],
            "missing_skills": [],
            "interview_questions": []
        }