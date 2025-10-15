/*
  # Add Sample Career Data

  This migration populates the database with sample career data for demonstration purposes.

  ## Data Added
  - 12 diverse career options across different categories
  - Each career includes:
    - Complete job description
    - Required skills array
    - Salary ranges
    - Market demand levels
    - Job roles and certifications
    - Growth roadmap information
  
  ## Categories Covered
  - Information Technology
  - Data & Analytics
  - Design & Creative
  - Business & Management
  - Engineering
  - Healthcare
*/

INSERT INTO careers (name, description, category, required_skills, salary_min, salary_max, demand_level, difficulty_level, job_roles, certifications, growth_roadmap)
VALUES
  (
    'Full Stack Developer',
    'Design, develop, and maintain complete web applications from front-end user interfaces to back-end server logic and databases. Work with modern frameworks and technologies to build scalable, responsive applications.',
    'Information Technology',
    ARRAY['JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'REST APIs', 'HTML/CSS'],
    75000,
    130000,
    'high',
    'intermediate',
    ARRAY['Frontend Developer', 'Backend Developer', 'Full Stack Engineer', 'Web Developer'],
    ARRAY['AWS Certified Developer', 'MongoDB Certified Developer', 'Google Cloud Professional'],
    '{"entry": "Junior Developer", "mid": "Full Stack Developer", "senior": "Senior Full Stack Engineer"}'::jsonb
  ),
  (
    'Data Scientist',
    'Analyze complex data sets to extract insights, build predictive models, and help organizations make data-driven decisions. Use machine learning, statistics, and programming to solve business problems.',
    'Data & Analytics',
    ARRAY['Python', 'Machine Learning', 'SQL', 'Statistics', 'TensorFlow', 'Data Visualization', 'R'],
    90000,
    160000,
    'high',
    'advanced',
    ARRAY['ML Engineer', 'Data Analyst', 'Research Scientist', 'AI Specialist'],
    ARRAY['Google Data Analytics', 'AWS Machine Learning', 'Microsoft Data Science'],
    '{"entry": "Junior Data Analyst", "mid": "Data Scientist", "senior": "Senior Data Scientist"}'::jsonb
  ),
  (
    'UX/UI Designer',
    'Create intuitive, user-friendly interfaces for websites and applications. Conduct user research, create wireframes and prototypes, and design beautiful, functional user experiences.',
    'Design & Creative',
    ARRAY['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Visual Design', 'Wireframing', 'Sketch'],
    65000,
    110000,
    'high',
    'intermediate',
    ARRAY['UI Designer', 'UX Designer', 'Product Designer', 'Interaction Designer'],
    ARRAY['Google UX Design Certificate', 'Adobe Certified Expert', 'Nielsen Norman Group UX'],
    '{"entry": "Junior Designer", "mid": "UX/UI Designer", "senior": "Lead Product Designer"}'::jsonb
  ),
  (
    'Digital Marketing Specialist',
    'Plan and execute online marketing campaigns across multiple channels including social media, email, SEO, and paid advertising to drive brand awareness and customer acquisition.',
    'Marketing',
    ARRAY['SEO', 'Google Ads', 'Social Media Marketing', 'Content Marketing', 'Analytics', 'Email Marketing'],
    50000,
    85000,
    'high',
    'entry',
    ARRAY['Marketing Manager', 'SEO Specialist', 'Social Media Manager', 'Content Strategist'],
    ARRAY['Google Ads Certification', 'HubSpot Inbound Marketing', 'Facebook Blueprint'],
    '{"entry": "Marketing Coordinator", "mid": "Digital Marketing Specialist", "senior": "Marketing Manager"}'::jsonb
  ),
  (
    'Cloud Engineer',
    'Design, implement, and manage cloud infrastructure and services. Work with platforms like AWS, Azure, or Google Cloud to build scalable, secure, and cost-effective cloud solutions.',
    'Information Technology',
    ARRAY['AWS', 'Azure', 'Docker', 'Kubernetes', 'Linux', 'Terraform', 'CI/CD'],
    90000,
    150000,
    'high',
    'advanced',
    ARRAY['DevOps Engineer', 'Cloud Architect', 'Site Reliability Engineer', 'Platform Engineer'],
    ARRAY['AWS Solutions Architect', 'Azure Administrator', 'Google Cloud Professional', 'Kubernetes Certified'],
    '{"entry": "Junior Cloud Engineer", "mid": "Cloud Engineer", "senior": "Cloud Architect"}'::jsonb
  ),
  (
    'Product Manager',
    'Lead product development from conception to launch. Define product vision, strategy, and roadmap while working with cross-functional teams to deliver valuable products to customers.',
    'Business & Management',
    ARRAY['Product Strategy', 'Agile', 'User Research', 'Data Analysis', 'Communication', 'Roadmap Planning'],
    85000,
    140000,
    'high',
    'intermediate',
    ARRAY['Associate Product Manager', 'Senior Product Manager', 'Product Owner', 'Group Product Manager'],
    ARRAY['Certified Scrum Product Owner', 'Product Management Certificate', 'Pragmatic Marketing'],
    '{"entry": "Associate PM", "mid": "Product Manager", "senior": "Senior Product Manager"}'::jsonb
  ),
  (
    'Cybersecurity Analyst',
    'Protect organizations from cyber threats by monitoring security systems, investigating incidents, and implementing security measures. Stay updated on latest security trends and vulnerabilities.',
    'Information Technology',
    ARRAY['Network Security', 'Penetration Testing', 'SIEM', 'Risk Assessment', 'Firewall Management', 'Incident Response'],
    70000,
    120000,
    'high',
    'intermediate',
    ARRAY['Security Engineer', 'Penetration Tester', 'Security Consultant', 'SOC Analyst'],
    ARRAY['CISSP', 'CEH', 'CompTIA Security+', 'CISM'],
    '{"entry": "Junior Security Analyst", "mid": "Cybersecurity Analyst", "senior": "Security Architect"}'::jsonb
  ),
  (
    'Mobile App Developer',
    'Design and build mobile applications for iOS and Android platforms. Create engaging, performant mobile experiences using native or cross-platform technologies.',
    'Information Technology',
    ARRAY['Swift', 'Kotlin', 'React Native', 'Flutter', 'Mobile UI/UX', 'REST APIs', 'Firebase'],
    70000,
    125000,
    'high',
    'intermediate',
    ARRAY['iOS Developer', 'Android Developer', 'Mobile Engineer', 'App Developer'],
    ARRAY['Apple Certified iOS Developer', 'Google Associate Android Developer', 'Flutter Certified'],
    '{"entry": "Junior Mobile Developer", "mid": "Mobile App Developer", "senior": "Senior Mobile Engineer"}'::jsonb
  ),
  (
    'Business Analyst',
    'Bridge the gap between business needs and technical solutions. Analyze business processes, gather requirements, and help organizations improve efficiency and achieve goals.',
    'Business & Management',
    ARRAY['Requirements Analysis', 'SQL', 'Excel', 'Business Process Modeling', 'Data Analysis', 'Communication'],
    60000,
    95000,
    'medium',
    'entry',
    ARRAY['Systems Analyst', 'Process Analyst', 'Data Analyst', 'Business Intelligence Analyst'],
    ARRAY['CBAP', 'PMI-PBA', 'Certified Business Analysis Professional'],
    '{"entry": "Junior Business Analyst", "mid": "Business Analyst", "senior": "Senior Business Analyst"}'::jsonb
  ),
  (
    'Mechanical Engineer',
    'Design, develop, and test mechanical devices and systems. Apply principles of physics and material science to create innovative solutions for manufacturing, automotive, and aerospace industries.',
    'Engineering',
    ARRAY['CAD', 'SolidWorks', 'AutoCAD', 'Thermodynamics', 'Materials Science', 'Manufacturing Processes'],
    65000,
    105000,
    'medium',
    'intermediate',
    ARRAY['Design Engineer', 'Manufacturing Engineer', 'Project Engineer', 'R&D Engineer'],
    ARRAY['PE License', 'Six Sigma Certification', 'SOLIDWORKS Certification'],
    '{"entry": "Junior Mechanical Engineer", "mid": "Mechanical Engineer", "senior": "Senior Mechanical Engineer"}'::jsonb
  ),
  (
    'Content Writer',
    'Create engaging, high-quality written content for websites, blogs, social media, and marketing materials. Research topics, write compelling copy, and optimize content for SEO.',
    'Marketing',
    ARRAY['Content Writing', 'SEO', 'Research', 'Editing', 'Content Strategy', 'WordPress', 'Social Media'],
    40000,
    70000,
    'medium',
    'entry',
    ARRAY['Copywriter', 'Content Strategist', 'Technical Writer', 'Blog Writer', 'Social Media Writer'],
    ARRAY['HubSpot Content Marketing', 'Google Analytics', 'Content Marketing Institute'],
    '{"entry": "Junior Content Writer", "mid": "Content Writer", "senior": "Senior Content Strategist"}'::jsonb
  ),
  (
    'Healthcare Data Analyst',
    'Analyze healthcare data to improve patient outcomes, reduce costs, and optimize hospital operations. Work with electronic health records, clinical data, and healthcare metrics.',
    'Healthcare',
    ARRAY['SQL', 'Healthcare Analytics', 'Excel', 'Tableau', 'HIPAA Compliance', 'Statistical Analysis', 'Python'],
    65000,
    100000,
    'high',
    'intermediate',
    ARRAY['Clinical Data Analyst', 'Healthcare Business Analyst', 'Health Informatics Specialist'],
    ARRAY['Certified Health Data Analyst', 'Healthcare Analytics Certification', 'Epic Certification'],
    '{"entry": "Junior Healthcare Analyst", "mid": "Healthcare Data Analyst", "senior": "Senior Healthcare Analyst"}'::jsonb
  )
ON CONFLICT DO NOTHING;