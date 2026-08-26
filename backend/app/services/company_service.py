import json
import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def generate_company_preparation(company_name, resume_text):

    prompt = f"""
You are an expert Placement Mentor.

The following is the COMPLETE STUDENT RESUME.

-----------------------------------
{resume_text}
-----------------------------------

Target Company:
{company_name}

Your task is to compare THIS resume with the hiring expectations of {company_name}.

Generate a completely personalized preparation report.

Rules:

1. Use ONLY information available in the resume.
2. Existing skills must come ONLY from the resume.
3. Missing skills must depend on BOTH the resume and the selected company.
4. Match score must change for different resumes.
5. Required skills should be realistic for {company_name}.
6. Roadmap must be personalized according to missing skills.
7. Interview topics should focus on weak areas.
8. Resources should match missing skills.
9. Return ONLY VALID JSON.

Return JSON exactly in this format:

{{
    "match_score":82,

    "existing_skills":[
        "Java",
        "React",
        "SQL"
    ],

    "required_skills":[
        "Java",
        "DSA",
        "Operating Systems",
        "DBMS",
        "System Design"
    ],

    "missing_skills":[
        "Dynamic Programming",
        "Graphs",
        "System Design"
    ],

    "roadmap":[
        "Week 1 ...",
        "Week 2 ...",
        "Week 3 ...",
        "Week 4 ..."
    ],

    "interview_topics":[
        "Arrays",
        "Trees",
        "DBMS",
        "OS"
    ],

    "resources":[
        {{
            "title":"Striver A2Z",
            "url":"https://takeuforward.org"
        }},
        {{
            "title":"NeetCode",
            "url":"https://neetcode.io"
        }},
        {{
            "title":"Roadmap.sh",
            "url":"https://roadmap.sh"
        }}
    ]
}}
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
            content.replace("```json", "")
            .replace("```", "")
            .strip()
        )

        print("\n========== COMPANY AI ==========\n")
        print(content)
        print("\n===============================\n")

        try:
            data = json.loads(content)

        except Exception:

            start = content.find("{")
            end = content.rfind("}")

            data = json.loads(content[start:end + 1])

        data.setdefault("match_score", 70)
        data.setdefault("existing_skills", [])
        data.setdefault("required_skills", [])
        data.setdefault("missing_skills", [])
        data.setdefault("roadmap", [])
        data.setdefault("interview_topics", [])
        data.setdefault("resources", [])

        data["match_score"] = max(
            0,
            min(100, int(data["match_score"]))
        )

        return data

    except Exception as e:

        print("Company Preparation Error:", e)

        return {

            "match_score":70,

            "existing_skills":[],

            "required_skills":[],

            "missing_skills":[],

            "roadmap":[
                "Week 1: Review resume skills",
                "Week 2: Practice DSA",
                "Week 3: Learn company-specific technologies",
                "Week 4: Mock interviews"
            ],

            "interview_topics":[
                "DSA",
                "DBMS",
                "Operating Systems"
            ],

            "resources":[
                {
                    "title":"Striver A2Z",
                    "url":"https://takeuforward.org"
                },
                {
                    "title":"NeetCode",
                    "url":"https://neetcode.io"
                }
            ]
        }