from pydantic import BaseModel


class DeveloperProfileCreate(BaseModel):

    user_id: int

    github_username: str

    leetcode_username: str

    target_company: str


class DeveloperProfileResponse(BaseModel):

    github_username: str

    leetcode_username: str

    target_company: str

    class Config:

        from_attributes = True