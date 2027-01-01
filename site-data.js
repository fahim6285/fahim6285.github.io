/* All the content of the website lives in this file. */
window.SITE = {
  v: 1,
  look: "bright",
  name: "Fahimuddin Shaik",
  intro: "Associate Professor of Electronics and Communication Engineering. I work on deep learning for medical imaging and on VLSI physical design, and I build free tools for students and researchers.",
  photo: { src: "img/fahim.jpg", place: "top", shape: "circle", y: 30, zoom: 1 },
  contact: {
    email: "fahimaits@gmail.com",
    github: "https://github.com/fahim6285",
    orcid: "https://orcid.org/0000-0001-6852-7851",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=36634845000",
    scholar: "",
    linkedin: ""
  },
  order: ["about", "apps", "research", "books", "career", "service", "gallery", "awards"],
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
    asof: "Figures from each profile page, accessed 2 January 2027.",
    cards: "Profile pages",
    books: "Books and patents",
    booksub: "Books",
    patents: "Published Indian patent applications",
    career: "Experience and IEEE roles",
    posts: "Positions",
    ieee: "IEEE and conference roles",
    guide: "Research guidance",
    service: "Reviewing, session chairing and talks",
    gallery: "Gallery",
    reviewsub: "Journals I have reviewed for",
    chairsub: "Session chair",
    talksub: "Invited talks",
    rolesub: "Other conference and jury roles",
    awards: "Rankings, awards and funded projects",
    ranks: "ScholarGPS world rankings",
    ranks1: "From the 2024 and 2026 editions.",
    global: "Global publication rank",
    global1: "From scientometrics.org, comparing researchers of the same career length. D1 is the best of ten groups.",
    global2: "OpenAlex data, accessed 2 January 2027. Method: Győrffy B. et al., Scientometrics, 2026, doi:10.1007/s11192-026-05608-y.",
    award1: "Award",
    funded: "Funded project",
    contact: "Get in touch",
    contact1: "Ideas, feedback and collaboration are welcome."
  },
  apps: [
    { r: "orrery", n: "Orrery", k: "Visual apps", d: "Interactive 3D solar system with nearby stars and a galaxy viewer." },
    { r: "human-atlas", n: "Human Atlas", k: "Visual apps", d: "Interactive 3D human anatomy atlas with twelve body systems, notes on each part and a quiz." },
    { r: "siflostudio", n: "SiFloStudio", k: "Technical apps", d: "VLSI physical design workbench: synthesis, timing, floorplanning, placement and routing." },
    { r: "pridhvideck", n: "PridhviDeck", k: "Visual apps", d: "3D Earth globe from space to street level, with satellite imagery, roads, rivers and cities." },
    { r: "pixelyze", n: "Pixelyze", k: "Technical apps", d: "Image analytics workbench with preprocessing, plots and Python export. Images stay on your computer." },
    { r: "simfolab", n: "SimFoLab", k: "Technical apps", d: "Numerical computing studio: matrices, plots, ODEs, signals and control." },
    { r: "virtual-circuits-lab", n: "Virtual Circuits Lab", k: "Technical apps", d: "Electronics laboratory with 62 guided activities and a free bench." },
    { r: "earth-atlas", n: "Earth Atlas", k: "Visual apps", d: "3D globe with borders, rivers, railways, airports and live day and night." },
    { r: "dsp-workbench-pro", n: "DSP Workbench Pro", k: "Technical apps", d: "Design IIR and FIR filters, explore signals and the Z-plane, export Python, Octave or C." },
    { r: "benchsim", n: "BenchSim", k: "Technical apps", d: "RC, RLC and op-amp lab bench with oscilloscope, Bode plot and fault finding." },
    { r: "pincraft", n: "PinCraft", k: "Technical apps", d: "Pinout planner for ESP32, Arduino Uno and STM32 Blue Pill, with a pin rule checker." },
    { r: "anfilab", n: "AnFiLab", k: "Technical apps", d: "Antenna and RF calculator: VSWR, Smith chart, matching networks and link budget." },
    { r: "conceptmap", n: "ConceptMap", k: "Technical apps", d: "Electronics formula book with quiz mode, derivations and worked substitutions." },
    { r: "g2-rc-frame-viewer", n: "G+2 RC Frame Viewer", k: "Technical apps", d: "3D reinforced concrete frame with loads, design checks and reinforcement details." },
    { r: "plot-layout-studio", n: "Plot Layout Studio", k: "Technical apps", d: "Plan plots and multi-floor buildings: rooms, setbacks, Vastu, structure and estimate." },
    { r: "rail-sentinel", n: "Rail Sentinel", k: "Technical apps", d: "Railway track safety simulator that detects dismantling and alerts stations." },
    { r: "citegrid", n: "CiteGrid", k: "Research and career helpers", d: "Compare papers in a literature matrix and export LaTeX, CSV or JSON." },
    { r: "resume-job-match-tailor", n: "Resume Job-Match Tailor", k: "Research and career helpers", d: "Check a resume against a job post and download an ATS-friendly Word or PDF file." },
    { r: "ferry-run", n: "Ferry Run", k: "Games", d: "A free pixel-art platformer: four isles, sixteen stages and a warden at the end of each. Keyboard and touch controls." },
    { r: "wobble-isles", n: "Wobble Isles", k: "Games", d: "A free 3D block-world adventure for children, with no chat, no ads and nothing to buy." },
    { r: "github-made-simple", n: "GitHub Made Simple", k: "Learning guides", d: "A free beginner-to-moderate guide book to Git and GitHub, online and as a PDF." }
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
    { n: "Google Scholar", c: 947, d: "h-index 17, i10-index 25. Since 2022: 744 citations, h-index 15, i10-index 20", u: "https://scholar.google.co.in/citations?user=B4I1BEEAAAAJ" },
    { n: "OpenAlex", c: 775, d: "h-index 16, i10-index 22, 174 works", u: "https://openalex.org/A5070476085" },
    { n: "Scopus", c: 679, d: "h-index 15, 160 documents, cited by 532 documents, 317 co-authors", u: "https://www.scopus.com/authid/detail.uri?authorId=36634845000" },
    { n: "Vidwan (Crossref)", c: 577, d: "h-index 14, 161 publications: 23 articles, 16 books, 38 chapters, 84 proceedings", u: "https://vidwan.inflibnet.ac.in/profile/156068" },
    { n: "Web of Science", c: 127, d: "h-index 7, 44 documents, 22 in the Core Collection, 122 citing articles, 7 verified peer reviews", u: "https://www.webofscience.com/wos/author/record/E-1058-2016" }
  ],
  profiles: [
    { src: "img/profiles/google-scholar.jpg", c: "Google Scholar" },
    { src: "img/profiles/openalex.jpg", c: "OpenAlex" },
    { src: "img/profiles/scopus.jpg", c: "Scopus" },
    { src: "img/profiles/vidwan-profile.jpg", c: "Vidwan" },
    { src: "img/profiles/web-of-science.jpg", c: "Web of Science" }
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
    { t: "Innovative Paradigms in Oncology", a: "Edited by Mudassir Khan, Shaik Karimullah, Fahimuddin Shaik, Surajit Mondal and Paulami Ghosh", p: "Wiley-Scrivener", y: "2026", i: "978-1-394-38978-0", u: "https://www.wiley.com/en-us/shop/general-introductory-computer-science/innovative-paradigms-in-oncology-p-9781394389780", img: "img/books/innovative-paradigms-oncology.jpg" },
    { t: "Integration of Internet of Things and Machine Learning", a: "Edited by Mudassir Khan, Fahimuddin Shaik, Shaik Karimullah and Suman Lata Tripathi", p: "CRC Press, Taylor & Francis", y: "2026", i: "978-1-003-63476-8", u: "https://doi.org/10.1201/9781003634768", img: "img/books/iot-machine-learning.jpg" },
    { t: "An Advanced Computing Approach for Wireless Communication Systems – RIS", a: "Fahimuddin Shaik, D. Vishnuvardhan, Shaik Karimullah, Nagari Naveen Kumar", p: "Taneesha Publishers", y: "2023", i: "978-81-19580-48-4", u: "", img: "img/books/wireless-communication-ris.jpg" },
    { t: "Textbook of Deep Learning", a: "Dhiren Pandit, M. Praneesh, Sujatha Gaddam, Fahimuddin Shaik, Tejashree Tejpal Moharekar, A. Clementking, S. Rani", p: "AGAR Publications", y: "2022", i: "978-93-91387-59-4", u: "", img: "img/books/textbook-deep-learning.jpg" },
    { t: "Image Processing: Algorithms and Applications", a: "Fahimuddin Shaik, Shaik Bajidvali, K. Suresh Babu, K. Riyazuddin", p: "Orange Books Publication", y: "2020", i: "978-81-945405-7-1", u: "", img: "img/books/image-processing-algorithms.jpg" },
    { t: "Evaluating OFDM with LTE", a: "K. Riyazuddin, B. Abdul Rahim, Fahimuddin Shaik", p: "VSRD Academic Publishing", y: "2017", i: "978-93-86258-84-7", u: "", img: "img/books/ofdm-lte.jpg" },
    { t: "Image Processing Simplified", a: "C. Venkatesh, Polaiah Bojja, Fahimuddin Shaik", p: "VSRD Academic Publishing", y: "2017", i: "978-93-86258-76-2", u: "", img: "img/books/image-processing-simplified.jpg" },
    { t: "Computational Methods in Molecular Imaging Technologies", a: "Vinit Kumar Gunjan, Fahimuddin Shaik, C. Venkatesh, M. Amarnath", p: "Springer", y: "2017", i: "978-981-10-4635-3", u: "https://doi.org/10.1007/978-981-10-4636-0", img: "img/books/molecular-imaging.jpg" },
    { t: "Computer Vision Techniques in Medical Imaging", a: "", p: "Educreation Publishing", y: "2017", i: "978-1-5457-0834-7", u: "", img: "" },
    { t: "Signal and Image Processing in Medical Applications", a: "Amit Kumar, Fahimuddin Shaik, B. Abdul Rahim, D. Sravan Kumar", p: "Springer", y: "2016", i: "978-981-10-0689-0", u: "https://doi.org/10.1007/978-981-10-0690-6", img: "img/books/signal-image-medical.jpg" },
    { t: "Image Processing in Diabetic Related Causes", a: "Amit Kumar, Fahimuddin Shaik", p: "Springer", y: "2015", i: "978-981-287-623-2", u: "https://doi.org/10.1007/978-981-287-624-9", img: "img/books/diabetic-related-causes.jpg" },
    { t: "Retinal Vessel Classification via Image Processing", a: "", p: "VSRD Academic Publishing", y: "2015", i: "978-81-931580-1-2", u: "", img: "" },
    { t: "Medical Imaging in Diabetes, Vol. 1: A Technical Approach", a: "", p: "Cinnamonteal Publishing", y: "2011", i: "978-93-81542-24-8", u: "", img: "" }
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
  reviews: [
    { y: "2026", t: "Scientific Reports", p: "Springer Nature" },
    { y: "2025", t: "IEEE Transactions on Computers", p: "IEEE" },
    { y: "2025", t: "Chinese Journal of Electronics", p: "Peer review completed" },
    { y: "2025", t: "Cancer Investigation", p: "Taylor & Francis" },
    { y: "2025", t: "Signal, Image and Video Processing", p: "Springer" },
    { y: "2025", t: "Discover Oncology", p: "Springer Nature" },
    { y: "2025", t: "International Journal of Services, Economics and Management", p: "Inderscience, two manuscripts" },
    { y: "2024", t: "The Journal of Supercomputing", p: "Springer, reviewer certificate" },
    { y: "2022", t: "Symmetry", p: "MDPI" },
    { y: "2022", t: "Computers, Materials & Continua (CMC)", p: "Tech Science Press" },
    { y: "2019", t: "Australian Journal of Electrical and Electronics Engineering", p: "Taylor & Francis" },
    { y: "2019", t: "Recent Patents on Computer Science", p: "Bentham Science" },
    { y: "2019", t: "ICICCT 2019 (conference reviewer)", p: "BVRIT Hyderabad College of Engineering for Women" },
    { y: "2012", t: "Conference reviewer", p: "IEEE IECBES, ICCNDT, ITS World Congress, IEEE ICCSII, IEEE ISBEIA, IEEE ISIEA, IEEE ICEOE, IEEE-IET CSNDSP, DEIS" },
    { y: "Earlier", t: "Other journals", p: "Journal of Applied Science and Engineering; International Journal of Diabetes Research; Journal of Wireless Networking and Communications; International Journal of Computer Science Issues; International Journal of Software Engineering and Knowledge Engineering" }
  ],
  chairs: [
    { y: "2025", t: "ICMISC 2025, CMR Institute of Technology, Hyderabad", p: "Session on Bio-Medical Imaging Technologies, 28 to 29 March" },
    { y: "2024", t: "IEEE Consumer Life Tech Conference, CMR Institute of Technology, Hyderabad", p: "Session on AI Enabled Smart Electronics, 11 to 13 December" },
    { y: "2024", t: "ICCIC 2024, Vasavi College of Engineering, Hyderabad", p: "Session on Medical Imaging using AI and ML, 29 to 30 November" },
    { y: "2021", t: "ICCCMLA 2021, Goa (Springer)", p: "Special session chair and Program Chair, 21 to 22 August" },
    { y: "2021", t: "3rd International Conference on Data Science, Machine Learning and Applications (ICDSMLA)", p: "Technical session chair, December" },
    { y: "2012", t: "ICETT-2012, Kollam, Kerala", p: "Session chair, 20 to 21 February" },
    { y: "2010", t: "ICMET 2010, Singapore", p: "Session chair, 10 to 12 September" }
  ],
  talks: [
    { y: "2017", t: "Medical Imaging applications using MATLAB", p: "Invited lecture, IEEE ICRTEECT 2017" },
    { y: "2024", t: "Mobile and Cellular Communication", p: "Guest lecture, Sri Mittapalli College of Engineering, Guntur, 14 December, for III B.Tech ECE" },
    { y: "2013", t: "MATLAB Programming", p: "Lecture and demo, SIETK Puttur, February" },
    { y: "2011", t: "Medical Imaging in Diabetes Mellitus", p: "Seminar, AICTE workshop on Pattern Recognition for Medicine, K.S. Rangasamy College of Technology, Tiruchengode" },
    { y: "2009", t: "Probability Theory and Stochastic Processes", p: "Five-day guest lecture, CBIT Proddatur, October" }
  ],
  roles: [
    { y: "2021", t: "Publication Chair", p: "National Conference on Sustainable Electronics and Applications (NC'SEA-21), August" },
    { y: "2019", t: "Technical Committee Member", p: "ICCCMLA 2019, Goa, and ICDSMLA 2019, Hyderabad" },
    { y: "2022", t: "Publication Chair", p: "Springer international conference on Recent Trends in Machine Learning, IoT, Smart Cities and Applications" },
    { y: "2020", t: "Technical Programme Committee Member", p: "ICDSMLA, Hyderabad (Springer)" },
    { y: "2020", t: "Jury Member", p: "SCERT Andhra Pradesh and Department of Science and Technology" },
    { y: "2019", t: "Jury Member", p: "District-level science fair, Government of Andhra Pradesh" },
    { y: "2017", t: "Publication Chair", p: "IEEE ICRTEECT, Recent Trends in Electrical, Electronics and Computing Technologies" },
    { y: "2013", t: "Organizing Committee Member", p: "15th IEEE International Conference on Advanced Computing Technologies (ICACT-2013)" },
    { y: "2012", t: "Technical Programme Committee Chair", p: "International Conference on Information Technology, System and Management (ICITSM 2012), Dubai" },
    { y: "2012", t: "Advisory Board Member and Publicity Chair", p: "ICETT-2012, Kollam, Kerala" },
    { y: "2011", t: "Technical Committee Member", p: "IEEE sponsored ICMET 2011, Dalian, China" },
    { y: "2011", t: "Scientific Committee Member", p: "III Workshop on Technology for Healthcare and Healthy Lifestyle (WTHS11), Valencia, Spain" },
    { y: "2011", t: "Advisory Board Member", p: "American Academic and Scholarly Research Center, New York" }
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
  global: [
    { c: "D4", n: "Health Sciences", d: "Better than 68% of researchers" },
    { c: "64%", n: "All fields", d: "Better than this share of researchers" },
    { c: "60%", n: "Computer vision and pattern recognition", d: "Better than this share of researchers" }
  ],
  gallery: [
    { src: "img/aishe-workshop.jpg", c: "AISHE state-level workshop for university nodal officers, Vijayawada, 26 October 2026" },
    { src: "img/fahim.jpg", c: "Portrait" }
  ],
  awards: [
    { y: "2023", t: "Research Excellence Award", p: "AGAR, Tamil Nadu" }
  ],
  funded: [
    { t: "Feature extraction from medical images related to tuberculosis bacilli and study of ADR on quality of TB patient life undergoing short course observed treatment", p: "DST-SERB Early Career Research Award, Government of India. Co-Principal Investigator. File no. ECR/2016/000426, ₹34,62,480, sanctioned 30 August 2016, 3 years, completed.", img: "img/projects/dst-serb-ecra.jpg" }
  ]
};
