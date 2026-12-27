/* All the content of the website lives in this file. */
window.SITE = {
  v: 1,
  look: "bright",
  name: "Fahimuddin Shaik",
  intro: "Associate Professor of Electronics and Communication Engineering. I work on deep learning for medical imaging and on VLSI physical design, and I build free tools for students and researchers.",
  photo: { src: "", place: "top", shape: "circle", y: 30, zoom: 1 },
  contact: {
    email: "fahimaits@gmail.com",
    github: "https://github.com/fahim6285",
    orcid: "https://orcid.org/0000-0001-6852-7851",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=36634845000",
    scholar: "",
    linkedin: ""
  },
  order: ["about", "apps", "research", "books", "career", "awards"],
  hidden: [],
  text: {
    about: "About",
    about1: "I am an Associate Professor at Annamacharya University, Rajampet, with more than 20 years of teaching and research. I use deep learning and signal processing for healthcare, and I also work on VLSI physical design and IoT-based smart healthcare.",
    about2: "I coordinate R&D for academic research and supervise PhD scholars. I completed post-doctoral research at the Singapore Institute of Technology (2024 to 2025).",
    tools: "I work with Python, MATLAB, Verilog HDL and deep learning frameworks.",
    apps: "Apps and repositories",
    apps1: "Everything here is free, and the apps run in your browser with nothing to install.",
    agents: "AI agents for academic work",
    agents1: "Five open agent skills. Load one into the AI assistant you use, and check its results yourself.",
    more: "Research code, data and other repositories",
    research: "Research and publications",
    impact: "Citations by database",
    split: "What I have published",
    pubs: "Selected journal papers",
    asof: "Figures from my GitHub profile, December 2026.",
    books: "Books and patents",
    booksub: "Books",
    patents: "Published Indian patent applications",
    career: "Experience and IEEE roles",
    posts: "Positions",
    ieee: "IEEE and conference roles",
    guide: "Research guidance",
    awards: "Awards and funded projects",
    ranks: "ScholarGPS world rankings",
    ranks1: "From the 2024 and 2026 editions.",
    award1: "Award",
    funded: "Funded project",
    contact: "Get in touch",
    contact1: "Ideas, feedback and collaboration are welcome."
  },
  apps: [
    { r: "orrery", n: "Orrery", k: "Space and earth", d: "Interactive 3D solar system with nearby stars and a galaxy viewer." },
    { r: "siflostudio", n: "SiFloStudio", k: "Electronics and VLSI", d: "VLSI physical design workbench: synthesis, timing, floorplanning, placement and routing." },
    { r: "pridhvideck", n: "PridhviDeck", k: "Space and earth", d: "3D Earth globe from space to street level, with satellite imagery, roads, rivers and cities." },
    { r: "pixelyze", n: "Pixelyze", k: "Computing and research", d: "Image analytics workbench with preprocessing, plots and Python export. Images stay on your computer." },
    { r: "simfolab", n: "SimFoLab", k: "Computing and research", d: "Numerical computing studio: matrices, plots, ODEs, signals and control." },
    { r: "virtual-circuits-lab", n: "Virtual Circuits Lab", k: "Electronics and VLSI", d: "Electronics laboratory with 62 guided activities and a free bench." },
    { r: "earth-atlas", n: "Earth Atlas", k: "Space and earth", d: "3D globe with borders, rivers, railways, airports and live day and night." },
    { r: "dsp-workbench-pro", n: "DSP Workbench Pro", k: "Electronics and VLSI", d: "Design IIR and FIR filters, explore signals and the Z-plane, export Python, Octave or C." },
    { r: "benchsim", n: "BenchSim", k: "Electronics and VLSI", d: "RC, RLC and op-amp lab bench with oscilloscope, Bode plot and fault finding." },
    { r: "pincraft", n: "PinCraft", k: "Electronics and VLSI", d: "Pinout planner for ESP32, Arduino Uno and STM32 Blue Pill, with a pin rule checker." },
    { r: "anfilab", n: "AnFiLab", k: "Electronics and VLSI", d: "Antenna and RF calculator: VSWR, Smith chart, matching networks and link budget." },
    { r: "conceptmap", n: "ConceptMap", k: "Learning and careers", d: "Electronics formula book with quiz mode, derivations and worked substitutions." },
    { r: "g2-rc-frame-viewer", n: "G+2 RC Frame Viewer", k: "Civil and safety", d: "3D reinforced concrete frame with loads, design checks and reinforcement details." },
    { r: "plot-layout-studio", n: "Plot Layout Studio", k: "Civil and safety", d: "Plan plots and multi-floor buildings: rooms, setbacks, Vastu, structure and estimate." },
    { r: "rail-sentinel", n: "Rail Sentinel", k: "Civil and safety", d: "Railway track safety simulator that detects dismantling and alerts stations." },
    { r: "citegrid", n: "CiteGrid", k: "Computing and research", d: "Compare papers in a literature matrix and export LaTeX, CSV or JSON." },
    { r: "resume-job-match-tailor", n: "Resume Job-Match Tailor", k: "Learning and careers", d: "Check a resume against a job post and download an ATS-friendly Word or PDF file." },
    { r: "github-made-simple", n: "GitHub Made Simple", k: "Learning and careers", d: "A free beginner-to-moderate guide book to Git and GitHub, online and as a PDF." }
  ],
  agents: [
    { r: "vitamorph-studio", n: "VitaMorph Studio", d: "Builds a fact-checked CV, then turns it into a portfolio website." },
    { r: "sciforge-lab", n: "SciForge Lab", d: "Validates datasets, builds tested Python and MATLAB workflows, and makes publication figures." },
    { r: "careerbridge-academic", n: "CareerBridge Academic", d: "Verifies academic openings, checks eligibility and drafts tailored applications." },
    { r: "rankmetric-intelligence", n: "RankMetric Intelligence", d: "Reconciles publication data, audits evidence and maps SDGs for university rankings." },
    { r: "eduadapt-studio", n: "EduAdapt Studio", d: "Turns a syllabus into lesson plans, question banks, exam papers and rubrics." }
  ],
  more: [
    { r: "ai-agents", d: "Start page for all five AI agents" },
    { r: "Diabetic-Retinopathy-Pseudocodes", d: "Diabetic retinopathy detection, step by step" },
    { r: "LUNG-CANCER-DETECTION", d: "Lung cancer detection in MATLAB" },
    { r: "Brain-Tumor-Detection", d: "Brain tumour classification in MATLAB" },
    { r: "Keratoconus-Dataset", d: "Corneal topography dataset for keratoconus" },
    { r: "netflow-ids-dataset-parts", d: "NF-UNSW-NB15-v2 network flow data, in small parts" },
    { r: "database", d: "Medical" },
    { r: "Scopus-", d: "Scopus profile snapshot, May 2025" },
    { r: "fahim6285", d: "My GitHub profile page" }
  ],
  areas: [
    { n: "Medical imaging", d: "OCT, OCTA, CT and retina" },
    { n: "Deep learning", d: "Clinical decision support" },
    { n: "Signal processing", d: "ECG, EEG and time series" },
    { n: "VLSI", d: "Placement and routing" },
    { n: "IoT", d: "Sensor networks and smart healthcare" },
    { n: "Computer vision", d: "Fusion, segmentation and remote sensing" }
  ],
  impact: [
    { n: "Google Scholar", c: 942, d: "h-index 17, i10-index 25" },
    { n: "Scopus", c: 676, d: "h-index 15, 160 documents" },
    { n: "Vidwan (Crossref)", c: 576, d: "h-index 14, 161 publications" },
    { n: "Web of Science", c: 127, d: "h-index 7, 44 publications" }
  ],
  split: [
    { n: "Conference papers", c: 113 },
    { n: "Journal articles", c: 45 },
    { n: "Book chapters", c: 42 },
    { n: "Books", c: 9 }
  ],
  pubs: [
    { t: "Enhanced multi-grade diabetic retinopathy detection and classification via ensembled deep learning model from retinal fundus images", a: "P. Hariobulesu, F. Shaik", j: "Expert Systems with Applications", y: "2025", u: "https://doi.org/10.1016/j.eswa.2025.128116" },
    { t: "Enhancing breast cancer detection through optimized thermal image analysis using PRMS-Net deep learning approach", a: "M. Khan et al.", j: "Journal of Imaging Informatics in Medicine", y: "2025", u: "https://doi.org/10.1007/s10278-025-01465-y" },
    { t: "Enhanced DR screening using DiabDHS-Net: a deep learning approach with FGK clustering and morphological processing", a: "F. Shaik et al.", j: "Engineering, Technology & Applied Science Research", y: "2025", u: "https://doi.org/10.48084/etasr.12496" },
    { t: "Improvised spectral efficiency and channel estimation parameters in visible light vehicular communication by integrating simulation of urban mobility data", a: "A. H. Wheeb et al.", j: "IEEE Access", y: "2025", u: "https://doi.org/10.1109/access.2025.3558697" },
    { t: "An integrated method for detecting lung cancer via CT scanning via optimization, deep learning, and IoT data transmission", a: "S. Karimullah et al.", j: "Frontiers in Oncology", y: "2024", u: "https://doi.org/10.3389/fonc.2024.1435041" },
    { t: "Detection of cardio vascular abnormalities using gradient descent optimization and CNN", a: "N. Singh et al.", j: "Health and Technology", y: "2024", u: "https://doi.org/10.1007/s12553-023-00807-6" },
    { t: "Detection of lung cancer in CT scans using grey wolf optimization algorithm and recurrent neural network", a: "V. K. Gunjan et al.", j: "Health and Technology", y: "2022", u: "https://doi.org/10.1007/s12553-022-00700-8" },
    { t: "Perimeter degree technique for the reduction of routing congestion during placement in physical design of VLSI circuits", a: "K. Lakshmanna et al.", j: "Complexity", y: "2022", u: "https://doi.org/10.1155/2022/8658770" },
    { t: "An improved harmony search approach for block placement for VLSI design automation", a: "S. Karimullah et al.", j: "Wireless Communications and Mobile Computing", y: "2022", u: "https://doi.org/10.1155/2022/3016709" },
    { t: "Hybrid model for analysis of abnormalities in diabetic cardiomyopathy and diabetic retinopathy related images", a: "F. Shaik, A. K. Sharma, S. M. Ahmed", j: "SpringerPlus", y: "2016", u: "https://doi.org/10.1186/s40064-016-2152-2" }
  ],
  books: [
    { t: "Innovative Paradigms in Oncology", p: "Wiley-Scrivener", y: "2026", u: "https://www.wiley.com/en-us/shop/general-introductory-computer-science/innovative-paradigms-in-oncology-p-9781394389780" },
    { t: "Integration of Internet of Things and Machine Learning", p: "CRC Press, Taylor & Francis", y: "2026", u: "https://doi.org/10.1201/9781003634768" },
    { t: "An Advanced Computing Approach for Wireless Communication Systems – RIS", p: "Taneesha Publishers", y: "2023", u: "" },
    { t: "Textbook of Deep Learning", p: "AGAR Publications", y: "2022", u: "" },
    { t: "Image Processing: Algorithms and Applications", p: "Orange Books Publication", y: "2020", u: "" },
    { t: "Computational Methods in Molecular Imaging Technologies", p: "Springer", y: "2017", u: "https://doi.org/10.1007/978-981-10-4636-0" },
    { t: "Computer Vision Techniques in Medical Imaging", p: "Educreation Publishing", y: "2017", u: "" },
    { t: "Signal and Image Processing in Medical Applications", p: "Springer", y: "2016", u: "https://doi.org/10.1007/978-981-10-0690-6" },
    { t: "Image Processing in Diabetic Related Causes", p: "Springer", y: "2015", u: "https://doi.org/10.1007/978-981-287-624-9" },
    { t: "Retinal Vessel Classification via Image Processing", p: "VSRD Academic Publishing", y: "2015", u: "" },
    { t: "Medical Imaging in Diabetes, Vol. 1: A Technical Approach", p: "Cinnamonteal Publishing", y: "2011", u: "" }
  ],
  patents: [
    { t: "Computer-implemented system for analyzing human brain images using functional imaging data", p: "202041011316", y: "2020" },
    { t: "System and computer implemented methods for analyzing features of digital medical images", p: "201941049665", y: "2019" },
    { t: "System and computer implemented methods for analyzing features to generate sleep disorder insights", p: "201941045922", y: "2019" },
    { t: "Computer implemented method and system for processing qualitative imaging to detect and forecast abnormalities", p: "201941033884", y: "2019" },
    { t: "Computer-implemented system for optimizing placement and routing in VLSI circuit design", p: "201941021599", y: "2019" },
    { t: "Computer automated method for detection of brain tumor", p: "201941008330", y: "2019" },
    { t: "Method for study and detection of tuberculosis", p: "201811041035", y: "2018" },
    { t: "Design and development of a CAD system using IR thermograph images to detect diabetic foot ulcers", p: "201841036621", y: "2018" },
    { t: "Method for medical image analysis", p: "201841004767", y: "2018" }
  ],
  career: [
    { y: "2025 to now", t: "Coordinator, R&D (Academic Research)", p: "Annamacharya University" },
    { y: "2024 to now", t: "Coordinator, AISHE", p: "Annamacharya University" },
    { y: "2024 to 2025", t: "Post-doctoral researcher", p: "Singapore Institute of Technology" },
    { y: "2014 to now", t: "Associate Professor, ECE", p: "Annamacharya University, Rajampet (formerly AITS)" },
    { y: "2008 to 2014", t: "Assistant Professor, ECE", p: "Annamacharya Institute of Technology & Sciences, Rajampet" }
  ],
  ieee: [
    { y: "2025 to now", t: "IEEE Senior Member" },
    { y: "2025, 2026", t: "Integrity Committee Member, IEEE" },
    { y: "2025", t: "Program Chair, IEEE ICCCMLA 2025" },
    { y: "2023", t: "Vice-Chair, SAC, IEEE Anantapur Subsection" },
    { y: "2019", t: "Vice-Chair, Young Professionals, IEEE Hyderabad Section" },
    { y: "2017 to now", t: "Coordinator, IEEE Student Branch" },
    { y: "2017 to 2018", t: "Treasurer, Young Professionals, IEEE Hyderabad Section" }
  ],
  guide: [
    { c: "5", n: "PhD scholars under supervision" },
    { c: "20", n: "M.Tech dissertations guided" },
    { c: "38", n: "B.Tech projects guided" }
  ],
  ranks: [
    { c: "No. 1", n: "Diabetic myonecrosis", d: "Worldwide" },
    { c: "Top 0.16%", n: "Machine learning", d: "Rank 752 of 463,886" },
    { c: "Top 0.61%", n: "Diabetes", d: "Rank 5,125 of 836,162" },
    { c: "Top 1.05%", n: "Digital image processing", d: "" },
    { c: "Top 1.81%", n: "Diabetic retinopathy", d: "Rank 720 of 39,778" },
    { c: "Top 2.08%", n: "Overall field productivity", d: "" }
  ],
  awards: [
    { y: "2023", t: "Research Excellence Award", p: "AGAR, Tamil Nadu" }
  ],
  funded: [
    { t: "Feature extraction from medical images related to tuberculosis bacilli and study of ADR on quality of TB patient life undergoing short course observed treatment", p: "DST-SERB Early Career Research Award, Government of India. Co-Principal Investigator. Grant ECR/2016/000426, ₹34.6 lakh, sanctioned August 2016." }
  ]
};
