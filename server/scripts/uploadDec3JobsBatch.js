const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const Job = require('../models/Job');

const DEC3_NEW_JOBS = [
  // ========================
  // 01 / GOVERNMENT (5 NEW)
  // ========================
  {
    title: "CSIR Recruitment 2026 — MTS, Driver, JHT, Security Assistant & Officer (Advt. R&A/02/2026)",
    department: "Council of Scientific & Industrial Research (CSIR Headquarters, New Delhi)",
    category: "govt",
    sector: "SCIENCE & MEDICAL RESEARCH",
    state: "Delhi",
    states: ["Delhi", "All India"],
    qualification: "10th Pass / Driving Licence / Master's Degree (Post-Specific)",
    qualifications: ["10th Pass", "LMV & HMV Licence", "Master's Degree", "Graduate"],
    salary: "₹18,000 - ₹1,42,400 / month (7th CPC Pay Levels 1 to 7 across posts)",
    vacancies: 29,
    lastDate: "2026-12-21",
    dayNumber: 1,
    ageLimit: "18 - 35 Years (Max age 25 to 35 depending on post; relaxations as per GoI rules)",
    selectionProcess: "Competitive Written / OMR or CBT Examination -> Trade / Driving Skill Test (for Driver) / Translation Test (for JHT) / Physical & Security Assessment -> Document Verification.",
    eligibility: "MTS: 10th Pass. Driver: 10th Pass + valid LMV/HMV Driving Licence & experience. Junior Hindi Translator (JHT): Master's in Hindi/English + Translation Diploma/Experience. Security Assistant / Officer: Graduate / Ex-Servicemen (JCO or equivalent) with relevant security experience.",
    applyUrl: "https://recruitment.csir.res.in/",
    notificationUrl: "https://www.csir.res.in/",
    isNewJob: true,
    tags: ["CSIR", "MTS", "Driver", "JHT", "Security Officer", "Central Govt", "Delhi Jobs"],
    description: `## CSIR Headquarters Recruitment 2026 (Advt. No. R&A/02/2026 — 29 Vacancies)

The Council of Scientific & Industrial Research (CSIR), New Delhi invites online applications for 29 regular central government positions across Multi-Tasking Staff (MTS), Staff Car Driver, Junior Hindi Translator (JHT), Security Assistant, and Security Officer cadres.

### 📌 Key Recruitment Details
- **Advertisement Number:** R&A/02/2026
- **Total Posts:** 29 Vacancies
- **Application Deadline:** 21 December 2026 (up to 5:00 PM)
- **Pay Scale Range:** ₹18,000 to ₹1,42,400 per month (7th Pay Commission Allowances, DA, HRA, CGHS Medical, and NPS)

### 📋 Post-Wise Eligibility Snapshot
1. **Multi-Tasking Staff (MTS):** Matriculation (10th Class) pass from recognized Board.
2. **Driver:** 10th Pass with valid LMV & HMV driving licence and practical driving experience.
3. **Junior Hindi Translator (JHT):** Master's degree in Hindi with English (or vice-versa) + recognized Diploma/Certificate in Translation.
4. **Security Assistant & Security Officer:** Ex-Servicemen (JCO/NCO) or relevant degree holders with institutional security experience.

### 💡 Exam & Interview / Skill Test Preparation
- **MTS:** General Awareness, Reasoning, Quantitative Aptitude, and Basic English/Hindi comprehension.
- **Driver Skill Test:** Reverse parking, road signal compliance, basic engine/brake diagnostics, and defensive driving.
- **JHT & Security Interview:** Official Language Act translation accuracy, laboratory premises security protocols, visitor access verification, and emergency evacuation procedures.`
  },
  {
    title: "Punjab & Sind Bank Specialist Officers Recruitment 2026 (171 Posts)",
    department: "Punjab & Sind Bank (A Government of India Undertaking)",
    category: "govt",
    sector: "BANKING",
    state: "All India",
    states: ["All India", "Delhi", "Punjab", "Maharashtra", "Gujarat"],
    qualification: "Relevant Professional Degree / B.Tech / CA / CS / MBA / PG + Experience",
    qualifications: ["B.E. / B.Tech", "CA / CS", "MBA / PGDM", "LLB / Law", "M.Sc Agriculture"],
    salary: "₹64,820 - ₹1,20,940 / month (MMGS-II, MMGS-III & SMGS-IV Scales + Bank Perks)",
    vacancies: 171,
    lastDate: "2026-12-15",
    dayNumber: 2,
    ageLimit: "25 - 40 Years (Post-specific upper age limit; SC/ST +5 yrs, OBC +3 yrs)",
    selectionProcess: "Shortlisting / Online Written Examination (if applicable) -> Personal Interview (100 Marks) -> Final Merit & Document Verification.",
    eligibility: "Domain-specific professional degree (B.E./B.Tech in IT/CS/Cyber Security, CA, CS, MBA Finance/Agri, Law) with relevant post-qualification banking/corporate experience as specified per scale (MMGS-II, III, and SMGS-IV).",
    applyUrl: "https://ibpsreg.ibps.in/psbltoct26/",
    notificationUrl: "https://punjabandsind.bank.in/",
    isNewJob: true,
    tags: ["Punjab and Sind Bank", "Specialist Officer", "SO", "Banking Jobs", "IT Officer", "CA", "All India"],
    description: `## Punjab & Sind Bank Specialist Officers Lateral Recruitment 2026 (171 Posts)

Punjab & Sind Bank (Public Sector Bank) has opened online applications starting 1 December 2026 for 171 Specialist Officer positions across Middle and Senior Management Grades (MMGS-II, MMGS-III, and SMGS-IV).

### 📌 Functional Domains Covered
- Information Technology (IT), Cyber Security, Artificial Intelligence & Data Privacy
- Credit, Treasury, Forex & Risk Management
- Chartered Accountants (CA), Company Secretary (CS), Agriculture & Law Officers

### 💰 Compensation & Application Fees
- **Basic Pay Range:** ₹64,820 – ₹1,20,940 across Officer Scales + DA, HRA / Leased Accommodation, CCA, Medical & LFC.
- **Application Fee:** ₹850 + taxes (General/EWS/OBC); ₹100 + taxes (SC/ST/PwBD).
- **Last Date:** 15 December 2026.

### 💡 Expected Interview Questions & Preparation Topics
- **Credit & Risk:** NPA classification norms (SMA-0, SMA-1, SMA-2), Basel-III Capital Adequacy Ratio, Debt Service Coverage Ratio (DSCR), and RBI provisioning guidelines.
- **IT & Cyber Security:** RBI Cyber Security Framework for Banks, Zero-Trust Architecture, API banking security, and ISO 27001 compliance.
- **Treasury & Forex:** Repo/Reverse Repo rate impacts, currency hedging instruments, and FEMA compliance.`
  },
  {
    title: "NABARD Specialists on Contract Recruitment 2026–27 (24 Posts)",
    department: "National Bank for Agriculture and Rural Development (NABARD)",
    category: "govt",
    sector: "BANKING",
    state: "All India",
    states: ["All India", "Maharashtra", "Delhi", "Gujarat", "Karnataka", "Uttar Pradesh"],
    qualification: "Graduate Degree in Agriculture (Min 55%) / PG in Agri-Business or Rural Development",
    qualifications: ["B.Sc Agriculture", "M.Sc Agriculture", "MBA Agri-Business", "Rural Development"],
    salary: "₹75,000 - ₹1,50,000 / month (Consolidated Monthly Remuneration)",
    vacancies: 24,
    lastDate: "2026-12-07",
    dayNumber: 3,
    ageLimit: "24 - 45 Years (as on 01 October 2026; relaxations per GoI norms)",
    selectionProcess: "Junior Project Associate: Direct Personal Interview (100 Marks). Senior Project Associate: Technical Assessment (20 Marks) + Personal Interview (80 Marks).",
    eligibility: "Graduate degree in Agriculture with minimum 55% aggregate marks (Postgraduate degree/diploma in Agriculture, Agri-business, Rural Development, or Management desirable). Relevant domain experience as per grade.",
    applyUrl: "https://ibpsreg.ibps.in/nabardoct26/",
    notificationUrl: "https://www.nabard.org/",
    isNewJob: true,
    tags: ["NABARD", "Agriculture Jobs", "Project Associate", "Banking", "All India", "Contract"],
    description: `## NABARD Specialists on Contract Recruitment 2026–27 (Advt. No. 05/2026-27-FSDD)

National Bank for Agriculture and Rural Development (NABARD) invites online applications for 24 Specialist Project Associate positions on contract (initially 2 years, extendable up to 5 years) across 21 Regional Offices and Mumbai Head Office.

### 📌 Vacancy & Pay Breakdown
- **Junior Project Associate (21 Posts — State Regional Offices):** ₹75,000 to ₹1,00,000 per month.
- **Senior Project Associate (3 Posts — Mumbai Head Office):** ₹1,25,000 to ₹1,50,000 per month.
- **Last Date to Apply:** 07 December 2026.

### 🎯 Selection Process
- **Junior Project Associate:** 100-Mark Personal Interview.
- **Senior Project Associate:** Technical Assessment (20 Marks) + Personal Interview (80 Marks).

### 💡 Interview Preparation Focus
- **FPOs & Rural Credit:** Role of Farmer Producer Organizations (FPOs), NABARD Rural Infrastructure Development Fund (RIDF), and Self-Help Group (SHG) bank linkage programs.
- **Agri-Value Chain & Climate Finance:** Sustainable watershed development, micro-irrigation financing, agri-warehouse receipt financing, and crop insurance frameworks.`
  },
  {
    title: "UPSC NDA & NA (I) Examination 2027 (394 Defence Training Seats)",
    department: "Union Public Service Commission (UPSC) / Ministry of Defence",
    category: "govt",
    sector: "DEFENCE & ARMED FORCES",
    state: "All India",
    states: ["All India", "Maharashtra", "Kerala"],
    qualification: "12th Pass (Physics & Maths mandatory for Air Force, Navy & Naval Academy)",
    qualifications: ["12th Pass", "12th PCM"],
    salary: "₹56,100 / month Training Stipend (Pay Level 10 Commissioned Lieutenant Pay upon Commissioning)",
    vacancies: 394,
    lastDate: "2026-12-22",
    dayNumber: 4,
    ageLimit: "Born between 01 July 2008 and 01 July 2011 (Unmarried Male & Female Candidates)",
    selectionProcess: "UPSC Written Examination (900 Marks: Maths 300 + GAT 600) -> 5-Day SSB Psychological & Officer Intelligence Interview (900 Marks) -> Medical Examination -> All India Merit List.",
    eligibility: "Army Wing: Passed Class 12th from a recognized Board. Air Force, Navy & 10+2 Cadet Entry Naval Academy: Passed Class 12th with Physics, Chemistry, and Mathematics. Unmarried male and female candidates born between 01/07/2008 and 01/07/2011.",
    applyUrl: "https://upsconline.nic.in/",
    notificationUrl: "https://www.upsc.gov.in/",
    isNewJob: true,
    tags: ["UPSC", "NDA", "NA", "Defence", "12th Pass", "Indian Army", "Navy", "Air Force"],
    description: `## UPSC National Defence Academy & Naval Academy Examination (I), 2027

Union Public Service Commission (UPSC) invites online applications for admission to the Army, Navy, and Air Force wings of the NDA (159th Course) and 10+2 Cadet Entry Scheme of the Indian Naval Academy (121st INAC).

### 📌 Vacancy Breakdown (Total: 394 Seats — 370 Men, 24 Women)
- **NDA — Army Wing:** 208 Seats (198 Men, 10 Women)
- **NDA — Navy Wing:** 42 Seats (37 Men, 5 Women)
- **NDA — Air Force (Flying + Ground Duties):** 120 Seats (114 Men, 6 Women)
- **Indian Naval Academy (10+2 Cadet Entry):** 24 Seats (21 Men, 3 Women)

### 📝 Written Exam Pattern (11 April 2027 — 900 Marks)
- **Paper 1 — Mathematics (300 Marks, 2.5 Hours):** Algebra, Matrices, Trigonometry, Analytical Geometry, Calculus, Vectors, Statistics & Probability.
- **Paper 2 — General Ability Test / GAT (600 Marks, 2.5 Hours):** English (200 Marks) + General Knowledge covering Physics, Chemistry, General Science, History, Geography & Current Events (400 Marks).

### 💡 5-Day SSB Interview & GTO Assessment Tips
- **Stage 1 Screening:** Officer Intelligence Rating (OIR) tests + Picture Perception & Description Test (PPDT).
- **Stage 2 Psychology & GTO:** Thematic Apperception Test (TAT), Word Association (WAT), Situation Reaction (SRT), Group Discussions, Progressive Group Tasks (PGT), Command Task, and Personal Interview testing 15 Officer Like Qualities (OLQs).`
  },
  {
    title: "UPSC Direct Recruitment 2026 — Specialist Medical Officers (Advt. No. 14/2026)",
    department: "Union Public Service Commission (UPSC — Advt. 14/2026)",
    category: "govt",
    sector: "HEALTHCARE & MEDICAL RESEARCH",
    state: "All India",
    states: ["All India", "Delhi"],
    qualification: "MBBS + PG Degree / Diploma in Microbiology, Bacteriology or Radio-diagnosis",
    qualifications: ["MBBS", "MD Microbiology", "MD Radio-diagnosis", "PG Medical Diploma"],
    salary: "₹67,700 - ₹2,08,700 / month (Pay Level 11/12 + Non-Practicing Allowance NPA)",
    vacancies: 8,
    lastDate: "2026-12-18",
    dayNumber: 5,
    ageLimit: "Up to 40 - 45 Years (Category relaxations as per Central Govt norms)",
    selectionProcess: "Scrutiny & Shortlisting of Online Recruitment Applications (ORA) -> Recruitment Test (if candidates are large) -> Personal Interview (100 Marks) -> Document Verification.",
    eligibility: "Recognized MBBS qualification included in IMC Act First/Second Schedule plus Postgraduate Degree/Diploma in Microbiology/Bacteriology (for 6 MoHFW posts) or Radio-diagnosis (for 2 NDMC posts) with required post-PG clinical experience.",
    applyUrl: "https://upsconline.nic.in/",
    notificationUrl: "https://www.upsc.gov.in/",
    isNewJob: true,
    tags: ["UPSC", "Medical Officer", "Specialist", "Microbiology", "Radiology", "Delhi", "Central Govt"],
    description: `## UPSC Direct Recruitment by Selection (Advertisement No. 14/2026)

Union Public Service Commission (UPSC) invites Online Recruitment Applications (ORA) from qualified medical specialists for permanent Group-A posts under the Ministry of Health & Family Welfare and New Delhi Municipal Council (NDMC).

### 📌 Vacancy Details (Total: 8 Posts)
1. **Specialist Grade-III (Microbiology or Bacteriology) — MoHFW:** 6 Posts (UR-3, OBC-2, SC-1).
2. **Specialist Grade-II (Junior Scale — Radio-diagnosis) — NDMC:** 2 Posts (OBC-1, SC-1).
- **Application Fee:** ₹25 only (Exempted for Women, SC, ST & PwBD candidates).
- **Closing Date:** 18 December 2026 (up to 6:00 PM).

### 💡 UPSC Medical Interview Focus Areas
- **Microbiology / Bacteriology:** Hospital-acquired infection control (HAI), antimicrobial stewardship (AMS), biosafety cabinet protocols, PCR diagnostics, and outbreak epidemiology.
- **Radio-diagnosis:** Radiation safety (AERB guidelines), contrast nephropathy prevention, emergency trauma CT/MRI reporting triage, and PCPNDT Act statutory compliance.`
  },

  // ========================
  // 02 / PRIVATE & INTERNSHIPS (20 NEW)
  // ========================
  {
    title: "Sun Pharma — Executive – Quality Control (Mohali, Punjab)",
    department: "Sun Pharmaceutical Industries Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Punjab",
    states: ["Punjab"],
    qualification: "B.Pharm / M.Pharm / M.Sc Chemistry (7 - 10 Years Experience)",
    qualifications: ["B.Pharm", "M.Pharm", "M.Sc Chemistry"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 6,
    ageLimit: "26 - 42 Years",
    selectionProcess: "Online Application Review -> HR Screening -> Technical Panel Interview (QC Lab & Regulatory Compliance) -> Site Head Round.",
    eligibility: "B.Pharm, M.Pharm, or M.Sc Chemistry with 7 to 10 years of Quality Control laboratory experience in regulated pharmaceutical manufacturing (USFDA/EU GMP).",
    applyUrl: "https://careers.sunpharma.com/job/Mohali-Executive-Quality-Control/61909444/",
    notificationUrl: "https://careers.sunpharma.com/job/Mohali-Executive-Quality-Control/61909444/",
    isNewJob: true,
    tags: ["Sun Pharma", "Quality Control", "QC", "Mohali", "Punjab", "Pharma Jobs", "HPLC"],
    description: `## Sun Pharma — Executive – Quality Control (Mohali, Punjab)

Sun Pharmaceutical Industries Ltd. is hiring an experienced Executive – Quality Control for its Mohali manufacturing & QC analytical testing facility (Rolling recruitment — apply directly via official Sun Pharma Careers portal).

### 📌 Core Responsibilities
- Conduct analytical testing of raw materials, in-process samples, finished products, and stability batches using HPLC, GC, UV-Vis, and dissolution apparatus.
- Ensure strict cGMP, GLP, ALCOA+ data integrity, and 21 CFR Part 11 audit trail compliance.
- Investigate Out-of-Specification (OOS), Out-of-Trend (OOT), and laboratory deviations with root-cause CAPA documentation.

### 💡 Expected Technical Interview Questions
- Explain the step-by-step Phase I and Phase II OOS investigation flow per USFDA guidance.
- How do you handle chromatographic peak splitting, baseline drift, or system suitability failure in HPLC?
- Explain ALCOA+ principles in LIMS and Empower CDS audit trail reviews.`
  },
  {
    title: "Sun Pharma — Senior Executive QA (Bengaluru)",
    department: "Sun Pharmaceutical Industries Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Karnataka",
    states: ["Karnataka"],
    qualification: "Biotechnology / Biochemistry / Life Sciences (5 - 8 Years Experience)",
    qualifications: ["B.Sc / M.Sc Biotechnology", "Biochemistry", "Life Sciences", "B.Pharm / M.Pharm"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 7,
    ageLimit: "25 - 40 Years",
    selectionProcess: "Application Screening -> HR Discussion -> QA Technical Interview -> Final Leadership Alignment.",
    eligibility: "Degree in Biotechnology, Biochemistry, or Life Sciences with 5 to 8 years of QA experience in biologics, sterile operations, or quality management systems (QMS).",
    applyUrl: "https://careers.sunpharma.com/job/Bangalore-Senior-Executive-QA/61955044/",
    notificationUrl: "https://careers.sunpharma.com/job/Bangalore-Senior-Executive-QA/61955044/",
    isNewJob: true,
    tags: ["Sun Pharma", "Quality Assurance", "QA", "Biotechnology", "Bengaluru", "Pharma Jobs"],
    description: `## Sun Pharma — Senior Executive QA (Bengaluru)

Sun Pharmaceutical Industries Ltd. invites applications for Senior Executive – Quality Assurance at its Bengaluru operations center.

### 📌 Key Responsibilities
- Manage QMS processes including Change Control, Deviations, CAPA, and Batch Manufacturing Record (BMR) reviews.
- Support internal quality audits, regulatory inspection readiness, and cross-functional quality risk management (ICH Q9).
- Oversee qualification and validation protocols (IQ/OQ/PQ) and cleanroom compliance.

### 💡 Expected Technical Interview Questions
- How do you evaluate risk severity vs. detectability using FMEA in ICH Q9?
- Distinguish between minor, major, and critical deviations with real CAPA examples.
- Key compliance checkpoints during biologics/sterile technology transfer.`
  },
  {
    title: "Sun Pharma — Manager – Clinical Research Quality Compliance & Training (Mumbai)",
    department: "Sun Pharmaceutical Industries Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Maharashtra",
    states: ["Maharashtra"],
    qualification: "Pharmacy / PG Diploma in Clinical Research (>5 Years Experience)",
    qualifications: ["B.Pharm", "M.Pharm", "PG Diploma in Clinical Research"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 1,
    ageLimit: "27 - 45 Years",
    selectionProcess: "CV Screening -> HR Interview -> Clinical QA & GCP Audit Panel -> Executive Review.",
    eligibility: "Degree in Pharmacy or PG Diploma in Clinical Research with more than 5 years of clinical quality assurance, GCP auditing, and clinical operations training experience.",
    applyUrl: "https://careers.sunpharma.com/job/Mumbai-Manager-Quality-Compliance-and-Training-%28Clinical-Research%29/61697444/",
    notificationUrl: "https://careers.sunpharma.com/job/Mumbai-Manager-Quality-Compliance-and-Training-%28Clinical-Research%29/61697444/",
    isNewJob: true,
    tags: ["Sun Pharma", "Clinical Research", "GCP", "Quality Compliance", "Mumbai", "Pharma Jobs"],
    description: `## Sun Pharma — Manager – Clinical Research Quality Compliance & Training (Mumbai)

Sun Pharma is hiring a Manager – Clinical Research Quality Compliance & Training in Mumbai to govern Good Clinical Practice (GCP) quality audits and clinical trial investigator training.

### 📌 Key Responsibilities
- Plan and execute GCP/GLP clinical trial site audits, CRO audits, and Trial Master File (eTMF) inspections.
- Design and deliver structured GCP, Schedule-Y / NDCT Rules 2019, and ICH E6(R2/R3) training modules.
- Track audit CAPAs and ensure inspection readiness for USFDA, EMA, and CDSCO audits.

### 💡 Expected Interview Questions
- Key updates introduced in ICH E6 (R3) Quality by Design for clinical trials.
- How do you handle repeated informed consent protocol deviations at an investigator site?
- Essential documents verified during an eTMF audit.`
  },
  {
    title: "Sun Pharma — Senior Manager – Development QA (Gurugram)",
    department: "Sun Pharmaceutical Industries Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Haryana",
    states: ["Haryana", "Delhi NCR"],
    qualification: "M.Pharm / M.Sc / B.Pharm with Development QA & Inspection Readiness Experience",
    qualifications: ["M.Pharm", "B.Pharm", "M.Sc"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 2,
    ageLimit: "28 - 46 Years",
    selectionProcess: "Application Screening -> HR Round -> Technical Development QA & R&D Quality Panel -> Senior Director Round.",
    eligibility: "Experienced pharmaceutical QA professional specializing in R&D Development Quality Assurance, analytical/formulation R&D compliance, and regulatory inspection readiness.",
    applyUrl: "https://careers.sunpharma.com/job/Gurgaon-Senior-Manager-2-Development-Quality-Assurance_/55894044/",
    notificationUrl: "https://careers.sunpharma.com/job/Gurgaon-Senior-Manager-2-Development-Quality-Assurance_/55894044/",
    isNewJob: true,
    tags: ["Sun Pharma", "Development QA", "Gurugram", "R&D QA", "Inspection Readiness", "Pharma Jobs"],
    description: `## Sun Pharma — Senior Manager – Development QA (Gurugram)

Sun Pharmaceutical Industries Ltd. seeks a Senior Manager – Development Quality Assurance for its Gurugram R&D / Quality governance center.

### 📌 Key Responsibilities
- Lead R&D quality assurance oversight covering formulation development, analytical method validation, stability studies, and ANDA/NDA dossier data review.
- Drive global regulatory inspection readiness (USFDA, MHRA, EMA) across R&D labs and exhibit batch sites.
- Review technology transfer packages, protocol deviations, and developmental QMS compliance.

### 💡 Expected Interview Questions
- How do you ensure data integrity in R&D notebooks and CDS systems before ANDA submission?
- Explain QbD (Quality by Design) elements reviewed during exhibit batch audits.
- How do you manage mock USFDA PAI (Pre-Approval Inspection) readiness?`
  },
  {
    title: "Sun Pharma — Senior Executive – NAM Quality Cluster (Vadodara)",
    department: "Sun Pharmaceutical Industries Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Gujarat",
    states: ["Gujarat"],
    qualification: "B.Pharm / M.Pharm / M.Sc with Quality Compliance & Vendor Qualification Experience",
    qualifications: ["B.Pharm", "M.Pharm", "M.Sc"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 3,
    ageLimit: "24 - 40 Years",
    selectionProcess: "Resume Screening -> HR Call -> Technical QA & Vendor Compliance Interview -> Cluster Head Round.",
    eligibility: "Experience in North America (NAM) quality compliance, API/excipient vendor qualification, Quality Technical Agreements (QTA), and global market release support.",
    applyUrl: "https://careers.sunpharma.com/job/Baroda-Sr_-Executive-NAM-Quality-Cluster/60537444/",
    notificationUrl: "https://careers.sunpharma.com/job/Baroda-Sr_-Executive-NAM-Quality-Cluster/60537444/",
    isNewJob: true,
    tags: ["Sun Pharma", "Vadodara", "Gujarat Jobs", "Quality Compliance", "Vendor Qualification", "NAM"],
    description: `## Sun Pharma — Senior Executive – NAM Quality Cluster (Vadodara, Gujarat)

Sun Pharma is hiring a Senior Executive for the North America (NAM) Quality Cluster based in Vadodara, Gujarat.

### 📌 Key Responsibilities
- Manage vendor qualification lifecycle, risk-based supplier audits, and Quality Technical Agreements (QTAs).
- Support North American regulatory compliance reviews, annual product quality reviews (APQR), and market complaints.
- Coordinate cross-site quality remediation and cGMP compliance tracking.

### 💡 Expected Interview Questions
- Walk through the lifecycle of API vendor qualification from risk assessment to on-site audit closure.
- Essential clauses inside a Quality Technical Agreement (QTA) with a CMO.
- How do you handle USFDA Field Alert Reports (FAR) or recall triggers?`
  },
  {
    title: "Sun Pharma — Senior Manager – Microbiology SME (Vadodara)",
    department: "Sun Pharmaceutical Industries Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Gujarat",
    states: ["Gujarat"],
    qualification: "M.Sc / Ph.D in Microbiology with Sterility Assurance & SME Experience",
    qualifications: ["M.Sc Microbiology", "Ph.D Microbiology", "Biotechnology"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 4,
    ageLimit: "30 - 48 Years",
    selectionProcess: "CV Screening -> HR Discussion -> Technical Microbiology SME Panel -> Global Quality Leadership Round.",
    eligibility: "Strong domain expertise in pharmaceutical microbiology, sterility assurance (Annex 1), aseptic processing media fills, environmental monitoring, and rapid microbiological methods.",
    applyUrl: "https://careers.sunpharma.com/job/Baroda-Senior-Manager-Microbiology-SME/56961844",
    notificationUrl: "https://careers.sunpharma.com/job/Baroda-Senior-Manager-Microbiology-SME/56961844",
    isNewJob: true,
    tags: ["Sun Pharma", "Microbiology", "Vadodara", "Gujarat Jobs", "Sterility Assurance", "Annex 1"],
    description: `## Sun Pharma — Senior Manager – Microbiology SME (Vadodara, Gujarat)

Sun Pharmaceutical Industries Ltd. seeks a Subject Matter Expert (SME) in Pharmaceutical Microbiology at Vadodara to oversee sterility assurance and contamination control strategies across global sites.

### 📌 Key Responsibilities
- Author and harmonize Contamination Control Strategy (CCS) aligned with revised EU GMP Annex 1.
- Serve as corporate SME for aseptic media fills, smoke studies, endotoxin/BET, bioburden, and sterilization validation.
- Lead complex microbiological OOS/EM excursion investigations across injectable manufacturing units.

### 💡 Expected Interview Questions
- Key changes in revised EU GMP Annex 1 regarding Contamination Control Strategy (CCS) and RABS/Isolators.
- How do you investigate a positive sterility test or Grade-A settling plate excursion?
- Explain disinfectant efficacy validation and spore-strip biological indicator D-value verification.`
  },
  {
    title: "Sun Pharma — Manager – Corporate Quality Audit (Mumbai)",
    department: "Sun Pharmaceutical Industries Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Maharashtra",
    states: ["Maharashtra"],
    qualification: "B.Pharm / M.Pharm / M.Sc with Quality Systems & Corporate Audit Experience",
    qualifications: ["B.Pharm", "M.Pharm", "M.Sc"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 5,
    ageLimit: "28 - 45 Years",
    selectionProcess: "Application Screening -> HR Call -> Corporate Quality Audit Case & Panel Interview -> VP Quality Round.",
    eligibility: "Experienced cGMP auditor with deep knowledge of USFDA, EU GMP, WHO, and PIC/S guidelines, capable of auditing manufacturing plants, QC labs, and contract suppliers.",
    applyUrl: "https://careers.sunpharma.com/job/Mumbai-Manager-Corporate-Quality-Audit/61356844/",
    notificationUrl: "https://careers.sunpharma.com/job/Mumbai-Manager-Corporate-Quality-Audit/61356844/",
    isNewJob: true,
    tags: ["Sun Pharma", "Quality Audit", "cGMP", "Mumbai", "Pharma Jobs", "USFDA"],
    description: `## Sun Pharma — Manager – Corporate Quality Audit (Mumbai)

Sun Pharma is recruiting a Manager – Corporate Quality Audit in Mumbai to lead corporate cGMP compliance audits across internal sites and external partner facilities.

### 📌 Key Responsibilities
- Conduct thorough six-system FDA-style corporate quality audits (Quality, Production, Facilities/Equipment, Lab Controls, Materials, Packaging).
- Evaluate audit observations, grade criticality, and verify effective systemic CAPA implementation.
- Benchmark corporate SOPs against evolving USFDA, EMA, and ICH guidelines.

### 💡 Expected Interview Questions
- How do you audit a QC analytical laboratory for hidden data manipulation or pre-injection testing?
- Walk through common USFDA Form 483 observations related to data integrity and CAPA effectiveness.
- How do you resolve disputes when an audited site disagrees with a critical audit finding?`
  },
  {
    title: "Sun Pharma — Manager – EU Compliance (Paonta Sahib, Himachal Pradesh)",
    department: "Sun Pharmaceutical Industries Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Himachal Pradesh",
    states: ["Himachal Pradesh"],
    qualification: "B.Pharm / M.Pharm / M.Sc with Regulatory & EU GMP Compliance Experience",
    qualifications: ["B.Pharm", "M.Pharm", "M.Sc"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 6,
    ageLimit: "28 - 45 Years",
    selectionProcess: "Resume Review -> HR Interview -> Regulatory & EU GMP Technical Panel -> Plant/Cluster Head Round.",
    eligibility: "Strong experience in European Union GMP compliance, EU Qualified Person (QP) query handling, EudraGMDP readiness, and regulatory inspection management.",
    applyUrl: "https://careers.sunpharma.com/job/Paonta-Sahib-Manager-EU-Compliance/59667044/",
    notificationUrl: "https://careers.sunpharma.com/job/Paonta-Sahib-Manager-EU-Compliance/59667044/",
    isNewJob: true,
    tags: ["Sun Pharma", "EU Compliance", "Paonta Sahib", "Himachal Pradesh", "EU GMP", "Pharma Jobs"],
    description: `## Sun Pharma — Manager – EU Compliance (Paonta Sahib, HP)

Sun Pharma is hiring a Manager – EU Compliance at its Paonta Sahib (Himachal Pradesh) facility to drive European Union GMP compliance and QP release readiness.

### 📌 Key Responsibilities
- Manage EU GMP regulatory expectations, EU Qualified Person (QP) batch release requirements, and EU Annex compliance (Annex 11, 15, 16).
- Prepare site dossiers, Site Master Files (SMF), and responses for European Medicines Agency (EMA) / national competent authority inspections.
- Monitor serialisation, artwork compliance, and EU pharmacovigilance/quality defect reporting timelines.

### 💡 Expected Interview Questions
- Key differences between USFDA 21 CFR 211 and EU GMP Volume 4 requirements (e.g., QP certification, reference samples, Annex 15 validation).
- How do you respond to an EU authority Non-Compliance Report or major deficiency within strict timelines?`
  },
  {
    title: "Accenture — Application Developer – .NET Full Stack (Bengaluru)",
    department: "Accenture Solutions Pvt. Ltd.",
    category: "private",
    sector: "IT & SOFTWARE",
    state: "Karnataka",
    states: ["Karnataka"],
    qualification: "B.E. / B.Tech / MCA / Graduate (2 - 5 Years Experience)",
    qualifications: ["B.E. / B.Tech", "MCA", "BCA", "B.Sc IT"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 5,
    lastDate: "2026-12-31",
    dayNumber: 7,
    ageLimit: "21 - 38 Years",
    selectionProcess: "Online Application -> Technical Coding / Architecture Assessment -> Technical Panel Interview -> Managerial & HR Round.",
    eligibility: "2 to 5 years of hands-on full-stack software development experience using C#, ASP.NET Core, Web API, Angular/React, SQL Server, and Azure/Cloud microservices.",
    applyUrl: "https://www.accenture.com/in-en/careers/jobsearch",
    notificationUrl: "https://www.accenture.com/in-en/careers/jobsearch",
    isNewJob: true,
    tags: ["Accenture", "Dot Net", ".NET Core", "Full Stack", "Bengaluru", "IT Jobs"],
    description: `## Accenture — Application Developer – .NET Full Stack (Bengaluru)

Accenture India is hiring .NET Full Stack Application Developers in Bengaluru (apply via Accenture Careers job search portal).

### 📌 Core Tech Stack & Responsibilities
- Design and develop scalable web applications and RESTful microservices using C#, .NET Core / .NET 8, Entity Framework Core, and Web API.
- Build responsive frontend UIs in Angular or React with TypeScript, HTML5, and CSS3.
- Write optimized SQL Server stored procedures, manage CI/CD pipelines (Azure DevOps / GitHub Actions), and conduct unit testing (xUnit/NUnit).

### 💡 Expected Technical Interview Questions
- Explain Middleware pipeline order, Dependency Injection lifetimes (Transient, Scoped, Singleton) in ASP.NET Core.
- Asynchronous programming pitfalls with \`async/await\` and \`Task.WhenAll\` vs \`Task.WaitAll\`.
- Optimizing slow SQL queries using execution plans, covering indexes, and EF Core \`AsNoTracking()\`.`
  },
  {
    title: "Accenture — Packaged Application Development Analyst (India)",
    department: "Accenture Solutions Pvt. Ltd.",
    category: "private",
    sector: "IT & SOFTWARE",
    state: "All India",
    states: ["Karnataka", "Maharashtra", "Telangana", "Tamil Nadu", "Haryana"],
    qualification: "B.E. / B.Tech / MCA / Graduate (2 - 5 Years Experience)",
    qualifications: ["B.E. / B.Tech", "MCA", "Any Graduate"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 10,
    lastDate: "2026-12-31",
    dayNumber: 1,
    ageLimit: "21 - 38 Years",
    selectionProcess: "Profile Shortlisting -> Technical Interview (Enterprise Package / ERP / Integration) -> Client / Project Fitment -> HR Discussion.",
    eligibility: "2 to 5 years experience designing, configuring, testing, and deploying enterprise packaged software (SAP, Oracle, Salesforce, Workday, or ServiceNow modules).",
    applyUrl: "https://www.accenture.com/in-en/careers/jobsearch",
    notificationUrl: "https://www.accenture.com/in-en/careers/jobsearch",
    isNewJob: true,
    tags: ["Accenture", "Packaged Application", "SAP", "Salesforce", "Oracle", "IT Jobs", "India"],
    description: `## Accenture — Packaged Application Development Analyst (Multiple India Locations)

Accenture is hiring Packaged Application Development Analysts across major Indian hubs to configure, customize, and integrate enterprise SaaS & ERP applications.

### 📌 Key Responsibilities
- Configure and customize packaged software solutions (SAP S/4HANA, Salesforce, Oracle Cloud, ServiceNow, or Workday) to match client business workflows.
- Participate in requirement workshops, write functional/technical specs, execute UAT defect fixes, and manage API/middleware integrations.

### 💡 Expected Interview Questions
- How do you decide between out-of-the-box configuration vs. custom extension in an enterprise ERP/CRM?
- Walk through a complex production defect or data migration issue you resolved end-to-end.
- Agile sprint ceremonies, Jira defect triage, and deployment cutover checklists.`
  },
  {
    title: "Accenture — Packaged Application Development Senior Analyst (India)",
    department: "Accenture Solutions Pvt. Ltd.",
    category: "private",
    sector: "IT & SOFTWARE",
    state: "All India",
    states: ["Karnataka", "Maharashtra", "Telangana", "Tamil Nadu", "Haryana"],
    qualification: "B.E. / B.Tech / MCA / MBA (2 - 5 Years Experience)",
    qualifications: ["B.E. / B.Tech", "MCA", "MBA", "Any Graduate"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 10,
    lastDate: "2026-12-31",
    dayNumber: 2,
    ageLimit: "22 - 40 Years",
    selectionProcess: "CV Screening -> Technical Architecture & Solution Design Round -> Capability Lead Interview -> HR Offer.",
    eligibility: "2 to 5+ years experience leading module builds, integrations, and mentoring junior analysts across enterprise platforms (SAP, Salesforce, Oracle, Microsoft Dynamics, Workday).",
    applyUrl: "https://www.accenture.com/in-en/careers/jobsearch",
    notificationUrl: "https://www.accenture.com/in-en/careers/jobsearch",
    isNewJob: true,
    tags: ["Accenture", "Senior Analyst", "Enterprise Apps", "ERP", "CRM", "IT Jobs"],
    description: `## Accenture — Packaged Application Development Senior Analyst (India)

Accenture India is recruiting Senior Analysts for Packaged Application Development to architect enterprise customizations, lead technical modules, and collaborate directly with global clients.

### 📌 Key Responsibilities
- Lead end-to-end build, integration, and performance tuning of packaged enterprise applications.
- Perform code/configuration peer reviews, design test automation suites, and guide junior developers.
- Translate client business requirements into clean architectural blueprints.

### 💡 Expected Interview Questions
- Designing idempotent APIs and error-retry mechanisms for third-party ERP integrations.
- Handling high-volume data loads without hitting platform governor/API limits.
- Stakeholder conflict resolution when scope creep threatens go-live timelines.`
  },
  {
    title: "Accenture — Application / Cloud Support Senior Analyst (India)",
    department: "Accenture Solutions Pvt. Ltd.",
    category: "private",
    sector: "IT & SOFTWARE",
    state: "All India",
    states: ["Karnataka", "Maharashtra", "Telangana", "Tamil Nadu", "Haryana"],
    qualification: "B.E. / B.Tech / BCA / B.Sc IT (2 - 5 Years Experience)",
    qualifications: ["B.E. / B.Tech", "BCA", "B.Sc IT", "MCA"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 8,
    lastDate: "2026-12-31",
    dayNumber: 3,
    ageLimit: "22 - 40 Years",
    selectionProcess: "Application Screening -> Technical Round (Cloud / Linux / ITIL / Incident Mgmt) -> Operations Manager Round -> HR.",
    eligibility: "2 to 5 years experience in L2/L3 Production Support, Cloud Infrastructure (AWS/Azure/GCP), Kubernetes/Docker monitoring, ITIL incident/problem management, and SLA governance.",
    applyUrl: "https://www.accenture.com/in-en/careers/jobsearch",
    notificationUrl: "https://www.accenture.com/in-en/careers/jobsearch",
    isNewJob: true,
    tags: ["Accenture", "Cloud Support", "SRE", "DevOps", "AWS", "Azure", "ITIL"],
    description: `## Accenture — Application / Cloud Support Senior Analyst (India)

Accenture seeks Application / Cloud Support Senior Analysts to ensure high availability, incident recovery, and reliability of mission-critical cloud applications.

### 📌 Key Responsibilities
- Act as escalation point (L2/L3) for P1/P2 production incidents across AWS/Azure cloud environments.
- Analyze application logs, APM dashboards (Datadog, Splunk, Dynatrace), and database locks to pinpoint root causes.
- Automate recurring runbooks using Python, Bash, or PowerShell and drive Problem Management (RCA) elimination.

### 💡 Expected Interview Questions
- Troubleshooting a sudden 504 Gateway Timeout or high CPU spike on an AWS ECS / Kubernetes cluster.
- Difference between Incident Management, Problem Management, and Change Management in ITIL.
- Writing shell/SQL diagnostics to clear deadlocks or stuck message queues.`
  },
  {
    title: "Citi — Generative AI Validation Analyst (Bengaluru / Mumbai / Gurugram)",
    department: "Citigroup Global Services (Citi India)",
    category: "private",
    sector: "IT & SOFTWARE",
    state: "Karnataka",
    states: ["Karnataka", "Maharashtra", "Haryana"],
    qualification: "Relevant Master's Degree in CS / Data Science / Statistics (4+ Years Experience)",
    qualifications: ["M.Tech", "M.Sc Data Science", "Master's in Statistics", "MBA Analytics"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 2,
    lastDate: "2026-12-31",
    dayNumber: 4,
    ageLimit: "24 - 42 Years",
    selectionProcess: "Application Review -> Technical Assessment -> Model Risk & GenAI Validation Panel -> Hiring Manager & VP Round.",
    eligibility: "Relevant Master's degree in a quantitative field with 4+ years of experience in AI/ML model validation, LLM evaluation, NLP, or Model Risk Management (SR 11-7).",
    applyUrl: "https://jobs.citi.com/job/bengaluru/generative-ai-validation-analyst/287/103983612848",
    notificationUrl: "https://jobs.citi.com/job/bengaluru/generative-ai-validation-analyst/287/103983612848",
    isNewJob: true,
    tags: ["Citi", "Generative AI", "LLM", "Model Validation", "Data Science", "Bengaluru", "Mumbai"],
    description: `## Citi — Generative AI Validation Analyst (Bengaluru / Mumbai / Gurugram)

Citi’s Model Risk Management (MRM) organization is hiring a Generative AI Validation Analyst to independently challenge and validate enterprise LLM, Agentic AI, and NLP models used across global banking.

### 📌 Key Responsibilities
- Perform rigorous conceptual soundness, hallucination, bias/fairness, toxicity, and prompt-injection stress testing on LLMs and RAG pipelines.
- Author formal model validation reports aligned with banking Model Risk governance (SR 11-7).
- Develop automated Python/PyTorch benchmark harnesses to challenge vendor and internal GenAI solutions.

### 💡 Expected Technical Interview Questions
- How do you quantitatively validate a Retrieval-Augmented Generation (RAG) system (faithfulness, answer relevance, context precision)?
- Evaluating hallucination risks and data leakage/PII guardrails in financial-domain LLMs.
- Statistical hypothesis testing for model drift and sensitivity analysis.`
  },
  {
    title: "Citi — Applications Support Analyst (Pune / Chennai)",
    department: "Citigroup Global Services (Citi India)",
    category: "private",
    sector: "IT & SOFTWARE",
    state: "Maharashtra",
    states: ["Maharashtra", "Tamil Nadu"],
    qualification: "B.E. / B.Tech / MCA / Graduate (5 - 9 Years Experience)",
    qualifications: ["B.E. / B.Tech", "MCA", "B.Sc CS"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 2,
    lastDate: "2026-12-31",
    dayNumber: 5,
    ageLimit: "25 - 42 Years",
    selectionProcess: "Resume Screening -> Technical Production Support Interview (SQL, Unix, Java/.NET, Autosys) -> Engineering Manager Round -> HR.",
    eligibility: "5 to 9 years of experience in enterprise financial application support, Unix/Linux troubleshooting, SQL tuning, batch scheduling (Autosys/Control-M), and incident escalation.",
    applyUrl: "https://jobs.citi.com/job/pune/applications-support-analyst/287/103856863712",
    notificationUrl: "https://jobs.citi.com/job/pune/applications-support-analyst/287/103856863712",
    isNewJob: true,
    tags: ["Citi", "Application Support", "Pune", "Chennai", "SQL", "Linux", "FinTech"],
    description: `## Citi — Applications Support Analyst (Pune / Chennai)

Citi India invites applications for Applications Support Analyst across Pune and Chennai technology hubs to maintain mission-critical institutional banking platforms.

### 📌 Key Responsibilities
- Provide L2/L3 technical production support for high-throughput financial applications, FIX/messaging gateways, and EOD batch cycles.
- Troubleshoot Linux server bottlenecks, Oracle/SQL database issues, and Autosys job failures within strict SLAs.
- Partner with application development and SRE teams to automate monitoring alerts and post-mortem fixes.

### 💡 Expected Technical Interview Questions
- Debugging a slow batch job in Oracle SQL and Linux (\`top\`, \`iostat\`, \`netstat\`, \`grep/awk\`).
- Explaining thread dumps, OutOfMemoryError (OOM) heap analysis in Java microservices.
- Handling disaster recovery (DR) failover drills in regulated banking environments.`
  },
  {
    title: "Citi — Senior Risk Reporting Analyst – AVP (Wholesale Credit Risk, Mumbai)",
    department: "Citigroup Global Services (Citi India)",
    category: "private",
    sector: "BANKING & FINANCIAL SERVICES",
    state: "Maharashtra",
    states: ["Maharashtra"],
    qualification: "Master's / MBA Finance / CFA / CA / Quantitative Degree (7 - 10 Years Experience)",
    qualifications: ["MBA Finance", "CA", "CFA", "M.Sc Statistics / Economics"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 6,
    ageLimit: "28 - 45 Years",
    selectionProcess: "CV Screening -> Technical Credit Risk & Data Analytics Interview -> Director / SVP Panel -> HR Compensation Discussion.",
    eligibility: "7 to 10 years of experience in wholesale credit risk reporting, regulatory submissions (CCAR, Basel III, FR Y-14), SQL/SAS/Python data analysis, and executive risk dashboards.",
    applyUrl: "https://jobs.citi.com/job/mumbai/senior-risk-reporting-analyst-wholesale-credit-risk-avp-hybrid/287/104074999696",
    notificationUrl: "https://jobs.citi.com/job/mumbai/senior-risk-reporting-analyst-wholesale-credit-risk-avp-hybrid/287/104074999696",
    isNewJob: true,
    tags: ["Citi", "Risk Reporting", "AVP", "Credit Risk", "Mumbai", "Banking Jobs"],
    description: `## Citi — Senior Risk Reporting Analyst – AVP (Mumbai — Hybrid)

Citi is hiring an Assistant Vice President (AVP) – Senior Risk Reporting Analyst in Wholesale Credit Risk at its Mumbai corporate hub.

### 📌 Key Responsibilities
- Produce accurate wholesale credit risk exposure, concentration, and regulatory stress-test (CCAR / DFAST / Basel) reports for Senior Risk Committees.
- Reconcile risk data across Finance ledgers and credit risk systems using SQL, Python, or SAS.
- Lead data quality governance controls and automate recurring risk dashboards (Tableau / Power BI).

### 💡 Expected Interview Questions
- Define PD (Probability of Default), LGD (Loss Given Default), and EAD (Exposure at Default) under Basel frameworks.
- How do you trace and resolve exposure variances between Risk reporting and General Ledger balances?
- Key metrics tracked in wholesale counterparty credit concentration reporting.`
  },
  {
    title: "Citi — Senior Analyst – Securities & Derivatives (Mumbai)",
    department: "Citigroup Global Services (Citi India)",
    category: "private",
    sector: "BANKING & FINANCIAL SERVICES",
    state: "Maharashtra",
    states: ["Maharashtra"],
    qualification: "Bachelor's / Master's in Finance, Commerce, Economics or MBA",
    qualifications: ["B.Com", "MBA Finance", "M.Com", "CFA"],
    salary: "As per Industry Standards (Not Disclosed by Employer)",
    vacancies: 2,
    lastDate: "2026-12-31",
    dayNumber: 7,
    ageLimit: "23 - 40 Years",
    selectionProcess: "Application Screening -> Domain Assessment (Trade Lifecycle & Derivatives) -> Operations Manager Interview -> HR Round.",
    eligibility: "Strong foundational and operational expertise in Securities & Derivatives trade lifecycle, corporate actions, settlements, reconciliations, and capital markets operations.",
    applyUrl: "https://jobs.citi.com/en/job/mumbai/senior-analyst-securities-and-derivatives/287/100661728704",
    notificationUrl: "https://jobs.citi.com/en/job/mumbai/senior-analyst-securities-and-derivatives/287/100661728704",
    isNewJob: true,
    tags: ["Citi", "Securities", "Derivatives", "Capital Markets", "Mumbai", "Investment Banking"],
    description: `## Citi — Senior Analyst – Securities & Derivatives (Mumbai)

Citi Markets & Securities Services is hiring a Senior Analyst – Securities & Derivatives in Mumbai to oversee institutional trade settlements, lifecycle processing, and middle-office controls.

### 📌 Key Responsibilities
- Manage end-to-end processing for Equities, Fixed Income, Swaps, Options, and Futures trades (trade capture, confirmation, clearing, settlement).
- Resolve breakages in Nostro/Depot cash & position reconciliations and corporate action events.
- Enforce regulatory reporting controls (EMIR, Dodd-Frank, T+1 settlement timelines).

### 💡 Expected Interview Questions
- Walk through the complete T+1 securities trade lifecycle from execution to clearing and custody settlement.
- Difference between Exchange-Traded Derivatives (ETD) and Over-The-Counter (OTC) ISDA derivatives margining.
- How do you handle a failed trade / settlement discrepancy with a prime brokerage counterparty?`
  },
  {
    title: "Citi — HR Summer Analyst 2027 Internship (India APAC — Mumbai)",
    department: "Citigroup Global Services (Citi India)",
    category: "internship",
    sector: "HR & OPERATIONS",
    state: "Maharashtra",
    states: ["Maharashtra"],
    qualification: "Pursuing MBA / Master's / Bachelor's in HR, Business or related field (2028/2027 Batch)",
    qualifications: ["MBA HR", "BBA", "PGDM HR", "Any Graduate"],
    salary: "As per Company Internship Stipend Policy (Not Disclosed by Employer)",
    vacancies: 5,
    lastDate: "2026-12-31",
    dayNumber: 1,
    ageLimit: "19 - 26 Years",
    selectionProcess: "Online Application & Assessment -> Campus / Recruiter Screening -> Competency-Based HR Panel Interviews.",
    eligibility: "Students currently enrolled in an accredited Bachelor's or Master's (MBA/PGDM in HR) program with strong academic standing and leadership involvement.",
    applyUrl: "https://jobs.citi.com/job/mumbai/citi-human-resources-summer-analyst-india-apac-2027/287/103763635840",
    notificationUrl: "https://jobs.citi.com/job/mumbai/citi-human-resources-summer-analyst-india-apac-2027/287/103763635840",
    isNewJob: true,
    tags: ["Citi", "HR Internship", "Summer Analyst 2027", "Mumbai", "MBA HR", "Internship"],
    description: `## Citi — Human Resources Summer Analyst (India APAC — 2027 Internship, Mumbai)

Citi’s prestigious HR Summer Analyst Program in Mumbai offers undergraduate and MBA HR students structured exposure to global banking Human Resources across Talent Acquisition, HR Advisory, Compensation, and Learning & Development.

### 📌 Internship Highlights
- **Program:** 8–10 Week Summer Internship (2027 Cycle) with potential Pre-Placement Offer (PPO) into Citi's Full-Time HR Analyst Program.
- **Rotational Exposure:** HR Business Partnering, Compensation & Benefits Analytics, Campus Recruiting, and Diversity/Inclusion initiatives.

### 💡 Expected Interview Questions & Assessment Focus
- Why HR in a global investment bank, and how can people analytics reduce first-year analyst attrition?
- Behavioral STAR examples showing conflict mediation, stakeholder persuasion, and project ownership.
- Designing an inclusive campus hiring campaign across Tier-1 & Tier-2 institutions.`
  },
  {
    title: "Meesho — Trainee – Recruitment Coordinator (Bengaluru)",
    department: "Meesho (Fashnear Technologies Pvt. Ltd.)",
    category: "internship",
    sector: "HR & OPERATIONS",
    state: "Karnataka",
    states: ["Karnataka"],
    qualification: "Any Bachelor's / Master's Graduate (Freshers / 0 - 1 Year Experience)",
    qualifications: ["Any Graduate", "BBA", "MBA HR", "B.Com"],
    salary: "As per Company Trainee Stipend Policy (Not Disclosed by Employer)",
    vacancies: 3,
    lastDate: "2026-12-31",
    dayNumber: 2,
    ageLimit: "20 - 27 Years",
    selectionProcess: "Application Screening -> Recruiter Screening Call -> Scheduling & Coordination Case Test -> Hiring Manager Interview.",
    eligibility: "Freshers or early-career graduates (0–1 year experience) with strong verbal/written communication, Google Workspace / Excel proficiency, and high attention to detail. On-site in Bengaluru.",
    applyUrl: "https://jobs.lever.co/meesho/4699e2bb-8067-46dd-8be7-e8f94e5b476c/apply",
    notificationUrl: "https://jobs.lever.co/meesho/4699e2bb-8067-46dd-8be7-e8f94e5b476c/apply",
    isNewJob: true,
    tags: ["Meesho", "Trainee", "Recruitment Coordinator", "HR Jobs", "Bengaluru", "Freshers"],
    description: `## Meesho — Trainee – Recruitment Coordinator (Bengaluru, On-Site)

Meesho is hiring enthusiastic Trainee – Recruitment Coordinators at its Bengaluru headquarters to partner with Talent Acquisition teams and deliver an exceptional candidate interview experience.

### 📌 Key Responsibilities
- Schedule high-volume technical and business interviews across multiple hiring panels on Lever ATS & Google Calendar.
- Coordinate candidate travel, interview feedback collection, and real-time ATS status hygiene.
- Assist recruiters with sourcing pipelines, hiring drives, and weekly funnel reporting metrics.

### 💡 Expected Interview Questions
- How would you reschedule 6 back-to-back panel interviews on 30 minutes' notice when a key interviewer calls in sick?
- Prioritizing urgent requisitions while keeping candidate communication warm and error-free.
- Experience with spreadsheets, ATS tools, and tracking time-to-hire metrics.`
  },
  {
    title: "Airbnb — Senior Operations Specialist – Luxe (Gurugram)",
    department: "Airbnb India",
    category: "private",
    sector: "HR & OPERATIONS",
    state: "Haryana",
    states: ["Haryana", "Delhi NCR"],
    qualification: "Bachelor's Degree (6 - 8 Years Operations / Luxury Hospitality Experience)",
    qualifications: ["Any Graduate", "Hotel Management", "BBA", "MBA"],
    salary: "₹6,90,000 - ₹9,30,000 / year (As per Prior Benchmark Report)",
    vacancies: 2,
    lastDate: "2026-12-31",
    dayNumber: 3,
    ageLimit: "25 - 40 Years",
    selectionProcess: "Application Review -> Recruiter Screen -> Operations Case & Data Analysis Assessment -> Cross-Functional Panel Interviews.",
    eligibility: "Bachelor's degree with 6 to 8 years of experience in luxury hospitality operations, concierge services, process excellence, stakeholder management, and data-driven quality escalations.",
    applyUrl: "https://careers.airbnb.com/positions/8432420/",
    notificationUrl: "https://careers.airbnb.com/positions/8432420/",
    isNewJob: true,
    tags: ["Airbnb", "Airbnb Luxe", "Operations Specialist", "Gurugram", "Hospitality", "Operations"],
    description: `## Airbnb — Senior Operations Specialist – Luxe (Gurugram)

Airbnb is hiring a Senior Operations Specialist for **Airbnb Luxe** in Gurugram to ensure flawless white-glove trip planning, property onboarding quality, and high-touch host/guest issue resolution.

### 📌 Compensation & Role Scope
- **Estimated Compensation Range:** ₹6.90 – ₹9.30 LPA (as referenced in prior market benchmark reports).
- **Responsibilities:** Audit luxury villa property listings, resolve critical pre-arrival/in-stay escalations, analyze operational KPIs (CSAT, NPS, turnaround SLA), and refine global SOPs.

### 💡 Expected Interview Questions
- "A VIP Luxe guest arrives at an overseas villa to find the pool heating malfunctioning on Christmas Eve. Walk through your immediate escalation & recovery plan."
- Using operational root-cause metrics to eliminate recurring onboarding defects across partner agencies.
- Balancing empathy with strict company policy in high-value compensation claims.`
  },
  {
    title: "Marriott — Guest Service Associate (Mumbai — Job ID 26155801)",
    department: "Marriott International (Mumbai Hotels)",
    category: "private",
    sector: "HOSPITALITY, TOURISM & HOTEL MANAGEMENT",
    state: "Maharashtra",
    states: ["Maharashtra"],
    qualification: "High School / 12th Pass / Hospitality Diploma (1 Year Preferred)",
    qualifications: ["12th Pass", "Diploma in Hotel Management", "BHM", "Any Graduate"],
    salary: "As per Marriott Industry Standards (Not Disclosed by Employer)",
    vacancies: 4,
    lastDate: "2026-12-31",
    dayNumber: 4,
    ageLimit: "18 - 35 Years",
    selectionProcess: "Online Application (Job ID 26155801) -> HR Screening -> Departmental Guest Relations Interview -> Grooming & Hospitality Check.",
    eligibility: "High school diploma or equivalent (1 year hospitality/customer service experience preferred). Polished communication skills, welcoming demeanor, and readiness for rotational shifts.",
    applyUrl: "https://careers.marriott.com/guest-service-associate/job/P1-7821456-0",
    notificationUrl: "https://careers.marriott.com/guest-service-associate/job/P1-7821456-0",
    isNewJob: true,
    tags: ["Marriott", "Guest Service Associate", "Hospitality", "Hotel Management", "Mumbai", "12th Pass"],
    description: `## Marriott International — Guest Service Associate (Mumbai, Full-Time)

Marriott International invites applications for Guest Service Associate (Job ID: 26155801) in Mumbai to deliver warm, world-class hospitality experiences across Front Office and Guest Relations operations.

### 📌 Key Responsibilities
- Greet, register, and assign rooms to arriving VIP and Marriott Bonvoy loyalty guests.
- Handle check-in/check-out billing, concierge inquiries, room service coordination, and guest feedback logs.
- Maintain Marriott brand grooming, service recovery standards, and multi-department coordination.

### 💡 Expected Hospitality Interview Questions
- "How do you handle an exhausted international guest whose reserved room type is temporarily unavailable?"
- Understanding Marriott Bonvoy loyalty tiers and personalized welcome touches.
- Managing peak check-in queues calmly while maintaining billing accuracy.`
  }
];

async function uploadBatch() {
  console.log('Connecting to MongoDB Atlas...');
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected successfully!');

  let added = 0;
  let skipped = 0;

  for (const job of DEC3_NEW_JOBS) {
    // Check both exact title and applyUrl (excluding generic careers.accenture search URL so all 4 distinct Accenture roles insert cleanly)
    const query = [{ title: job.title }];
    if (job.applyUrl && !job.applyUrl.includes('accenture.com/in-en/careers/jobsearch') && !job.applyUrl.includes('upsconline.nic.in')) {
      query.push({ applyUrl: job.applyUrl });
    }

    const existing = await Job.findOne({ $or: query });

    if (existing) {
      console.log(`[SKIPPED - DUPLICATE] "${job.title}" already exists (ID: ${existing._id})`);
      skipped++;
    } else {
      const created = await Job.create(job);
      console.log(`[ADDED] "${created.title}" -> ID: ${created._id}`);
      added++;
    }
  }

  console.log('\n========================================');
  console.log(`Dec 3 Batch Summary:`);
  console.log(`Newly Added: ${added}`);
  console.log(`Skipped Duplicates: ${skipped}`);
  const total = await Job.countDocuments();
  console.log(`Total active jobs in MongoDB Atlas: ${total}`);
  console.log('========================================\n');

  await mongoose.disconnect();
}

uploadBatch().catch(err => {
  console.error('Upload error:', err);
  process.exit(1);
});
