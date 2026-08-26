import json
import os
from dotenv import load_dotenv
from groq import Groq
from app.services.roadmap_service import build_prompt

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def safe_score(value):
    try:
        value = str(value).split("/")[0].strip()
        return max(0, min(10, int(float(value))))
    except Exception:
        return 7


def ensure_list(value):
    if isinstance(value, list):
        return value

    if isinstance(value, str):

        if "," in value:
            return [v.strip() for v in value.split(",") if v.strip()]

        if "\n" in value:
            return [v.strip("-• ").strip() for v in value.split("\n") if v.strip()]

        return [value]

    return []


def analyze_resume(resume_text):

    resume_text = resume_text[:15000]

    prompt = f"""
You are a senior ATS Resume Reviewer, Placement Mentor, HR Recruiter and Software Engineering Interviewer.

Analyze ONLY the resume provided below.

IMPORTANT RULES:

- Do NOT generate generic answers.
- Every response must be different depending on the resume.
- Read projects, internships, certifications, skills, education and achievements carefully.
- Do not invent information.
- If something is missing, mention it as a weakness.
- Scores must depend completely on the resume.

Evaluate the resume on:

1. Resume quality
2. ATS compatibility
3. Technical skills
4. Projects
5. Internships
6. Coding profile
7. Education
8. Industry readiness

Resume Score:
Score out of 10 considering overall quality.

ATS Score:
Score out of 10 considering formatting, keywords, sections and recruiter friendliness.

Placement Readiness:
Score out of 10 considering whether the candidate is currently ready for campus placements.

Generate:

- 5 strengths
- 5 weaknesses
- 8 missing skills
- 6 suitable job roles
- 6 AI recommendations for improving the resume

Return ONLY VALID JSON.

Resume:

{resume_text}

JSON Format:

{{
    "resume_score":8,
    "ats_score":7,
    "placement_readiness":8,

    "summary":"",

    "strengths":["","",""],

    "weaknesses":["","",""],

    "missing_skills":["","",""],

    "recommended_jobs":["","",""],

    "recommendations":["","",""]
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
            content
            .replace("```json", "")
            .replace("```", "")
            .strip()
        )

        print("\n========== GROQ RAW RESPONSE ==========\n")
        print(content)
        print("\n=======================================\n")

        try:
            data = json.loads(content)

        except Exception:

            start = content.find("{")
            end = content.rfind("}")

            if start == -1 or end == -1:
                raise ValueError("No JSON found")

            data = json.loads(content[start:end + 1])

        data.setdefault("resume_score", 7)
        data.setdefault("ats_score", 7)
        data.setdefault("placement_readiness", 7)
        data.setdefault("summary", "")
        data.setdefault("recommendations", [])
        data.setdefault("strengths", [])
        data.setdefault("weaknesses", [])
        data.setdefault("missing_skills", [])
        data.setdefault("recommended_jobs", [])

        data["resume_score"] = safe_score(data["resume_score"])
        data["ats_score"] = safe_score(data["ats_score"])
        data["placement_readiness"] = safe_score(data["placement_readiness"])

        data["strengths"] = ensure_list(data["strengths"])
        data["weaknesses"] = ensure_list(data["weaknesses"])
        data["missing_skills"] = ensure_list(data["missing_skills"])
        data["recommended_jobs"] = ensure_list(data["recommended_jobs"])
        data["recommendations"] = ensure_list(data["recommendations"])

        return data

    except Exception as e:

        print("Resume Analysis Error:", e)

        return {
    "resume_score": 7,
    "ats_score": 7,
    "placement_readiness": 7,

    "summary": "Resume uploaded successfully.",

    "strengths": [
        "Resume uploaded successfully"
    ],

    "weaknesses": [
        "AI analysis could not be completed"
    ],

    "missing_skills": [],

    "recommended_jobs": [],

    "recommendations": [
        "Try uploading the resume again."
    ]
}

def generate_roadmap(analysis):

    prompt = build_prompt(analysis)

    try:

        completion = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=0.7

        )

        response = completion.choices[0].message.content.strip()

        response = response.replace("```json", "")
        response = response.replace("```", "")

        return json.loads(response)

    except Exception as e:

        print("Roadmap Error:", e)

        return {

            "goal": "Software Engineer",

            "overall_progress":50,

            "week1_title":"Programming Fundamentals",

            "week1":[
                "Practice Java",
                "Revise OOP",
                "Arrays",
                "Strings",
                "Functions"
            ],

            "week2_title":"Data Structures",

            "week2":[
                "Linked List",
                "Stack",
                "Queue",
                "Binary Search",
                "Recursion"
            ],

            "week3_title":"Projects",

            "week3":[
                "Improve Resume",
                "Update GitHub",
                "React Project",
                "Backend API",
                "Portfolio"
            ],

            "week4_title":"Placement Preparation",

            "week4":[
                "Mock Interview",
                "Aptitude",
                "Core Subjects",
                "Company Research",
                "Resume Revision"
            ],

            "recommendation":
            "Focus on DSA and project development before attending placement interviews."

        }

def generate_company_preparation(ai_analysis, company):

    prompt = f"""
You are an expert Software Placement Mentor.

The student wants placement preparation for:

Company:
{company}

Resume Analysis:
{json.dumps(ai_analysis, indent=2)}

Based on the resume analysis, generate a COMPLETE preparation plan.

Return ONLY valid JSON.

{{
    "company":"{company}",

    "company_about":"",

    "interview_rounds":[
        "",
        "",
        ""
    ],

    "technical_topics":[
        "",
        "",
        "",
        "",
        ""
    ],

    "coding_topics":[
        "",
        "",
        "",
        "",
        ""
    ],

    "aptitude_topics":[
        "",
        "",
        ""
    ],

    "hr_questions":[
        "",
        "",
        "",
        "",
        ""
    ],

    "technical_questions":[
        "",
        "",
        "",
        "",
        ""
    ],

    "projects_to_prepare":[
        "",
        "",
        ""
    ],

    "preparation_tips":[
        "",
        "",
        "",
        ""
    ],

    "resources":[
        "",
        "",
        ""
    ],

    "roadmap":[
        "Week 1",
        "Week 2",
        "Week 3",
        "Week 4"
    ]
}}

Return JSON only.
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

        try:
            data = json.loads(content)

        except Exception:

            start = content.find("{")
            end = content.rfind("}")

            if start == -1 or end == -1:
                raise ValueError("Invalid JSON")

            data = json.loads(content[start:end + 1])

        data.setdefault("company", company)
        data.setdefault("company_about", "")
        data.setdefault("interview_rounds", [])
        data.setdefault("technical_topics", [])
        data.setdefault("coding_topics", [])
        data.setdefault("aptitude_topics", [])
        data.setdefault("hr_questions", [])
        data.setdefault("technical_questions", [])
        data.setdefault("projects_to_prepare", [])
        data.setdefault("preparation_tips", [])
        data.setdefault("resources", [])
        data.setdefault("roadmap", [])

        return data

    except Exception as e:

        print("Company Preparation Error:", e)

        return {

            "company": company,

            "company_about": "Company information unavailable.",

            "interview_rounds": [
                "Online Assessment",
                "Technical Interview",
                "HR Interview"
            ],

            "technical_topics": [
                "DSA",
                "OOP",
                "DBMS",
                "Operating System",
                "Computer Networks"
            ],

            "coding_topics": [
                "Arrays",
                "Strings",
                "Linked List",
                "Trees",
                "Dynamic Programming"
            ],

            "aptitude_topics": [
                "Quantitative Aptitude",
                "Logical Reasoning",
                "Verbal Ability"
            ],

            "hr_questions": [
                "Tell me about yourself.",
                "Why do you want to join us?",
                "What are your strengths?",
                "Describe a challenge you faced.",
                "Where do you see yourself in five years?"
            ],

            "technical_questions": [
                "Explain your projects.",
                "Difference between Stack and Queue.",
                "Explain OOP concepts.",
                "Normalization in DBMS.",
                "Time Complexity of Binary Search."
            ],

            "projects_to_prepare": [
                "Explain every project",
                "Prepare GitHub repositories",
                "Prepare Resume"
            ],

            "preparation_tips": [
                "Practice DSA daily.",
                "Revise CS fundamentals.",
                "Attend mock interviews.",
                "Improve communication skills."
            ],

            "resources": [
                "LeetCode",
                "GeeksforGeeks",
                "InterviewBit"
            ],

            "roadmap": [
                "Week 1: DSA + Aptitude",
                "Week 2: Core Subjects",
                "Week 3: Projects + Mock Interviews",
                "Week 4: Revision + HR Preparation"
            ]

        }


def generate_job_recommendations(company, resume_analysis, resume_text):

    resume_text = resume_text[:12000]

    prompt = f"""
You are an expert Placement Mentor and Career Advisor.

Target Company:
{company}

Resume Analysis:
{json.dumps(resume_analysis, indent=2)}

Resume:
{resume_text}

Generate exactly 3 software job recommendations suitable for this candidate.

Return ONLY valid JSON.

[
  {{
    "company":"Google",
    "company_website":"https://careers.google.com",
    "career_link":"https://careers.google.com/jobs/results/",
    "role":"Software Engineer",
    "location":"Bangalore",
    "salary":"₹18-30 LPA",
    "experience":"0-2 Years",
    "match_percentage":92,
    "required_skills":[
      "Java",
      "DSA",
      "SQL",
      "Spring Boot"
    ],
    "reason":"Explain why this candidate matches this job based on resume.",

    "company_overview":"Short overview of the company.",

    "interview_rounds":[
      "Online Assessment",
      "Technical Interview 1",
      "Technical Interview 2",
      "HR Interview"
    ],

    "technical_topics":[
      "Java",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks"
    ],

    "coding_topics":[
      "Arrays",
      "Strings",
      "Trees",
      "Graphs",
      "Dynamic Programming"
    ],

    "resume_questions":[
      "Explain your major project.",
      "Why did you choose this technology?"
    ],

    "hr_questions":[
      "Tell me about yourself.",
      "Why should we hire you?",
      "Why Google?"
    ],

    "preparation_tips":[
      "Practice DSA daily.",
      "Revise DBMS.",
      "Mock interviews."
    ],

    "roadmap":[
      "Week 1: Improve DSA",
      "Week 2: Revise CS Fundamentals",
      "Week 3: Build Project",
      "Week 4: Mock Interviews"
    ]
  }}
]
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

        jobs = json.loads(content)

        if not isinstance(jobs, list):
            jobs = [jobs]

        return jobs

    except Exception as e:

        print("Job Recommendation Error:", e)

        return [

            {
                "company": company,

                "company_website": f"https://careers.{company.lower().replace(' ','')}.com",

                "career_link": f"https://careers.{company.lower().replace(' ','')}.com",

                "role": "Software Engineer",

                "location": "India",

                "salary": "₹8-18 LPA",

                "experience": "0-2 Years",

                "match_percentage": 80,

                "required_skills": [
                    "Java",
                    "DSA",
                    "SQL"
                ],

                "reason": "This role matches your resume and technical background.",

                "company_overview":
                    f"{company} is one of the leading technology companies offering software engineering opportunities.",

                "interview_rounds": [
                    "Online Assessment",
                    "Technical Interview",
                    "Managerial Interview",
                    "HR Interview"
                ],

                "technical_topics": [
                    "Java",
                    "DBMS",
                    "Operating Systems",
                    "Computer Networks",
                    "OOP"
                ],

                "coding_topics": [
                    "Arrays",
                    "Strings",
                    "Trees",
                    "Graphs",
                    "Dynamic Programming"
                ],

                "resume_questions": [
                    "Explain your final project.",
                    "Describe challenges faced during development."
                ],

                "hr_questions": [
                    "Tell me about yourself.",
                    "Why do you want to join this company?",
                    "Where do you see yourself in five years?"
                ],

                "preparation_tips": [
                    "Solve LeetCode daily.",
                    "Revise DBMS and OS.",
                    "Prepare HR answers."
                ],

                "roadmap": [
                    "Week 1: DSA Practice",
                    "Week 2: Core Subjects",
                    "Week 3: Projects",
                    "Week 4: Mock Interviews"
                ]
            }

        ]

def generate_interview_questions(resume_text):

    resume_text = resume_text[:12000]

    prompt = f"""
You are a Senior Software Engineering Interviewer.

Read the candidate's resume carefully.

Resume:
{resume_text}

Generate personalized interview preparation.

Return ONLY valid JSON in this format:

{{
    "technical":[
        "Question 1",
        "Question 2",
        "Question 3",
        "Question 4",
        "Question 5"
    ],

    "projects":[
        "Question 1",
        "Question 2",
        "Question 3"
    ],

    "programming":[
        "Question 1",
        "Question 2",
        "Question 3"
    ],

    "hr":[
        "Question 1",
        "Question 2",
        "Question 3"
    ],

    "skills":[
        "Skill 1",
        "Skill 2",
        "Skill 3",
        "Skill 4"
    ],

    "tips":[
        "Tip 1",
        "Tip 2",
        "Tip 3",
        "Tip 4"
    ]
}}

Return JSON only.
"""

    try:

        response = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],

            temperature=0.5,
            max_tokens=2500
        )

        content = response.choices[0].message.content.strip()

        content = (
            content
            .replace("```json", "")
            .replace("```", "")
            .strip()
        )

        start = content.find("{")
        end = content.rfind("}")

        if start != -1 and end != -1:
            content = content[start:end + 1]

        data = json.loads(content)

        data.setdefault("technical", [])
        data.setdefault("projects", [])
        data.setdefault("programming", [])
        data.setdefault("hr", [])
        data.setdefault("skills", [])
        data.setdefault("tips", [])

        return data

    except Exception as e:

        print("Interview AI Error:", e)

        return {

            "technical": [
                "Explain Object Oriented Programming.",
                "What is Normalization in DBMS?",
                "Difference between Process and Thread?",
                "Explain REST API.",
                "What is Polymorphism?"
            ],

            "projects": [
                "Explain your final year project.",
                "What challenges did you face?",
                "What technologies did you use?"
            ],

            "programming": [
                "Reverse a Linked List.",
                "Difference between BFS and DFS.",
                "Find duplicate element in an array."
            ],

            "hr": [
                "Tell me about yourself.",
                "Why should we hire you?",
                "Where do you see yourself in five years?"
            ],

            "skills": [
                "Java",
                "SQL",
                "DSA",
                "Communication"
            ],

            "tips": [
                "Revise your projects.",
                "Practice coding daily.",
                "Improve communication.",
                "Revise CS fundamentals."
            ]

        }