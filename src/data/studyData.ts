export type Region = 'Popular' | 'Europe' | 'North America' | 'Asia-Pacific';

export type DegreeLevel = "Bachelor's" | "Master's" | 'MBA' | 'PhD';

export interface University {
  name: string;
  city: string;
  worldRank: string;
  tuitionRange: string;
  flagshipPrograms: string[];
  intakeMonths: string;
}

export interface Destination {
  id: string;
  code: string;
  country: string;
  city: string;
  tagline: string;
  regions: Region[];
  rankLabel: string;
  visaRate: string;
  courseCount: string;
  postStudyVisa: string;
  avgTuition: string;
  scholarshipCap: string;
  englishReq: string;
  compassBearingDeg: number; // Heading used by 3D Golden Compass
  coords: { lat: number; lon: number }; // Used by 3D Globe arc beacons
  overview: string;
  universities: University[];
  accentHue: string;
}

export interface PathwayStep {
  number: string;
  title: string;
  shortTitle: string;
  timeline: string;
  summary: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
}

export interface StudentStory {
  id: string;
  name: string;
  program: string;
  university: string;
  destination: string;
  year: string;
  quote: string;
  outcome: string;
  initials: string;
}

export interface ConsultationBooking {
  id: string;
  fullName: string;
  email: string;
  destination: string;
  degree: DegreeLevel;
  intake: string;
  dateTime: string;
  notes: string;
  createdAt: string;
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'uk',
    code: 'UK',
    country: 'United Kingdom',
    city: 'London',
    tagline: 'Historic Russell Group campuses and accelerated 1-year Master’s degrees.',
    regions: ['Popular', 'Europe'],
    rankLabel: 'Rank #2',
    visaRate: '99% Visa Rate',
    courseCount: '1,240+ Courses',
    postStudyVisa: '2-Year Graduate Route',
    avgTuition: '£18,000 – £34,000 / yr',
    scholarshipCap: 'Up to £10,000 merit grants',
    englishReq: 'IELTS 6.5 (no band < 6.0)',
    compassBearingDeg: 318,
    coords: { lat: 51.5072, lon: -0.1276 },
    overview:
      'Study within globally recognized institutions offering intensive postgraduate tracks, paid placement years, and direct industry ties across finance, engineering, and life sciences.',
    universities: [
      {
        name: 'Imperial College London',
        city: 'London',
        worldRank: 'Top 5 Global',
        tuitionRange: '£32,000 – £40,900',
        flagshipPrograms: ['Computing', 'Bioengineering', 'Finance'],
        intakeMonths: 'September',
      },
      {
        name: 'University of Edinburgh',
        city: 'Edinburgh',
        worldRank: 'Top 30 Global',
        tuitionRange: '£23,100 – £35,300',
        flagshipPrograms: ['Artificial Intelligence', 'Architecture', 'Public Policy'],
        intakeMonths: 'September',
      },
      {
        name: 'University of Manchester',
        city: 'Manchester',
        worldRank: 'Top 35 Global',
        tuitionRange: '£21,000 – £31,500',
        flagshipPrograms: ['Materials Science', 'Data Analytics', 'International Business'],
        intakeMonths: 'September · January',
      },
    ],
    accentHue: '#e8c872',
  },
  {
    id: 'france',
    code: 'FRANCE',
    country: 'France',
    city: 'Paris',
    tagline: 'Grandes Écoles prestige, subsidized public tuition, and Schengen mobility.',
    regions: ['Popular', 'Europe'],
    rankLabel: 'Rank #4',
    visaRate: '98% Visa Rate',
    courseCount: '820+ Courses',
    postStudyVisa: '2-Year APS Permit',
    avgTuition: '€3,770 – €22,000 / yr',
    scholarshipCap: 'Eiffel Excellence up to €1,181 / mo',
    englishReq: 'IELTS 6.5 or French B2',
    compassBearingDeg: 22,
    coords: { lat: 48.8566, lon: 2.3522 },
    overview:
      'Combine internationally accredited English-taught Master’s programs with generous CAF housing subsidies, corporate apprenticeships, and access to Europe’s largest research corridors.',
    universities: [
      {
        name: 'HEC Paris',
        city: 'Jouy-en-Josas',
        worldRank: 'Top 5 Business',
        tuitionRange: '€24,500 – €52,000',
        flagshipPrograms: ['Management', 'International Finance', 'Sustainability'],
        intakeMonths: 'September',
      },
      {
        name: 'Sorbonne Université',
        city: 'Paris',
        worldRank: 'Top 60 Global',
        tuitionRange: '€3,770 – €7,500',
        flagshipPrograms: ['Applied Mathematics', 'Humanities', 'Climate Physics'],
        intakeMonths: 'September',
      },
      {
        name: 'ESSEC Business School',
        city: 'Cergy / Paris',
        worldRank: 'Top 10 Europe',
        tuitionRange: '€18,500 – €28,000',
        flagshipPrograms: ['Strategy & Digital', 'Luxury Brand Mgmt', 'Supply Chain'],
        intakeMonths: 'September · January',
      },
    ],
    accentHue: '#e8c872',
  },
  {
    id: 'usa',
    code: 'USA',
    country: 'United States',
    city: 'New York',
    tagline: 'Unrivaled research funding, STEM OPT pathways, and flexible curricula.',
    regions: ['Popular', 'North America'],
    rankLabel: 'Rank #1',
    visaRate: '98% Visa Rate',
    courseCount: '2,400+ Courses',
    postStudyVisa: 'Up to 3-Year STEM OPT',
    avgTuition: '$24,000 – $56,000 / yr',
    scholarshipCap: 'Up to 50% Graduate Assistantships',
    englishReq: 'TOEFL 95+ / IELTS 7.0',
    compassBearingDeg: 278,
    coords: { lat: 40.7128, lon: -74.006 },
    overview:
      'Access world-leading laboratories, Fortune 500 internship pipelines, and generous assistantships across Ivy League and top public R1 research universities.',
    universities: [
      {
        name: 'Columbia University',
        city: 'New York',
        worldRank: 'Top 15 Global',
        tuitionRange: '$48,000 – $62,000',
        flagshipPrograms: ['Data Science', 'Journalism', 'Quantitative Finance'],
        intakeMonths: 'August · January',
      },
      {
        name: 'University of Michigan',
        city: 'Ann Arbor',
        worldRank: 'Top 25 Global',
        tuitionRange: '$32,000 – $51,000',
        flagshipPrograms: ['Robotics', 'Aerospace', 'Information Systems'],
        intakeMonths: 'August',
      },
      {
        name: 'Northeastern University',
        city: 'Boston',
        worldRank: 'Top 60 USA',
        tuitionRange: '$28,000 – $39,000',
        flagshipPrograms: ['Software Engineering', 'Biotech', 'Analytics Co-op'],
        intakeMonths: 'September · January',
      },
    ],
    accentHue: '#e8c872',
  },
  {
    id: 'canada',
    code: 'CANADA',
    country: 'Canada',
    city: 'Toronto',
    tagline: 'Co-op work terms, transparent residency pathways, and safe cities.',
    regions: ['North America'],
    rankLabel: 'Rank #5',
    visaRate: '97% Visa Rate',
    courseCount: '950+ Courses',
    postStudyVisa: 'Up to 3-Year PGWP',
    avgTuition: 'CAD 19,000 – 38,000 / yr',
    scholarshipCap: 'Up to CAD 15,000 entrance awards',
    englishReq: 'IELTS 6.5 (no band < 6.0)',
    compassBearingDeg: 294,
    coords: { lat: 43.6532, lon: -79.3832 },
    overview:
      'Gain paid Canadian work experience during your degree via integrated co-op semesters and transition smoothly into post-graduation employment.',
    universities: [
      {
        name: 'University of Toronto',
        city: 'Toronto',
        worldRank: 'Top 25 Global',
        tuitionRange: 'CAD 34,000 – 58,000',
        flagshipPrograms: ['Machine Learning', 'Civil Engineering', 'Economics'],
        intakeMonths: 'September',
      },
      {
        name: 'University of British Columbia',
        city: 'Vancouver',
        worldRank: 'Top 40 Global',
        tuitionRange: 'CAD 26,000 – 45,000',
        flagshipPrograms: ['Clean Energy', 'Forestry', 'Urban Design'],
        intakeMonths: 'September · January',
      },
      {
        name: 'University of Waterloo',
        city: 'Waterloo',
        worldRank: 'Top 120 Global',
        tuitionRange: 'CAD 23,000 – 42,000',
        flagshipPrograms: ['Computer Science', 'Mechatronics', 'Actuarial Science'],
        intakeMonths: 'September · January · May',
      },
    ],
    accentHue: '#e8c872',
  },
  {
    id: 'australia',
    code: 'AUSTRALIA',
    country: 'Australia',
    city: 'Sydney',
    tagline: 'Group of Eight research powerhouses and coastal campus living.',
    regions: ['Asia-Pacific'],
    rankLabel: 'Rank #3',
    visaRate: '98% Visa Rate',
    courseCount: '1,050+ Courses',
    postStudyVisa: '2–4 Year Temporary Graduate',
    avgTuition: 'AUD 30,000 – 49,000 / yr',
    scholarshipCap: 'Up to 30% international tuition waivers',
    englishReq: 'IELTS 6.5 overall',
    compassBearingDeg: 132,
    coords: { lat: -33.8688, lon: 151.2093 },
    overview:
      'Thrive across cosmopolitan hubs in Sydney and Melbourne with strong part-time work rights, regional study bonuses, and industry-embedded STEM curricula.',
    universities: [
      {
        name: 'University of Melbourne',
        city: 'Melbourne',
        worldRank: 'Top 20 Global',
        tuitionRange: 'AUD 38,000 – 50,000',
        flagshipPrograms: ['Biomedicine', 'Architecture', 'Data Science'],
        intakeMonths: 'February · July',
      },
      {
        name: 'University of Sydney',
        city: 'Sydney',
        worldRank: 'Top 25 Global',
        tuitionRange: 'AUD 39,500 – 52,000',
        flagshipPrograms: ['Commerce', 'Cybersecurity', 'Health Sciences'],
        intakeMonths: 'February · August',
      },
      {
        name: 'UNSW Sydney',
        city: 'Sydney',
        worldRank: 'Top 25 Global',
        tuitionRange: 'AUD 36,000 – 48,500',
        flagshipPrograms: ['Renewable Energy', 'AI & Robotics', 'Aviation'],
        intakeMonths: 'February · June · September',
      },
    ],
    accentHue: '#e8c872',
  },
  {
    id: 'germany',
    code: 'GERMANY',
    country: 'Germany',
    city: 'Berlin',
    tagline: 'Near-zero public tuition with deep automotive and tech engineering roots.',
    regions: ['Europe'],
    rankLabel: 'Rank #6',
    visaRate: '99% Visa Rate',
    courseCount: '690+ Courses',
    postStudyVisa: '18-Month Job Seeker Visa',
    avgTuition: '€0 – €3,000 / yr (public)',
    scholarshipCap: 'DAAD monthly stipend €934',
    englishReq: 'IELTS 6.5 (or TestDaF for German)',
    compassBearingDeg: 48,
    coords: { lat: 52.52, lon: 13.405 },
    overview:
      'Access world-renowned technical universities where tuition is publicly funded and English-taught Master’s cohorts partner directly with Siemens, Bosch, and SAP.',
    universities: [
      {
        name: 'TU Munich',
        city: 'Munich',
        worldRank: 'Top 30 Global',
        tuitionRange: '€0 – €6,000 (semester fee)',
        flagshipPrograms: ['Automotive Engineering', 'Informatics', 'Quantum Tech'],
        intakeMonths: 'October · April',
      },
      {
        name: 'RWTH Aachen',
        city: 'Aachen',
        worldRank: 'Top 100 Global',
        tuitionRange: '€640 / yr semester fee',
        flagshipPrograms: ['Mechanical Engineering', 'Production Systems', 'Energy'],
        intakeMonths: 'October',
      },
      {
        name: 'Humboldt University',
        city: 'Berlin',
        worldRank: 'Top 130 Global',
        tuitionRange: '€610 / yr semester fee',
        flagshipPrograms: ['Economics', 'Neuroscience', 'European Law'],
        intakeMonths: 'October · April',
      },
    ],
    accentHue: '#e8c872',
  },
  {
    id: 'japan',
    code: 'JAPAN',
    country: 'Japan',
    city: 'Tokyo',
    tagline: 'Precision robotics, sustainable urban design, and generous MEXT funding.',
    regions: ['Asia-Pacific'],
    rankLabel: 'Rank #7',
    visaRate: '99% Visa Rate',
    courseCount: '460+ Courses',
    postStudyVisa: 'Designated Activities Renewal',
    avgTuition: '¥535,800 – ¥1,400,000 / yr',
    scholarshipCap: 'MEXT full tuition + stipend',
    englishReq: 'TOEFL 85+ / IELTS 6.5',
    compassBearingDeg: 78,
    coords: { lat: 35.6762, lon: 139.6503 },
    overview:
      'Join English-track degree programs inside Asia’s premier innovation laboratories while experiencing remarkably low living expenses and cultural depth.',
    universities: [
      {
        name: 'University of Tokyo',
        city: 'Tokyo',
        worldRank: 'Top 35 Global',
        tuitionRange: '¥535,800 / yr',
        flagshipPrograms: ['PEAK Environmental', 'Civil Engineering', 'Physics'],
        intakeMonths: 'September · April',
      },
      {
        name: 'Kyoto University',
        city: 'Kyoto',
        worldRank: 'Top 50 Global',
        tuitionRange: '¥535,800 / yr',
        flagshipPrograms: ['Biochemistry', 'Materials', 'Global Management'],
        intakeMonths: 'October · April',
      },
      {
        name: 'Waseda University',
        city: 'Tokyo',
        worldRank: 'Top 200 Global',
        tuitionRange: '¥1,150,000 – ¥1,480,000 / yr',
        flagshipPrograms: ['International Studies', 'CS & Communications', 'Politics'],
        intakeMonths: 'September · April',
      },
    ],
    accentHue: '#e8c872',
  },
  {
    id: 'switzerland',
    code: 'SWITZERLAND',
    country: 'Switzerland',
    city: 'Zurich',
    tagline: 'Alpine precision in science, hospitality management, and quantitative finance.',
    regions: ['Europe'],
    rankLabel: 'Rank #8',
    visaRate: '98% Visa Rate',
    courseCount: '380+ Courses',
    postStudyVisa: '6-Month Job Search Permit',
    avgTuition: 'CHF 1,460 – CHF 32,000 / yr',
    scholarshipCap: 'Swiss Government Excellence Grants',
    englishReq: 'IELTS 7.0 / TOEFL 100+',
    compassBearingDeg: 108,
    coords: { lat: 47.3769, lon: 8.5417 },
    overview:
      'Study at the heart of Europe in multilingual innovation centers boasting the continent’s highest graduate starting salaries and laboratory funding per student.',
    universities: [
      {
        name: 'ETH Zurich',
        city: 'Zurich',
        worldRank: 'Top 10 Global',
        tuitionRange: 'CHF 1,460 / yr',
        flagshipPrograms: ['Robotics', 'Architecture', 'Computer Science'],
        intakeMonths: 'September',
      },
      {
        name: 'EPFL',
        city: 'Lausanne',
        worldRank: 'Top 30 Global',
        tuitionRange: 'CHF 1,460 / yr',
        flagshipPrograms: ['Data Science', 'Life Sciences', 'Financial Engineering'],
        intakeMonths: 'September',
      },
      {
        name: 'EHL Hospitality Group',
        city: 'Lausanne',
        worldRank: '#1 Hospitality',
        tuitionRange: 'CHF 32,000 / yr',
        flagshipPrograms: ['Hospitality Management', 'Luxury Brand Strategy'],
        intakeMonths: 'September · February',
      },
    ],
    accentHue: '#e8c872',
  },
];

export const PATHWAY_STEPS: PathwayStep[] = [
  {
    number: '01',
    title: 'Profile Assessment & Consultation',
    shortTitle: 'Profile Assessment',
    timeline: 'Weeks 1 – 2',
    summary:
      'We evaluate your academic transcripts, test readiness, career goals, and budget to craft a realistic shortlist of reach, target, and safe universities.',
    deliverables: [
      '1-on-1 diagnostic session with a destination specialist',
      'Personalized shortlist of 6–8 matched degree programs',
      'Scholarship eligibility and tuition budget roadmap',
    ],
    metricLabel: 'Avg. Match Confidence',
    metricValue: '96%',
  },
  {
    number: '02',
    title: 'University Admission',
    shortTitle: 'University Admission',
    timeline: 'Weeks 3 – 8',
    summary:
      'Work directly with former admissions readers to polish your Statement of Purpose, CV, portfolio, and recommendation letters before submission deadlines.',
    deliverables: [
      'Multi-round editorial review of SOP and academic essays',
      'Application submission tracking & direct university liaison',
      'Interview prep and scholarship application filing',
    ],
    metricLabel: 'Offer Letter Rate',
    metricValue: '98.7%',
  },
  {
    number: '03',
    title: 'Visa Documentation & Application',
    shortTitle: 'Visa Documentation',
    timeline: 'Weeks 9 – 13',
    summary:
      'Our compliance team audits your financial statements, sponsor affidavits, biometric scheduling, and CAS/I-20 filings down to the last page.',
    deliverables: [
      'Complete financial proof & sponsor dossier verification',
      'Two mock embassy/consular interviews with recorded feedback',
      'Priority appointment monitoring and biometrics checklist',
    ],
    metricLabel: 'Visa Approval Rate',
    metricValue: '99.4%',
  },
  {
    number: '04',
    title: 'Pre-Departure & Flight',
    shortTitle: 'Pre-Departure & Flight',
    timeline: 'Weeks 14 – 16',
    summary:
      'Arrive settled from day one with vetted student accommodation, international banking setup, health insurance, and alumni mentorship in your host city.',
    deliverables: [
      'On-campus or verified private housing confirmation',
      'Airport pickup coordination, SIM card & local bank opening',
      'Introduction to our alumni network in your target city',
    ],
    metricLabel: 'Alumni Chapters',
    metricValue: '42 Cities',
  },
];

export const STUDENT_STORIES: StudentStory[] = [
  {
    id: 'ananya-patel',
    name: 'Ananya Patel',
    program: 'MSc Computing (AI & Machine Learning)',
    university: 'Imperial College London',
    destination: 'London, UK',
    year: 'Class of 2026',
    quote:
      'My advisor reframed my undergraduate capstone into a research narrative that won an £8,000 department scholarship and cleared my UK Student Visa in 11 working days.',
    outcome: '£8,000 Scholarship · 11-Day Visa',
    initials: 'AP',
  },
  {
    id: 'lucas-meyer',
    name: 'Lucas Meyer',
    program: 'MS Data Science & Quantitative Methods',
    university: 'Columbia University',
    destination: 'New York, USA',
    year: 'Class of 2026',
    quote:
      'From mock F-1 visa interviews to narrowing down three competing offers with assistantships, AP Abroad Studies kept every deadline calm and structured.',
    outcome: '3 Ivy/R1 Offers · 40% Tuition Aid',
    initials: 'LM',
  },
  {
    id: 'mei-lin-zhou',
    name: 'Mei-Lin Zhou',
    program: 'Master in Management',
    university: 'HEC Paris',
    destination: 'Paris, France',
    year: 'Class of 2025',
    quote:
      'They handled both the Campus France validation and my Eiffel scholarship dossier. I landed in Paris with housing confirmed and a peer mentor waiting at orientation.',
    outcome: 'Eiffel Grant Finalist · Approved',
    initials: 'MZ',
  },
];

export const INTAKE_OPTIONS = [
  'Fall 2027 (Aug – Oct)',
  'Spring 2028 (Jan – Feb)',
  'Fall 2028 (Aug – Oct)',
];

export const DEGREE_OPTIONS: DegreeLevel[] = ["Bachelor's", "Master's", 'MBA', 'PhD'];
