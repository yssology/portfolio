// Portfolio content, served by GET /api/profile.
// Edit here; the site picks up changes within a few minutes (or on restart).

export type Job = {
  when: string;
  role: string;
  org: string;
  place: string;
  current?: boolean;
  points: string[];
  tools?: string[];
};

export type Build = { title: string; where: string; area: "Healthcare" | "Energy"; text: string; featured?: boolean; slug?: string; visual?: "lookalike" | "themes" | "pillars" | "forecast" | "trading" | "plantmap" | "tracker" };
export type Project = { year: string; title: string; stack: string[]; text: string };
export type Cert = { name: string; issuer: string; date: string; url?: string };

export type ResumeJob = { role: string; org: string; place: string; when: string; about: string; points: string[] };
export type ResumeEntry = { title: string; place?: string; sub: string; when: string; points: string[] };
export type Resume = {
  links: { label: string; href: string }[];
  education: ResumeEntry[];
  jobs: ResumeJob[];
  projects: ResumeEntry[];
  skills: { group: string; items: string }[];
  certs: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  where: string;
  when: string;
  myRole: string;
  tools: string[];
  visual: "lookalike" | "forecast";
  problem: string;
  approach: string[];
  result: string[];
};

export type Profile = {
  name: string;
  role: string;
  intro: string;
  location: string;
  openTo?: string;
  tools: string[];
  impact: { value: number; suffix?: string; label: string }[];
  email: string;
  links: { linkedin: string; github: string };
  jobs: Job[];
  builds: Build[];
  cases: CaseStudy[];
  projects: Project[];
  skills: { group: string; items: string[] }[];
  award: { title: string; event: string; text: string };
  certs: Cert[];
  education: { school: string; degree: string; years: string }[];
  resume: Resume;
};

export const profile: Profile = {
  name: "Alyssa Alexandra Lee",
  role: "Data analyst working in Python, SQL and machine learning",
  intro:
    "I build models and tools that help pharma brands reach the right doctors across Southeast Asia. Before that, I forecast spot prices and built live trading dashboards in the Visayas electricity market.",
  location: "Makati, Philippines",
  // Shown at the top of the page; delete this line to hide it
  openTo: "Open to data science roles in Makati or remote",
  // Tags under the intro
  tools: ["Python", "SQL", "Machine learning", "PostgreSQL", "Redshift", "Next.js", "Tableau"],
  // Big numbers under the hero (they count up as visitors scroll to them)
  impact: [
    { value: 500, suffix: "K+", label: "doctors scored by the AIDE Lookalike App" },
    { value: 21, label: "therapy areas with weekly lookalike audiences" },
    { value: 7, label: "medical content themes assigned to each HCP every quarter" },
    { value: 5, label: "countries where the app has powered campaigns" },
  ],
  email: "alyssaalexandralee@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/alyssaalexandralee/",
    github: "https://github.com/yssology",
  },
  jobs: [
    {
      when: "Apr 2026 – present",
      role: "Data Analyst",
      org: "Docquity",
      place: "Taguig, Metro Manila, hybrid",
      current: true,
      points: [
        "Built a therapy-area-level HCP lookalike model that finds eligible doctors who behave on Docquity like the doctors who answered each therapy area’s surveys, giving brands a ranked audience refreshed weekly across 21 therapy areas.",
        "Developed a Medical Theme Preference Model that assigns each HCP across five Southeast Asian markets a quarterly preference among seven medical content themes, based on engagement-weighted platform activity.",
        "Built the AIDE Lookalike App, which turns a brand’s HCP survey into a list of lookalike doctors. It scores Docquity’s 500K+ doctor network with a CatBoost model built on Redshift engagement and profile data, and has been used on several campaigns across 5 countries.",
        "Built the Integrated Pillar Scores dashboard, bringing campaign performance across pillars into one view.",
        "Prepare insights for Quarterly Business Reviews, turning campaign data into recommendations for pharma clients.",
        "Handle data requests from Account Managers with clear, client-ready analyses.",
        "Maintain and update a client’s monthly sales reporting template using Python, combining data from multiple e-commerce channels and keeping it accurate and consistent.",
      ],
    },
    {
      when: "Sep 2025 – Apr 2026",
      role: "Energy Data Scientist",
      org: "Primelectric Holdings Inc.",
      place: "Iloilo City, on-site",
      points: [
        "Led development of a WESM price forecasting tool: machine learning models served through a REST API, fed by automated data pipelines for real-time forecasts.",
        "Wrote Python automation scripts to streamline department workflows.",
        "Maintained and improved the team’s analytics dashboards.",
        "Prepared the end-of-day market report.",
      ],
    },
    {
      when: "May 2024 – Sep 2025",
      role: "Energy Sourcing and Trading Specialist",
      org: "MORE Electric and Power Corporation",
      place: "Iloilo City, on-site",
      points: [
        "Built real-time energy trading dashboards for MORE Power and Negros Electric and Power Corporation.",
        "Built MORE’s rates and statistics dashboards and the department’s task tracker app.",
        "Mapped power plants in QGIS, with each plant showing the utilities it serves and its average generation cost.",
        "Managed the day-ahead projection when needed.",
      ],
    },
    {
      when: "Mar 2024 – Apr 2024",
      role: "Artificial Intelligence Intern",
      org: "Suvidha Foundation",
      place: "Remote",
      points: ["Completed a two-month AI internship with a completion certificate."],
    },
    {
      when: "Jun 2022 – Aug 2022",
      role: "Data Analytics Intern",
      org: "Dashlabs.ai (YC W21)",
      place: "Remote",
      points: [
        "Built a Selenium web scraper that collected medical laboratory test data worldwide into five CSV datasets.",
        "Did data wrangling and exploratory data analysis for a PhilHealth project.",
      ],
    },
  ],
  builds: [
    {
      featured: true,
      slug: "hcp-lookalike",
      visual: "lookalike",
      title: "HCP lookalike model and AIDE Lookalike App",
      area: "Healthcare",
      where: "Docquity, 2026",
      text: "A therapy-area-level model that finds doctors who behave on Docquity like those who answered each therapy area’s surveys, giving brands a ranked audience refreshed weekly across 21 therapy areas. The AIDE Lookalike App turns a brand’s HCP survey into a lookalike list, scoring a 500K+ doctor network with a CatBoost model, and has been used on campaigns across 5 countries.",
    },
    {
      visual: "themes",
      title: "Medical Theme Preference Model",
      area: "Healthcare",
      where: "Docquity, 2026",
      text: "Assigns each HCP across five Southeast Asian markets a quarterly preference among seven medical content themes, based on engagement-weighted platform activity, for content targeting.",
    },
    {
      visual: "pillars",
      title: "Integrated Pillar Scores dashboard",
      area: "Healthcare",
      where: "Docquity, 2026",
      text: "Brings campaign performance across pillars into one view.",
    },
    {
      visual: "forecast",
      slug: "wesm-forecasting",
      title: "WESM price forecasting tool",
      area: "Energy",
      where: "Primelectric Holdings, 2025–2026",
      text: "Machine learning models that forecast hourly prices on the Philippine Wholesale Electricity Spot Market, served through a RESTful API and fed by automated pipelines so forecasts refresh in real time and plug into the trading team’s planning.",
    },
    {
      visual: "trading",
      title: "Energy trading, rates and statistics dashboards",
      area: "Energy",
      where: "MORE Power and NEPC, 2024–2025",
      text: "Real-time trading dashboards for two distribution utilities, MORE Power and Negros Electric and Power Corporation, plus MORE’s rates and statistics dashboards.",
    },
    {
      visual: "plantmap",
      title: "Power plant map",
      area: "Energy",
      where: "MORE Power, QGIS",
      text: "An interactive map of independent power producers. Click a plant to see its name, the utilities it serves and its average generation cost.",
    },
    {
      visual: "tracker",
      title: "Task tracker and automation scripts",
      area: "Energy",
      where: "MORE Power and Primelectric",
      text: "A task tracker app for the department and Python scripts that replaced repetitive manual reporting steps.",
    },
  ],
  // Case studies at /work/<slug>. Facts only: add measured results when you have them.
  cases: [
    {
      slug: "hcp-lookalike",
      title: "Finding the right doctors for pharma campaigns",
      summary: "A lookalike model and app that turn a small group of survey respondents into a ranked audience of similar doctors, across 21 therapy areas and 5 countries.",
      where: "Docquity",
      when: "2026",
      myRole: "Data analyst: built the model, the weekly refresh and the AIDE Lookalike App",
      tools: ["Python", "SQL", "Amazon Redshift", "CatBoost"],
      visual: "lookalike",
      problem:
        "Pharma brands run surveys of doctors on Docquity, but a survey only tells them about the doctors who answer it. Brands wanted to reach more doctors like those respondents, without guessing who they are.",
      approach: [
        "Used each therapy area’s survey respondents as the seed: the doctors whose behaviour the model should learn from.",
        "Built features from how doctors engage on Docquity and from their profile data, pulled from Amazon Redshift.",
        "Trained a CatBoost model that scores every eligible doctor in the 500K+ network on how closely they resemble the seed group.",
        "Set up a weekly refresh that ranks lookalike doctors for each of 21 therapy areas.",
        "Packaged it as the AIDE Lookalike App, which turns a brand’s HCP survey into a lookalike list for a campaign.",
      ],
      result: [
        "Brands get a ranked audience of doctors for each therapy area, built from their own survey results.",
        "Audiences stay current with a weekly refresh across 21 therapy areas.",
        "The app has been used on campaigns in 5 countries.",
      ],
    },
    {
      slug: "wesm-forecasting",
      title: "Forecasting electricity spot prices",
      summary: "A price forecasting tool for the Philippine Wholesale Electricity Spot Market, with machine learning models served through an API and fed by automated data pipelines.",
      where: "Primelectric Holdings",
      when: "2025–2026",
      myRole: "Energy data scientist: led development of the tool",
      tools: ["Python", "Machine learning", "REST API", "Data pipelines"],
      visual: "forecast",
      problem:
        "Prices on the Wholesale Electricity Spot Market (WESM) change hour by hour, and the trading team plans around them. It needed price forecasts that stay up to date as the market moves.",
      approach: [
        "Led development of machine learning models that forecast hourly WESM prices.",
        "Built automated pipelines that collect market data and feed it to the models, so forecasts refresh as new data arrives.",
        "Served the forecasts through a REST API, so other tools and dashboards can use them.",
      ],
      result: [
        "Forecasts refresh automatically as new market data arrives.",
        "The trading team and other tools can pull the latest forecasts through the API for their planning.",
      ],
    },
  ],
  projects: [
    { year: "2022–23", title: "Mapuslan", stack: ["Python", "YOLOv5", "Mobile"], text: "Undergraduate thesis: a mobile app that detects waste categories with the YOLOv5 object detection model." },
    { year: "2023", title: "Helmet Detection", stack: ["Python", "Computer vision"], text: "Detects whether a person in a video is wearing a helmet." },
    { year: "2023", title: "Milkfish Fry Counter", stack: ["Python", "Computer vision"], text: "Counts the number of milkfish fry in an image." },
    { year: "2022", title: "Lung cancer prediction", stack: ["Python", "Machine learning"], text: "Compared Naïve Bayes and logistic regression for predicting lung cancer, measured by accuracy, precision, recall, F1 score and confusion matrix." },
    { year: "2022", title: "NESclopedia", stack: ["Dart", "Mobile"], text: "A reference app about nearly extinct species found in the Philippines." },
    { year: "2021", title: "Kontra COVID Essentials", stack: ["HTML", "CSS", "JavaScript"], text: "A web storefront for COVID-19 essentials with products, reviews, about and queries sections." },
    { year: "2020–21", title: "ISB Stock Management", stack: ["Java"], text: "An online inventory system built for Iloilo Shanghai Bazar Inc. to track stock levels." },
    { year: "2019", title: "Pythons and Ladders", stack: ["Python"], text: "A personalised take on the board game Snakes and Ladders." },
  ],
  skills: [
    { group: "Languages and frameworks", items: ["Python", "SQL", "TypeScript", "Next.js", "Flask", "Dart", "Java", "HTML and CSS"] },
    { group: "Data", items: ["PostgreSQL", "Amazon Redshift", "Data pipelines", "Data modeling", "Tableau", "QGIS", "Selenium"] },
    { group: "Machine learning", items: ["Forecasting models", "Computer vision", "YOLOv5", "Statistics", "Claude Code"] },
  ],
  award: {
    title: "1st runner-up",
    event: "Diliman Solutions Challenge 2022",
    text: "A nationwide college competition. Our team placed 2nd of 16 with Mapuslan, an app that lets people sell recyclables to local crafters.",
  },
  certs: [
    { name: "Market Monitoring Indices and Reports Training", issuer: "PEMC", date: "Mar 2026" },
    { name: "Reserve Market Compliance Training", issuer: "PEMC", date: "Feb 2026" },
    { name: "Foundations of AI and Machine Learning", issuer: "Microsoft", date: "Feb 2026" },
    { name: "WCO Certification Fundamentals Training", issuer: "PEMC", date: "Jan 2026" },
    { name: "Introduction to Tableau", issuer: "Tableau Learning Partner", date: "Nov 2025" },
    { name: "Exploratory Data Analysis for Machine Learning", issuer: "IBM", date: "Nov 2025" },
    { name: "WCO Summit 2025", issuer: "PEMC", date: "Oct 2025" },
    { name: "WESM Governance Training", issuer: "PEMC", date: "Sep 2025" },
    { name: "Forecast Accuracy Standards Compliance Training", issuer: "PEMC", date: "Jun 2025" },
    { name: "WCO Certification Fundamentals Training", issuer: "PEMC", date: "Jan 2025" },
  ],
  education: [{ school: "University of the Philippines", degree: "BS Computer Science", years: "2019–2023" }],

  // One-page resume at /resume, in a classic document layout. Shorter than the website text so it fits on one printed page.
  resume: {
    links: [
      { label: "alyssaalexandralee@gmail.com", href: "mailto:alyssaalexandralee@gmail.com" },
      { label: "linkedin.com/in/alyssaalexandralee", href: "https://www.linkedin.com/in/alyssaalexandralee/" },
      { label: "alyssa-lee.vercel.app", href: "https://alyssa-lee.vercel.app" },
    ],
    education: [
      {
        title: "University of the Philippines",
        place: "Philippines",
        sub: "Bachelor of Science in Computer Science",
        when: "2019 - 2023",
        points: ["1st runner-up, Diliman Solutions Challenge 2022, with the thesis app Mapuslan (2nd of 16 teams)."],
      },
    ],
    jobs: [
      {
        role: "Data Analyst",
        org: "Docquity",
        place: "Taguig, PH",
        when: "Apr 2026 - Present",
        about: "Professional network for doctors across Southeast Asia.",
        points: [
          "Built a weekly HCP lookalike model across 21 therapy areas, seeded by survey respondents.",
          "Built the AIDE Lookalike App, scoring 500K+ doctors with CatBoost; used in 5 countries.",
          "Developed a quarterly Medical Theme Preference Model: seven themes across five markets.",
          "Built the Integrated Pillar Scores dashboard, QBR insights and a Python sales report.",
        ],
      },
      {
        role: "Energy Data Scientist",
        org: "Primelectric Holdings Inc.",
        place: "Iloilo City, PH",
        when: "Sep 2025 - Apr 2026",
        about: "Parent company of MORE Power, active in the Visayas electricity market.",
        points: [
          "Led a WESM price forecasting tool: ML models served via REST API and automated pipelines.",
          "Automated workflows in Python, maintained dashboards and prepared the end-of-day report.",
        ],
      },
      {
        role: "Energy Sourcing and Trading Specialist",
        org: "MORE Power",
        place: "Iloilo City, PH",
        when: "May 2024 - Sep 2025",
        about: "Electricity distribution utility serving Iloilo City.",
        points: [
          "Built real-time trading, rates and statistics dashboards for MORE Power and NEPC.",
          "Mapped power producers in QGIS by utilities served and generation cost.",
        ],
      },
      {
        role: "Artificial Intelligence Intern",
        org: "Suvidha Foundation",
        place: "Remote",
        when: "Mar 2024 - Apr 2024",
        about: "Non-profit organization offering remote internships.",
        points: ["Completed a two-month AI internship with a completion certificate."],
      },
      {
        role: "Data Analytics Intern",
        org: "Dashlabs.ai",
        place: "Remote",
        when: "Jun 2022 - Aug 2022",
        about: "Y Combinator (W21) healthtech startup.",
        points: ["Built a Selenium scraper for medical laboratory test data and did EDA for a PhilHealth project."],
      },
    ],
    projects: [
      {
        title: "Mapuslan",
        sub: "Undergraduate thesis | Mobile app",
        when: "2022 - 2023",
        points: ["Built a mobile app that sorts waste into categories with the YOLOv5 object detection model."],
      },
    ],
    skills: [
      { group: "Languages", items: "Python, SQL, TypeScript, Java, Dart, HTML, CSS" },
      { group: "Data", items: "PostgreSQL, Amazon Redshift, data pipelines, data modeling, Selenium" },
      { group: "Machine learning", items: "CatBoost, forecasting, computer vision (YOLOv5), statistics" },
      { group: "Visualization and web", items: "Tableau, QGIS, Next.js, Flask" },
    ],
    certs: [
      "Foundations of AI and Machine Learning, Microsoft (2026)",
      "Exploratory Data Analysis for Machine Learning, IBM (2025)",
      "Introduction to Tableau, Tableau Learning Partner (2025)",
      "PEMC trainings: WESM governance, market monitoring, reserves, forecast accuracy (2025 - 2026)",
    ],
  },
};
