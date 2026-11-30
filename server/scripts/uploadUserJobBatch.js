const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const Job = require('../models/Job');

const NEW_JOBS = [
  {
    title: "Central Railway Act Apprentice Recruitment 2026 (3,809 Slots)",
    department: "Railway Recruitment Cell, Central Railway (RRC CR)",
    category: "govt",
    sector: "RAILWAY",
    state: "Maharashtra",
    states: ["Maharashtra", "All India"],
    qualification: "10th + ITI",
    qualifications: ["10th Pass", "ITI"],
    salary: "₹9,600 / month (Stipend as per Apprenticeship Rules)",
    vacancies: 3809,
    lastDate: "2026-12-02",
    dayNumber: 1,
    ageLimit: "15 - 24 Years (SC/ST +5 yrs, OBC +3 yrs, PwBD +10 yrs)",
    selectionProcess: "Merit-based on average percentage of Matriculation (Min 50%) + ITI Trade marks, followed by Document Verification & Medical Examination (No written test or viva).",
    eligibility: "Class 10th (Matriculation) with minimum 50% marks plus National Trade Certificate (NTC) issued by NCVT/SCVT in designated trade.",
    applyUrl: "https://rrccr.com/TradeApp/Registration?utm_source=chatgpt.com",
    notificationUrl: "https://rrccr.com/TradeApp/Registration",
    isNewJob: true,
    tags: ["Railway", "Apprentice", "ITI Jobs", "10th Pass", "Central Railway", "Mumbai", "Pune", "Nagpur"],
    description: `## Central Railway Act Apprentice Recruitment 2026 (3,809 Training Slots)

Railway Recruitment Cell (RRC), Central Railway invites online applications for engagement of Act Apprentices for imparting training under the Apprentices Act 1961 across Mumbai, Bhusawal, Pune, Nagpur, and Solapur clusters.

### 📌 Vacancy & Cluster Breakdown (Total: 3,809 Slots)
- **Mumbai Cluster:** Carriage & Wagon Coach, Kalyan Diesel Shed, Kurla Carshed, Sanpada, Parel Workshop, Matunga Workshop.
- **Bhusawal Cluster:** Electric Loco Shed, Bhusawal Workshop, Manmad Engineering Workshop.
- **Pune Cluster:** Diesel Loco Shed, Electric Multiple Unit (EMU) Carshed Pune.
- **Nagpur & Solapur Clusters:** Electric Loco Shed Ajni, Solapur Daund Workshop.

### 🛠️ Eligible Trades
Fitter, Welder (Gas & Electric), Machinist, Turner, Electrician, Instrument Mechanic, Wireman, Carpenter, Plumber, Painter, Mechanic Diesel, Information & Communication Technology System Maintenance (ICTSM).

### 💰 Stipend & Service Conditions
- **Stipend:** ₹9,600 per month for holders of National Trade Certificate.
- **Training Period:** Exactly 1 year.
- **Railway Quota Advantage:** 20% reservation quota in Level-1 (Group D) Railway Recruitment for course-completed Act Apprentices (CCAA) with physical test exemption.

### 📋 Selection Process & Document Verification Guidelines
1. **Merit List Preparation:** Calculated taking simple average of marks scored in 10th standard (minimum 50% aggregate required) and ITI NCVT/SCVT trade examination.
2. **Document Verification (DV):** Original marksheets, NCVT trade certificate, category caste certificate in Central Railway format, Aadhaar card, and valid medical fitness certificate signed by a Government District Medical Officer.
3. **Common Interview / Trade Viva Questions:**
   - What are safety precautions in a workshop (PPE, fire extinguisher types)?
   - Explain the difference between NCVT and SCVT standards.
   - Describe basic measuring instruments (Vernier Calliper, Micrometer zero error calculation).
   - Knowledge of Indian Railway broad-gauge track and electric locomotive power systems.`
  },
  {
    title: "Bihar Vidhan Sabha Office Attendant Recruitment 2026",
    department: "Bihar Vidhan Sabha Secretariat, Patna",
    category: "govt",
    sector: "ADMINISTRATION",
    state: "Bihar",
    states: ["Bihar", "All India"],
    qualification: "10th Pass",
    qualifications: ["10th Pass", "Matriculation"],
    salary: "₹18,000 - ₹56,900 / month (Pay Level 1 + Allowances)",
    vacancies: 5,
    lastDate: "2026-12-06",
    dayNumber: 2,
    ageLimit: "18 - 37 Years (Male UR), 18 - 40 Years (Female / BC / EBC), 18 - 42 Years (SC / ST)",
    selectionProcess: "100-Mark Direct Personal Interview. If total registered applicants exceed 40,000, an OMR-based Preliminary Screening Test will be conducted first.",
    eligibility: "Passed Matriculation (10th) from a recognized state or central board. Working knowledge of Hindi and English languages.",
    applyUrl: "https://blasrecruit.in/?utm_source=chatgpt.com",
    notificationUrl: "https://vidhansabha.bihar.gov.in/pdf/recruitment/2026/Advertisment/Advertisemnt%20No-02-2026%20%28Office%20Attendent%29.pdf?utm_source=chatgpt.com",
    isNewJob: true,
    tags: ["Bihar Jobs", "Vidhan Sabha", "Office Attendant", "10th Pass", "Patna", "State Govt"],
    description: `## Bihar Vidhan Sabha Office Attendant (कार्यालय परिचारी) Recruitment 2026

Bihar Vidhan Sabha Secretariat, Patna invites online applications for permanent positions of Office Attendant (Advt No. 02/2026). Indian citizens from all states are eligible to apply.

### 📌 Key Highlights
- **Post Name:** Office Attendant (कार्यालय परिचारी)
- **Pay Scale:** Level 1 (₹18,000 to ₹56,900) + State allowances, HRA, Medical & Pension benefits.
- **Application Fee:** ₹400 for General / EWS / BC / EBC and Out-of-State applicants; ₹100 for Bihar Resident SC / ST / PwBD and Female candidates.
- **Age Criteria:** Minimum 18 years, Maximum 37 years for General Males (Relaxation up to 40 yrs for EBC/BC and 42 yrs for SC/ST).

### 🎯 Selection Process Breakdown
1. **Direct Interview (100 Marks):** Evaluation on candidate's personality, communication, office decorum, behavioral manners, and duties understanding.
2. **Preliminary Screening Test (OMR):** Applicable only if total candidate applications exceed 40,000. Syllabus covers General Knowledge, Current Affairs, Mathematics, and Hindi.

### 💡 Expected Interview Questions & Preparation Topics
- **Bihar State Overview:** Districts, state symbols, historical assemblies, current Assembly Speaker, Chief Minister, and legislative proceedings.
- **Role & Duties:** Managing legislative office files, dispatch registers, delivering official memos, maintaining high confidentiality of assembly documents, and hospitality for legislators.
- **Personality Assessment:** Stress management, politeness, punctuality, and emergency response during active assembly sessions.`
  },
  {
    title: "DSSSB Multi-Tasking Staff (MTS & Aaya) Recruitment 2026 (Post Code 810/26)",
    department: "Delhi Subordinate Services Selection Board (DSSSB)",
    category: "govt",
    sector: "ADMINISTRATION",
    state: "Delhi",
    states: ["Delhi", "All India"],
    qualification: "10th Pass",
    qualifications: ["10th Pass", "Matriculation"],
    salary: "₹18,000 - ₹56,900 / month (Pay Level 1 + Delhi DA + HRA)",
    vacancies: 1075,
    lastDate: "2026-12-11",
    dayNumber: 3,
    ageLimit: "18 - 27 Years (Age relaxation for SC/ST/OBC/PwBD as per Delhi Govt rules)",
    selectionProcess: "One-Tier Computer Based Test (CBT - 200 Marks) followed by Document Verification & Medical Examination.",
    eligibility: "Matriculation (10th standard) pass from recognized Board or equivalent. Basic knowledge of computer operation is desirable.",
    applyUrl: "https://dsssbonline.nic.in/?utm_source=chatgpt.com",
    notificationUrl: "https://dsssb.delhi.gov.in/sites/default/files/DSSSB/circulars-orders/advt_06_2026.pdf?utm_source=chatgpt.com",
    isNewJob: true,
    tags: ["DSSSB", "Delhi Jobs", "MTS", "Aaya", "10th Pass", "Delhi Govt"],
    description: `## Delhi DSSSB Multi-Tasking Staff (MTS & Aaya) Recruitment 2026

Delhi Subordinate Services Selection Board (DSSSB) has released official notification (Advt No. 06/2026, Post Code 810/26) for 1,075 vacancies including 757 General Duty MTS and 239 Aaya positions across Delhi Government departments.

### 📌 Vacancy & Department Details
- **Total Posts:** 1,075 Vacancies
- **Posts Included:** Multi-Tasking Staff (MTS - 757 posts), Aaya (239 posts), Peon, Chowkidar, Daftary across Women and Child Development, Health, and Education Directorates.
- **Application Fee:** ₹100 only. Complete fee exemption for Women candidates, SC, ST, PwBD, and Ex-Servicemen.

### 📝 Tier-1 Exam Pattern (200 Questions, 200 Marks, 2 Hours)
- **General Awareness:** 40 Questions (History, Polity, Geography, Delhi Governance, Current Affairs).
- **General Intelligence & Reasoning:** 40 Questions (Analogies, Series, Venn Diagrams, Spatial reasoning).
- **Arithmetical & Numerical Ability:** 40 Questions (Percentages, Ratios, Simplification, Averages, Profit & Loss).
- **Test of Hindi Language & Comprehension:** 40 Questions (Grammar, Vocabulary, Sentence Correction, Passages).
- **Test of English Language & Comprehension:** 40 Questions (Grammar, Synonyms, Antonyms, Cloze test).
- **Negative Marking:** 0.25 marks deducted for every incorrect response.

### 💡 Preparation & Duty Profile
- Non-technical clerical maintenance, photocopy operations, file movement, diary dispatch, assistance in government hospitals/schools, and infant nursery support for Aaya vacancies.`
  },
  {
    title: "Andaman SAA Ayah & Chowkidar Recruitment 2026 (Mayabunder)",
    department: "Specialised Adoption Agency (SAA), District Child Protection Unit, North & Middle Andaman",
    category: "govt",
    sector: "HEALTHCARE",
    state: "Andaman & Nicobar",
    states: ["Andaman & Nicobar Islands"],
    qualification: "10th + 1 Year Relevant Experience",
    qualifications: ["10th Pass", "Experience Certificate"],
    salary: "₹7,944 / month (Consolidated Monthly Honorarium)",
    vacancies: 7,
    lastDate: "2026-12-12",
    dayNumber: 4,
    ageLimit: "18 - 38 Years for Male, 18 - 43 Years for Female",
    selectionProcess: "Document Verification, Experience Scrutiny, and Walk-in Interview / Practical Skill Assessment.",
    eligibility: "10th Class pass with minimum 1 year practical experience in child care (for Ayah) or security/watchman services (for Chowkidar). Valid Andaman local resident certificate and active Employment Exchange registration card mandatory.",
    applyUrl: "https://andamannicobar.gov.in/admin-pannel/vacancy/1-893-Vacancy%20Notice%20for%20the%20verious%20post%20in%20SAA.pdf?utm_source=chatgpt.com",
    notificationUrl: "https://andamannicobar.gov.in/admin-pannel/vacancy/1-893-Vacancy%20Notice%20for%20the%20verious%20post%20in%20SAA.pdf",
    isNewJob: true,
    tags: ["Andaman Jobs", "Ayah", "Chowkidar", "10th Pass", "Health", "Child Protection"],
    description: `## Andaman & Nicobar Specialised Adoption Agency (SAA) Recruitment 2026

District Child Protection Unit, North & Middle Andaman invites applications from eligible local Indian residents for 6 Ayah posts and 1 Chowkidar post on a contract basis under the Mission Vatsalya Scheme.

### 📌 Vacancy & Pay Structure
- **Ayah (Female):** 6 Posts — ₹7,944 per month.
- **Chowkidar (Male/Female):** 1 Post — ₹7,944 per month.
- **Posting Location:** Specialised Adoption Agency (SAA), Mayabunder, North & Middle Andaman.
- **Application Deadline:** 12 December 2026, 1:00 PM (Physical form submission at District Office).

### 📋 Mandatory Eligibility Documents
1. Secondary School Examination (10th) passing certificate.
2. Minimum 1-year experience certificate in infant care / hospital daycare (for Ayah) or security services (for Chowkidar).
3. Local Resident Certificate issued by Tehsildar.
4. Valid Employment Registration Card registered in Andaman & Nicobar Islands.

### 💡 Expected Interview Questions & Skill Checks
- **For Ayah:** Handling infant feeding, hygiene maintenance, baby sanitization, measuring temperature, recognizing common infant ailments, and immediate response during choking/convulsion emergencies.
- **For Chowkidar:** Gate entry log maintenance, surveillance round scheduling, perimeter security, visitor verification protocol, and basic firefighting equipment handling.`
  },
  {
    title: "Kerala PSC Fire & Rescue Officer (Driver) Trainee Recruitment 2026 (Cat 196/2026)",
    department: "Kerala Fire and Rescue Services / Kerala Public Service Commission (KPSC)",
    category: "govt",
    sector: "DEFENSE",
    state: "Kerala",
    states: ["Kerala"],
    qualification: "12th Pass + Heavy Driving Licence (HVD) with Badge",
    qualifications: ["12th Pass", "Heavy Driving Licence"],
    salary: "₹27,900 - ₹63,700 / month (Kerala State Pay Scale)",
    vacancies: 150,
    lastDate: "2026-12-30",
    dayNumber: 5,
    ageLimit: "19 - 30 Years (Relaxation up to 33 yrs for OBC, 35 yrs for SC/ST)",
    selectionProcess: "OMR / Online Examination -> Physical Measurement & Physical Efficiency Test (PET) -> Practical Heavy Vehicle Driving Test (T-Test & Road Test) -> Medical Verification.",
    eligibility: "Passed Plus Two (12th) or equivalent. Valid Driving Licence of 3 years standing to drive Heavy Passenger or Goods Vehicle with Badge. Physical standards: Minimum height 165 cm, chest 81-86 cm.",
    applyUrl: "https://www.keralapsc.gov.in/sites/default/files/2026-11/noti-196-2026.pdf?utm_source=chatgpt.com",
    notificationUrl: "https://www.keralapsc.gov.in/sites/default/files/2026-11/noti-196-2026.pdf",
    isNewJob: true,
    tags: ["Kerala PSC", "Fire Officer", "Driver Trainee", "12th Pass", "Heavy Licence", "Kerala Jobs"],
    description: `## Kerala PSC Fire and Rescue Officer (Driver) Trainee Recruitment 2026

Kerala Public Service Commission (KPSC) invites online applications from dynamic candidates for the post of Fire & Rescue Officer (Driver) Trainee (Category No. 196/2026) in the Kerala Fire and Rescue Services Department.

### 📌 Post & Salary Details
- **Department:** Kerala Fire and Rescue Services
- **Scale of Pay:** ₹27,900 – ₹63,700 per month + Special Duty Allowances, uniform allowances, and risk pay.
- **Last Date to Apply:** 30 December 2026 (through KPSC Thulasi One Time Registration).

### 🏃 Physical Standards & Efficiency Test (PET)
- **Minimum Height:** 165 cm (160 cm for SC/ST).
- **Chest Measurement:** 81 cm (expanded 86 cm, minimum 5 cm expansion).
- **Vision Standards:** 6/6 without glasses (Distant Vision) for each eye; full field of vision without color blindness.
- **PET Events (Must qualify at least 5 out of 8 events):**
  1. 100 Metres Run: 14 Seconds
  2. High Jump: 132.20 cm
  3. Long Jump: 457.20 cm
  4. Putting the Shot (7260 grams): 609.60 cm
  5. Throwing the Cricket Ball: 6096 cm
  6. Rope Climbing (only with hands): 365.80 cm
  7. Pull-ups / Chinning: 8 times
  8. 1500 Metres Run: 5 minutes 44 seconds

### 🚗 Heavy Vehicle Driving Test & Interview Questions
- Practical 'H' test and 'T' test with fire tenders / heavy multi-axle rescue vehicles.
- Questions on hydraulic brake bleeding, turbocharger maintenance, pump pressure adjustments, night vision driving under fire emergencies, and disaster navigation.`
  },
  {
    title: "Rajasthan Junior Engineer (JEN) Recruitment 2026 (1,909 Posts)",
    department: "Rajasthan Staff Selection Board (RSSB / RSMSSB), Jaipur",
    category: "govt",
    sector: "ENGINEERING",
    state: "Rajasthan",
    states: ["Rajasthan", "All India"],
    qualification: "Degree / Diploma in Civil / Electrical / Mechanical Engineering",
    qualifications: ["B.E. / B.Tech", "Engineering Diploma", "Diploma in Civil", "Diploma in Electrical"],
    salary: "₹33,800 - ₹1,06,700 / month (Pay Matrix Level 10)",
    vacancies: 1909,
    lastDate: "2026-12-17",
    dayNumber: 6,
    ageLimit: "18 - 40 Years (5 years relaxation for Rajasthan SC/ST/OBC/EWS males, 10 years for females)",
    selectionProcess: "Direct Written Competitive Examination (120 Marks, 2 Hours) followed by Document Verification & Merit List.",
    eligibility: "Degree or Diploma in Civil, Electrical, or Mechanical Engineering from a recognized University or State Technical Education Board. Knowledge of Devnagari Hindi and Rajasthani culture.",
    applyUrl: "https://www.recruitment.rajasthan.gov.in/recruitmentlogin?utm_source=chatgpt.com",
    notificationUrl: "https://recruitment.rajasthan.gov.in/candipostdetailsservlet?rect_id1=4685&utm_source=chatgpt.com",
    isNewJob: true,
    tags: ["Rajasthan", "JEN", "RSSB", "Civil Engineer", "Electrical Engineer", "B.Tech Jobs", "Diploma Jobs"],
    description: `## Rajasthan Junior Engineer (JEN) Joint Recruitment 2026 (1,909 Posts)

Rajasthan Staff Selection Board (RSMSSB/RSSB), Jaipur invites online applications for 1,909 vacancies of Junior Engineer (Civil / Electrical / Mechanical) across PWD, WRD, PHED, and Panchayati Raj Engineering departments.

### 📌 Post & Branch Distribution
- **Civil Engineering (Degree):** 1,231 Posts
- **Civil Engineering (Diploma):** 571 Posts
- **Electrical Engineering (Degree):** 59 Posts
- **PHED Mechanical / Electrical (Diploma):** 48 Posts
- **Pay Scale:** Pay Matrix Level 10 (Starting Basic Pay ₹33,800 during probation: ₹23,700 fixed).

### 📝 Exam Scheme & Syllabus (120 Questions, 120 Marks, 2 Hours)
- **Part A (General Knowledge of Rajasthan - 40 Marks):** History, Art, Culture, Monuments, Geography, Natural Resources, Economy, and Current Affairs of Rajasthan.
- **Part B (Core Engineering Discipline - 80 Marks):**
  - *Civil:* Building Materials, Surveying, Estimating & Costing, Soil Mechanics, Hydraulics, Reinforced Concrete Structures, Steel Design, Transportation Engineering.
  - *Electrical:* Circuit Theory, Electrical Machines, Power Systems, Measurements, Analog and Digital Electronics.
- **Negative Marking:** 1/3 mark deducted for each wrong answer.

### 💡 Interview / Technical Review Points
- Soil bearing capacity tests (Standard Penetration Test).
- Mix design of concrete (M25, M30 slump tests).
- Quality control tests on bitumen and aggregates.
- Rajasthan water resources distribution and canal network structures.`
  },
  {
    title: "Meghalaya PSC Journalist Recruitment 2026 (Information & Public Relations)",
    department: "Meghalaya Public Service Commission (MPSC), Shillong",
    category: "govt",
    sector: "MEDIA",
    state: "Meghalaya",
    states: ["Meghalaya", "All India"],
    qualification: "Journalism / Mass Communication Graduate or Graduation + Diploma",
    qualifications: ["Bachelor in Journalism & Mass Communication", "Graduate", "PG Diploma in Journalism"],
    salary: "₹37,800 - ₹89,400 / month (Meghalaya Pay Matrix Level 8)",
    vacancies: 8,
    lastDate: "2026-12-12",
    dayNumber: 7,
    ageLimit: "18 - 32 Years (Relaxable by 5 years for SC/ST candidates)",
    selectionProcess: "Preliminary Screening Test (if candidate count is high) -> Main Written Descriptive Examination -> Personal Interview.",
    eligibility: "Degree in Journalism or Mass Communication from a recognized University OR any Graduate with Diploma in Journalism. Proficiency in English and working knowledge of Khasi or Garo.",
    applyUrl: "https://mpsc.meghalaya.gov.in/advt/Advt12Nov2026.pdf?utm_source=chatgpt.com",
    notificationUrl: "https://mpsc.meghalaya.gov.in/advt/Advt12Nov2026.pdf",
    isNewJob: true,
    tags: ["Meghalaya PSC", "Journalist", "Mass Communication", "Media Jobs", "Govt Jobs", "Shillong"],
    description: `## Meghalaya PSC Journalist Recruitment 2026 (Information & Public Relations)

Meghalaya Public Service Commission (MPSC), Shillong invites online applications from Indian citizens for 8 posts of Journalist in the Directorate of Information and Public Relations (DIPR), Government of Meghalaya.

### 📌 Post Details & Pay Level
- **Post Title:** Journalist (DIPR Meghalaya)
- **Pay Scale:** Level 8 of Revised Pay Structure (₹37,800 – ₹89,400) + allowances.
- **Application Deadline:** 12 December 2026, 5:00 PM.

### 📝 Written Exam Structure & Syllabus
- **Paper 1: English & General Knowledge (100 Marks):** Essay writing, précis writing, government press release drafting, contemporary national and North-Eastern current affairs.
- **Paper 2: Journalism & Mass Communication (150 Marks):** Media laws, Ethics in journalism, Press Council of India guidelines, digital media reporting, government public relations campaign management, crisis communication.
- **Personal Interview (50 Marks):** Testing communication eloquence, field reporting resilience, and news judgment.

### 💡 Sample Interview Questions
- How do you craft a swift, factual government rejoinder to combat viral misinformation on social media?
- Differences between developmental journalism and investigative journalism in tribal border regions.
- Legal constraints under the Defamation Law and Official Secrets Act for public information officers.`
  },
  {
    title: "SBI Specialist Cadre Officer — Rajbhasha Adhikari Recruitment 2026 (21 Posts)",
    department: "State Bank of India (SBI Central Recruitment & Promotion Department, Mumbai)",
    category: "govt",
    sector: "BANKING",
    state: "All India",
    states: ["All India", "Maharashtra", "Delhi", "Uttar Pradesh", "Gujarat"],
    qualification: "Master's Degree in Hindi with English or Master's in English with Hindi + 1 Year Exp",
    qualifications: ["Master of Arts (Hindi)", "Master of Arts (English)", "Post Graduation"],
    salary: "₹48,480 - ₹85,920 / month (Basic Pay Scale JMGS-I + Allowances, CTC ~ ₹18-20 Lakhs/yr)",
    vacancies: 21,
    lastDate: "2026-12-20",
    dayNumber: 1,
    ageLimit: "21 - 30 Years (SC/ST +5 yrs, OBC +3 yrs, PwBD +10 yrs)",
    selectionProcess: "Shortlisting based on educational criteria and professional experience followed by Personal Interview (100 Marks) and Document Verification.",
    eligibility: "Post Graduate Degree in Hindi with English as a subject at Graduation level OR Post Graduate Degree in English with Hindi as a subject at Graduation level. Minimum 1 year post-qualification experience of translation work from English to Hindi and vice-versa in Banks/Financial Institutions/Central or State Govt.",
    applyUrl: "https://ibpsreg.ibps.in/sbirajmoct26/?utm_source=chatgpt.com",
    notificationUrl: "https://sbi.bank.in/documents/77530/57941334/30112026_Detail_+ADV_CRPD_SCO_2026_27_32.pdf/d805baf5-13d7-3374-429c-f72596f259b1?t=1796019459598&utm_source=chatgpt.com",
    isNewJob: true,
    tags: ["SBI", "Rajbhasha Adhikari", "Banking Jobs", "Hindi Officer", "SCO", "All India"],
    description: `## State Bank of India (SBI) Rajbhasha Adhikari (JMGS-I) Recruitment 2026

State Bank of India, Central Recruitment & Promotion Department, Corporate Centre, Mumbai invites applications for regular appointment of 21 Specialist Cadre Officers as Rajbhasha Adhikari (Advt No. CRPD/SCO/2026-27/32).

### 📌 Key Compensation & Perks
- **Scale of Pay:** Basic Pay ₹48,480 – ₹85,920 (JMGS-I).
- **Total CTC:** Approx. ₹18.00 Lakhs to ₹20.50 Lakhs per annum including Dearness Allowance, HRA, City Compensatory Allowance, Bank Quarters, Leave Fare Concession (LFC), Medical reimbursement, and Leased Car facility.
- **Posting Location:** Anywhere in India (SBI Local Head Offices and Administrative Offices).

### 🎯 Selection Process
- Direct Shortlisting by SBI Shortlisting Committee based on experience and academic merit.
- **Personal Interview (100 Marks):** Qualifying marks will be decided by the Bank. Merit list is drawn purely on interview scores.

### 💡 Expected Interview Topics & Questions
- **Constitutional Provisions:** Articles 343 to 351 of the Indian Constitution, Official Languages Act 1963, Official Languages Rules 1976.
- **Banking Terminology Translation:** Precise translation of complex financial instruments, banking apps, RBI circulars, loan agreements, and customer notices from English to Hindi.
- **Rajbhasha Implementation in Banks:** Structuring Hindi Workshops for bank employees, quarterly progress reports (QPR), and Parliamentary Committee inspections.`
  },
  {
    title: "Emergent Labs — Influencer Marketing Specialist",
    department: "Emergent Labs Inc.",
    category: "private",
    sector: "MARKETING",
    state: "Karnataka",
    states: ["Karnataka"],
    qualification: "Bachelor's Degree in Marketing, Communications, or Business",
    qualifications: ["Any Graduate", "BBA", "MBA", "Mass Communication"],
    salary: "₹8,00,000 - ₹14,00,000 / year (Based on Experience + Incentives)",
    vacancies: 2,
    lastDate: "2026-12-25",
    dayNumber: 2,
    ageLimit: "21 - 35 Years",
    selectionProcess: "Resume & Campaign Portfolio Review -> Recruiter Screening Call -> Take-Home Strategy Assignment -> Panel Interview with Growth Leads -> Founder Round.",
    eligibility: "2-4 years of proven hands-on experience in influencer marketing, creator outreach, rate card negotiation, and campaign ROI tracking in tech/consumer products.",
    applyUrl: "https://job-boards.greenhouse.io/emergentlabsinc/jobs/4094025009?utm_source=chatgpt.com",
    notificationUrl: "https://job-boards.greenhouse.io/emergentlabsinc/jobs/4094025009",
    isNewJob: true,
    tags: ["Emergent Labs", "Marketing", "Influencer Marketing", "Bengaluru", "Private Jobs", "Creator Economy"],
    description: `## Emergent Labs — Influencer Marketing Specialist (Bengaluru)

Emergent Labs is looking for a passionate and data-driven Influencer Marketing Specialist to scale our global creator partnerships, brand activations, and organic awareness.

### 📌 Role Responsibilities
- Identify, vet, and recruit top YouTube, Instagram, TikTok, and X (Twitter) tech and AI creators.
- Negotiate sponsorship contracts, deliverables, usage rights, and affiliate commission structures.
- Coordinate product briefings, content reviews, tracking links (UTMs), and promo codes.
- Analyze campaign metrics: Customer Acquisition Cost (CAC), Return on Ad Spend (ROAS), Engagement Rate, and conversion velocity.

### 💡 Interview Questions & Evaluation Framework
- **Creator Negotiation:** "How do you handle a creator who demands 2x their median rate after an initial alignment call?"
- **Budget Optimization:** "If you have a $50k monthly budget, how would you allocate it between micro-influencers (<50k followers) and macro-influencers (>500k followers) for an AI consumer app?"
- **Attribution & Analytics:** "How do you measure multi-touch attribution and brand lift when creator links suffer from click-loss on mobile?"`
  },
  {
    title: "Emergent Labs — AI Filmmaker & Short-Form Video Editor",
    department: "Emergent Labs Inc.",
    category: "private",
    sector: "IT & SOFTWARE",
    state: "Karnataka",
    states: ["Karnataka"],
    qualification: "Portfolio / Showreel in AI Video Generation & Creative Editing",
    qualifications: ["Any Graduate", "Visual Arts / Media", "Portfolio Driven"],
    salary: "₹10,00,000 - ₹18,00,000 / year (Commensurate with Showreel Quality)",
    vacancies: 2,
    lastDate: "2026-12-28",
    dayNumber: 3,
    ageLimit: "20 - 35 Years",
    selectionProcess: "Showreel Review -> Practical 48-Hour Video Production Challenge -> Creative Direction & AI Pipeline Interview -> Executive Fitment.",
    eligibility: "For AI Filmmaker: High-caliber finished AI films portfolio (Runway, Midjourney, Kling, Pika, ComfyUI). For Video Editor: 4+ years editing short-form viral videos with Adobe Premiere Pro, After Effects, or DaVinci Resolve.",
    applyUrl: "https://job-boards.greenhouse.io/emergentlabsinc/jobs/4407934009?utm_source=chatgpt.com",
    notificationUrl: "https://job-boards.greenhouse.io/emergentlabsinc/jobs/4407932009?utm_source=chatgpt.com",
    isNewJob: true,
    tags: ["Emergent Labs", "AI Filmmaker", "Video Editor", "AI Tools", "Bengaluru", "Creative"],
    description: `## Emergent Labs — AI Filmmaker / Short-Form Video Editor (Bengaluru)

Emergent Labs is pioneering AI-first storytelling and seeks cutting-edge AI Filmmakers and Short-Form Video Editors to produce world-class cinematic video content and viral product narratives.

### 📌 Key Responsibilities
- Produce captivating 30-90 second short-form videos for YouTube Shorts, Reels, and X.
- Generate consistent characters, camera motions, and cinematic lighting using modern AI tools (Midjourney v6, Runway Gen-3, Kling, Luma Dream Machine, ElevenLabs).
- Master motion graphics, sound engineering, Foley, kinetic typography, and pacing in Adobe Premiere Pro & After Effects.

### 💡 Technical Interview & Creative Test Focus
- **Consistency in AI Generation:** Prompt crafting techniques to maintain identical facial features and character wardrobe across multi-scene edits.
- **Hook Optimization:** Structuring sound design and visual hooks to sustain >85% audience retention in the first 3 seconds.
- **Practical Challenge:** Generating a 30-second teaser from a raw script within 48 hours using proprietary and open-source generative tools.`
  },
  {
    title: "Instawork — Business Development Executive (BDE)",
    department: "Instawork India (Ginkgo Software)",
    category: "private",
    sector: "SALES",
    state: "Karnataka",
    states: ["Karnataka"],
    qualification: "Any Bachelor's Degree (Fresher-friendly to 2 Years Experience)",
    qualifications: ["Any Graduate", "B.Com", "BBA", "B.Tech", "BA", "B.Sc"],
    salary: "₹30,000 / month Fixed + Up to ₹25,000 / month Incentive (Total ₹6.6 LPA CTC)",
    vacancies: 5,
    lastDate: "2026-12-20",
    dayNumber: 4,
    ageLimit: "20 - 29 Years",
    selectionProcess: "Application Screening -> Recruiter Phone Screening -> Mock Cold Call & Objection Handling Simulation -> Sales Manager Final Round.",
    eligibility: "Fluent in English and at least one Indian regional language (Hindi, Kannada, Tamil, or Telugu). Excellent communication skills, resilience in outbound sales, willingness to work 6 days a week on a 6-month contract.",
    applyUrl: "https://job-boards.greenhouse.io/instawork/jobs/4619515006",
    notificationUrl: "https://job-boards.greenhouse.io/instawork/jobs/4619515006?gh_src=Simplify&utm_source=chatgpt.com",
    isNewJob: true,
    tags: ["Instawork", "BDE", "Sales Jobs", "Bengaluru", "Freshers", "Business Development"],
    description: `## Instawork — Business Development Executive (BDE) (Koramangala, Bengaluru)

Instawork is the leading flexible staffing platform connecting businesses with skilled hourly hospitality and logistics professionals. We are hiring proactive Business Development Executives for our Koramangala, Bengaluru office.

### 📌 Role Overview & Earning Potential
- **Fixed Compensation:** ₹30,000 per month guaranteed basic salary.
- **Performance Incentive:** Up to ₹25,000 per month uncapped performance bonus based on merchant onboarding targets.
- **Job Type:** 6-Month Contract (Full-Time, 6 days/week) with performance-based permanent transition opportunities.

### 💼 Duties & Responsibilities
- Conduct high-velocity outbound calls and email outreach to hospitality businesses, event organizers, and restaurants.
- Deliver persuasive product demonstrations explaining the value proposition of flexible staffing.
- Manage pipeline and accurate deal stages in CRM (Salesforce / HubSpot).

### 💡 Sales Interview Simulation & Questions
- **Live Pitch Simulation:** "Pitch the Instawork on-demand staffing app to a restaurant owner who complains that part-time workers are unreliable."
- **Objection Handling:** "I already have permanent staff and agencies; why should I pay an onboarding fee for an app?"
- **Metrics Understanding:** Explain conversion funnels, pipeline velocity, and follow-up discipline.`
  },
  {
    title: "Twilio — Phone Number Specialist 1 (Remote)",
    department: "Twilio Technologies India",
    category: "private",
    sector: "OPERATIONS",
    state: "All India",
    states: ["Karnataka", "Tamil Nadu", "Telangana", "Maharashtra", "Delhi"],
    qualification: "Bachelor's Degree in Computer Science, IT, Business or related field",
    qualifications: ["Any Graduate", "B.E. / B.Tech", "BCA", "B.Sc Computer Science"],
    salary: "₹7,00,000 - ₹11,00,000 / year + Comprehensive Medical & Remote Benefits",
    vacancies: 3,
    lastDate: "2026-12-31",
    dayNumber: 5,
    ageLimit: "21 - 36 Years",
    selectionProcess: "Technical Resume Screen -> Initial Recruiter Chat -> Technical Problem Solving & SQL / API Assessment -> Hiring Manager Systems Round -> Core Values Fitment.",
    eligibility: "2-4 years experience in global customer operations or telecom provisioning. Strong grasp of basic SQL queries, REST APIs, and telecom regulatory compliance. Candidates must reside in Karnataka, Tamil Nadu, Telangana, Maharashtra, or Delhi.",
    applyUrl: "https://job-boards.greenhouse.io/twilio/jobs/8334053?utm_source=chatgpt.com",
    notificationUrl: "https://job-boards.greenhouse.io/twilio/jobs/8334053",
    isNewJob: true,
    tags: ["Twilio", "Remote Jobs", "Phone Number Specialist", "Telecom", "Customer Operations", "Work From Home"],
    description: `## Twilio — Phone Number Specialist 1 (Work From Home — India)

Twilio powers personalized interactions and trusted global communications for the world's leading software applications. We are seeking a Phone Number Specialist 1 to support our global phone number inventory and regulatory compliance.

### 📌 Role Summary & Remote Location Criteria
- **Location:** 100% Remote / Work from Home (Eligible states: Karnataka, Tamil Nadu, Telangana, Maharashtra, or Delhi).
- **Core Focus:** Global telecom carrier relations, phone number inventory provisioning, regulatory document validation (Know Your Customer / KYC), and number porting operations.

### 🛠️ Technical Competencies & Daily Tasks
- Query database tables using SQL to audit phone number allocations and investigate stuck orders.
- Troubleshoot REST API payload errors and carrier rejection status codes.
- Liaise with international telecommunications regulators and tier-1 carriers to expedite number regulatory approvals.

### 💡 Interview Questions & Operational Scenarios
- **API Troubleshooting:** "A customer reports a 400 Bad Request error when provisioning a virtual toll-free number. What headers and parameters do you verify first?"
- **Carrier Escalations:** "How do you resolve a contested port-out request where the losing carrier rejects the Letter of Authorization (LOA) for mismatched subscriber address?"
- **SQL Skills:** Write queries involving INNER JOINs, GROUP BY, and timestamp filters to identify stalled provisioning batches.`
  },
  {
    title: "HackerRank — Software Development Engineer Intern (Bengaluru)",
    department: "HackerRank (InterviewStreet)",
    category: "internship",
    sector: "IT & SOFTWARE",
    state: "Karnataka",
    states: ["Karnataka"],
    qualification: "B.E. / B.Tech / M.Tech in Computer Science or related Engineering",
    qualifications: ["B.Tech", "B.E.", "M.Tech", "MCA", "Computer Science"],
    salary: "₹45,000 - ₹65,000 / month Stipend (PPO Conversion ~ ₹18-24 LPA)",
    vacancies: 4,
    lastDate: "2026-12-22",
    dayNumber: 6,
    ageLimit: "19 - 25 Years",
    selectionProcess: "HackerRank Coding Challenge (Data Structures & Algorithms) -> Technical Round 1 (Algorithms, System Problem Solving) -> Technical Round 2 (Code Architecture, Projects & CS Fundamentals) -> Engineering Director Fitment.",
    eligibility: "Currently pursuing B.E./B.Tech/M.Tech in CS/IT or related discipline (2026/2027 graduating batches). Available for full-time in-person 6-month internship in Bengaluru office starting 5 January 2027.",
    applyUrl: "https://job-boards.greenhouse.io/hackerrank/jobs/8229735?utm_source=chatgpt.com",
    notificationUrl: "https://job-boards.greenhouse.io/hackerrank/jobs/8229735",
    isNewJob: true,
    tags: ["HackerRank", "Software Engineer", "Internship", "SDE Intern", "Bengaluru", "Coding"],
    description: `## HackerRank — Software Development Engineer (SDE) Intern (Bengaluru)

HackerRank is the world's leading developer skills platform, helping companies assess, interview, and hire high-impact engineering talent. We are looking for high-energy SDE Interns for a 6-month tenure starting 5 January 2027 at our Bengaluru headquarters.

### 📌 Internship Overview & Growth Path
- **Duration:** 6 Months Full-Time (Starts 5 January 2027).
- **Stipend:** ₹45,000 – ₹65,000 per month + daily subsidized gourmet meals and equipment allowance.
- **Pre-Placement Offer (PPO):** Exceptional performers will be considered for full-time SDE-1 roles with salary packages ranging from ₹18 to ₹24 LPA.

### 🛠️ Technology Stack & Projects
- **Frontend:** React.js, TypeScript, Next.js, Redux, TailwindCSS, Monaco Editor.
- **Backend & Cloud:** Ruby on Rails, Node.js, Go, Docker containers, AWS (ECS, Lambda, SQS), PostgreSQL, Redis caching.
- Build low-latency code execution sandboxes, real-time audio/video coding interview rooms, and automated anti-plagiarism evaluation pipelines.

### 💡 Interview Questions & Preparation Topics
- **DSA / Algorithms:** Dynamic programming, graph traversals (BFS/DFS, Dijkstra), binary trees, sliding window, and two-pointer problems.
- **System Design Fundamentals:** Designing a URL shortener, rate limiter algorithm (Token Bucket vs Leaky Bucket), and database indexing strategies (B-Trees vs Hash Indexes).
- **Computer Science Basics:** Concurrency vs parallelism, OS process scheduling, TCP 3-way handshake, and ACID properties in relational databases.`
  }
];

async function uploadNewJobs() {
  console.log('Connecting to MongoDB Atlas...');
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected successfully!');

  let added = 0;
  let skipped = 0;

  for (const job of NEW_JOBS) {
    // Check if exact title already exists
    const existing = await Job.findOne({ title: job.title });

    if (existing) {
      console.log(`[SKIPPED - DUPLICATE] "${job.title}" already exists as ID: ${existing._id} (${existing.title})`);
      skipped++;
    } else {
      const created = await Job.create(job);
      console.log(`[ADDED] "${created.title}" inserted with ID: ${created._id}`);
      added++;
    }
  }

  console.log(`\n========================================`);
  console.log(`Job Upload Summary:`);
  console.log(`Newly Added: ${added}`);
  console.log(`Skipped Duplicates: ${skipped}`);
  const total = await Job.countDocuments();
  console.log(`Total active jobs in MongoDB Atlas: ${total}`);
  console.log(`========================================\n`);

  await mongoose.disconnect();
}

uploadNewJobs().catch(err => {
  console.error('Error uploading jobs:', err);
  process.exit(1);
});
