import requests


def get_leetcode_profile(username: str):
    """
    Fetch LeetCode profile using the AlphaLeetCode API.
    """

    url = f"https://alfa-leetcode-api.onrender.com/{username}"

    try:

        response = requests.get(url, timeout=15)

        if response.status_code != 200:
            return None

        data = response.json()

        return {

            "username": username,

            "total": data.get("totalSolved", 0),

            "easy": data.get("easySolved", 0),

            "medium": data.get("mediumSolved", 0),

            "hard": data.get("hardSolved", 0),

            "ranking": data.get("ranking", "N/A"),

            "reputation": data.get("reputation", 0),

            "acceptanceRate": data.get("acceptanceRate", 0),

            "contestRating": data.get("contestRating", 0)

        }

    except Exception as e:

        print(e)

        return None