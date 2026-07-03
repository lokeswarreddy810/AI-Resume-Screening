import re

from sqlalchemy import text
import fitz
import docx


class ResumeParser:

    SKILLS = [
        "Python", "Java", "C", "C++", "C#", ".NET", "ASP.NET",
        "FastAPI", "Flask", "Django",
        "React", "Angular", "AngularJS", "Vue",
        "JavaScript", "TypeScript",
        "HTML", "CSS", "Bootstrap",
        "SQL", "MySQL", "PostgreSQL", "Oracle", "MongoDB",
        "Redis", "SQLite",
        "REST API", "GraphQL",
        "Git", "GitHub", "Bitbucket",
        "Docker", "Kubernetes",
        "AWS", "Azure", "GCP",
        "Linux", "Windows",
        "Jenkins", "CI/CD",
        "TensorFlow", "PyTorch",
        "Machine Learning", "Deep Learning",
        "Artificial Intelligence",
        "NLP",
        "Pandas", "NumPy",
        "Scikit-Learn",
        "Power BI",
        "Tableau",
        "Salesforce",
        "LWC",
        "Apex",
        "Dynamics 365",
        "SAP",
        "Spring Boot",
        "Hibernate",
        "Kafka",
        "RabbitMQ",
        "Microservices",
        "OOP",
        "Design Patterns"
    ]

    EDUCATION = [
        "B.Tech",
        "B.E",
        "M.Tech",
        "M.E",
        "MCA",
        "BCA",
        "MBA",
        "B.Sc",
        "M.Sc",
        "Diploma"
    ]

    @staticmethod
    def extract_pdf(path: str):

        doc = fitz.open(path)

        text = ""

        for page in doc:
            text += page.get_text()

        doc.close()

        return text

    @staticmethod
    def extract_docx(path: str):

        document = docx.Document(path)

        text = "\n".join(
            para.text
            for para in document.paragraphs
        )

        return text

    @staticmethod
    def extract_text(path: str):

        if path.lower().endswith(".pdf"):
            return ResumeParser.extract_pdf(path)

        if path.lower().endswith(".docx"):
            return ResumeParser.extract_docx(path)

        raise Exception("Unsupported file type")

    @staticmethod
    def clean_text(text: str):

        text = re.sub(r"\r+", " ", text)
        text = re.sub(r"[ \t]+", " ", text)

        return text.strip()

    @staticmethod
    def extract_email(text: str):

        match = re.search(
            r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}",
            text
        )

        return match.group() if match else None

    @staticmethod
    def extract_phone(text: str):

        match = re.search(
            r"(\+91[- ]?)?[6-9]\d{9}",
            text
        )

        return match.group() if match else None

    @staticmethod
    def extract_name(text: str):

        lines = [
            line.strip()
            for line in text.split("\n")
            if line.strip()
        ]

        ignore_words = [
            "resume",
            "curriculum",
            "vitae",
            "email",
            "phone",
            "mobile",
            "address",
            "contact",
            "profile",
            "objective",
            "summary",
            "career"
        ]

        for line in lines[:10]:

            if len(line) > 50:
                continue

            if any(word in line.lower() for word in ignore_words):
                continue

            words = line.split()

            if 2 <= len(words) <= 4:

                if all(word.replace(".", "").isalpha() for word in words):

                    return line.title()

        email = ResumeParser.extract_email(text)

        if email:

            name = email.split("@")[0]

            name = re.sub(r"[._]", " ", name)

            return name.title()

        return "Unknown"

    @staticmethod
    def extract_skills(text: str):

        found = []

        lower = text.lower()

        for skill in ResumeParser.SKILLS:

            if skill.lower() in lower:
                found.append(skill)

        return ", ".join(sorted(set(found)))

    @staticmethod
    def extract_education(text: str):

        found = []

        lower = text.lower()

        for degree in ResumeParser.EDUCATION:

            if degree.lower() in lower:
                found.append(degree)

        return ", ".join(found)

    @staticmethod
    def extract_experience(text: str):

        match = re.search(
            r"(\d+)\+?\s*(years|year)",
            text,
            re.IGNORECASE
        )

        if match:
            return int(match.group(1))

        return 0

    @staticmethod
    def parse(path: str):

        raw_text = ResumeParser.extract_text(path)

        clean_text = ResumeParser.clean_text(raw_text)

        return {

            "full_name": ResumeParser.extract_name(clean_text),

            "email": ResumeParser.extract_email(clean_text),

            "phone": ResumeParser.extract_phone(clean_text),

            "skills": ResumeParser.extract_skills(clean_text),

            "education": ResumeParser.extract_education(clean_text),

            "experience": ResumeParser.extract_experience(clean_text),

            "resume_text": clean_text

        }