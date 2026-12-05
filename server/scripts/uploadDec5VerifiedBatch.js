const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const Job = require('../models/Job');

const DEC5_VERIFIED_JOBS = [
  // ==========================================
  // SECTION 1: VERIFIED STATE & JUDICIAL GOVT
  // ==========================================
  {
    title: "UPPSC Judicial Service Civil Judge (Junior Division) Recruitment 2026 (Advt. A-6/E-1/2026)",
    department: "Uttar Pradesh Public Service Commission (UPPSC)",
    category: "govt",
    sector: "JUDICIAL & LEGAL SERVICES",
    state: "Uttar Pradesh",
    states: ["Uttar Pradesh", "All India"],
    qualification: "Bachelor of Laws (LL.B.) Degree from a Recognized University",
    qualifications: ["LL.B.", "Law Graduate", "B.A. LL.B."],
    salary: "Pay Level J-1 (₹77,840 - ₹1,36,520 Revised Judicial Pay Scale + Allowances)",
    vacancies: 365,
    lastDate: "2026-12-21",
    dayNumber: 1,
    ageLimit: "22 - 35 Years (Age relaxation applicable as per UP Govt rules)",
    selectionProcess: "Stage 1: Preliminary Objective Exam -> Stage 2: Main Written Examination -> Stage 3: Viva-Voce (Personal Interview).",
    eligibility: "Bachelor's Degree in Law (LL.B.) from a University established by law in UP or any recognized Indian University. Valid One Time Registration (OTR) on UPPSC portal mandatory.",
    applyUrl: "https://uppsc.up.nic.in/CandidatePages/Notifications.aspx",
    notificationUrl: "https://uppsc.up.nic.in/CandidatePages/Notifications.aspx",
    isNewJob: true,
    tags: ["UPPSC", "PCS-J", "Civil Judge", "Judicial Service", "Law Jobs", "LLB", "Uttar Pradesh"],
    description: `## UPPSC U.P. Judicial Service Civil Judge (Junior Division) Examination 2026

Uttar Pradesh Public Service Commission (UPPSC) has invited online applications under Advertisement No. A-6/E-1/2026 for Civil Judge (Junior Division / PCS-J) recruitment.

### 📌 Key Dates & OTR Requirement
- **Notification & Application Start:** 20 November 2026
- **Last Date to Apply Online & Fee Payment:** 21 December 2026
- **Correction Window Last Date:** 28 December 2026
- **OTR Mandatory:** Candidates must generate a UPPSC One Time Registration (OTR) number prior to form submission.

### 📝 Selection Stages & Exam Pattern
1. **Preliminary Exam:** Paper-I (General Knowledge — 150 Marks) & Paper-II (Law — 300 Marks covering Constitution, CPC, CrPC/BNSS, Evidence/BSA, IPC/BNS, Contract & Transfer of Property).
2. **Mains Descriptive Exam:** GK, Language (English/Hindi précis & translation), Substantive Law, Procedure & Evidence, Penal, Revenue & Local Laws.
3. **Viva-Voce (Interview):** 100 Marks testing judicial temperament, legal reasoning, and latest Supreme Court landmark rulings.

### 💡 Expected Judicial Interview Topics
- Transition from IPC/CrPC/Evidence Act to Bharatiya Nyaya Sanhita (BNS), BNSS, and Bharatiya Sakshya Adhiniyam (BSA).
- Framing of issues under Order XIV CPC and bail jurisprudence under Section 480 BNSS.`
  },
  {
    title: "UKSSSC Uniformed Group C Constable, Fireman & Forest Guard Recruitment 2026 (1,694 Posts)",
    department: "Uttarakhand Subordinate Service Selection Commission (UKSSSC)",
    category: "govt",
    sector: "DEFENCE & POLICE",
    state: "Uttarakhand",
    states: ["Uttarakhand"],
    qualification: "12th Pass (Intermediate) from Recognized Board",
    qualifications: ["12th Pass", "Intermediate"],
    salary: "₹21,700 - ₹69,100 / month (Pay Level 3 + Allowances)",
    vacancies: 1694,
    lastDate: "2026-12-25",
    dayNumber: 2,
    ageLimit: "18 - 25/28/30/35 Years (Post-wise as on 01-07-2026; Forest Guard upper age 28 yrs)",
    selectionProcess: "Physical Standard Test (PST) & Physical Efficiency Test (PET) -> Written Objective Examination (Tentative Exam Date: 04 April 2027) -> Document Verification & Medical.",
    eligibility: "Passed Class 12th (Intermediate) or equivalent. Must fulfill Uttarakhand domicile/schooling/employment exchange registration criteria as specified in Advt. No. 84/2026.",
    applyUrl: "https://sssc.uk.gov.in/",
    notificationUrl: "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/20261117947374675.pdf",
    isNewJob: true,
    tags: ["UKSSSC", "Uttarakhand Police", "Constable", "Fireman", "Forest Guard", "12th Pass"],
    description: `## UKSSSC Uniformed Group C Recruitment 2026 (Advt. No. 84/UKSSSC/2026 — 1,694 Posts)

Uttarakhand Subordinate Service Selection Commission (UKSSSC) invites online applications for 1,694 uniformed Group C positions across Police, Fire, Forest, Excise, Prisons, and Transport departments.

### 📌 Key Dates & Posts Included
- **Online Application:** 25 November 2026 to 25 December 2026
- **Correction Window:** 28 December to 30 December 2026
- **Tentative Written Exam:** 04 April 2027
- **Posts Covered:** District Police/PAC/IRB Constable, Fireman, Forest Guard, Special Tiger Guard, Jail Warder (Female), Secretariat Guard, Excise Constable, and Transport Constable.

### 🏃 Physical & Written Exam Focus
- **Physical Efficiency Test (PET):** Cricket ball throw, long jump, chin-ups/pull-ups, 3 km run (male) / 200m & shuttle race (female).
- **Written Test (100 Marks):** General Hindi (20), General Knowledge & Reasoning (40), Uttarakhand Geography, History, Culture & Economy (40).`
  },
  {
    title: "UKSSSC Sub-Inspector, Platoon Commander & Excise SI Recruitment 2026 (200 Posts)",
    department: "Uttarakhand Subordinate Service Selection Commission (UKSSSC)",
    category: "govt",
    sector: "DEFENCE & POLICE",
    state: "Uttarakhand",
    states: ["Uttarakhand"],
    qualification: "Bachelor's Degree / B.Sc. / 12th Pass (Post-Specific)",
    qualifications: ["Graduate", "Any Graduate", "B.Sc.", "12th Pass"],
    salary: "₹44,900 - ₹1,42,400 (Level 7 for SI/Platoon Cmdr) | ₹29,200 - ₹92,300 (Excise SI)",
    vacancies: 200,
    lastDate: "2026-12-31",
    dayNumber: 3,
    ageLimit: "21 - 35 Years (SI/Platoon Cmdr) | 21 - 42 Years (Excise SI) as on 01-07-2026",
    selectionProcess: "Physical Measurement & Efficiency Test (PST/PET) -> Written Competitive Examination (Tentative Date: 18 April 2027) -> Medical & Verification.",
    eligibility: "Civil Police SI, Intelligence SI & Platoon Commander: Any Bachelor's Degree. Fire Station Second Officer: B.Sc. Degree. Excise Sub-Inspector: 12th Pass (Intermediate).",
    applyUrl: "https://sssc.uk.gov.in/",
    notificationUrl: "https://cdnbbsr.s3waas.gov.in/s34ffd0e19d2069412274bd3025b0e176c/uploads/2026/11/202611251036354999.pdf",
    isNewJob: true,
    tags: ["UKSSSC", "Sub Inspector", "Uttarakhand SI", "Platoon Commander", "Police Jobs", "Graduate"],
    description: `## UKSSSC Sub-Inspector & Platoon Commander Recruitment 2026 (Advt. No. 85/UKSSSC/2026 — 200 Posts)

UKSSSC has opened applications from 01 December to 31 December 2026 for 200 officer-level uniformed Group C posts across Uttarakhand Police, Fire Services, PAC/IRB, and Excise Department.

### 📌 Vacancy & Pay Breakdown (Total: 200 Posts)
- **Civil Police Sub-Inspector:** 93 Posts (₹44,900 – ₹1,42,400)
- **Intelligence Sub-Inspector:** 19 Posts (₹44,900 – ₹1,42,400)
- **Platoon Commander (PAC/IRB/SDRF):** 81 Posts (₹44,900 – ₹1,42,400)
- **Fire Station Second Officer:** 5 Posts (₹44,900 – ₹1,42,400)
- **Excise Sub-Inspector:** 2 Posts (₹29,200 – ₹92,300)

### 📝 Written Exam & Physical Readiness
- **Tentative Written Exam Date:** 18 April 2027.
- **Exam Syllabus:** General Hindi, General Intelligence & Reasoning, General Awareness, Quantitative Aptitude, and Uttarakhand Regional Affairs.`
  },

  // ==========================================
  // SECTION 3: VERIFIED GOVT & RESEARCH INSTITUTIONS
  // ==========================================
  {
    title: "Kerala PSC — Assistant Motor Vehicle Inspector (Special ST Recruitment — Cat. 184/2026)",
    department: "Kerala Motor Vehicles Department / Kerala Public Service Commission (KPSC)",
    category: "govt",
    sector: "ENGINEERING & INFRASTRUCTURE",
    state: "Kerala",
    states: ["Kerala"],
    qualification: "SSLC (10th) + Diploma in Automobile or Mechanical Engineering + Driving Licence",
    qualifications: ["Diploma in Automobile Engineering", "Diploma in Mechanical Engineering", "10th Pass"],
    salary: "₹45,600 - ₹95,600 / month (Kerala State Scale)",
    vacancies: 3,
    lastDate: "2026-12-16",
    dayNumber: 4,
    ageLimit: "21 - 45 Years (Special Recruitment exclusively for Scheduled Tribe candidates of Kerala)",
    selectionProcess: "OMR / Online Technical Examination -> Physical & Visual Standards Verification -> Practical Heavy Vehicle Driving Check & Document Verification.",
    eligibility: "SSLC pass + 3-year Diploma in Automobile Engineering or Mechanical Engineering. Valid Driving Licence authorizing driving of Motor Cycle, Heavy Goods Vehicle, and Heavy Passenger Motor Vehicle. Exclusively for ST candidates of Kerala.",
    applyUrl: "https://thulasi.psc.kerala.gov.in/thulasi/",
    notificationUrl: "https://www.keralapsc.gov.in/sites/default/files/2026-11/noti-184-26.pdf",
    isNewJob: true,
    tags: ["Kerala PSC", "AMVI", "Motor Vehicle Inspector", "Automobile Diploma", "Mechanical Diploma", "Kerala"],
    description: `## Kerala PSC — Assistant Motor Vehicle Inspector (Special ST Recruitment, Cat. 184/2026)

Kerala Public Service Commission (KPSC) invites online applications through Thulasi One-Time Registration for 3 vacancies of Assistant Motor Vehicle Inspector reserved specifically for Scheduled Tribe (ST) candidates of Kerala.

### 📌 Key Recruitment Details
- **Category Number:** 184/2026 | **Vacancies:** 3 Posts
- **Pay Scale:** ₹45,600 – ₹95,600 per month + State allowances
- **Last Date to Apply:** 16 December 2026

### 💡 Exam & Technical Interview Preparation
- **Motor Vehicles Act & Rules:** CMVR 1989 compliance, Bharat Stage VI emission norms, PUC testing limits, and fitness certificate inspection criteria.
- **Automobile Engineering:** Braking systems (ABS, air brakes), IC engine diagnostics, suspension geometry, and EV powertrain safety checks.`
  },
  {
    title: "Goa GSCERT — Junior Research Fellow (JRF) Walk-in Recruitment 2026",
    department: "Goa State Council of Educational Research and Training (GSCERT), Alto Porvorim",
    category: "govt",
    sector: "EDUCATION & ADMINISTRATION",
    state: "Goa",
    states: ["Goa"],
    qualification: "Master's Degree in Education (M.Ed.) with Min 55% Marks + Konkani Knowledge",
    qualifications: ["M.Ed.", "Master's Degree"],
    salary: "₹30,000 / month (Consolidated Contractual Stipend)",
    vacancies: 2,
    lastDate: "2026-12-07",
    dayNumber: 5,
    ageLimit: "As per Goa State Government Norms",
    selectionProcess: "Direct Walk-in Interview & Document Verification on 07 December 2026 (Reporting 10:00 AM - 11:00 AM at Room G-4, GSCERT, Alto Porvorim, Goa).",
    eligibility: "M.Ed. with minimum 55% marks and dissertation from a recognized university. Essential knowledge of Konkani language and valid Goa State Residence Certificate.",
    applyUrl: "https://www.goa.gov.in/citizen/recruitment/",
    notificationUrl: "https://www.goa.gov.in/citizen/recruitment/",
    isNewJob: true,
    tags: ["Goa Jobs", "GSCERT", "JRF", "Walk-in Interview", "M.Ed", "Education Research"],
    description: `## GSCERT Goa — Junior Research Fellow (JRF) Walk-in Drive (07 Dec 2026)

Goa State Council of Educational Research and Training (GSCERT), Alto Porvorim is conducting a walk-in interview for 2 contractual Junior Research Fellow positions for projects under PARAKH Rashtriya Sarvekshan and Foundational Literacy & Numeracy (FLN).

### 📌 Walk-in Details & Venue
- **Walk-in Date:** 07 December 2026 (Reporting: 10:00 AM – 11:00 AM; Interview: 10:30 AM – 1:30 PM)
- **Venue:** Room G-4, GSCERT, Alto Porvorim, Goa
- **Documents to Carry:** Bio-data, original mark sheets, self-attested copies, and valid Goa State Residence Certificate.

### 💡 Expected Walk-in Interview Topics
- NEP 2020 Foundational Literacy & Numeracy (NIPUN Bharat) assessment benchmarks.
- Educational survey sampling design, item analysis, and PARAKH competency rubrics.`
  },
  {
    title: "IISER Pune — Project Research Scientist I (Chemistry / Biology — Advt. 90/2026)",
    department: "Indian Institute of Science Education and Research (IISER Pune)",
    category: "govt",
    sector: "SCIENCE & MEDICAL RESEARCH",
    state: "Maharashtra",
    states: ["Maharashtra", "All India"],
    qualification: "1st Class PG Degree (Chemistry / Biology / Biotech) OR 2nd Class PG + Ph.D.",
    qualifications: ["M.Sc Chemistry", "M.Sc Biotechnology", "Ph.D.", "M.Tech"],
    salary: "₹56,000 / month + 30% HRA (Consolidated ICMR Project Emoluments)",
    vacancies: 1,
    lastDate: "2026-12-14",
    dayNumber: 6,
    ageLimit: "Up to 35 Years (Relaxation as per ICMR / GoI rules)",
    selectionProcess: "Walk-in Interview on 14 December 2026 at 09:30 AM at IISER Pune Campus.",
    eligibility: "First Class Post-Graduate Degree (including Integrated PG) in Chemistry, Biology, Biotechnology, Molecular Biology, or Virology; OR Second Class PG Degree with Ph.D. in relevant domain.",
    applyUrl: "https://www.iiserpune.ac.in/opportunities/opening?id=3319",
    notificationUrl: "https://www.iiserpune.ac.in/opportunities/opening?id=3319",
    isNewJob: true,
    tags: ["IISER Pune", "Research Scientist", "Chemistry", "Biotechnology", "ICMR", "Maharashtra"],
    description: `## IISER Pune — Project Research Scientist I (Advt. No. 90/2026)

IISER Pune invites eligible researchers for an ICMR-funded Chemistry/Biology project titled *"Developing a Framework to Design and in Vitro Validation of Drug-like Small Molecule Inhibitors for RNA Targets in Sexually Transmitted Diseases"* (Project Code: 34025743).

### 📌 Interview Schedule & Pay
- **Emoluments:** ₹56,000 + 30% HRA per month
- **Walk-in Interview Date & Time:** 14 December 2026, 09:30 AM at IISER Pune

### 💡 Expected Research Interview Focus
- Small-molecule RNA binding assays, virtual ligand screening, and medicinal chemistry SAR optimization.
- In-vitro biochemical validation, cell culture assays, and IC50 dose-response analysis.`
  },
  {
    title: "IISER Pune — ANRF Project Associate I (Chemistry / Material Science — Advt. 91/2026)",
    department: "Indian Institute of Science Education and Research (IISER Pune)",
    category: "govt",
    sector: "SCIENCE & MEDICAL RESEARCH",
    state: "Maharashtra",
    states: ["Maharashtra", "All India"],
    qualification: "Master's Degree in Chemistry, Physics or Material Science",
    qualifications: ["M.Sc Chemistry", "M.Sc Physics", "M.Tech Material Science"],
    salary: "₹30,000 - ₹37,000 / month + HRA (As per ANRF Guidelines)",
    vacancies: 1,
    lastDate: "2026-12-10",
    dayNumber: 7,
    ageLimit: "Up to 35 Years",
    selectionProcess: "Walk-in Interview on 10 December 2026 at 09:30 AM at IISER Pune.",
    eligibility: "Master's degree in Chemistry, Physics, Material Science, or allied disciplines from a recognized university. NET/GATE qualified candidates eligible for higher fellowship slab.",
    applyUrl: "https://www.iiserpune.ac.in/opportunities/opening?id=3320",
    notificationUrl: "https://www.iiserpune.ac.in/opportunities/opening?id=3320",
    isNewJob: true,
    tags: ["IISER Pune", "Project Associate", "ANRF", "Chemistry", "Material Science", "Pune"],
    description: `## IISER Pune — ANRF Project Associate I (Advt. No. 91/2026)

IISER Pune is recruiting a Project Associate-I under an Anusandhan National Research Foundation (ANRF) project on *"Metallic-to-Superconducting Interface in Hetero-Structured Thin Films of Metal-Organic Frameworks"* (Project Code: 34525792).

### 📌 Schedule & Fellowship
- **Fellowship:** ₹30,000 to ₹37,000 + HRA per month
- **Walk-in Date & Time:** 10 December 2026, 09:30 AM at IISER Pune

### 💡 Expected Technical Discussion Topics
- Thin-film MOF fabrication, surface characterization (PXRD, SEM, AFM, XPS), and electrical transport measurements.`
  },
  {
    title: "NIT Nagaland — Junior Research Fellow (JRF — Electronics & Instrumentation)",
    department: "National Institute of Technology (NIT Nagaland)",
    category: "govt",
    sector: "SCIENCE & MEDICAL RESEARCH",
    state: "Nagaland",
    states: ["Nagaland", "All India"],
    qualification: "B.E. / B.Tech / M.E. / M.Tech in ECE / EIE / EE (GATE/NET Preferred)",
    qualifications: ["B.E. / B.Tech", "M.E. / M.Tech", "ECE", "Instrumentation"],
    salary: "₹37,000 / month + 8% HRA (CSIR Project Fellowship)",
    vacancies: 1,
    lastDate: "2026-12-16",
    dayNumber: 1,
    ageLimit: "Up to 28 Years (Relaxation as per GoI/CSIR norms)",
    selectionProcess: "Email Application Screening (biswajit@nitnagaland.ac.in) -> Technical Research Interview.",
    eligibility: "Engineering degree in Electronics & Instrumentation / ECE / Electrical Engineering meeting CSIR-JRF fellowship norms.",
    applyUrl: "https://www.nitnagaland.ac.in/templates/g5_helium/PDF/RECRUITMENT/CSIR_JRF_Advertisement_2026.pdf",
    notificationUrl: "https://www.nitnagaland.ac.in/templates/g5_helium/PDF/RECRUITMENT/CSIR_JRF_Advertisement_2026.pdf",
    isNewJob: true,
    tags: ["NIT Nagaland", "JRF", "CSIR", "Electronics", "Instrumentation", "Research"],
    description: `## NIT Nagaland — Junior Research Fellow (CSIR Project — ECE & Instrumentation)

National Institute of Technology (NIT) Nagaland invites applications via email (\`biswajit@nitnagaland.ac.in\`) for 1 CSIR-funded Junior Research Fellow position in the Department of Electronics and Instrumentation Engineering.

### 📌 Key Details
- **Fellowship:** ₹37,000 per month + 8% HRA
- **Application Mode:** Email CV & supporting documents to \`biswajit@nitnagaland.ac.in\` on or before **16 December 2026**.`
  },

  // ==========================================
  // SECTION 4: INDEPENDENTLY VERIFIED STATE DRIVES
  // ==========================================
  {
    title: "GSSSB — Laboratory Technician Recruitment 2026 (Advt. 472/2026-27 — 227 Posts)",
    department: "Gujarat Subordinate Service Selection Board (GSSSB) / Health & Family Welfare Dept.",
    category: "govt",
    sector: "GUJARAT GOVT RECRUITMENT",
    state: "Gujarat",
    states: ["Gujarat"],
    qualification: "Bachelor's Degree in Chemistry / Microbiology / Biochemistry / Biotechnology or Diploma",
    qualifications: ["B.Sc Chemistry", "B.Sc Microbiology", "Biochemistry", "Biotechnology", "DMLT"],
    salary: "₹40,800 / month Fixed (First 5 Years) -> Level 5 (₹29,200 - ₹92,300)",
    vacancies: 227,
    lastDate: "2026-12-15",
    dayNumber: 2,
    ageLimit: "18 - 36 Years (as on 15-12-2026; Gujarat Govt category relaxations apply)",
    selectionProcess: "Competitive Written Examination (CBRT / OMR) -> Document Verification & Merit List.",
    eligibility: "Bachelor's degree in Chemistry, Microbiology, Biochemistry, or Biotechnology (or relevant medical lab technology diploma) from a recognized university + CCC computer proficiency + Gujarati/Hindi knowledge.",
    applyUrl: "https://ojas.gujarat.gov.in/",
    notificationUrl: "https://gsssb.gujarat.gov.in/",
    isNewJob: true,
    tags: ["GSSSB", "Gujarat Jobs", "OJAS", "Laboratory Technician", "Lab Tech", "Health Dept"],
    description: `## GSSSB Laboratory Technician Class-3 Recruitment 2026 (Advt. 472/2026-27 — 227 Posts)

Gujarat Subordinate Service Selection Board (GSSSB), Gandhinagar invites online applications through OJAS for 227 posts of Laboratory Technician under the Health and Family Welfare Department, Government of Gujarat.

### 📌 Important Dates & Pay
- **Online Application:** 01 December 2026 to 15 December 2026 (11:59 PM)
- **Fee Payment Last Date:** 18 December 2026
- **Pay Structure:** ₹40,800 fixed monthly pay for 5 years, followed by Pay Level-5 (₹29,200 – ₹92,300).

### 💡 Exam & Subject Preparation
- **Technical Syllabus:** Clinical hematology, microbiology staining & culture media, clinical biochemistry analyzers, serology, biosafety & biomedical waste rules, plus Gujarat GK, Reasoning & Gujarati/English grammar.`
  },
  {
    title: "GSSSB — Guest House Manager Grade-2 Recruitment 2026 (Special PwD Drive, Gujarat)",
    department: "Gujarat Subordinate Service Selection Board (GSSSB)",
    category: "govt",
    sector: "GUJARAT GOVT RECRUITMENT",
    state: "Gujarat",
    states: ["Gujarat"],
    qualification: "Degree or Diploma in Hotel Management / Catering Technology / Hospitality",
    qualifications: ["BHM", "Hotel Management Diploma", "Tourism & Hospitality"],
    salary: "₹40,800 / month Fixed (5 Years) -> Level 5 (₹29,200 - ₹92,300)",
    vacancies: 1,
    lastDate: "2026-12-15",
    dayNumber: 3,
    ageLimit: "Up to 37 Years (Special Drive for Low Vision PwD Category 40% - 70%)",
    selectionProcess: "Written Examination / Merit Screening -> Document & Medical Board Verification.",
    eligibility: "Degree or Diploma in Hotel Management & Catering Technology / Hospitality with computer proficiency and Gujarati/Hindi knowledge. Reserved exclusively for Low Vision (LV) PwD candidates.",
    applyUrl: "https://ojas.gujarat.gov.in/",
    notificationUrl: "https://gsssb.gujarat.gov.in/",
    isNewJob: true,
    tags: ["GSSSB", "Gujarat", "OJAS", "Guest House Manager", "Hotel Management", "PwD"],
    description: `## GSSSB Guest House Manager Grade-2 Class-3 (Special PwD Recruitment — 2026)

GSSSB invites online applications on OJAS (01 Dec to 15 Dec 2026) for Manager (Guest House / Rest House) Grade-2, Class-3 reserved under Special Recruitment for Persons with Disabilities (Low Vision: 40%–70%).`
  },
  {
    title: "BPSC — Assistant Education Development Officer (AEDO) Recruitment 2026 (Advt. 16/2026 — 935 Posts)",
    department: "Bihar Public Service Commission (BPSC), Patna / Education Department",
    category: "govt",
    sector: "EDUCATION & ADMINISTRATION",
    state: "Bihar",
    states: ["Bihar", "All India"],
    qualification: "Bachelor's Degree in Any Discipline from Recognized University",
    qualifications: ["Any Graduate", "B.A.", "B.Sc.", "B.Com", "B.Tech"],
    salary: "₹29,200 - ₹92,300 / month (Pay Level 5 + Bihar State Allowances)",
    vacancies: 935,
    lastDate: "2026-12-31",
    dayNumber: 4,
    ageLimit: "21 - 37 Years (UR Male) | 21 - 40 Years (BC/EBC/Female) | 21 - 42 Years (SC/ST)",
    selectionProcess: "Preliminary Objective Examination -> Main Written Examination -> Document Verification.",
    eligibility: "Graduate degree or equivalent qualification from a recognized Indian university. Open to eligible Indian citizens.",
    applyUrl: "https://bpsconline.bihar.gov.in/",
    notificationUrl: "https://bpsc.bihar.gov.in/",
    isNewJob: true,
    tags: ["BPSC", "AEDO", "Bihar Jobs", "Graduate Jobs", "Education Officer", "Level 5"],
    description: `## BPSC Assistant Education Development Officer (AEDO) Recruitment 2026 (Advt. 16/2026 — 935 Posts)

Bihar Public Service Commission (BPSC) has released Advertisement No. 16/2026 for 935 posts of Assistant Education Development Officer (AEDO) in the Education Department, Government of Bihar.

### 📌 Key Dates & Salary
- **Application Window:** 01 December 2026 to 31 December 2026 (Fee payment by 30 Dec 2026)
- **Pay Matrix:** Pay Level-5 (Basic ₹29,200 + DA, HRA, Medical)

### 💡 Exam Focus Areas
- General Studies, Bihar History & Geography, Indian Polity, NEP 2020 school governance, Elementary Maths & Reasoning, and General Hindi/English.`
  },
  {
    title: "Andhra Pradesh Police Constable, Firemen & Warder Recruitment 2026 (SLPRB — 1,156 Posts)",
    department: "State Level Police Recruitment Board, Andhra Pradesh (SLPRB AP)",
    category: "govt",
    sector: "DEFENCE & POLICE",
    state: "Andhra Pradesh",
    states: ["Andhra Pradesh", "All India"],
    qualification: "10+2 (Intermediate) Pass from Recognized Board",
    qualifications: ["12th Pass", "Intermediate"],
    salary: "₹21,700 - ₹69,100 / month (AP Police Pay Scale + Allowances)",
    vacancies: 1156,
    lastDate: "2026-12-16",
    dayNumber: 5,
    ageLimit: "18 - 24 Years (Constables) | 18 - 32 Years (Firemen & Warders) + Category Relaxations",
    selectionProcess: "Preliminary Written Test (31 Jan 2027) -> Physical Measurement Test (PMT) -> Physical Efficiency Test (PET) -> Final Written Examination.",
    eligibility: "Passed Intermediate (10+2) or equivalent exam. Must meet AP Police physical height, chest, and visual standards.",
    applyUrl: "https://slprb.ap.gov.in/",
    notificationUrl: "https://slprb.ap.gov.in/",
    isNewJob: true,
    tags: ["AP Police", "SLPRB AP", "Constable", "Fireman", "12th Pass", "Andhra Pradesh"],
    description: `## SLPRB Andhra Pradesh — SCT Constable, Firemen & Warder Recruitment 2026 (Rc.No.91/SLPRB/Rect.2/2026 — 1,156 Posts)

SLPRB Andhra Pradesh invites online applications from 27 Nov to 16 Dec 2026 (5:00 PM) for 1,156 uniformed vacancies across Police, Fire, and Prisons departments.

### 📌 Post-Wise Vacancies (1,156 Total)
- **SCT Police Constable (Civil):** 542 | **Armed Reserve (AR):** 285
- **Firemen (SDRFS):** 158 | **Warder (Men):** 150 | **Warder (Women):** 21
- **Preliminary Written Test Date:** 31 January 2027 (10:00 AM to 1:00 PM).`
  },
  {
    title: "Bihar Vidhan Sabha — Junior Secretariat Assistant (JSA) Recruitment 2026 (Advt. 01/2026)",
    department: "Bihar Vidhan Sabha Secretariat, Patna",
    category: "govt",
    sector: "ADMINISTRATION",
    state: "Bihar",
    states: ["Bihar", "All India"],
    qualification: "10+2 (Intermediate) + Hindi & English Typing Proficiency",
    qualifications: ["12th Pass", "Intermediate"],
    salary: "₹19,900 - ₹63,200 / month (Pay Level 2 + Secretariat Allowances)",
    vacancies: 15,
    lastDate: "2026-12-06",
    dayNumber: 6,
    ageLimit: "18 - 37 Years (UR Male) + Bihar Govt Category Relaxations",
    selectionProcess: "Preliminary CBT/OMR Exam -> Hindi & English Computer Typing Test -> Document Verification.",
    eligibility: "Passed Intermediate (10+2) or equivalent. Typing proficiency in Hindi & English on computer required during skill test stage.",
    applyUrl: "https://blasrecruit.in/",
    notificationUrl: "https://vidhansabha.bihar.gov.in/",
    isNewJob: true,
    tags: ["Bihar Vidhan Sabha", "JSA", "Junior Secretariat Assistant", "12th Pass", "Patna"],
    description: `## Bihar Vidhan Sabha Junior Secretariat Assistant (JSA) Recruitment 2026 (Advt. 01/2026 — 15 Posts)

Bihar Vidhan Sabha Secretariat, Patna invites online applications via \`blasrecruit.in\` up to **06 December 2026** for 15 permanent posts of Junior Secretariat Assistant (Pay Level-2: ₹19,900 – ₹63,200).

### 📌 Exam & Typing Skill Test
- **Written Test:** General Studies, General Science & Maths, Mental Ability / Reasoning.
- **Skill Test:** Computer Typing Test in Hindi & English + MS Office proficiency check.`
  },
  {
    title: "KEA Karnataka — Assistant Public Prosecutor & AGP Recruitment 2026 (320 Posts)",
    department: "Karnataka Examinations Authority (KEA) / Dept. of Prosecutions",
    category: "govt",
    sector: "JUDICIAL & LEGAL SERVICES",
    state: "Karnataka",
    states: ["Karnataka"],
    qualification: "LL.B. Degree + Minimum 3 Years Practice as Advocate",
    qualifications: ["LL.B.", "Law Graduate"],
    salary: "₹69,250 - ₹1,34,200 / month (Group-B Karnataka Pay Scale)",
    vacancies: 320,
    lastDate: "2026-12-15",
    dayNumber: 7,
    ageLimit: "25 - 42 Years (Relaxation as per Karnataka Govt rules)",
    selectionProcess: "Preliminary Exam (Tentative Feb 2027) -> Main Written Law Examination -> Viva-Voce / Oral Interview.",
    eligibility: "Degree in Law (LL.B.) from a recognized University AND active enrollment as an Advocate with minimum 3 years of continuous practice. Proficiency in Kannada mandatory.",
    applyUrl: "https://cetonline.karnataka.gov.in/kea/",
    notificationUrl: "https://cetonline.karnataka.gov.in/kea/",
    isNewJob: true,
    tags: ["KEA", "Karnataka", "Assistant Public Prosecutor", "APP", "Law Jobs", "LLB"],
    description: `## KEA Karnataka — Assistant Public Prosecutor-cum-AGP Recruitment 2026 (320 Posts)

Karnataka Examinations Authority (KEA) invites online applications for 320 Group-B posts of Assistant Public Prosecutor-cum-Assistant Government Pleader (268 RPC + 52 Kalyana-Karnataka Cadre).

### 📌 Key Dates & Pay
- **Last Date to Apply Online:** 15 December 2026 (Fee payment till 16 Dec 2026)
- **Pay Scale:** ₹69,250 – ₹1,34,200 per month

### 💡 Interview & Mains Preparation
- Criminal trial prosecution strategy, framing of charges, examination-in-chief, cross-examination under BSA/CrPC/BNSS, and Constitutional writs.`
  },
  {
    title: "Tamil Nadu (TNRD) — Village Panchayat Secretary Recruitment 2026 (2,060 Posts)",
    department: "Rural Development and Panchayat Raj Department (TNRD), Govt. of Tamil Nadu",
    category: "govt",
    sector: "ADMINISTRATION",
    state: "Tamil Nadu",
    states: ["Tamil Nadu"],
    qualification: "10th / SSLC Pass with Tamil as Mandatory Subject",
    qualifications: ["10th Pass", "SSLC"],
    salary: "₹15,900 - ₹50,400 / month (Tamil Nadu State Pay Matrix + Allowances)",
    vacancies: 2060,
    lastDate: "2026-12-18",
    dayNumber: 1,
    ageLimit: "18 - 35 Years (Relaxation per TN Govt rules)",
    selectionProcess: "Application Scrutiny & Shortlisting -> Direct Personal Interview (19 - 21 Jan 2027) — No Written Examination.",
    eligibility: "Passed SSLC (10th Class) or equivalent with Tamil language proficiency. Local block/district residency rules apply as per TNRD district notifications.",
    applyUrl: "https://tnrd.tn.gov.in/",
    notificationUrl: "https://tnrd.tn.gov.in/",
    isNewJob: true,
    tags: ["TNRD", "Tamil Nadu", "Village Panchayat Secretary", "10th Pass", "No Exam"],
    description: `## Tamil Nadu Rural Development (TNRD) — Village Panchayat Secretary Recruitment 2026 (2,060 Posts)

Government of Tamil Nadu Rural Development & Panchayat Raj Department invites fresh online applications (04 Dec to 18 Dec 2026) across Tamil Nadu districts (except Chennai) for ~2,060 Village Panchayat Secretary posts.

### 📌 Key Schedule (Direct Interview — No Written Test)
- **Last Date to Apply Online:** 18 December 2026
- **Interview Dates:** 19 to 21 January 2027 (Call letters on 05 Jan 2027; Final Appointment Orders: 27 Jan 2027).
- **Note:** Candidates who applied under earlier notifications need not re-apply.`
  },
  {
    title: "OPSC Odisha — Insurance Medical Officer (IMO) Recruitment 2026 (58 Posts)",
    department: "Odisha Public Service Commission (OPSC) / Labour & ESI Department",
    category: "govt",
    sector: "HEALTHCARE & MEDICAL RESEARCH",
    state: "Odisha",
    states: ["Odisha"],
    qualification: "MBBS Degree + Odisha Medical Council Registration + Odia Proficiency",
    qualifications: ["MBBS"],
    salary: "₹56,100 / month Starting Basic (Level 12, Cell-1 ORSP + DA & Allowances)",
    vacancies: 58,
    lastDate: "2026-12-24",
    dayNumber: 2,
    ageLimit: "21 - 42 Years (as on 01-01-2026; category relaxations apply)",
    selectionProcess: "Written Competitive Examination (Tentative Date: 21 Feb 2027) -> Document Verification.",
    eligibility: "MBBS or equivalent degree, completion of compulsory rotating internship, valid registration with Odisha Medical Council, and ability to read, write, and speak Odia.",
    applyUrl: "https://www.opsc.gov.in/",
    notificationUrl: "https://www.opsc.gov.in/",
    isNewJob: true,
    tags: ["OPSC", "Odisha", "Medical Officer", "MBBS", "IMO", "Healthcare"],
    description: `## OPSC Odisha — Insurance Medical Officer (IMO) Group-A Recruitment 2026 (58 Posts)

Odisha Public Service Commission (OPSC) invites online applications (09 Dec to 24 Dec 2026, 5:00 PM) for 58 Group-A (Junior Branch) Insurance Medical Officer posts under Labour & ESI Department, Odisha.

### 📌 Key Schedule & Pay
- **Pay Scale:** Level-12 Cell-1 (₹56,100 basic + DA + allowances)
- **Tentative Written Exam:** 21 February 2027`
  },
  {
    title: "AIIMS Rajkot — VRDL Project Recruitment 2026 (Research Scientist, Lab Tech & DEO — 6 Posts)",
    department: "All India Institute of Medical Sciences (AIIMS), Rajkot, Gujarat",
    category: "govt",
    sector: "HEALTHCARE & MEDICAL RESEARCH",
    state: "Gujarat",
    states: ["Gujarat", "All India"],
    qualification: "MBBS/M.Sc / B.Sc MLT / DMLT / Graduate with Computer Skills (Post-Specific)",
    qualifications: ["Graduate", "DMLT", "B.Sc MLT", "M.Sc Microbiology", "MBBS"],
    salary: "₹20,000 - ₹56,000+ / month (DEO ₹20,000 | Lab Tech ₹28,000 + HRA)",
    vacancies: 6,
    lastDate: "2026-12-15",
    dayNumber: 3,
    ageLimit: "25 - 40 Years (Post-specific)",
    selectionProcess: "Online Form Shortlisting -> Walk-in / Personal Interview & Document Verification.",
    eligibility: "Post-specific qualifications for DHR-ICMR Viral Research & Diagnostic Laboratory (VRDL) contractual roles (Research Scientist, Research Assistant/Staff Nurse, Lab Technician/PTS-III, Data Entry Operator).",
    applyUrl: "https://www.aiimsrajkot.edu.in/",
    notificationUrl: "https://www.aiimsrajkot.edu.in/",
    isNewJob: true,
    tags: ["AIIMS Rajkot", "Gujarat Jobs", "Lab Technician", "DEO", "VRDL", "Medical Jobs"],
    description: `## AIIMS Rajkot — DHR-ICMR VRDL Project Recruitment 2026 (6 Posts)

AIIMS Rajkot invites online applications up to **15 December 2026 (5:00 PM)** via official portal notification Google Form for contractual roles in the Viral Research and Diagnostic Laboratory (VRDL): Research Scientist, Lab Technician/PTS-III (₹28,000 + HRA), Research Assistant/Staff Nurse, and Data Entry Operator (₹20,000).`
  },
  {
    title: "Meghalaya PSC (MPSC) — Stenographer Grade-III Recruitment 2026 (18 Posts)",
    department: "Meghalaya Public Service Commission (MPSC), Shillong",
    category: "govt",
    sector: "ADMINISTRATION",
    state: "Meghalaya",
    states: ["Meghalaya", "All India"],
    qualification: "Any Graduate + Minimum 80 WPM Shorthand Speed",
    qualifications: ["Any Graduate", "Stenography / Shorthand"],
    salary: "₹37,800 - ₹89,400 / month (Meghalaya Pay Matrix Level 8)",
    vacancies: 18,
    lastDate: "2026-12-26",
    dayNumber: 4,
    ageLimit: "18 - 32 Years (as on 01-01-2026; SC/ST +5 yrs)",
    selectionProcess: "Speed & Shorthand Skill Test (80 WPM) -> Written Examination -> Personal Interview.",
    eligibility: "Bachelor's degree in any discipline from a recognized university with minimum 80 words per minute shorthand transcription speed.",
    applyUrl: "https://mpsc.meghalaya.gov.in/",
    notificationUrl: "https://mpsc.meghalaya.gov.in/",
    isNewJob: true,
    tags: ["MPSC", "Meghalaya", "Stenographer", "Graduate", "Shillong", "Govt Jobs"],
    description: `## Meghalaya PSC (MPSC) — Stenographer Grade-III Recruitment 2026 (18 Posts)

MPSC invites online applications up to **26 December 2026 (5:00 PM)** for 18 Stenographer Grade-III vacancies (8 fresh + 10 backlog) across Meghalaya Secretariat and Heads of Departments (Pay Level-8).`
  },

  // ==========================================
  // SECTION 5: VERIFIED PRIVATE JOBS
  // ==========================================
  {
    title: "Cipla — Junior Officer, Production (Rangpo, Sikkim — Job ID 107267)",
    department: "Cipla Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Sikkim",
    states: ["Sikkim"],
    qualification: "B.Pharm (3 - 4 Years Experience, Min 2 Years Pharma Manufacturing)",
    qualifications: ["B.Pharm"],
    salary: "As per Company & Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-31",
    dayNumber: 5,
    ageLimit: "23 - 35 Years",
    selectionProcess: "Online Application Review -> HR Screening -> Formulation Production & cGMP Technical Interview -> Plant Lead Round.",
    eligibility: "B.Pharm graduate with 3–4 years overall experience including at least 2 years in pharmaceutical formulation manufacturing, BMR/BPR documentation, and deviation/CAPA handling.",
    applyUrl: "https://careers.cipla.com/job/Rangpo-Junior-Officer-Production-Sikk/1369790766/",
    notificationUrl: "https://careers.cipla.com/job/Rangpo-Junior-Officer-Production-Sikk/1369790766/",
    isNewJob: true,
    tags: ["Cipla", "Pharma Jobs", "Production", "B.Pharm", "Sikkim", "GMP"],
    description: `## Cipla Limited — Junior Officer, Production (Rangpo, Sikkim — Job ID: 107267)

Cipla Limited is hiring a Junior Officer – Formulation Manufacturing at its Rangpo, Sikkim plant (Posted 01-12-2026; Jobopedia rolling expiry 31-12-2026).

### 📌 Responsibilities & Interview Prep
- Monitor batch granulation, compression, coating, or capsule filling operations per cGMP norms.
- Maintain real-time BMR/BPR entries, handle line clearance, process deviations, and CAPA closure.
- **Interview Focus:** Granulation endpoint troubleshooting, friability/hardness/weight variation IPC checks, and ALCOA+ batch record compliance.`
  },
  {
    title: "Cipla — Junior Operator, Production (Rangpo, Sikkim — Job ID 107521)",
    department: "Cipla Limited",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Sikkim",
    states: ["Sikkim"],
    qualification: "Diploma in Pharmacy (D.Pharm) or Diploma in Mechanical Engineering (0 - 2 Years Exp)",
    qualifications: ["D.Pharm", "Diploma in Mechanical Engineering"],
    salary: "As per Company & Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2027-01-01",
    dayNumber: 6,
    ageLimit: "19 - 30 Years",
    selectionProcess: "Application Screening -> HR Discussion -> Technical Machine & GMP Operation Interview.",
    eligibility: "Diploma in Pharmacy or Diploma in Mechanical Engineering with 0 to 2 years experience (Freshers welcome) in pharma production equipment operation and GMP documentation.",
    applyUrl: "https://careers.cipla.com/job/Rangpo-Junior-Operator-Production-Sikk/1371175666/",
    notificationUrl: "https://careers.cipla.com/job/Rangpo-Junior-Operator-Production-Sikk/1371175666/",
    isNewJob: true,
    tags: ["Cipla", "Junior Operator", "D.Pharm", "Mechanical Diploma", "Freshers", "Sikkim"],
    description: `## Cipla Limited — Junior Operator, Production (Rangpo, Sikkim — Job ID: 107521)

Cipla Limited invites D.Pharm and Mechanical Diploma candidates (0–2 years experience) for Junior Operator – Production at Rangpo, Sikkim (Posted 02-12-2026; rolling expiry 01-01-2027).

### 📌 Responsibilities & Interview Prep
- Operate tablet compression, blistering, or coating machinery following SOPs, cleanroom gowning, and safety interlock checks.
- Record machine logbooks accurately and perform basic preventive maintenance.`
  },
  {
    title: "Ergomed (PrimeVigilance) — Pharmacovigilance Associate / Officer (Walk-in Pune)",
    department: "PrimeVigilance / Ergomed",
    category: "private",
    sector: "PHARMA & HEALTHCARE",
    state: "Maharashtra",
    states: ["Maharashtra"],
    qualification: "Life Sciences / B.Pharm / M.Pharm + Min 1 Year in Veeva Safety Vault (1.5 - 10 Yrs Exp)",
    qualifications: ["B.Pharm", "M.Pharm", "Life Sciences", "Pharm.D"],
    salary: "As per Company & Industry Standards (Not Disclosed by Employer)",
    vacancies: 5,
    lastDate: "2026-12-13",
    dayNumber: 7,
    ageLimit: "22 - 40 Years",
    selectionProcess: "Walk-in Interview on 06 Dec 2026 & 13 Dec 2026 (9:00 AM - 10:00 AM) at Baner, Pune -> Technical ICSR & Veeva Vault Assessment -> HR Round.",
    eligibility: "Life Sciences, Pharmacy, or healthcare degree with 1.5 to 10 years Pharmacovigilance ICSR experience, including mandatory minimum 1 year hands-on experience in Veeva Safety Vault.",
    applyUrl: "https://jobs.smartrecruiters.com/ergomed/744000164318395",
    notificationUrl: "https://jobs.smartrecruiters.com/ergomed/744000164318395",
    isNewJob: true,
    tags: ["Ergomed", "PrimeVigilance", "Pharmacovigilance", "Veeva Vault", "ICSR", "Pune", "Walk-in"],
    description: `## PrimeVigilance / Ergomed — Pharmacovigilance Associate / Officer (Pune Walk-in)

PrimeVigilance (Ergomed) is conducting Walk-in Interviews in Pune for ICSR Management specialists experienced in **Veeva Safety Vault**.

### 📌 Walk-in Dates & Venue
- **Walk-in Dates:** 06 December 2026 & 13 December 2026
- **Reporting Time:** 9:00 AM – 10:00 AM
- **Venue:** Sadanand Business Centre, 8th Floor, Pashan Highway Side, Baner, Pune – 411045.

### 💡 Expected Pharmacovigilance Interview Questions
- Walk through the four mandatory criteria of a valid ICSR case and MedDRA coding hierarchy (SOC, HLGT, HLT, PT, LLT).
- Expedited 7-day vs. 15-day SUSAR reporting timelines and Seriousness vs. Listedness/Expectedness causality assessment in Veeva Vault Safety.`
  },
  {
    title: "Etihad Airways — Accounting & Compliance Officer (Mumbai)",
    department: "Etihad Airways",
    category: "private",
    sector: "FINANCE, ACCOUNTING & CONSULTING",
    state: "Maharashtra",
    states: ["Maharashtra"],
    qualification: "Bachelor's Degree in Accounting, Finance or Related Field (4 - 5 Years Airline Accounting Exp)",
    qualifications: ["B.Com", "M.Com", "CA Inter / CA", "MBA Finance"],
    salary: "As per Aviation Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-09",
    dayNumber: 1,
    ageLimit: "24 - 40 Years",
    selectionProcess: "Online Application (Closes 09 Dec 2026) -> HR Screening -> Airline Finance & Tax Compliance Panel Interview -> Final Selection.",
    eligibility: "Bachelor's degree in Accounting/Finance with 4 to 5 years of direct experience in airline revenue accounting, BSP reconciliations, GST/TDS statutory compliance, and audit controls.",
    applyUrl: "https://jobs.smartrecruiters.com/etihadairways5/744000163677479",
    notificationUrl: "https://jobs.smartrecruiters.com/etihadairways5/744000163677479",
    isNewJob: true,
    tags: ["Etihad Airways", "Aviation", "Accounting", "Compliance", "Mumbai", "Finance Jobs"],
    description: `## Etihad Airways — Accounting & Compliance Officer (Mumbai)

Etihad Airways is recruiting an Accounting & Compliance Officer in Mumbai to govern Indian station financial reporting, statutory tax filings, and IATA BSP settlement audits.

### 📌 Official Deadline
- **Last Date to Apply:** 09 December 2026

### 💡 Expected Interview Questions
- Revenue recognition under IFRS 15 for flown vs. unflown airline passenger tickets and IATA BSP billing reconciliations.
- GST input tax credit rules on aviation turbine fuel, cross-border remittances, and RBI FEMA reporting.`
  },
  {
    title: "Etihad Airways — Customer Service Agent, Cargo (Bengaluru)",
    department: "Etihad Airways",
    category: "private",
    sector: "LOGISTICS & SUPPLY CHAIN",
    state: "Karnataka",
    states: ["Karnataka"],
    qualification: "High School Diploma / 12th Pass (Relevant Cargo Diploma Preferred, 3 - 5 Yrs Exp)",
    qualifications: ["12th Pass", "IATA Cargo Diploma", "Any Graduate"],
    salary: "As per Aviation Industry Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2026-12-09",
    dayNumber: 2,
    ageLimit: "21 - 38 Years",
    selectionProcess: "Online Application (Closes 09 Dec 2026) -> Recruiter Phone Screen -> Cargo Operations & IATA DGR Interview.",
    eligibility: "High School Diploma (relevant aviation/cargo diploma preferred) with 3 to 5 years experience in air cargo handling, Air Waybills (AWB), customs clearance, and freight forwarder coordination.",
    applyUrl: "https://jobs.smartrecruiters.com/EtihadAirways5/744000163673739-customer-service-agent-cargo-bangalore",
    notificationUrl: "https://jobs.smartrecruiters.com/EtihadAirways5/744000163673739-customer-service-agent-cargo-bangalore",
    isNewJob: true,
    tags: ["Etihad Airways", "Cargo", "Aviation", "Bengaluru", "Logistics", "Customer Service"],
    description: `## Etihad Airways — Customer Service Agent, Cargo (Bengaluru)

Etihad Airways is hiring a Cargo Customer Service Agent in Bengaluru (Kempegowda International Airport hub) to manage air freight bookings, AWB discrepancy resolution, and special cargo coordination.

### 📌 Official Deadline
- **Last Date to Apply:** 09 December 2026

### 💡 Expected Cargo Interview Questions
- Handling IATA Dangerous Goods Regulations (DGR) shipments, temperature-controlled pharma cargo, and e-AWB customs clearance holds.`
  },
  {
    title: "Amazon — Business Analyst, Return Policy (Hyderabad — Job ID 10606593)",
    department: "Amazon Development Centre India",
    category: "private",
    sector: "IT & SOFTWARE",
    state: "Telangana",
    states: ["Telangana"],
    qualification: "Bachelor's Degree in Quantitative Field + 2+ Years Analytics (SQL, ETL, Excel, Tableau, VBA)",
    qualifications: ["B.Tech", "B.E.", "Any Graduate", "MBA Analytics"],
    salary: "As per Amazon Compensation Standards (Not Disclosed by Employer)",
    vacancies: 1,
    lastDate: "2027-01-03",
    dayNumber: 3,
    ageLimit: "22 - 36 Years",
    selectionProcess: "Online Application -> SQL & Excel/Case Assessment -> Virtual Loop Interviews (Technical SQL/BI + Amazon Leadership Principles) -> Bar Raiser Round.",
    eligibility: "2+ years of hands-on business analytics experience building automated ETL data pipelines, SQL queries, Excel/VBA models, and executive Tableau dashboards.",
    applyUrl: "https://www.amazon.jobs/en/jobs/10606593/business-analyst-return-policy",
    notificationUrl: "https://www.amazon.jobs/en/jobs/10606593/business-analyst-return-policy",
    isNewJob: true,
    tags: ["Amazon", "Business Analyst", "SQL", "Tableau", "ETL", "Hyderabad", "Analytics"],
    description: `## Amazon — Business Analyst, Return Policy (Hyderabad — Job ID: 10606593)

Amazon is hiring a Business Analyst for its Customer Returns & Policy team in Hyderabad to analyze return trends, detect policy abuse patterns, and build automated BI dashboards (Posted 04-12-2026; rolling expiry 03-01-2027).

### 💡 Expected Amazon BA Loop Interview Questions
- **SQL & Data:** Write window functions (\`DENSE_RANK\`, \`LAG\`, cohort retention, rolling 30-day return rates) on multi-million-row order/return tables.
- **Business Case:** "Return rates spiked 18% in Electronics in Tier-2 cities this month — how do you isolate whether it is defective stock, courier damage, or return fraud?"
- **Amazon Leadership Principles:** Dive Deep, Customer Obsession, and Bias for Action (STAR format).`
  },

  // ==========================================
  // SECTION 6: VERIFIED PSU APPRENTICESHIP
  // ==========================================
  {
    title: "ECIL — Graduate Engineer & Diploma Apprentice Recruitment 2026–27 (Advt. 12/2026 — 242 Seats)",
    department: "Electronics Corporation of India Limited (ECIL — Govt. of India PSU)",
    category: "internship",
    sector: "PSU & ENGINEERING",
    state: "Telangana",
    states: ["Telangana", "All India"],
    qualification: "B.E. / B.Tech or Engineering Diploma (ECE, CSE, IT, Mech, EEE, Civil, Chem)",
    qualifications: ["B.E. / B.Tech", "Engineering Diploma"],
    salary: "₹12,300 / month (Graduate Engineer) | ₹10,900 / month (Diploma Apprentice)",
    vacancies: 242,
    lastDate: "2026-12-13",
    dayNumber: 4,
    ageLimit: "Maximum 25 Years (Relaxations applicable as per Govt of India rules)",
    selectionProcess: "Academic Merit List based on Qualifying Degree/Diploma Percentage -> Document Verification (17 - 19 Dec 2026) -> 1-Year Training starts 01 Jan 2027.",
    eligibility: "BE/B.Tech (for 200 GEA seats) or Engineering Diploma (for 42 Technician Apprentice seats) in ECE, CSE, IT, Mechanical, Electrical, Instrumentation, Civil, or Chemical Engineering. Note: Apprenticeship training (not permanent employment).",
    applyUrl: "https://www.ecil.co.in/jobopenings",
    notificationUrl: "https://www.ecil.co.in/jobs/Advt_12_2026.pdf",
    isNewJob: true,
    tags: ["ECIL", "Apprentice", "PSU", "B.Tech", "Diploma", "Hyderabad", "Internship"],
    description: `## ECIL (Govt. of India PSU) — Graduate Engineer & Diploma Apprentice 2026–27 (Advt. 12/2026 — 242 Seats)

Electronics Corporation of India Limited (ECIL), Hyderabad invites online applications for 1-year Apprenticeship Training (200 Graduate Engineer Apprentices @ ₹12,300/month + 42 Diploma Apprentices @ ₹10,900/month).

### 📌 Schedule & Selection
- **Last Date to Apply Online:** 13 December 2026
- **Document Verification:** 17 – 19 December 2026
- **Training Commencement:** 01 January 2027
- **Selection:** Direct academic merit based on BE/B.Tech/Diploma marks (no written test).`
  }
];

async function runDec5Upload() {
  console.log('Connecting to MongoDB Atlas...');
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected successfully!');

  // 1. Update Gujarat Police existing entry (#120) so it reflects verified 12,993 posts and 16 Dec 2026 expiry instead of expiring tonight!
  const gujPolice = await Job.findById('6af728c60074d917867bc93b');
  if (gujPolice) {
    gujPolice.vacancies = 12993;
    gujPolice.lastDate = '2026-12-16';
    gujPolice.notificationUrl = 'https://ojas.gujarat.gov.in/ojas1/AdvtDetailFiles/GPRB_202627_1.pdf';
    gujPolice.applyUrl = 'https://ojas.gujarat.gov.in/';
    await gujPolice.save();
    console.log('[UPDATED EXISTING] Refreshed Gujarat Police LRD & PSI (12,993 vacancies, lastDate -> 2026-12-16)');
  }

  let added = 0;
  let skipped = 0;

  for (const job of DEC5_VERIFIED_JOBS) {
    const orConditions = [{ title: job.title }];
    if (
      job.applyUrl &&
      !job.applyUrl.includes('ojas.gujarat.gov.in') &&
      !job.applyUrl.includes('sssc.uk.gov.in') &&
      !job.applyUrl.includes('upsconline.nic.in')
    ) {
      orConditions.push({ applyUrl: job.applyUrl });
    }

    const existing = await Job.findOne({ $or: orConditions });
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
  console.log('Dec 5 Verified Upload Summary:');
  console.log(`Newly Added: ${added}`);
  console.log(`Skipped Duplicates: ${skipped}`);
  const total = await Job.countDocuments();
  console.log(`Total active jobs in MongoDB Atlas: ${total}`);
  console.log('========================================\n');

  await mongoose.disconnect();
}

runDec5Upload().catch(err => {
  console.error('Dec 5 Upload Error:', err);
  process.exit(1);
});
