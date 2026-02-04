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

def parse_learning_resources_migration(migration_file_path):
    """Parse the learning resources SQL migration file and extract resources grouped by career"""
    learning_resources_by_career = {}

    with open(migration_file_path, 'r') as f:
        content = f.read()

    # Pattern to match INSERT statements for learning resources
    # Format: INSERT INTO learning_resources ... SELECT c.id, 'skill', 'platform', 'title', 'url', 'type' FROM careers c WHERE c.name = 'Career Name'
    pattern = r"SELECT c\.id,\s*'([^']*)',\s*'([^']*)',\s*'([^']*)',\s*'([^']*)',\s*'([^']*)'.*?WHERE c\.name\s*=\s*'([^']*)'"
    
    matches = re.findall(pattern, content, re.DOTALL)

    for match in matches:
        skill_name, platform, title, url, resource_type, career_name = match
        
        if career_name not in learning_resources_by_career:
            learning_resources_by_career[career_name] = []
        
        learning_resources_by_career[career_name].append({
            'skill_name': skill_name,
            'platform': platform,
            'title': title,
            'url': url,
            'resource_type': resource_type
        })

    return learning_resources_by_career

def create_course_qa_pairs(learning_resources_by_career, careers):
    """Create Q&A pairs from learning resources data"""
    qa_pairs = []
    
    # Create a mapping from career name to career info
    career_info = {c['name']: c for c in careers}
    
    for career_name, resources in learning_resources_by_career.items():
        if career_name not in career_info:
            continue
        
        career = career_info[career_name]
        
        # Group resources by skill
        resources_by_skill = {}
        for resource in resources:
            skill = resource['skill_name']
            if skill not in resources_by_skill:
                resources_by_skill[skill] = []
            resources_by_skill[skill].append(resource)
        
        # Generate course-related Q&A pairs
        
        # Q&A about learning resources for a career
        resources_list = []
        for resource in resources[:5]:  # Limit to first 5 resources
            resources_list.append(f"{resource['title']} on {resource['platform']} ({resource['resource_type']})")
        
        resources_str = "; ".join(resources_list)
        
        qa_pairs.extend([
            {
                "question": f"What courses should I take to become a {career_name}?",
                "answer": f"To become a {career_name}, recommended resources include: {resources_str}. Focus on building practical skills in {', '.join(career['required_skills'][:3])} first."
            },
            {
                "question": f"What learning resources are available for {career_name}?",
                "answer": f"Here are some top learning resources for {career_name}: {resources_str}. These cover the essential skills needed for this career path."
            },
            {
                "question": f"Where can I learn the skills for {career_name}?",
                "answer": f"You can learn {career_name} skills through: {resources_str}. Mix of courses, tutorials, and hands-on projects is recommended."
            }
        ])
        
        # Q&A about specific skills
        for skill, skill_resources in resources_by_skill.items():
            if len(skill_resources) >= 2:
                resource_list = []
                for r in skill_resources[:3]:
                    resource_list.append(f"{r['title']} ({r['platform']})")
                resources_str = "; ".join(resource_list)
                
                qa_pairs.extend([
                    {
                        "question": f"Where can I learn {skill} for {career_name}?",
                        "answer": f"To learn {skill} for your {career_name} career, check out: {resources_str}. These resources cover from basics to advanced concepts."
                    },
                    {
                        "question": f"What are the best {skill} courses?",
                        "answer": f"Top {skill} courses include: {resources_str}. Choose based on your current skill level and preferred learning style."
                    },
                    {
                        "question": f"How do I learn {skill}?",
                        "answer": f"You can learn {skill} through: {resources_str}. Start with fundamentals and practice with real-world projects."
                    }
                ])
            elif len(skill_resources) == 1:
                r = skill_resources[0]
                qa_pairs.extend([
                    {
                        "question": f"Where can I learn {skill} for {career_name}?",
                        "answer": f"To learn {skill} for your {career_name} career, check out {r['title']} on {r['platform']} ({r['resource_type']})."
                    },
                    {
                        "question": f"What are the best {skill} courses?",
                        "answer": f"One great resource for {skill} is {r['title']} on {r['platform']}."
                    }
                ])
        
        # Q&A about platforms
        platforms_used = set(r['platform'] for r in resources)
        platforms_str = ', '.join(sorted(platforms_used))
        
        qa_pairs.extend([
            {
                "question": f"What platforms offer courses for {career_name}?",
                "answer": f"Platforms offering {career_name} courses include: {platforms_str}. Each platform has different strengths and pricing models."
            },
            {
                "question": f"Which learning platforms are best for {career_name}?",
                "answer": f"Popular platforms for {career_name} training include: {platforms_str}. Consider freeCodeCamp for basics, Udemy for comprehensive courses, and Coursera for accredited programs."
            }
        ])
        
        # Q&A about resource types
        course_count = sum(1 for r in resources if r['resource_type'] == 'course')
        video_count = sum(1 for r in resources if r['resource_type'] == 'video')
        doc_count = sum(1 for r in resources if r['resource_type'] == 'documentation')
        
        qa_pairs.extend([
            {
                "question": f"Are there video tutorials for {career_name}?",
                "answer": f"Yes, there are {video_count} video tutorials available for {career_name}. YouTube and platform-specific video courses are great for visual learners."
            },
            {
                "question": f"What type of resources are available for {career_name}?",
                "answer": f"{career_name} learning resources include {course_count} courses, {video_count} videos, and {doc_count} documentation resources. Mix different types for best learning outcomes."
            }
        ])

    return qa_pairs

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
    # Get the path to the migration files
    base_dir = os.path.dirname(__file__)
    careers_migration_file = os.path.join(base_dir, '..', 'supabase', 'migrations', '20251014063516_add_sample_career_data.sql')
    resources_migration_file = os.path.join(base_dir, '..', 'supabase', 'migrations', '20251014070000_add_sample_learning_resources.sql')
    
    # Parse career data
    if os.path.exists(careers_migration_file):
        print("Parsing migration file for career data...")
        careers = parse_migration_file(careers_migration_file)
        print(f"Found {len(careers)} careers in migration file")
    else:
        print(f"Career migration file not found at {careers_migration_file}")
        careers = []
    
    # Parse learning resources data
    course_qa_pairs = []
    if os.path.exists(resources_migration_file):
        print("Parsing learning resources migration file...")
        learning_resources_by_career = parse_learning_resources_migration(resources_migration_file)
        print(f"Found learning resources for {len(learning_resources_by_career)} careers")
        
        # Generate course Q&A pairs
        course_qa_pairs = create_course_qa_pairs(learning_resources_by_career, careers)
        print(f"Generated {len(course_qa_pairs)} course-related Q&A pairs")
    else:
        print(f"Learning resources migration file not found at {resources_migration_file}")
    
    # Create career Q&A pairs
    career_qa_pairs = create_training_data(careers)
    
    # Combine all Q&A pairs
    all_qa_pairs = career_qa_pairs + course_qa_pairs
    
    print(f"\nTotal Q&A pairs: {len(all_qa_pairs)}")
    print(f"  - Career Q&A: {len(career_qa_pairs)}")
    print(f"  - Course Q&A: {len(course_qa_pairs)}")
    
    save_training_data(all_qa_pairs)
    print("\nTraining data generation complete!")
