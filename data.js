
/*
    data.js
    This file contains all portfolio content.
    You can edit your details, skills, projects and experience here.
*/

const SITE = {

    // Basic website details
    title: "Mayank Rathore - Data Science Trainee ",

    description:
        "Data Science & AI/ML, specializing in Python, SQL, Pandas, exploratory data analysis, and predictive modeling.",

    logo: "assets/portfoliologo.jpg",
    resume: "assets/resume.pdf",
    resumeFileName: "Mayank_Rathore_Resume.docx",


    // Hero section
    hero: {
        badge: "Data Science Trainee ",
        name: "Mayank Rathore",
        role: "Data Science & AI/ML",

        intro:
            "Specialized in data analysis, predictive modeling, and Machine Learning to uncover meaningful insights from complex datasets. Expertise in Python, SQL, Pandas, and data visualization, with a focus on statistical analysis, pattern recognition, and developing data-driven solutions to solve real-world problems.",

        contactBtn: "Contact Me",
        projectsBtn: "View Projects",
        resumeBtn: "Resume",
    },


    // Contact and social links
    links: {
        email: "mayank19rathore82@gmail.com",
        phone: "+91 9131637561",
        phoneLink: "+919131637561",
        github: "https://github.com/mynk-rth",
        leetcode: "https://leetcode.com/u/mynk-rth/",
        linkedin: "https://linkedin.com/in/mynk-rth",
        instagram: "https://www.instagram.com/mynk.rth/",
    },


    // About section
    about: {
        title: "About Me",

        paragraphs: [
            "Dedicated Data Science enthusiast with a strong foundation in Python, SQL, and Machine Learning. Focused on analyzing complex datasets, uncovering meaningful patterns, and developing data-driven solutions that address real-world challenges.",

            "Currently working at Numeric Infosystem as a Data Science Trainee , specializing in exploratory data analysis, predictive modeling, and data visualization. Applying statistical techniques and machine learning algorithms to transform raw data into actionable insights, with a focus on building reliable, data-driven solutions.",
        ],

        cards: [
            {
                label: "TECHNICAL SKILLS",
                big: "Python Data Science & AI/ML",
                text: "Python, SQL, Pandas, NumPy, Data Analysis, ML, DL & AI",
            },
            {
                label: "Experience",
                big: "10+ Months",
                text: "Months of hands-on development experience",
            },
            {
                label: "Education",
                big: "B.E. CSE 4<sup>th</sup> Year",
                text: "Bachelor of Engineering, Jiwaji University",
            },
        ],
    },


    // Skills section
    skills: {
        title: "Technical Expertise",

        subtitle:
            "Technologies and tools for Data Science, Machine Learning, and AI",

        groups: [
            {
                name: "Programming",
                items: ["Python", "C", "C++","SQL"],
            },
            {
                name: "Web Technologies",
                items: ["HTML5", "CSS3" ,"JavaScript"],
            },
            {
                name: "Data Analysis & Databases",
                items: [
                    "MySQL",
                    "Pandas",
                    "NumPy",
                    "Data Preprocessing",
                    "Data Cleaning",
                    "Data Manipulation",
                    "Data Visualization",
                    "Exploratory Data Analysis (EDA)",
                    "Feature Engineering",
                ],
            },
            {
                name: "Libraries & Frameworks",
                items: [
                    "NumPy",
                    "Pandas",
                    "Matplotlib",
                    "Seaborn",
                    "Scikit-Learn",
                    "TensorFlow",
                    "Keras",
                    "Streamlit",
                    "Flask",
                    "OpenCV",
                ],
            },
            {
                name: "Machine Learning & AI",
                items: [
                    "Regression",
                    "Classification",
                    "Clustering",
                    "Feature Engineering","ML Algorithms","Model Evaluation","Hyperparameter Tuning",
                    "Supervised Learning",
                    "Unsupervised Learning",
                    "Reinforcement Learning",
                    
                ],
            },
            {
                name: "Development & Tools",
                items: [
                    "Git",
                    "GitHub",
                    "VS Code",
                    "Jupyter Notebook",
                    "Vercel",
                    "Streamlit",
                ],
            },
        ],
    },


    // Projects section
    projects: {
        title: "Projects",
        subtitle: "A place for projects I can personally share.",
        emptyState: "I'm preparing more projects to share here. Check back soon.",

        featuresLabel: "Key Features",
        repoLabel: "View Repository",
        liveLabel: "Live Website",

        items: [
            {
                title: "Heart Disease Prediction System",
                description: "An interactive Streamlit dashboard for exploring heart-disease data and comparing custom and Scikit-learn logistic-regression models.",
                features: [
                    "Supports the 2021 Combined dataset (918 records) and 1988 Cleveland dataset (303 records).",
                    "Lets users select features for model training and prediction.",
                    "Compares a custom logistic-regression implementation with Scikit-learn.",
                    "Handles missing values, categorical encoding, feature scaling, model training, and evaluation.",
                    "Visualizes distributions, correlations, missing values, accuracy, precision, recall, F1-score, confusion matrices, and classification reports.",
                    "Generates educational predictions with estimated probabilities; achieved 88.59% Scikit-learn accuracy on Combined data and 86.89% custom-model accuracy on Cleveland data.",
                ],
                tech: ["Python", "Streamlit", "streamlit-option-menu", "Pandas", "NumPy", "Plotly", "Scikit-learn", "Custom Logistic Regression", "Machine Learning"],
                repo: "https://github.com/mynk-rth/Heart-Disease-Prediction-System",
                live: "https://heart-disease-prediction-system-mynk.streamlit.app/",
            },
            {
                title: "Product Management System",
                description: "A Streamlit-based product management application with a MySQL-backed interface for maintaining product records.",
                features: [
                    "Adds product records through the Streamlit interface.",
                    "Displays stored product records.",
                    "Updates existing product details.",
                    "Deletes product records when needed.",
                    "Searches the product catalog.",
                    "Persists data in MySQL through PyMySQL, with navigation powered by streamlit-option-menu.",
                ],
                tech: ["Python", "Streamlit", "MySQL", "PyMySQL", "streamlit-option-menu"],
                repo: "https://github.com/mynk-rth/Product-Management-System",
            },
            {
                title: "Credit Card Case Study — Exploratory Data Analysis",
                description: "A Jupyter Notebook case study analyzing credit-card customer spending, repayments, and customer segments.",
                features: [
                    "Loads and merges customer-acquisition, spending, and repayment data.",
                    "Replaces invalid ages with the mean age value.",
                    "Caps spending above the card limit at 50% of the customer's limit.",
                    "Caps repayment amounts that exceed the customer's card limit.",
                    "Calculates monthly spending, repayments, bank profit, and interest at a 2.9% monthly rate.",
                    "Analyzes category, city, age-group, and top-customer trends with visualizations and product-period filters.",
                ],
                tech: ["Python", "Jupyter Notebook", "Pandas", "Matplotlib", "Seaborn", "EDA", "Customer Segmentation", "Data Visualization"],
                repo: "https://github.com/mynk-rth/Credit-Card-Case-Study",
            },
            {
                title: "Student Record & Grade Management System",
                description: "A console-based C application for managing student records, academic information, and grades with persistent file storage.",
                features: [
                    "Adds new student records.",
                    "Displays saved student records.",
                    "Updates student information.",
                    "Deletes student records when needed.",
                    "Searches students within the record collection.",
                    "Calculates grades and persists data with file handling.",
                ],
                tech: ["C", "Structures", "Functions", "File Handling", "Console Application"],
                repo: "https://github.com/mynk-rth/Student-record-grade-system",
            },
            {
                title: "Employee Record Management System",
                description: "A menu-driven C application for maintaining employee data through file-based storage.",
                features: [
                    "Adds employee records through a menu-driven workflow.",
                    "Displays saved employee records.",
                    "Searches for individual employee records.",
                    "Edits existing employee information.",
                    "Deletes employee records when needed.",
                    "Stores employee codes, names, and salaries with file handling, including DA, HRA, PF, and net-salary calculations.",
                ],
                tech: ["C", "Structures", "File Handling", "Console Application"],
                repo: "https://github.com/mynk-rth/Employee-Record-Management",
            },
        ],
    },


    // Experience section
    experience: {
        title: "Professional Experience",
        subtitle: "Data Scientist with progressive responsibility",

        items: [
            {
                role: "Data Science Trainee ",
                company: "Numeric Infosystem Pvt Ltd",
                period: "Jan 2026 – Present",

                points: [
                    "Analyzed and processed datasets using Python, Pandas, and NumPy to extract meaningful insights.",

                    "Performed exploratory data analysis (EDA), data cleaning, and feature engineering to prepare data for modeling.",

                    "Developed and evaluated machine learning models for regression and classification tasks.",

                    "Created data visualizations to identify patterns, interpret results, and communicate findings.",
                ],
            },
            {
                role: "Junior Software Developer Trainee",
                company: "SRF Foundation",
                period: "July 2026 - Sep 2026",

                points: [
                    "Completed a 3-month professional training program in software development.",
                    "Participated in an SBI-funded(SBIF) training program.",
                    "Associated with the Skill India initiative.",
                    "Certification: NSDC Certified.",
                    "Under: Skill India Mission, Ministry of Skill Development & Entrepreneurship, Government of India.",
                ],
            }
        ],
    },


    // Contact section
    contact: {
        title: "Get In Touch",

        subtitle:
            "Have a project opportunity or want to discuss collaboration? Feel free to reach out.",

        emailLabel: "Email",
        phoneLabel: "Phone",
        locationLabel: "Location",
        location: "India",

        formTitle: "Send a Message",
        formNote: "I'll respond within 24 hours",

        labels: {
            name: "Full Name",
            email: "Email Address",
            subject: "Subject",
            message: "Message",
        },

        placeholders: {
            name: "John Doe",
            email: "john@example.com",
            subject: "Project collaboration?",
            message: "Tell me about your project or opportunity...",
        },

        sendBtn: "Send Message",
        sendingBtn: "Sending...",

        success:
            "Message sent successfully! I'll get back to you soon.",

        error:
            "Failed to send message. Please try again or contact me directly by email.",

        // Contact form API endpoint
        formEndpoint: "/api/send-email",
    },


    // Footer section
    footer: {
        navTitle: "Navigation",
        connectTitle: "Connect",
        projectsLink: "Projects",
        contactLink: "Contact",
        copyright: "Mayank Rathore. All rights reserved.",
    },

};
