/*
  # Add Sample Learning Resources

  This migration populates the database with sample learning resources/courses for each career.

  ## Resources Added
  - 5-10 courses per career across 12 careers
  - Various platforms: Coursera, Udemy, YouTube, freeCodeCamp, edX, Pluralsight, etc.
  - Different resource types: course, video, article, tutorial, documentation
  - Mix of free and paid resources

  ## Careers Covered
  - Full Stack Developer
  - Data Scientist
  - UX/UI Designer
  - Digital Marketing Specialist
  - Cloud Engineer
  - Product Manager
  - Cybersecurity Analyst
  - Mobile App Developer
  - Business Analyst
  - Mechanical Engineer
  - Content Writer
  - Healthcare Data Analyst
*/

-- First, get career IDs from the careers table
-- We'll insert resources referencing careers by name

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'JavaScript', 'freeCodeCamp', 'JavaScript Algorithms and Data Structures', 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', 'course'
FROM careers c WHERE c.name = 'Full Stack Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'React', 'Coursera', 'Front-End React Developer', 'https://www.coursera.org/specializations/front-end-react-developer', 'course'
FROM careers c WHERE c.name = 'Full Stack Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Node.js', 'Udemy', 'Node.js - The Complete Guide', 'https://www.udemy.com/course/nodejs-the-complete-guide/', 'course'
FROM careers c WHERE c.name = 'Full Stack Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'SQL', 'freeCodeCamp', 'SQL and Databases Fundamentals', 'https://www.freecodecamp.org/learn/relational-databases/', 'course'
FROM careers c WHERE c.name = 'Full Stack Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Git', 'YouTube', 'Git & GitHub Crash Course', 'https://www.youtube.com/watch?v=SWYqp7iY_Tc', 'video'
FROM careers c WHERE c.name = 'Full Stack Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'REST APIs', 'YouTube', 'REST API Tutorial', 'https://www.youtube.com/watch?v=lsMQR1K1APE', 'video'
FROM careers c WHERE c.name = 'Full Stack Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'HTML/CSS', 'freeCodeCamp', 'Responsive Web Design', 'https://www.freecodecamp.org/learn/responsive-web-design/', 'course'
FROM careers c WHERE c.name = 'Full Stack Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Full Stack Development', 'edX', 'Full Stack Web Development with React', 'https://www.edx.org/professional-certificate/full-stack-web-development-with-react', 'course'
FROM careers c WHERE c.name = 'Full Stack Developer'
ON CONFLICT DO NOTHING;

-- Data Scientist Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Python', 'Coursera', 'Python for Everybody', 'https://www.coursera.org/specializations/python', 'course'
FROM careers c WHERE c.name = 'Data Scientist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Machine Learning', 'Coursera', 'Machine Learning by Stanford University', 'https://www.coursera.org/learn/machine-learning', 'course'
FROM careers c WHERE c.name = 'Data Scientist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'SQL', 'Udemy', 'The Complete SQL Bootcamp', 'https://www.udemy.com/course/the-complete-sql-bootcamp/', 'course'
FROM careers c WHERE c.name = 'Data Scientist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Statistics', 'Khan Academy', 'Statistics and Probability', 'https://www.khanacademy.org/math/statistics-probability', 'course'
FROM careers c WHERE c.name = 'Data Scientist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'TensorFlow', 'YouTube', 'TensorFlow 2.0 Complete Course', 'https://www.youtube.com/watch?v=hc21-S-a-pQ', 'video'
FROM careers c WHERE c.name = 'Data Scientist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Data Visualization', 'Udemy', 'Data Visualization with Python', 'https://www.udemy.com/course/python-for-data-visualization/', 'course'
FROM careers c WHERE c.name = 'Data Scientist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'R', 'Coursera', 'R Programming', 'https://www.coursera.org/learn/r-programming', 'course'
FROM careers c WHERE c.name = 'Data Scientist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Data Science', 'edX', 'Data Science Professional Certificate', 'https://www.edx.org/professional-certificate/data-science-executive', 'course'
FROM careers c WHERE c.name = 'Data Scientist'
ON CONFLICT DO NOTHING;

-- UX/UI Designer Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Figma', 'YouTube', 'Figma Complete Course', 'https://www.youtube.com/watch?v=3q3FV65ZrUc', 'video'
FROM careers c WHERE c.name = 'UX/UI Designer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Figma', 'Udemy', 'UI/UX Design Masterclass', 'https://www.udemy.com/course/ui-ux-design-masterclass/', 'course'
FROM careers c WHERE c.name = 'UX/UI Designer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Adobe XD', 'YouTube', 'Adobe XD Fundamentals', 'https://www.youtube.com/watch?v=WEljscriknQ', 'video'
FROM careers c WHERE c.name = 'UX/UI Designer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'User Research', 'Coursera', 'User Research - Methods and Best Practices', 'https://www.coursera.org/learn/user-research', 'course'
FROM careers c WHERE c.name = 'UX/UI Designer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Prototyping', 'YouTube', 'Prototyping in Figma', 'https://www.youtube.com/watch?v=5ZmL7dBq5cQ', 'video'
FROM careers c WHERE c.name = 'UX/UI Designer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Visual Design', 'Skillshare', 'Visual Design Fundamentals', 'https://www.skillshare.com/classes/visual-design-fundamentals', 'course'
FROM careers c WHERE c.name = 'UX/UI Designer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Wireframing', 'YouTube', 'Wireframing 101', 'https://www.youtube.com/watch?v=qGnpW2Wcm64', 'video'
FROM careers c WHERE c.name = 'UX/UI Designer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Sketch', 'Pluralsight', 'Sketch for UI Design', 'https://www.pluralsight.com/courses/sketch-ui-design-fundamentals', 'course'
FROM careers c WHERE c.name = 'UX/UI Designer'
ON CONFLICT DO NOTHING;

-- Digital Marketing Specialist Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'SEO', 'Google', 'Digital Garage Certification', 'https://learndigital.withgoogle.com/digitalgarage', 'course'
FROM careers c WHERE c.name = 'Digital Marketing Specialist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Google Ads', 'Google', 'Google Ads Certification', 'https://skillshop.exceedlms.com/student/catalog/list?category_ids=1-google-ads', 'course'
FROM careers c WHERE c.name = 'Digital Marketing Specialist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Social Media Marketing', 'HubSpot', 'Inbound Marketing Certification', 'https://academy.hubspot.com/courses/inbound-marketing', 'course'
FROM careers c WHERE c.name = 'Digital Marketing Specialist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Content Marketing', 'Content Marketing Institute', 'Content Marketing Strategy', 'https://contentmarketinginstitute.com/', 'article'
FROM careers c WHERE c.name = 'Digital Marketing Specialist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Analytics', 'Google', 'Google Analytics Certification', 'https://skillshop.exceedlms.com/student/catalog/list?category_ids=1-google-analytics', 'course'
FROM careers c WHERE c.name = 'Digital Marketing Specialist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Email Marketing', 'Mailchimp', 'Email Marketing Best Practices', 'https://mailchimp.com/resources/', 'article'
FROM careers c WHERE c.name = 'Digital Marketing Specialist'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Digital Marketing', 'Udemy', 'The Complete Digital Marketing Course', 'https://www.udemy.com/course/the-complete-digital-marketing-course/', 'course'
FROM careers c WHERE c.name = 'Digital Marketing Specialist'
ON CONFLICT DO NOTHING;

-- Cloud Engineer Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'AWS', 'AWS', 'AWS Cloud Practitioner', 'https://aws.amazon.com/training/path-cloudpractitioner/', 'course'
FROM careers c WHERE c.name = 'Cloud Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'AWS', 'AWS', 'AWS Solutions Architect', 'https://aws.amazon.com/training/path-solutions-architect/', 'course'
FROM careers c WHERE c.name = 'Cloud Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Azure', 'Microsoft', 'Azure Administrator', 'https://docs.microsoft.com/en-us/learn/certifications/azure-administrator/', 'course'
FROM careers c WHERE c.name = 'Cloud Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Docker', 'YouTube', 'Docker Crash Course', 'https://www.youtube.com/watch?v=pTFZFxd4hOI', 'video'
FROM careers c WHERE c.name = 'Cloud Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Kubernetes', 'YouTube', 'Kubernetes Complete Course', 'https://www.youtube.com/watch?v=d6WC5n9g_sM', 'video'
FROM careers c WHERE c.name = 'Cloud Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Linux', 'freeCodeCamp', 'Linux Command Line Basics', 'https://www.freecodecamp.org/news/linux-command-line-bash/', 'course'
FROM careers c WHERE c.name = 'Cloud Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Terraform', 'HashiCorp', 'Terraform Tutorial', 'https://learn.hashicorp.com/terraform', 'tutorial'
FROM careers c WHERE c.name = 'Cloud Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'CI/CD', 'YouTube', 'CI/CD Pipeline Tutorial', 'https://www.youtube.com/watch?v=OPwU3R5K1oQ', 'video'
FROM careers c WHERE c.name = 'Cloud Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Cloud Computing', 'edX', 'Cloud Computing Architecture', 'https://www.edx.org/professional-certificate/cloud-computing-architecture', 'course'
FROM careers c WHERE c.name = 'Cloud Engineer'
ON CONFLICT DO NOTHING;

-- Product Manager Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Product Strategy', 'Coursera', 'Product Management Fundamentals', 'https://www.coursera.org/learn/product-management', 'course'
FROM careers c WHERE c.name = 'Product Manager'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Agile', 'Scrum.org', 'Professional Scrum Master', 'https://www.scrum.org/professional-scrum-master-i-assessment', 'course'
FROM careers c WHERE c.name = 'Product Manager'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'User Research', 'Udemy', 'User Research Methods for Product Managers', 'https://www.udemy.com/course/user-research-for-product-managers/', 'course'
FROM careers c WHERE c.name = 'Product Manager'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Data Analysis', 'Google', 'Google Data Analytics Certificate', 'https://www.coursera.org/professional-certificates/google-data-analytics', 'course'
FROM careers c WHERE c.name = 'Product Manager'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Communication', 'YouTube', 'Product Manager Communication Skills', 'https://www.youtube.com/watch?v=wYvxJ1eBSO4', 'video'
FROM careers c WHERE c.name = 'Product Manager'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Roadmap Planning', 'ProductPlan', 'Roadmap Best Practices', 'https://www.productplan.com/resources/roadmap-basics/', 'article'
FROM careers c WHERE c.name = 'Product Manager'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Product Management', 'edX', 'Product Management Professional', 'https://www.edx.org/professional-certificate/product-management-professional', 'course'
FROM careers c WHERE c.name = 'Product Manager'
ON CONFLICT DO NOTHING;

-- Cybersecurity Analyst Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Network Security', 'Coursera', 'Computer Network Security', 'https://www.coursera.org/specializations/computer-network-security', 'course'
FROM careers c WHERE c.name = 'Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Penetration Testing', 'YouTube', 'Ethical Hacking Complete Course', 'https://www.youtube.com/watch?v=wrxG3dPhXqU', 'video'
FROM careers c WHERE c.name = 'Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'SIEM', 'Splunk', 'Splunk Fundamentals', 'https://www.splunk.com/en_us/training.html', 'course'
FROM careers c WHERE c.name = 'Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Risk Assessment', 'ISC2', 'CISSP Preparation', 'https://www.isc2.org/Certifications/CISSP', 'course'
FROM careers c WHERE c.name = 'Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Firewall Management', 'YouTube', 'Firewall Configuration Tutorial', 'https://www.youtube.com/watch?v=Kls3T3CQmKg', 'video'
FROM careers c WHERE c.name = 'Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Incident Response', 'SANS', 'Incident Response Training', 'https://www.sans.org/incident-response/', 'course'
FROM careers c WHERE c.name = 'Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Cybersecurity', 'edX', 'Cybersecurity Fundamentals', 'https://www.edx.org/professional-certificate/cybersecurity-fundamentals', 'course'
FROM careers c WHERE c.name = 'Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'CompTIA Security+', 'CompTIA', 'Security+ Certification', 'https://www.comptia.org/certifications/security', 'course'
FROM careers c WHERE c.name = 'Cybersecurity Analyst'
ON CONFLICT DO NOTHING;

-- Mobile App Developer Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Swift', 'Apple', 'Swift Programming', 'https://developer.apple.com/swift/', 'documentation'
FROM careers c WHERE c.name = 'Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Swift', 'YouTube', 'Swift Complete Course for Beginners', 'https://www.youtube.com/watch?v=comQ7MxO9nI', 'video'
FROM careers c WHERE c.name = 'Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Kotlin', 'Google', 'Kotlin for Android', 'https://developer.android.com/kotlin', 'documentation'
FROM careers c WHERE c.name = 'Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'React Native', 'Meta', 'React Native Documentation', 'https://reactnative.dev/', 'documentation'
FROM careers c WHERE c.name = 'Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'React Native', 'Udemy', 'React Native - The Practical Guide', 'https://www.udemy.com/course/react-native-the-practical-guide/', 'course'
FROM careers c WHERE c.name = 'Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Flutter', 'Google', 'Flutter Documentation', 'https://flutter.dev/docs', 'documentation'
FROM careers c WHERE c.name = 'Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Flutter', 'YouTube', 'Flutter Complete Course', 'https://www.youtube.com/watch?v=VPvBD8vDB8s', 'video'
FROM careers c WHERE c.name = 'Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Mobile UI/UX', 'YouTube', 'Mobile App Design Fundamentals', 'https://www.youtube.com/watch?v=K4PNrEoKvW8', 'video'
FROM careers c WHERE c.name = 'Mobile App Developer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Firebase', 'Google', 'Firebase for Mobile Apps', 'https://firebase.google.com/docs', 'documentation'
FROM careers c WHERE c.name = 'Mobile App Developer'
ON CONFLICT DO NOTHING;

-- Business Analyst Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Requirements Analysis', 'Udemy', 'Business Analysis Fundamentals', 'https://www.udemy.com/course/business-analysis-fundamentals/', 'course'
FROM careers c WHERE c.name = 'Business Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'SQL', 'W3Schools', 'SQL Tutorial', 'https://www.w3schools.com/sql/', 'tutorial'
FROM careers c WHERE c.name = 'Business Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Excel', 'Microsoft', 'Excel Training', 'https://support.microsoft.com/en-us/excel', 'tutorial'
FROM careers c WHERE c.name = 'Business Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Business Process Modeling', 'YouTube', 'BPMN Fundamentals', 'https://www.youtube.com/watch?v=1nO7WT1qZQQ', 'video'
FROM careers c WHERE c.name = 'Business Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Data Analysis', 'Coursera', 'Data Analysis for Business Decisions', 'https://www.coursera.org/learn/data-analysis-business-decisions', 'course'
FROM careers c WHERE c.name = 'Business Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Communication', 'YouTube', 'BA Communication Skills', 'https://www.youtube.com/watch?v=6Zx-OVwW8j4', 'video'
FROM careers c WHERE c.name = 'Business Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Business Analysis', 'IIBA', 'CBAP Certification', 'https://www.iiba.org/certification-standards/cbap/', 'course'
FROM careers c WHERE c.name = 'Business Analyst'
ON CONFLICT DO NOTHING;

-- Mechanical Engineer Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'CAD', 'YouTube', 'AutoCAD Complete Course', 'https://www.youtube.com/watch?v=U7Fm3eO4W8w', 'video'
FROM careers c WHERE c.name = 'Mechanical Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'SolidWorks', 'SolidWorks', 'SolidWorks Training', 'https://www.solidworks.com/learning', 'course'
FROM careers c WHERE c.name = 'Mechanical Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'AutoCAD', 'Autodesk', 'AutoCAD Training', 'https://www.autodesk.com/training-certification/autocad', 'course'
FROM careers c WHERE c.name = 'Mechanical Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Thermodynamics', 'MIT OCW', 'Thermodynamics Course', 'https://ocw.mit.edu/courses/2-002-thermodynamics-and-kinetics-of-materials-spring-2007/', 'course'
FROM careers c WHERE c.name = 'Mechanical Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Materials Science', 'Coursera', 'Materials Science Fundamentals', 'https://www.coursera.org/learn/materials-science', 'course'
FROM careers c WHERE c.name = 'Mechanical Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Manufacturing Processes', 'YouTube', 'Manufacturing Engineering Basics', 'https://www.youtube.com/watch?v=QKV1GFhJeKY', 'video'
FROM careers c WHERE c.name = 'Mechanical Engineer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Mechanical Engineering', 'edX', 'Mechanical Engineering Professional', 'https://www.edx.org/professional-certificate/mechanical-engineering', 'course'
FROM careers c WHERE c.name = 'Mechanical Engineer'
ON CONFLICT DO NOTHING;

-- Content Writer Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Content Writing', 'Coursera', 'Creative Writing Specialization', 'https://www.coursera.org/specializations/creative-writing', 'course'
FROM careers c WHERE c.name = 'Content Writer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'SEO', 'Moz', 'The Beginner Guide to SEO', 'https://moz.com/beginners-guide-to-seo', 'guide'
FROM careers c WHERE c.name = 'Content Writer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Research', 'YouTube', 'Research Skills for Writers', 'https://www.youtube.com/watch?v=vGNNRYni0FQ', 'video'
FROM careers c WHERE c.name = 'Content Writer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Editing', 'Udemy', 'Professional Editing Techniques', 'https://www.udemy.com/course/professional-editing-techniques/', 'course'
FROM careers c WHERE c.name = 'Content Writer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Content Strategy', 'HubSpot', 'Content Strategy Course', 'https://academy.hubspot.com/courses/content-strategy', 'course'
FROM careers c WHERE c.name = 'Content Writer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'WordPress', 'WordPress', 'WordPress Tutorial', 'https://wordpress.org/support/', 'documentation'
FROM careers c WHERE c.name = 'Content Writer'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Social Media', 'Hootsuite', 'Social Media Marketing', 'https://blog.hootsuite.com/social-media-training/', 'course'
FROM careers c WHERE c.name = 'Content Writer'
ON CONFLICT DO NOTHING;

-- Healthcare Data Analyst Resources
INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'SQL', 'Coursera', 'SQL for Data Science', 'https://www.coursera.org/learn/sql-for-data-science', 'course'
FROM careers c WHERE c.name = 'Healthcare Data Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Healthcare Analytics', 'Coursera', 'Health Informatics', 'https://www.coursera.org/specializations/health-informatics', 'course'
FROM careers c WHERE c.name = 'Healthcare Data Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Excel', 'YouTube', 'Excel for Healthcare', 'https://www.youtube.com/watch?v=Hpyh-7e8WqU', 'video'
FROM careers c WHERE c.name = 'Healthcare Data Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Tableau', 'Tableau', 'Tableau Training', 'https://www.tableau.com/learn/training', 'course'
FROM careers c WHERE c.name = 'Healthcare Data Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'HIPAA Compliance', 'YouTube', 'HIPAA Training for Healthcare', 'https://www.youtube.com/watch?v=TyaRiOdfbFk', 'video'
FROM careers c WHERE c.name = 'Healthcare Data Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Statistical Analysis', 'Khan Academy', 'Statistics for Healthcare', 'https://www.khanacademy.org/math/statistics-probability', 'course'
FROM careers c WHERE c.name = 'Healthcare Data Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Python', 'YouTube', 'Python for Healthcare Analytics', 'https://www.youtube.com/watch?v=ymaj2H86uqw', 'video'
FROM careers c WHERE c.name = 'Healthcare Data Analyst'
ON CONFLICT DO NOTHING;

INSERT INTO learning_resources (career_id, skill_name, platform, title, url, resource_type)
SELECT c.id, 'Healthcare Data', 'edX', 'Healthcare Data Analytics', 'https://www.edx.org/course/healthcare-data-analytics', 'course'
FROM careers c WHERE c.name = 'Healthcare Data Analyst'
ON CONFLICT DO NOTHING;
