job_skills = {

    "data scientist": [
        "python",
        "sql",
        "machine learning",
        "statistics",
        "tensorflow",
        "deep learning"
    ],

    "ai engineer": [
        "python",
        "machine learning",
        "tensorflow",
        "pytorch",
        "deep learning"
    ],

    "data analyst": [
        "python",
        "sql",
        "power bi",
        "excel"
    ]
}

def analyze_skill_gap(resume_text, target_job):

    resume_text = resume_text.lower()
    target_job = target_job.lower()

    required_skills = job_skills.get(
        target_job,
        []
    )

    missing_skills = []

    for skill in required_skills:

        if skill not in resume_text:
            missing_skills.append(skill)

    return missing_skills