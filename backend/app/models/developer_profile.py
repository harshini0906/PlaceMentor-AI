from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime

from app.database.database import Base


class DeveloperProfile(Base):

    __tablename__ = "developer_profiles"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )


    user_id = Column(
        Integer,
        nullable=False,
        unique=True
    )


    # GitHub username
    github_username = Column(
        String(100),
        nullable=True
    )


    # GitHub profile URL
    github_url = Column(
        String(255),
        nullable=True
    )


    # LeetCode username
    leetcode_username = Column(
        String(100),
        nullable=True
    )


    # LeetCode profile URL
    leetcode_url = Column(
        String(255),
        nullable=True
    )


    # Target company for preparation
    target_company = Column(
        String(100),
        nullable=True
    )


    # Target role
    target_role = Column(
        String(100),
        nullable=True
    )


    # Skills entered by user
    skills = Column(
        Text,
        nullable=True
    )


    # Projects information
    projects = Column(
        Text,
        nullable=True
    )


    # Certifications
    certifications = Column(
        Text,
        nullable=True
    )


    # GitHub analysis JSON
    github_analysis = Column(
        Text,
        nullable=True
    )


    # LeetCode analysis JSON
    leetcode_analysis = Column(
        Text,
        nullable=True
    )


    # AI developer score
    developer_score = Column(
        Integer,
        default=0
    )

    # -----------------------------
    # GitHub Statistics
    # -----------------------------

    github_score = Column(
        Integer,
        default=0
    )

    company_match = Column(
        Integer,
        default=0
    )

    profile_completion = Column(
        Integer,
        default=0
    )

    followers = Column(
        Integer,
        default=0
    )

    following = Column(
        Integer,
        default=0
    )

    public_repos = Column(
        Integer,
        default=0
    )

    total_repositories = Column(
        Integer,
        default=0
    )

    stars = Column(
        Integer,
        default=0
    )

    forks = Column(
        Integer,
        default=0
    )

    # -----------------------------
    # AI JSON Data
    # -----------------------------

    languages = Column(
        Text,
        nullable=True
    )

    repositories = Column(
        Text,
        nullable=True
    )

    strengths = Column(
        Text,
        nullable=True
    )

    weaknesses = Column(
        Text,
        nullable=True
    )

    missing_skills = Column(
        Text,
        nullable=True
    )

    roadmap = Column(
        Text,
        nullable=True
    )

    interview_topics = Column(
        Text,
        nullable=True
    )

    company_analysis = Column(
        Text,
        nullable=True
    )


    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )


    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )

    