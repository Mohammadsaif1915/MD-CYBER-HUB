/* src/utils/mockData.js */
import { FaIdCard, FaFileAlt, FaUniversity, FaPlane, FaBolt, FaGraduationCap, FaHeartbeat, FaHardHat, FaLightbulb, FaLaptop } from 'react-icons/fa';

export const mockCategories = [
  {
    id: 'gov-ids',
    title: 'Government IDs & PAN',
    description: 'Fresh application, corrections, updates, and linking for Aadhaar, PAN, Voter card and Passport.',
    iconKey: 'FaIdCard',
    icon: FaIdCard,
    serviceCount: 4
  },
  {
    id: 'certificates',
    title: 'Official Certificates',
    description: 'Income, Caste, Residence, Birth, and Death certificates from state government portals.',
    iconKey: 'FaFileAlt',
    icon: FaFileAlt,
    serviceCount: 5
  },
  {
    id: 'banking-tax',
    title: 'Banking, GST & ITR',
    description: 'Money transfers, AEPS withdrawals, GST registrations, monthly returns, and Income Tax filing.',
    iconKey: 'FaUniversity',
    icon: FaUniversity,
    serviceCount: 4
  },
  {
    id: 'travel',
    title: 'Travel & Ticket Booking',
    description: 'Authorized IRCTC rail tickets, domestic/international flight bookings, and bus reservations.',
    iconKey: 'FaPlane',
    icon: FaPlane,
    serviceCount: 3
  },
  {
    id: 'utilities',
    title: 'Utility Bills & Recharges',
    description: 'Instant payment for electricity, water, gas, broadband, and DTH/mobile recharges.',
    iconKey: 'FaBolt',
    icon: FaBolt,
    serviceCount: 3
  },
  {
    id: 'education-jobs',
    title: 'Education & Recruitment',
    description: 'Online application forms for government jobs, college admissions, scholarship forms, and exam results.',
    iconKey: 'FaGraduationCap',
    icon: FaGraduationCap,
    serviceCount: 4
  },
  {
    id: 'health',
    title: 'Health Services',
    description: 'Ayushman Bharat card registration and other government health scheme services.',
    iconKey: 'FaHeartbeat',
    icon: FaHeartbeat,
    serviceCount: 1
  },
  {
    id: 'labour',
    title: 'Labour & Employment',
    description: 'e-Shram card registration and other unorganized worker welfare services.',
    iconKey: 'FaHardHat',
    icon: FaHardHat,
    serviceCount: 1
  },
  {
    id: 'utility',
    title: 'Utility & Recharge',
    description: 'Electricity bill payments, mobile recharges, and DTH top-ups.',
    iconKey: 'FaLightbulb',
    icon: FaLightbulb,
    serviceCount: 2
  },
  {
    id: 'education',
    title: 'Education Services',
    description: 'Scholarship forms, college admissions, and entrance exam registrations.',
    iconKey: 'FaGraduationCap',
    icon: FaGraduationCap,
    serviceCount: 3
  },
  {
    id: 'digital',
    title: 'Digital Services',
    description: 'CSC digital services including government registrations, certificates, and welfare schemes.',
    iconKey: 'FaLaptop',
    icon: FaLaptop,
    serviceCount: 1
  }
];

export const mockServices = [
  {
    id: 'pan-card',
    title: 'New PAN Card & Correction',
    slug: 'pan-card',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Apply for a new Permanent Account Number (PAN) or update details on your existing PAN card.',
    longDesc: 'The Permanent Account Number (PAN) is a key identifier for financial transactions in India. We assist you in submitting Form 49A (for Indian Citizens) or Form 49AA (for Foreign Citizens) and updating wrong names, birth dates, or signatures on existing PAN cards.',
    price: 'Fast 5-Day e-PAN',
    processingTime: '5 days for e-PAN, 15 days for physical card delivery',
    fee: '₹250',
    eligibility: 'All Indian citizens, companies, and organizations.',
    documentsRequired: [
      'Form 49A (Indian Citizens) or Form 49AA (Foreign Citizens) properly filled',
      'Proof of Identity (Aadhaar Card, Passport, Voter ID)',
      'Proof of Address (Aadhaar Card, Utility Bills, Bank Statement)',
      'Proof of Date of Birth (Birth Certificate, Matriculation Certificate)',
      'Two recent passport-size color photographs'
    ],
    steps: [
      'Submit request details and documents to MD Cyber Hub.',
      'We fill out the online application via NSDL / UTITSL portal.',
      'A digital e-PAN is generated within 5 working days.',
      'The physical card is printed and dispatched to your home address.'
    ],
    faq: [
      { q: 'Can I apply for a PAN card without Aadhaar?', a: 'Yes, but you will need alternate identity and address proofs, and the process might require physical verification of documents.' },
      { q: 'What is e-PAN?', a: 'e-PAN is a digitally signed PAN card issued in PDF format. It is a valid proof of PAN card similar to a physical card.' }
    ]
  },
  {
    id: 'passport-apply',
    title: 'Passport Application Assistant',
    slug: 'passport-apply',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Apply for fresh passport, re-issue under Tatkaal or normal scheme, and booking appointments.',
    longDesc: 'Obtaining an Indian Passport is made simple. We guide you through the process of filing applications on the Passport Seva portal, checking document availability, submitting fees, and scheduling appointments at the nearest Passport Seva Kendra (PSK).',
    price: 'Normal / Tatkaal Scheduling',
    processingTime: '15-30 days (Normal), 3-7 days (Tatkaal)',
    fee: '₹2500 (Normal Government Fee) or ₹4500 (Tatkaal Government Fee)',
    eligibility: 'Indian citizens residing in India.',
    documentsRequired: [
      'Proof of Date of Birth (Birth Certificate, School Leaving Certificate)',
      'Proof of Address (Water/Electricity bill, Aadhaar, Bank Statement, Gas Connection)',
      'Non-ECR proof (Matriculation/10th passing certificate or higher)',
      'Standard Annexure forms (if applicable for minors, name change, etc.)'
    ],
    steps: [
      'Fill out our simplified information worksheet.',
      'Upload or bring your supporting address and birth proofs.',
      'We register and book the slot at PSK (Passport Seva Kendra).',
      'Receive full briefing and file compilation folder for your interview.',
      'Attend the PSK appointment, followed by local police verification.'
    ],
    faq: [
      { q: 'Is police verification mandatory?', a: 'Yes, police verification is required for almost all fresh passports and some renewals unless specified otherwise by the passport rules.' },
      { q: 'What if my passport is expired?', a: 'You need to apply for a "Re-issue" of passport. You can do this up to 1 year before expiry or any time after expiry.' }
    ]
  },
  {
    id: 'aadhaar-correction',
    title: 'Aadhaar Card Updates & Linking',
    slug: 'aadhaar-correction',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Update mobile number, address, date of birth, name, and link Aadhaar with PAN.',
    longDesc: 'Keep your Aadhaar details updated to prevent transaction blocks. We help schedule biometric updates, upload documents for demographic corrections (Address, Name, DOB, Gender), and link your Aadhaar card with your PAN card.',
    price: 'Instant Appointment Booking',
    processingTime: '10-12 working days after verification',
    fee: '₹100 (Demographic Update)',
    eligibility: 'Any individual resident in India holding an Aadhaar card.',
    documentsRequired: [
      'Aadhaar Card copy',
      'For Name/DOB corrections: Birth certificate, Passport, or Marksheet',
      'For Address correction: Rent agreement, Voter ID, Utility Bills, or standard certificate by Gazetted Officer/MP/MLA/Tehsildar',
      'Active mobile number linked with Aadhaar for OTP authentication'
    ],
    steps: [
      'Identify details that need modification.',
      'We draft documents and configure portals for UIDAI updates.',
      'Submit digital requests or book slots at authorized Aadhaar centers.',
      'Check status updates and download updated e-Aadhaar copies.'
    ],
    faq: [
      { q: 'Can I change my mobile number online in Aadhaar?', a: 'No, mobile number changes require physical biometric authentication at an authorized center. We book the nearest slot for you.' }
    ]
  },
  {
    id: 'voter-card',
    title: 'Voter ID Card Registration',
    slug: 'voter-card',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Apply for new Voter ID card (Form 6), update details, transfer constituency, and download e-EPIC.',
    longDesc: 'Register as an elector in the Indian democracy. We assist in filling out Form 6 for fresh voters, Form 8 for modifications/corrections, and downloading your digital e-EPIC card.',
    price: 'Fast Apply & e-EPIC',
    processingTime: '15-20 working days',
    fee: '200rs',
    eligibility: 'Indian citizens aged 18 or above on the qualifying date.',
    documentsRequired: [
      'Form 6 for Fresh Registration or Form 8 for Correction',
      'One passport-sized photograph',
      'Age Proof (10th marksheet, Birth Certificate, PAN, Passport)',
      'Address Proof (Aadhaar, Voter ID of family member, Utility Bill)'
    ],
    steps: [
      'Document check and filling Form 6 / Form 8.',
      'Submission to NVSP (National Voters Service Portal).',
      'Verification by Booth Level Officer (BLO).',
      'Generation of EPIC number and dispatch of Voter card.'
    ],
    faq: []
  },
  {
    id: 'income-cert',
    title: 'Income Certificate',
    slug: 'income-cert',
    categoryId: 'certificates',
    categoryName: 'Official Certificates',
    shortDesc: 'Apply for official state-government issued Income Certificate for scholarships and scheme benefits.',
    longDesc: 'An Income Certificate is an official document that states the annual income of an individual or family from all sources. It is essential for obtaining educational scholarships, ration cards, and welfare subsidies.',
    price: '7-Day Processing',
    processingTime: '7-10 working days',
    fee: '300rs',
    eligibility: 'Residents of West Bengal / respective states.',
    documentsRequired: [
      'Salary slip or Employer income certificate (for salaried persons)',
      'IT Return filing copy (if applicable)',
      'Land revenue receipt or income declaration from local bodies (Pradhan/Ward Councillor/MLA)',
      'Aadhaar card and Residential proof'
    ],
    steps: [
      'Obtain income declaration from local Councillor/Gram Panchayat Pradhan.',
      'Submit details and supporting records to MD Cyber Hub.',
      'We file application on the e-District state government portal.',
      'Follow up on digital signatures from block/district officers.',
      'Print the verified digital certificate.'
    ],
    faq: []
  },
  {
    id: 'money-transfer',
    title: 'Instant Domestic Money Transfer (DMT)',
    slug: 'money-transfer',
    categoryId: 'banking-tax',
    categoryName: 'Banking, GST & ITR',
    shortDesc: 'Send cash directly to any bank account in India instantly via IMPS/NEFT networks.',
    longDesc: 'No bank account? Or queue is too long? Drop by MD Cyber Hub and transfer money directly to any bank in India. Supported by IMPS, transfers are instant and secure.',
    price: 'Instant Receipts',
    processingTime: 'Immediate credit (under 5 seconds)',
    fee: '2% of transfer value (nominal charges)',
    eligibility: 'Anyone wishing to transfer cash to an Indian bank account.',
    documentsRequired: [
      'Sender active mobile number (for OTP/receipts)',
      'Receiver bank account number and correct IFSC code',
      'Cash amount equivalent to transfer'
    ],
    steps: [
      'Provide receiver bank account and IFSC details.',
      'Hand over the cash amount and nominal fee.',
      'We verify recipient details via bank check.',
      'Immediate IMPS execution and instant SMS receipt printout.'
    ],
    faq: []
  },
  {
    id: 'train-tickets',
    title: 'IRCTC Authorized Train Ticket Booking',
    slug: 'train-tickets',
    categoryId: 'travel',
    categoryName: 'Travel & Ticket Booking',
    shortDesc: 'Reserve train seats instantly. Support for general, tatkaal, and ladies quotas.',
    longDesc: 'Book your railway tickets hassle-free. As authorized travel booking coordinators, we assist in finding train routes, checking seat availability, and reserving tickets with immediate printed receipt confirmations.',
    price: 'Immediate Booking',
    processingTime: 'Instant booking and PDF generation',
    fee: 'IRCTC fees + 100rs service charge per ticket',
    eligibility: 'Anyone planning a rail journey in India.',
    documentsRequired: [
      'Travel dates and passenger names',
      'Passenger age, gender, and berth preference',
      'Valid Identity proof details (Aadhaar, Voter ID, Passport)'
    ],
    steps: [
      'Choose route, dates, and preferred trains.',
      'Provide passenger list details.',
      'We book ticket through agent logins.',
      'Receive official printed ticket or PDF copy.'
    ],
    faq: []
  },
  {
    id: 'pan-reprint',
    title: 'PAN Card Reprint',
    slug: 'pan-reprint',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Order a duplicate or reprinted PAN Card if your existing card is lost or damaged.',
    longDesc: 'Need a replacement PAN card? We assist in applying for an official PAN card reprint through the authorized portal without changing any existing PAN details.',
    price: 'Quick Reprint',
    processingTime: '7-15 working days',
    fee: '₹350',
    eligibility: 'Anyone having a valid PAN Number.',
    documentsRequired: [
      'PAN Number',
      'Aadhaar Card',
      'Registered Mobile Number'
    ],
    steps: [
      'Verify PAN details.',
      'Submit online reprint request.',
      'Track application.',
      'Receive PAN card by post.'
    ],
    faq: []
  },
  {
    id: 'passport-renewal',
    title: 'Passport Renewal / Re-Issue',
    slug: 'passport-renewal',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Renew or re-issue your passport due to expiry, damage, or address change.',
    longDesc: 'We assist in completing Passport Re-Issue applications, uploading documents, paying fees, and booking Passport Seva appointments.',
    price: 'Complete Assistance',
    processingTime: '15-30 working days',
    fee: '₹2500',
    eligibility: 'Indian citizens holding an existing passport.',
    documentsRequired: [
      'Old Passport',
      'Aadhaar Card',
      'Address Proof',
      'Passport-size Photograph'
    ],
    steps: [
      'Verify passport details.',
      'Fill online application.',
      'Book Passport Seva appointment.',
      'Attend appointment and police verification.',
      'Receive renewed passport.'
    ],
    faq: []
  },
  {
    id: 'passport-tatkal',
    title: 'Tatkal Passport Service',
    slug: 'passport-tatkal',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Fast-track Passport application under the Tatkal scheme.',
    longDesc: 'Get assistance with Tatkal Passport applications including document verification, fee payment, and appointment booking.',
    price: 'Priority Service',
    processingTime: '3-7 working days',
    fee: '₹4500',
    eligibility: 'Eligible Indian citizens under Passport Tatkal rules.',
    documentsRequired: [
      'Aadhaar Card',
      'Address Proof',
      'Birth Proof',
      'Existing Passport (if applicable)'
    ],
    steps: [
      'Verify eligibility.',
      'Submit documents.',
      'Book Tatkal appointment.',
      'Passport issued after verification.'
    ],
    faq: []
  },
  {
    id: 'ayushman-card',
    title: 'Ayushman Bharat Card',
    slug: 'ayushman-card',
    categoryId: 'health',
    categoryName: 'Health Services',
    shortDesc: 'Registration and Ayushman Bharat Health Card generation.',
    longDesc: 'We help eligible beneficiaries register, verify documents, and download Ayushman Bharat Health Cards.',
    price: 'Instant Registration',
    processingTime: '1-3 working days',
    fee: '₹200',
    eligibility: 'Eligible beneficiaries under PM-JAY.',
    documentsRequired: [
      'Aadhaar Card',
      'Mobile Number',
      'Family ID (if applicable)'
    ],
    steps: [
      'Check eligibility.',
      'Verify Aadhaar.',
      'Generate Ayushman Card.',
      'Download or print card.'
    ],
    faq: []
  },
  {
    id: 'e-shram-card',
    title: 'e-Shram Card Registration',
    slug: 'e-shram-card',
    categoryId: 'labour',
    categoryName: 'Labour & Employment',
    shortDesc: 'Register for the Government e-Shram Card for unorganized workers.',
    longDesc: 'Complete assistance for e-Shram registration including Aadhaar verification and UAN generation.',
    price: 'Instant Registration',
    processingTime: 'Same Day',
    fee: '₹150',
    eligibility: 'Unorganized workers aged 16-59 years.',
    documentsRequired: [
      'Aadhaar Card',
      'Mobile Number',
      'Bank Passbook'
    ],
    steps: [
      'Verify Aadhaar.',
      'Complete online registration.',
      'Generate UAN.',
      'Download e-Shram Card.'
    ],
    faq: []
  },
  {
    id: 'voter-correction',
    title: 'Voter ID Correction',
    slug: 'voter-correction',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Correct name, address, date of birth, photo, or other details in your Voter ID.',
    longDesc: 'We assist with Form 8 submission for Voter ID corrections and e-EPIC download.',
    price: 'Quick Update',
    processingTime: '15-20 working days',
    fee: '₹250',
    eligibility: 'Existing EPIC holders.',
    documentsRequired: [
      'Existing Voter ID',
      'Aadhaar Card',
      'Supporting correction document'
    ],
    steps: [
      'Verify details.',
      'Submit Form 8.',
      'Election Office verification.',
      'Updated EPIC issued.'
    ],
    faq: []
  },
  {
    id: 'birth-correction',
    title: 'Birth Certificate Correction',
    slug: 'birth-correction',
    categoryId: 'certificates',
    categoryName: 'Official Certificates',
    shortDesc: 'Correct name, date of birth, parents details, or other information in Birth Certificate.',
    longDesc: 'We assist in applying for corrections in Birth Certificates issued by municipal authorities.',
    price: 'Correction Service',
    processingTime: '10-20 working days',
    fee: '₹600',
    eligibility: 'Birth Certificate holders.',
    documentsRequired: [
      'Birth Certificate',
      'Supporting Proof',
      'Applicant ID'
    ],
    steps: [
      'Verify correction documents.',
      'Submit application.',
      'Authority verification.',
      'Corrected certificate issued.'
    ],
    faq: []
  },
  {
    id: 'death-correction',
    title: 'Death Certificate Correction',
    slug: 'death-correction',
    categoryId: 'certificates',
    categoryName: 'Official Certificates',
    shortDesc: 'Correct errors in an issued Death Certificate.',
    longDesc: 'Apply for corrections in Death Certificates such as spelling mistakes or personal details.',
    price: 'Correction Service',
    processingTime: '10-20 working days',
    fee: '₹600',
    eligibility: 'Legal family members.',
    documentsRequired: [
      'Death Certificate',
      'Supporting Documents',
      'Applicant ID'
    ],
    steps: [
      'Submit correction request.',
      'Verification by authority.',
      'Corrected certificate issued.'
    ],
    faq: []
  },
  {
    id: 'electricity-bill',
    title: 'Electricity Bill Payment',
    slug: 'electricity-bill',
    categoryId: 'utility',
    categoryName: 'Utility & Recharge',
    shortDesc: 'Pay electricity bills for all major electricity boards.',
    longDesc: 'Pay electricity bills instantly with printed receipts through our digital payment service.',
    price: 'Instant Payment',
    processingTime: 'Immediate',
    fee: '₹30 Service Charge',
    eligibility: 'Anyone with a valid consumer number.',
    documentsRequired: [
      'Consumer Number or Bill Copy'
    ],
    steps: [
      'Provide consumer number.',
      'Verify bill amount.',
      'Complete payment.',
      'Receive payment receipt.'
    ],
    faq: []
  },
  {
    id: 'mobile-dth-recharge',
    title: 'Mobile & DTH Recharge',
    slug: 'mobile-dth-recharge',
    categoryId: 'utility',
    categoryName: 'Utility & Recharge',
    shortDesc: 'Recharge prepaid mobile numbers and DTH connections instantly.',
    longDesc: 'Instant recharge services for all major telecom operators and DTH providers.',
    price: 'Instant Recharge',
    processingTime: 'Immediate',
    fee: '₹10 Service Charge',
    eligibility: 'Anyone.',
    documentsRequired: [
      'Mobile Number or DTH Customer ID'
    ],
    steps: [
      'Provide mobile number or DTH ID.',
      'Choose recharge plan.',
      'Make payment.',
      'Recharge completed instantly.'
    ],
    faq: []
  },
  {
    id: 'scholarship-form',
    title: 'Scholarship Form Filling',
    slug: 'scholarship-form',
    categoryId: 'education',
    categoryName: 'Education Services',
    shortDesc: 'Online application for Central and State Government scholarship schemes.',
    longDesc: 'Complete assistance in filling scholarship forms, uploading documents, and final submission.',
    price: 'Complete Assistance',
    processingTime: 'Same Day Submission',
    fee: '₹300',
    eligibility: 'Eligible students.',
    documentsRequired: [
      'Aadhaar Card',
      'Income Certificate',
      'Caste Certificate (if applicable)',
      'Educational Documents',
      'Bank Passbook'
    ],
    steps: [
      'Verify eligibility.',
      'Upload documents.',
      'Fill application.',
      'Submit successfully.'
    ],
    faq: []
  },
  {
    id: 'college-form',
    title: 'College / University Form Filling',
    slug: 'college-form',
    categoryId: 'education',
    categoryName: 'Education Services',
    shortDesc: 'Online admission forms for colleges and universities.',
    longDesc: 'Complete assistance for admission registration, document upload, and fee payment.',
    price: 'Admission Support',
    processingTime: 'Same Day',
    fee: '₹300',
    eligibility: 'Students applying for admission.',
    documentsRequired: [
      'Educational Certificates',
      'Aadhaar Card',
      'Photograph',
      'Signature'
    ],
    steps: [
      'Collect documents.',
      'Fill online application.',
      'Upload documents.',
      'Submit form.'
    ],
    faq: []
  },
  {
    id: 'exam-form',
    title: 'JEE / NEET / CET Exam Form Filling',
    slug: 'exam-form',
    categoryId: 'education',
    categoryName: 'Education Services',
    shortDesc: 'Online application for JEE, NEET, CET, and other competitive examinations.',
    longDesc: 'We provide complete assistance in filling entrance examination forms, document uploads, fee payment, and correction windows.',
    price: 'Exam Registration',
    processingTime: 'Same Day',
    fee: '₹300',
    eligibility: 'Eligible examination candidates.',
    documentsRequired: [
      'Aadhaar Card',
      'Educational Certificates',
      'Photograph',
      'Signature'
    ],
    steps: [
      'Verify eligibility.',
      'Fill application.',
      'Upload documents.',
      'Pay examination fee.',
      'Download confirmation.'
    ],
    faq: []
  },
  {
    id: 'csc-services',
    title: 'CSC Digital Services',
    slug: 'csc-services',
    categoryId: 'digital',
    categoryName: 'Digital Services',
    shortDesc: 'Various Common Service Centre (CSC) online government and citizen services.',
    longDesc: 'Access a wide range of digital government services including certificates, registrations, bill payments, insurance, banking, and welfare schemes through CSC.',
    price: 'Multiple Services',
    processingTime: 'Depends on Service',
    fee: 'As per service',
    eligibility: 'Varies depending on the selected service.',
    documentsRequired: [
      'Aadhaar Card',
      'Mobile Number',
      'Documents as required by the selected service'
    ],
    steps: [
      'Select required CSC service.',
      'Verify documents.',
      'Submit application.',
      'Track status and receive service.'
    ],
    faq: []
  },
  {
    id: 'learner-license',
    title: 'Learner\'s License Application (2-Wheeler / 4-Wheeler)',
    slug: 'learner-license',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Apply for a Learner\'s License online via Parivahan for motorcycles and light motor vehicles.',
    longDesc: 'Start your driving journey by applying for a Learner\'s License. We assist you in submitting the online application, uploading required documents, paying the fees, and booking a slot for your test through the official Parivahan Sewa portal.',
    price: 'Complete Online Registration',
    processingTime: 'Instant Application, Test Slot Subject to Availability',
    fee: '₹200 (App Fee) + ₹300 (Test Fee) per class. May vary slightly by state.',
    eligibility: '16+ years for gearless, 18+ years for geared/LMV, 20+ years for commercial.',
    documentsRequired: [
      'Proof of Age (Birth Certificate, 10th Marksheet, PAN)',
      'Proof of Address (Aadhaar, Voter ID, Utility Bills)',
      'Form 1 (Physical fitness self-declaration)',
      'Form 1A (Medical Certificate for applicants over 40 or commercial vehicles)',
      'Recent Passport-size photographs'
    ],
    steps: [
      'Verify age and eligibility.',
      'Fill Form 2 and self-declarations (Form 1/1A).',
      'Upload documents and pay Parivahan fees.',
      'Book Learner\'s License test slot at the nearest RTO.',
      'Take the test and download your Learner\'s License upon passing.'
    ],
    faq: [
      { q: 'Can I ride alone with a Learner\'s License?', a: 'No, you must be accompanied by a person holding a valid permanent driving license, and your vehicle must display an \'L\' plate.' }
    ]
  },
  {
    id: 'permanent-dl',
    title: 'Permanent Driving License',
    slug: 'permanent-dl',
    categoryId: 'gov-ids',
    categoryName: 'Government IDs & PAN',
    shortDesc: 'Apply for a Permanent Driving License after holding a valid Learner\'s License for 30 days.',
    longDesc: 'Upgrade your Learner\'s License to a Permanent Driving License. We help you fill Form 4, submit necessary proofs, pay government fees, and book a permanent driving test slot on the Sarathi Parivahan portal.',
    price: 'Slot Booking & Registration',
    processingTime: 'Varies based on RTO Test Slot Availability',
    fee: 'Approx ₹200 (Issuance) + ₹300 (Test Fee). May vary by state.',
    eligibility: 'Must hold a valid Learner\'s License for at least 30 days but not more than 6 months.',
    documentsRequired: [
      'Valid Learner\'s License (held for at least 30 days)',
      'Proof of Age (Birth Certificate, PAN, Passport)',
      'Proof of Address (Aadhaar, Voter ID, Utility Bills)',
      'Form 4 (Application for Permanent DL)',
      'Recent color photographs'
    ],
    steps: [
      'Ensure Learner\'s License has crossed 30 days.',
      'Fill Form 4 online and upload documents.',
      'Pay permanent license issuance and test fees.',
      'Book a slot for your driving competency test.',
      'Attend the test with your vehicle; the license is dispatched by post upon passing.'
    ],
    faq: [
      { q: 'Do I need to bring my own vehicle for the driving test?', a: 'Yes, you must bring a vehicle of the same class for which you are applying for the driving test.' }
    ]
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    review: 'Excellent service! Got my PAN Card corrected and delivered to my home in just 12 days. The staff is very cooperative and professional. Highly recommended!',
    rating: 5,
    source: 'Google Review'
  },
  {
    id: 2,
    name: 'Priyanka Das',
    review: 'Applying for my daughter\'s SC Caste certificate was a headache until I visited MD Cyber Hub. They sorted out the document list and completed the online application perfectly.',
    rating: 5,
    source: 'Direct Review'
  },
  {
    id: 3,
    name: 'Amit Sharma',
    review: 'Very fast money transfer service. I regularly visit the shop to send money to my parents in Bihar. Transactions are safe and they give paper receipts instantly.',
    rating: 4,
    source: 'Google Review'
  },
  {
    id: 4,
    name: 'Sandeep Bauri',
    review: 'Booked my Tatkaal train tickets from here. Very fast service. The staff got the ticket in less than 2 minutes of Tatkaal window opening.',
    rating: 5,
    source: 'Google Review'
  }
];

export const mockFaqs = [
  {
    q: 'What are the timing hours for MD Cyber Hub?',
    a: 'We are open from Monday to Friday from 9:00 AM to 8:00 PM, and Saturday from 9:00 AM to 6:00 PM. We remain closed on Sundays.'
  },
  {
    q: 'Do you charge extra above the Government fees for registrations?',
    a: 'Yes, we charge a nominal processing fee for our service, documentation check, printing, scanner usage, and portal filing efforts. All charges are transparently communicated before booking.'
  },
  {
    q: 'Can I send documents online for booking?',
    a: 'Yes! You can contact us via WhatsApp on +91 9307290119 and share scans of your documents. We will review them, tell you the fees, and process your request remotely.'
  },
  {
    q: 'What forms of payment do you accept?',
    a: 'We accept cash, UPI (GPay, PhonePe, Paytm, BHIM), debit cards, and net banking transfers.'
  },
  {
    q: 'Do you help with urgent Tatkaal Passport bookings?',
    a: 'Yes, we assist with Tatkaal passport applications, scheduling appointment slots, compiling required papers, and briefing you on the counter interviews.'
  }
];