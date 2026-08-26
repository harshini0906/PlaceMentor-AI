import json
import os

from dotenv import load_dotenv
from groq import Groq

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def safe_score(value):

    try:
        value = str(value).replace("%", "").strip()
        value = int(float(value))
        return max(0, min(100, value))
    except Exception:
        return 70


def ensure_list(value):

    if isinstance(value, list):
        return value

    if isinstance(value, str):

        if "," in value:
            return [x.strip() for x in value.split(",") if x.strip()]

        if "\n" in value:
            return [
                x.strip("-• ").strip()
                for x in value.split("\n")
                if x.strip()
            ]

        return [value]

    return []


def developer_analysis(github_data, company):

    prompt = f"""
You are an expert Software Engineering Placement Mentor.

Analyze this GitHub profile.

GitHub Profile:

{json.dumps(github_data, indent=2)}

Target Company:

{company}

Return ONLY valid JSON.

Format:

{{
    "github_score":85,
    "company_match":80,
    "strengths":["","",""],
    "weaknesses":["","",""],
    "missing_skills":["","",""],
    "roadmap":[
        "Week 1: ...",
        "Week 2: ...",
        "Week 3: ...",
        "Week 4: ..."
    ],
    "interview_topics":[
        "",
        "",
        "",
        "",
        ""
    ]
}}

Rules

- Scores must be 0-100.
- Strengths must depend on repositories, commits and languages.
- Weaknesses must depend on the GitHub profile.
- Missing skills must be specific for the selected company.
- Roadmap must contain exactly four weeks.
- Interview topics must match the company.
- Return JSON only.
"""

    try:

        response = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]

        )

        content = response.choices[0].message.content.strip()

        content = (
            content
            .replace("```json", "")
            .replace("```", "")
            .strip()
        )

        print("\n========== DEVELOPER AI ==========\n")
        print(content)
        print("\n==================================\n")

        try:

            data = json.loads(content)

        except Exception:

            start = content.find("{")
            end = content.rfind("}")

            if start == -1 or end == -1:
                raise Exception("JSON not found")

            data = json.loads(content[start:end + 1])

        data.setdefault("github_score", 70)
        data.setdefault("company_match", 70)
        data.setdefault("strengths", [])
        data.setdefault("weaknesses", [])
        data.setdefault("missing_skills", [])
        data.setdefault("roadmap", [])
        data.setdefault("interview_topics", [])

        data["github_score"] = safe_score(data["github_score"])
        data["company_match"] = safe_score(data["company_match"])

        data["strengths"] = ensure_list(data["strengths"])
        data["weaknesses"] = ensure_list(data["weaknesses"])
        data["missing_skills"] = ensure_list(data["missing_skills"])
        data["roadmap"] = ensure_list(data["roadmap"])
        data["interview_topics"] = ensure_list(data["interview_topics"])

        return data

    except Exception as e:

        print("Developer AI Error:", e)

        return {

            "github_score": 70,

            "company_match": 65,

            "strengths": [

                "GitHub profile detected",

                "Repositories available",

                "Programming experience found"

            ],

            "weaknesses": [

                "Need more advanced projects",

                "Improve coding consistency",

                "Increase open-source contributions"

            ],

            "missing_skills": [

                "Docker",

                "AWS",

                "System Design"

            ],

            "roadmap": [

                "Week 1: Practice DSA and Java.",

                "Week 2: Learn Docker and GitHub Actions.",

                "Week 3: Build one production-ready full-stack project.",

                "Week 4: Solve company interview questions."

            ],

            "interview_topics": [

                "Arrays",

                "Trees",

                "DBMS",

                "Operating Systems",

                "OOP"

            ]

        }