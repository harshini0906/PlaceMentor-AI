def recommend_jobs(resume_text):

    text = resume_text.lower()

    jobs = []

    if "python" in text:
        jobs.append("Python Developer")

    if "sql" in text:
        jobs.append("Data Analyst")

    if "machine learning" in text:
        jobs.append("Machine Learning Engineer")

    if "power bi" in text:
        jobs.append("Business Intelligence Analyst")

    if "java" in text:
        jobs.append("Java Developer")

    if "react" in text:
        jobs.append("Frontend Developer")

    return list(set(jobs))