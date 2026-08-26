import json


def build_prompt(analysis: dict):

    prompt = f"""
You are an expert Placement Mentor and Software Career Coach.

The following is the AI resume analysis of a student.

Resume Analysis:

{json.dumps(analysis, indent=4)}

-----------------------------------------

Create a PROFESSIONAL 4 WEEK PLACEMENT ROADMAP.

Return ONLY JSON.

Rules:

1. Create exactly 4 weeks.

2. Every week should have:
   - title
   - 5 tasks

3. The roadmap must depend on the student's weaknesses and missing skills.

4. Keep every task short.

5. Recommendation should be one paragraph.

6. Estimate overall progress between 0-100.

Return ONLY this format:

{{
    "goal":"Software Engineer",

    "overall_progress":65,

    "week1_title":"Programming Fundamentals",

    "week1":[
        "...",
        "...",
        "...",
        "...",
        "..."
    ],

    "week2_title":"Data Structures",

    "week2":[
        "...",
        "...",
        "...",
        "...",
        "..."
    ],

    "week3_title":"Projects",

    "week3":[
        "...",
        "...",
        "...",
        "...",
        "..."
    ],

    "week4_title":"Placement Preparation",

    "week4":[
        "...",
        "...",
        "...",
        "...",
        "..."
    ],

    "recommendation":"..."
}}

Do not return markdown.

Do not return explanation.

Return JSON only.
"""

    return prompt