def calculate_score(
    resume_score,
    cgpa,
    skills,
    coding_score=0,
    interview_score=0
):

    cgpa_score = (cgpa / 10) * 100

    skill_count = len(skills.split(","))

    skills_score = min(skill_count * 10, 100)

    overall = (
        resume_score * 0.30 +
        cgpa_score * 0.20 +
        skills_score * 0.20 +
        coding_score * 0.15 +
        interview_score * 0.15
    )

    return {
        "resume_score": resume_score,
        "cgpa_score": cgpa_score,
        "skills_score": skills_score,
        "coding_score": coding_score,
        "interview_score": interview_score,
        "overall_score": round(overall, 2)
    }