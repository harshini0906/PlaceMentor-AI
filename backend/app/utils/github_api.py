import os
import requests

# Optional GitHub Personal Access Token
# Create one from GitHub Settings -> Developer Settings -> Personal Access Tokens
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")


headers = {}

if GITHUB_TOKEN:
    headers = {
        "Authorization": f"Bearer {GITHUB_TOKEN}"
    }


def get_github_profile(username: str):

    # ============================
    # User Details
    # ============================

    user_url = f"https://api.github.com/users/{username}"

    user = requests.get(
        user_url,
        headers=headers
    )

    if user.status_code != 200:
        raise Exception("GitHub user not found.")

    user = user.json()

    # ============================
    # Repositories
    # ============================

    repo_url = f"https://api.github.com/users/{username}/repos?per_page=100"

    repos = requests.get(
        repo_url,
        headers=headers
    ).json()

    total_stars = 0
    total_forks = 0
    total_watchers = 0

    language_count = {}

    repository_list = []

    for repo in repos:

        stars = repo.get("stargazers_count", 0)
        forks = repo.get("forks_count", 0)
        watchers = repo.get("watchers_count", 0)

        total_stars += stars
        total_forks += forks
        total_watchers += watchers

        language = repo.get("language")

        if language:
            language_count[language] = (
                language_count.get(language, 0) + 1
            )

        repository_list.append({

            "name": repo.get("name"),

            "description": repo.get("description"),

            "language": language,

            "stars": stars,

            "forks": forks,

            "watchers": watchers,

            "url": repo.get("html_url")

        })

    repository_list.sort(
        key=lambda x: x["stars"],
        reverse=True
    )

    top_language = "Unknown"

    if language_count:
        top_language = max(
            language_count,
            key=language_count.get
        )

    return {

        "name": user.get("name"),

        "avatar": user.get("avatar_url"),

        "bio": user.get("bio"),

        "company": user.get("company"),

        "location": user.get("location"),

        "profile_url": user.get("html_url"),

        "followers": user.get("followers"),

        "following": user.get("following"),

        "public_repos": user.get("public_repos"),

        "total_stars": total_stars,

        "total_forks": total_forks,

        "total_watchers": total_watchers,

        "top_language": top_language,

        "repositories": repository_list[:6]

    }