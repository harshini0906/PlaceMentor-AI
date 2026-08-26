import requests


def get_leetcode_profile(username: str):

    try:

        query = """

        query getUser($username: String!) {

            matchedUser(username: $username) {

                username

                profile {

                    ranking

                    reputation

                    starRating

                }

                submitStats {

                    acSubmissionNum {

                        difficulty

                        count

                    }

                }

            }

        }

        """

        variables = {

            "username": username

        }

        response = requests.post(

            "https://leetcode.com/graphql",

            json={

                "query": query,

                "variables": variables

            },

            timeout=10

        )

        data = response.json()

        user = data["data"]["matchedUser"]

        if user is None:

            return None

        solved = user["submitStats"]["acSubmissionNum"]

        result = {

            "username": username,

            "ranking": user["profile"]["ranking"],

            "reputation": user["profile"]["reputation"],

            "star_rating": user["profile"]["starRating"],

            "total": solved[0]["count"],

            "easy": solved[1]["count"],

            "medium": solved[2]["count"],

            "hard": solved[3]["count"]

        }

        return result

    except Exception as e:

        print("LeetCode Error:", e)

        return None