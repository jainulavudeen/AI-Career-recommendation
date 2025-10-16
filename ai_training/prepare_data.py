import pandas as pd
import json
import re
import os

def parse_migration_file(migration_file_path):
    """Parse the SQL migration file to extract career data"""
    careers = []

    with open(migration_file_path, 'r') as f:
        content = f.read()

    # Find all career entries within VALUES block
    # Pattern matches each career entry between parentheses
    career_pattern = r"\(\s*'([^']*)',\s*'([^']*)',\s*'([^']*)',\s*ARRAY\[([^\]]*)\],\s*(\d+),\s*(\d+),\s*'([^']*)',\s*'([^']*)',\s*ARRAY\[([^\]]*)\],\s*ARRAY\[([^\]]*)\],\s*'([^']*)'::jsonb\s*\)"
    matches = re.findall(career_pattern, content, re.DOTALL)

    for match in matches:
        name, description, category, skills_str, salary_min, salary_max, demand, difficulty, roles_str, certs_str, roadmap = match

        # Parse arrays
        required_skills = [s.strip(" '") for s in skills_str.split(',')] if skills_str else []
        job_roles = [r.strip(" '") for r in roles_str.split(',')] if roles_str else []
        certifications = [c.strip(" '") for c in certs_str.split(',')] if certs_str else []

        career = {
            'name': name,
            'description': description,
            'category': category,
            'required_skills': required_skills,
            'salary_min': int(salary_min),
            'salary_max': int(salary_max),
            'demand_level': demand,
            'difficulty_level': difficulty,
            'job_roles': job_roles,
            'certifications': certifications,
            'growth_roadmap': roadmap
        }
        careers.append(career)

    return careers

def create_training_data(careers):
    """Create Q&A pairs from career data"""
    qa_pairs = []

    # Career-specific questions
    for career in careers:
        name = career['name']
        description = career['description']
        category = career['category']
        skills = ', '.join(career['required_skills'])
        salary_min = career['salary_min']
        salary_max = career['salary_max']
        demand = career['demand_level']
        difficulty = career['difficulty_level']
        job_roles = ', '.join(career['job_roles'])
        certifications = ', '.join(career['certifications']) if career['certifications'] else 'various industry certifications'

        # Generate comprehensive Q&A pairs
        qa_pairs.extend([
            {
                "question": f"What is a {name}?",
                "answer": description
            },
            {
                "question": f"What does a {name} do?",
                "answer": description
            },
            {
                "question": f"What skills are needed to become a {name}?",
                "answer": f"To become a {name}, you need skills in: {skills}."
            },
            {
                "question": f"What skills are required for {name}?",
                "answer": f"Key skills for {name} include: {skills}."
            },
            {
                "question": f"What is the salary range for a {name}?",
                "answer": f"The salary range for a {name} is typically ${salary_min:,} - ${salary_max:,} per year."
            },
            {
                "question": f"How much does a {name} earn?",
                "answer": f"A {name} typically earns between ${salary_min:,} and ${salary_max:,} per year."
            },
            {
                "question": f"How difficult is it to become a {name}?",
                "answer": f"Becoming a {name} is considered {difficulty} level difficulty."
            },
            {
                "question": f"What is the difficulty level for {name}?",
                "answer": f"The difficulty level for becoming a {name} is {difficulty}."
            },
            {
                "question": f"What are the job roles for a {name}?",
                "answer": f"Common job roles include: {job_roles}."
            },
            {
                "question": f"What positions can I get as a {name}?",
                "answer": f"Career positions include: {job_roles}."
            },
            {
                "question": f"Is there high demand for {name}s?",
                "answer": f"Yes, {name}s have {demand} demand in the job market."
            },
            {
                "question": f"What is the job market like for {name}?",
                "answer": f"The job market for {name}s has {demand} demand."
            },
            {
                "question": f"What certifications are useful for {name}?",
                "answer": f"Relevant certifications include: {certifications}."
            },
            {
                "question": f"What category does {name} fall under?",
                "answer": f"{name} falls under the {category} category."
            }
        ])

    # General knowledge Q&A pairs
    general_qa = [
        {
            "question": "What is the best way to start a career in tech?",
            "answer": "Start by learning programming basics, build projects, network on LinkedIn, and consider certifications or bootcamps."
        },
        {
            "question": "How do I improve my resume?",
            "answer": "Tailor your resume to each job, highlight achievements with metrics, use action verbs, and keep it concise (1 page)."
        },
        {
            "question": "What are soft skills?",
            "answer": "Soft skills include communication, teamwork, problem-solving, adaptability, leadership, and time management."
        },
        {
            "question": "How do I prepare for a job interview?",
            "answer": "Research the company, practice common questions, prepare questions for interviewer, and follow up with a thank-you email."
        },
        {
            "question": "What is work-life balance?",
            "answer": "Work-life balance means maintaining a healthy equilibrium between professional responsibilities and personal life."
        },
        {
            "question": "How do I negotiate salary?",
            "answer": "Research market rates, know your worth, practice your pitch, and be prepared to walk away if needed."
        },
        {
            "question": "What are the benefits of continuous learning?",
            "answer": "Continuous learning keeps you competitive, opens new opportunities, boosts confidence, and prevents skill obsolescence."
        },
        {
            "question": "How do I find a mentor?",
            "answer": "Network on LinkedIn, join professional groups, attend industry events, and reach out to people you admire."
        },
        {
            "question": "What is career development?",
            "answer": "Career development involves planning, learning new skills, taking on challenges, and progressing in your professional journey."
        },
        {
            "question": "How do I handle workplace stress?",
            "answer": "Take breaks, exercise, maintain work-life balance, talk to colleagues, and consider professional help if needed."
        },
        {
            "question": "What are technical skills?",
            "answer": "Technical skills are specific abilities related to tools, software, programming languages, and specialized knowledge required for particular jobs."
        },
        {
            "question": "How do I transition to a new career?",
            "answer": "Assess your transferable skills, identify target careers, gain relevant education/training, network, and start with entry-level positions."
        },
        {
            "question": "What is job satisfaction?",
            "answer": "Job satisfaction is the level of contentment and fulfillment you feel about your work, influenced by factors like compensation, work environment, and growth opportunities."
        },
        {
            "question": "How do I build a professional network?",
            "answer": "Attend industry events, join professional groups, use LinkedIn actively, participate in online communities, and maintain regular contact with connections."
        },
        {
            "question": "What are the most in-demand skills?",
            "answer": "Currently in-demand skills include programming, data analysis, cloud computing, AI/ML, digital marketing, and cybersecurity."
        }
    ]

    qa_pairs.extend(general_qa)

    return qa_pairs

def save_training_data(qa_pairs, filename='training_data.json'):
    """Save Q&A pairs to JSON file"""
    with open(filename, 'w') as f:
        json.dump(qa_pairs, f, indent=2)

    print(f"Saved {len(qa_pairs)} Q&A pairs to {filename}")

if __name__ == "__main__":
    # Get the path to the migration file
    migration_file = os.path.join(os.path.dirname(__file__), '..', 'supabase', 'migrations', '20251014063516_add_sample_career_data.sql')

    if os.path.exists(migration_file):
        print("Parsing migration file for career data...")
        careers = parse_migration_file(migration_file)
        print(f"Found {len(careers)} careers in migration file")

        qa_pairs = create_training_data(careers)
        save_training_data(qa_pairs)
    else:
        print(f"Migration file not found at {migration_file}")
        print("Falling back to sample data...")

        # Fallback sample data
        sample_qa = [
            {
                "question": "What is a Full Stack Developer?",
                "answer": "Design, develop, and maintain complete web applications from front-end user interfaces to back-end server logic and databases."
            },
            {
                "question": "What skills are needed to become a Data Scientist?",
                "answer": "To become a Data Scientist, you need skills in: Python, Machine Learning, SQL, Statistics, TensorFlow, Data Visualization, R."
            },
            {
                "question": "What is the salary range for a UX/UI Designer?",
                "answer": "The salary range for a UX/UI Designer is typically $65,000 - $110,000 per year."
            },
            {
                "question": "How do I start a career in tech?",
                "answer": "Start by learning programming basics, build projects, network on LinkedIn, and consider certifications or bootcamps."
            },
            {
                "question": "What are soft skills?",
                "answer": "Soft skills include communication, teamwork, problem-solving, adaptability, leadership, and time management."
            }
        ]

        save_training_data(sample_qa)
