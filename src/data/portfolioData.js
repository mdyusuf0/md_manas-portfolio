// ============================================================
// portfolioData.js — Centralized configuration for Manas's Portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Manas",
  firstName: "Manas",
  brandName: "Manas",
  title: "Data Science & Software Developer",
  location: "Kasaragod, Kerala, India",
  phone: "+91 7736347098",
  emails: {
    primary: "mohammedmanaazz321@gmail.com",
    secondary: "",
  },
  summary:
    "Results-driven Computer Science and Engineering undergraduate skilled in Data Science, Data Analytics, and Web Development. Experienced in Python, SQL, Power BI, and modern web technologies, with a strong foundation in data analysis, machine learning, and software development. Committed to leveraging technology and data-driven insights to create innovative and impactful solutions.",
  resumeUrl: "/Manas_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/Manaazz",
  linkedin: "https://www.linkedin.com/in/mohammed-manas-8ab69127b/",
  email: "mohammedmanaazz321@gmail.com",
};

export const heroContent = {
  greeting: "Hi, I'm Manas",
  titleHighlight: "Data Science & Software Developer",
  subtitle:
    "Leveraging deep learning, data-driven insights, and full-stack software development to build intelligent, scalable solutions.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:mohammedmanaazz321@gmail.com?subject=Inquiry – Portfolio&body=Hello Manas,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Manas_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Manas</span>, a Computer Science & Engineering undergraduate and developer based in Kasaragod, Kerala, specializing in extracting value from data and building powerful software applications.`,
  techStack: ["Python", "SQL", "Power BI", "FastAPI", "TensorFlow"],
};

// Process Data (Data Science & Web Workflow)
export const skillsContent = {
  badge: "My Process",
  heading: "Turning Data into Intelligent Web Solutions",
  description:
    "I follow a structured, analytics-driven engineering pipeline to clean datasets, train intelligence, and deploy web applications.",
  cards: [
    {
      number: "01",
      title: "Research & Problem Definition",
      text: "Analyzing business problems, mapping out data sources, defining model goals, and setting key analytics criteria."
    },
    {
      number: "02",
      title: "EDA & Data Cleaning",
      text: "Performing Exploratory Data Analysis, cleaning missing or anomalous values, and structuring features for ML feeds."
    },
    {
      number: "03",
      title: "Modeling & Training",
      text: "Selecting machine learning models (like CNNs or classifiers) and training them on datasets with TensorFlow & Pandas."
    },
    {
      number: "04",
      title: "Evaluation & Insights",
      text: "Evaluating accuracy and recall metrics, creating interactive reports, and visualizing key findings in Power BI."
    },
    {
      number: "05",
      title: "Web Integration & Deployment",
      text: "Wrapping models in robust FastAPI backend routers and building clean Streamlit/React web frontends."
    }
  ],
  endText: "Ready to deploy!"
};

// Technical Skills (No percentage bars)
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: ["Python", "SQL", "JavaScript", "C Programming", "HTML5", "CSS3"]
    },
    {
      title: "Data Science & Machine Learning",
      skills: ["TensorFlow", "Pandas", "NumPy", "EfficientNetV2B3", "CNN (Convolutional Neural Networks)"]
    },
    {
      title: "Data Analytics & Visualization",
      skills: ["Microsoft Power BI", "Microsoft Excel", "Exploratory Data Analysis (EDA)", "Data Preprocessing"]
    },
    {
      title: "Web & API Development",
      skills: ["FastAPI", "Streamlit", "MySQL", "VS Code", "Vite", "Responsive Web Design"]
    },
    {
      title: "Professional Skills",
      skills: ["Time Management", "Teamwork & Collaboration", "Adaptability", "Quick Learning", "Creativity"]
    }
  ]
};

// Projects Data
export const projects = [
  {
    id: "skin-disease-diagnosis",
    number: "01",
    badge: "🧠 AI & Deep Learning Flagship",
    title: "AI-Based Skin Disease Diagnosis",
    description:
      "Built a computer vision system that classifies common skin diseases. Trained convolutional neural network (CNN) models using TensorFlow and EfficientNetV2B3 on specialized dermatology datasets, and designed a web portal for image uploads and instant diagnostic reports.",
    techTags: ["Python", "TensorFlow", "EfficientNetV2B3", "CNN", "Deep Learning"],
    links: {
      github: "https://github.com/Manaazz",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "loan-approval-prediction",
    number: "02",
    badge: "📈 Machine Learning & API",
    title: "Loan Approval Prediction Project",
    description:
      "Developed a predictive classification app that determines loan applicant approvals. Handled applicant data ingestion and EDA, trained machine learning models, and deployed a FastAPI backend service integrated with a Streamlit interface for real-time customer data analysis.",
    techTags: ["Python", "Pandas", "NumPy", "FastAPI", "Streamlit", "Machine Learning"],
    links: {
      github: "https://github.com/Manaazz",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "car-rental-system",
    number: "03",
    badge: "🚗 Full-Stack Web Development",
    title: "Car Rental Booking System",
    description:
      "Implemented a responsive web portal allowing customer booking registrations, admin panels for fleet management, and dynamic pricing display. Built using native web technologies and structured relational databases in MySQL.",
    techTags: ["HTML", "CSS", "JavaScript", "MySQL", "VS Code"],
    links: {
      github: "https://github.com/Manaazz",
      demo: null,
    },
    isFlagship: false,
  },
];

// Certificates Data
export const certificates = {
  featured: [
    {
      name: "CS50x: Introduction to Computer Science",
      issuer: "Harvard University",
      icon: "🎓",
      link: "/certificates/harvard_cs50.pdf",
      verifyLink: "https://cs50.harvard.edu/certificates/d071f05f-38a1-49ab-ba07-9f0f5fb1e4ca",
      desc: "Comprehensive computer science certification validating expertise in programming, data structures, algorithms, resource management, and software engineering principles."
    },
    {
      name: "Big Data 101",
      issuer: "IBM (Cognitive Class)",
      icon: "📊",
      link: "/certificates/ibm_big_data.pdf",
      verifyLink: "https://courses.cognitiveclass.ai/certificates/bd2f2013e4fb4b63aa9dee315b8cbf0b",
      desc: "Course validation certifying core knowledge of big data attributes (velocity, volume, variety), databases, Hadoop clusters, and analytical scaling frameworks."
    },
    {
      name: "Python with Data Science Internship",
      issuer: "Qspiders (Test Yantra Software Solutions)",
      icon: "🐍",
      link: "/certificates/qspider_internship.pdf",
      verifyLink: null,
      desc: "Internship verification documenting hands-on professional application of Python scripting, database queries in SQL, and data analytics workflows over a three-month duration."
    },
  ]
};

// Education Data
export const educationList = [
  {
    institution: "P.A College of Engineering",
    degree: "B.Tech - Computer Science and Engineering",
    duration: "2022 – 2026",
    location: "Mangalore, Karnataka (VTU)",
    gpa: "CGPA: 8.4"
  }
];

// Experience Data
export const experienceList = [
  {
    organization: "PySpider (Qspiders)",
    role: "Data Science Intern",
    duration: "Feb 2026 – May 2026",
    location: "Bangalore, India",
    responsibilities: [
      "Analyzed and preprocessed high-volume datasets using Python (Pandas/NumPy) and SQL to extract business intelligence insights.",
      "Conducted Exploratory Data Analysis (EDA) to map trends, remove anomalies, and prepare feature sets for modeling workflows.",
      "Designed and deployed interactive visual dashboards in Microsoft Power BI and Excel for stakeholder presentations.",
      "Wrote and optimized complex SQL query routes to retrieve, structure, and manipulate relational data.",
      "Completed standard data analytics lifecycle pipeline from ingestion and cleansing to visualization and documentation."
    ],
    tech: ["Python", "SQL", "Power BI", "Microsoft Excel", "EDA", "Data Cleansing"]
  }
];

export const footerContent = {
  taglines: [
    "Data Science & Machine Learning",
    "Computer Science & Engineering Undergrad",
    "Python, SQL & Web Integrations",
  ],
  credential: "B.Tech CSE · CGPA 8.4",
  copyright: `© ${new Date().getFullYear()} Manas | Built with React`,
};

// EmailJS Configuration
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
