from app.database.database import SessionLocal
from app.models.company import Company

db = SessionLocal()

companies = [

    Company(
        name="TCS",
        role="Assistant System Engineer",
        package="3.5-7 LPA",
        difficulty="Easy",
        category="Service"
    ),

    Company(
        name="Infosys",
        role="System Engineer",
        package="4-8 LPA",
        difficulty="Easy",
        category="Service"
    ),

    Company(
        name="Wipro",
        role="Project Engineer",
        package="4-8 LPA",
        difficulty="Easy",
        category="Service"
    ),

    Company(
        name="Cognizant",
        role="Programmer Analyst",
        package="4-8 LPA",
        difficulty="Easy",
        category="Service"
    ),

    Company(
        name="Capgemini",
        role="Software Engineer",
        package="4-9 LPA",
        difficulty="Easy",
        category="Service"
    ),

    Company(
        name="Accenture",
        role="Associate Software Engineer",
        package="4-9 LPA",
        difficulty="Medium",
        category="Service"
    ),

    Company(
        name="Zoho",
        role="Software Developer",
        package="6-12 LPA",
        difficulty="Medium",
        category="Product"
    ),

    Company(
        name="Freshworks",
        role="Software Engineer",
        package="8-15 LPA",
        difficulty="Medium",
        category="Product"
    ),

    Company(
        name="Oracle",
        role="Software Engineer",
        package="12-20 LPA",
        difficulty="Medium",
        category="Product"
    ),

    Company(
        name="IBM",
        role="Associate Developer",
        package="8-15 LPA",
        difficulty="Medium",
        category="Product"
    ),

    Company(
        name="Amazon",
        role="Software Development Engineer",
        package="20-35 LPA",
        difficulty="Hard",
        category="Product"
    ),

    Company(
        name="Microsoft",
        role="Software Engineer",
        package="25-45 LPA",
        difficulty="Hard",
        category="Product"
    ),

    Company(
        name="Google",
        role="Software Engineer",
        package="35-60 LPA",
        difficulty="Hard",
        category="Product"
    ),

    Company(
        name="Adobe",
        role="Member of Technical Staff",
        package="25-45 LPA",
        difficulty="Hard",
        category="Product"
    ),

    Company(
        name="NVIDIA",
        role="AI Engineer",
        package="30-60 LPA",
        difficulty="Hard",
        category="AI"
    ),

]

db.add_all(companies)
db.commit()

print("✅ Companies Added Successfully!")