import json
from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def generate_company_preparation(
    company,
    resume_analysis,
    resume_text
):
    prompt = f"""
You are an expert placement mentor.

Target Company:
{company}

Resume Analysis:
{json.dumps(resume_analysis, indent=2)}

Resume:
{resume_text}

Generate ONLY valid JSON.

Format:

{{
    "company_overview":"",

    "interview_rounds":[
        "",
        "",
        ""
    ],

    "technical_topics":[
        "",
        "",
        ""
    ],

    "coding_topics":[
        "",
        "",
        ""
    ],

    "resume_questions":[
        "",
        "",
        ""
    ],

    "hr_questions":[
        "",
        "",
        ""
    ],

    "preparation_tips":[
        "",
        "",
        ""
    ],

    "roadmap":[
        "",
        "",
        "",
        ""
    ]
}}

Rules:

- Personalize using resume.
- Mention company-specific interview rounds.
- Mention company-specific DSA topics.
- Mention resume-based interview questions.
- Mention HR questions.
- Return ONLY JSON.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.4
    )

    text = response.choices[0].message.content

    text = text.replace("```json", "")
    text = text.replace("```", "")
    text = text.strip()

    return json.loads(text)