import json
import os
from groq import Groq

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def analyze_developer_profile(
    github_data,
    leetcode_data,
    company
):

    prompt = f"""
You are an expert Software Engineering Recruiter and Career Mentor.

Analyze this developer profile.

Target Company:
{company}

GitHub Profile:
{json.dumps(github_data, indent=2)}

LeetCode Profile:
{json.dumps(leetcode_data, indent=2)}

Return ONLY valid JSON.

Return in this exact format:

{{
    "github_score": 90,
    "company_match": 87,

    "strengths": [
        "...",
        "...",
        "...",
        "...",
        "..."
    ],

    "weaknesses": [
        "...",
        "...",
        "...",
        "...",
        "..."
    ],

    "missing_skills": [
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "..."
    ],

    "roadmap": [
        "...",
        "...",
        "...",
        "..."
    ],

    "interview_topics": [
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "...",
        "..."
    ]
}}

Rules:

- github_score between 0 and 100.
- company_match between 0 and 100.
- Give exactly 5 strengths.
- Give exactly 5 weaknesses.
- Give exactly 10 missing skills.
- Give a practical 4-week roadmap.
- Give exactly 10 interview topics.
- Return ONLY JSON.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        temperature=0.3,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    result = response.choices[0].message.content.strip()

    if result.startswith("```json"):
        result = result.replace("```json", "").replace("```", "").strip()
    elif result.startswith("```"):
        result = result.replace("```", "").strip()

    return json.loads(result)