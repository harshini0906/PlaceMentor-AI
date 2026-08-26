import json
import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def analyze_skill_gap(resume_text):

    prompt = f"""
You are an AI Placement Mentor.

Analyze the resume and return ONLY JSON.

Find:

1. Current Skills
2. Missing Skills
3. Match Percentage
4. Recommended Certifications
5. Technologies to Learn

Resume:

{resume_text}

Return ONLY JSON.

{{
    "current_skills":[
        "Python",
        "Java"
    ],

    "missing_skills":[
        "Docker",
        "AWS",
        "Kubernetes"
    ],

    "match_percentage":78,

    "certifications":[
        "AWS Cloud Practitioner",
        "Docker Essentials"
    ],

    "learn_next":[
        "REST APIs",
        "System Design",
        "Microservices"
    ]
}}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    content = response.choices[0].message.content

    content = content.replace("```json", "").replace("```", "").strip()

    return json.loads(content)