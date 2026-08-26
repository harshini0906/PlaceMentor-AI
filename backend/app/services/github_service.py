import requests

GITHUB_API = "https://api.github.com"


def get_github_profile(username):

    try:

        user = requests.get(
            f"{GITHUB_API}/users/{username}"
        ).json()

        repos = requests.get(
            f"{GITHUB_API}/users/{username}/repos?per_page=100"
        ).json()

        if "message" in user:
            return None

        total_stars = 0
        total_forks = 0
        languages = {}
        repo_list = []

        for repo in repos:

            stars = repo.get("stargazers_count", 0)
            forks = repo.get("forks_count", 0)

            total_stars += stars
            total_forks += forks

            lang = repo.get("language")

            if lang:

                languages[lang] = languages.get(lang, 0) + 1

            repo_list.append({

                "name": repo.get("name"),

                "description": repo.get("description"),

                "language": lang,

                "stars": stars,

                "forks": forks,

                "watchers": repo.get("watchers_count", 0),

                "url": repo.get("html_url")

            })

        repo_list = sorted(

            repo_list,

            key=lambda x: x["stars"],

            reverse=True

        )

        top_languages = sorted(

            languages.items(),

            key=lambda x: x[1],

            reverse=True

        )

        github_score = min(

            100,

            40
            + user["public_repos"] * 2
            + total_stars
            + len(top_languages) * 3

        )

        profile_completion = min(

            100,

            40
            + (10 if user.get("bio") else 0)
            + (10 if user.get("blog") else 0)
            + (10 if user.get("location") else 0)
            + min(user["public_repos"], 20)

        )

        return {

            "username": username,

            "name": user.get("name"),

            "avatar": user.get("avatar_url"),

            "bio": user.get("bio"),

            "followers": user.get("followers"),

            "following": user.get("following"),

            "public_repos": user.get("public_repos"),

            "stars": total_stars,

            "forks": total_forks,

            "github_score": github_score,

            "profile_completion": profile_completion,

            "languages": [

                language

                for language, _ in top_languages

            ],

            "repositories": repo_list[:6]

        }

    except Exception as e:

        print("GitHub Error:", e)

        return None