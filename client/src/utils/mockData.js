export const MOCK_DOCTORS = [
  {
    _id: 'doc-1',
    name: 'Dr. Arjun Rampal Varma',
    slug: 'dr-arjun-rampal-varma',
    specialty: 'Cardiology',
    qualification: 'MBBS, MD (Medicine), DM (Cardiology) - AIIMS New Delhi',
    experienceYears: 16,
    bio: 'Senior Consultant Interventional Cardiologist specializing in preventive cardiology, 2D Echocardiography, coronary angiography, and hypertension management.',
    about: 'Dr. Arjun has conducted over 4,500 successful interventional procedures with a commitment to evidence-based, compassionate care. Trained at premier national institutions, he spearheads the clinical cardiology team at CARE CLINIC.',
    languages: ['English', 'Hindi', 'Kannada'],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    consultationFee: 900,
    rating: 4.95,
    reviewCount: 312,
    opdRoom: 'Cardio Suite 101, Ground Floor',
    isFeatured: true,
    isActive: true,
    availableToday: true
  },
  {
    _id: 'doc-2',
    name: 'Dr. Sunita Deshmukh',
    slug: 'dr-sunita-deshmukh',
    specialty: 'Pediatrics',
    qualification: 'MBBS, MD (Pediatrics), Fellowship in Neonatology - CMC Vellore',
    experienceYears: 13,
    bio: 'Compassionate pediatrician focusing on developmental milestones, newborn care, childhood immunizations, and pediatric asthma management.',
    about: 'Dr. Sunita brings warmth and playful empathy to every child examination. She is a recognized counselor on child nutrition, growth tracking, and allergy management.',
    languages: ['English', 'Hindi', 'Marathi'],
    image: 'https://images.unsplash.com/photo-1594824813590-78530e24e0e5?auto=format&fit=crop&q=80&w=600',
    consultationFee: 750,
    rating: 4.92,
    reviewCount: 245,
    opdRoom: 'Child Care Wing, Room 202',
    isFeatured: true,
    isActive: true,
    availableToday: true
  },
  {
    _id: 'doc-3',
    name: 'Dr. Rajeshwari Swaminathan',
    slug: 'dr-rajeshwari-swaminathan',
    specialty: 'Gynecology',
    qualification: 'MBBS, MS (OBG), DNB, Fellowship in Fetal Medicine',
    experienceYears: 18,
    bio: 'Leading gynecologist & obstetrician specializing in high-risk pregnancy care, PCOS reversal therapy, pelvic ultrasound, and menopausal wellness.',
    about: 'Dedicated to women\'s lifelong reproductive health, Dr. Rajeshwari has delivered over 3,000 babies and champions gentle, patient-empowered clinical care.',
    languages: ['English', 'Hindi', 'Tamil', 'Kannada'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600',
    consultationFee: 850,
    rating: 4.98,
    reviewCount: 420,
    opdRoom: 'Women\'s Health Suite, Room 301',
    isFeatured: true,
    isActive: true,
    availableToday: true
  },
  {
    _id: 'doc-4',
    name: 'Dr. Vikramaditya Sen',
    slug: 'dr-vikramaditya-sen',
    specialty: 'Orthopedics',
    qualification: 'MBBS, MS (Orthopedics), MCh (Ortho - UK)',
    experienceYears: 20,
    bio: 'Renowned orthopedic surgeon specializing in robotic knee/hip arthroplasty, sports injury arthroscopy, sciatica relief, and degenerative spine care.',
    about: 'Dr. Sen integrates cutting-edge minimally invasive surgical modalities with active physical rehabilitation to restore pain-free mobility.',
    languages: ['English', 'Hindi', 'Bengali'],
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600',
    consultationFee: 1000,
    rating: 4.89,
    reviewCount: 198,
    opdRoom: 'Orthopedics Clinic, Room 105',
    isFeatured: true,
    isActive: true,
    availableToday: true
  },
  {
    _id: 'doc-5',
    name: 'Dr. Ananya Roy Chowdhury',
    slug: 'dr-ananya-roy-chowdhury',
    specialty: 'Dermatology',
    qualification: 'MBBS, MD (Dermatology, Venereology & Leprosy)',
    experienceYears: 11,
    bio: 'Expert clinical dermatologist specializing in acne scar therapy, eczema, psoriasis, hair restoration, and evidence-based aesthetic skin care.',
    about: 'Dr. Ananya blends medical precision with conservative dermatology, treating chronic skin allergies, pigmentation, and hair loss.',
    languages: ['English', 'Hindi', 'Bengali'],
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=600',
    consultationFee: 800,
    rating: 4.91,
    reviewCount: 165,
    opdRoom: 'Dermatology & Skin Center, Room 208',
    isFeatured: false,
    isActive: true,
    availableToday: true
  },
  {
    _id: 'doc-6',
    name: 'Dr. K. N. Venkatesh',
    slug: 'dr-k-n-venkatesh',
    specialty: 'General Medicine',
    qualification: 'MBBS, MD (General Medicine) - JIPMER Puducherry',
    experienceYears: 22,
    bio: 'Senior physician managing complex adult disorders, diabetes reversal programs, geriatric wellness, hypertension, and infectious diseases.',
    about: 'With over two decades of clinical tenure, Dr. Venkatesh is trusted by generations of families for diagnostic acumen and holistic treatment roadmaps.',
    languages: ['English', 'Hindi', 'Kannada', 'Telugu'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600',
    consultationFee: 700,
    rating: 4.96,
    reviewCount: 510,
    opdRoom: 'General Medicine OPD, Room 102',
    isFeatured: false,
    isActive: true,
    availableToday: true
  }
];

export const MOCK_SERVICES = [
  {
    _id: 'srv-1',
    name: 'Executive Full Body Health Checkup',
    slug: 'executive-full-body-health-checkup',
    category: 'Preventive Health',
    shortDescription: 'Comprehensive 72-parameter diagnostic profile including lipid screen, liver/kidney function, HbA1c, ECG, and physician review.',
    description: 'Our flagship health screening package designed for working professionals and adults. Covers complete metabolic profile, cardiovascular risk markers, complete hemogram, thyroid profile, and an in-depth one-on-one review with a Senior Physician.',
    features: [
      '72 Essential Diagnostic Blood & Urine Parameters',
      'Digital 12-Lead Resting Electrocardiogram (ECG)',
      'Liver & Kidney Function Profile (LFT & KFT)',
      'Glycated Hemoglobin (HbA1c) & Fasting Blood Sugar',
      'Thyroid Profile Total (T3, T4, TSH)',
      'Detailed Physician Consultation & Lifestyle Report'
    ],
    preparationInstructions: [
      '10-12 hours overnight fasting is mandatory (water permitted).',
      'Avoid heavy exercise and alcohol for 24 hours prior.'
    ],
    icon: 'Activity',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800',
    durationMinutes: 60,
    price: 2499,
    isPopular: true,
    isActive: true
  },
  {
    _id: 'srv-2',
    name: 'Senior Citizen Cardiac & Wellness Package',
    slug: 'senior-citizen-cardiac-wellness-package',
    category: 'Cardiology',
    shortDescription: 'Specialized cardiac assessment with 2D Echo, Treadmill Stress Test (TMT), Lipid Profiling, and Cardiologist consultation.',
    description: 'Designed specifically for adults aged 50+ to detect early coronary artery disease, heart valve anomalies, arrhythmias, and hypertension-related changes.',
    features: [
      'Color Doppler 2D Echocardiography',
      'Computerized Treadmill Stress Test (TMT) or Stress Echo',
      'Advanced Lipid Panel & Serum Homocysteine',
      'Chest X-Ray Digital',
      'Comprehensive Cardiologist Evaluation & Prescription Review'
    ],
    preparationInstructions: [
      'Wear comfortable sports clothing and walking shoes for the stress test.',
      'Take regular morning medications as advised by your physician.'
    ],
    icon: 'HeartPulse',
    image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=800',
    durationMinutes: 75,
    price: 3999,
    isPopular: true,
    isActive: true
  },
  {
    _id: 'srv-3',
    name: 'Well Woman Health & Hormonal Screen',
    slug: 'well-woman-health-hormonal-screen',
    category: 'Gynecology',
    shortDescription: 'Tailored for women of all ages: Pap smear, pelvic ultrasound, thyroid & hormone profile, bone density, and Gynecologist consultation.',
    description: 'A holistic wellness evaluation addressing reproductive health, breast wellness, hormonal balance (PCOS/Thyroid), anemia screening, and bone mineral health.',
    features: [
      'Liquid-Based Cytology Pap Smear',
      'High-Resolution Pelvic Ultrasound (USG Pelvis)',
      'Complete Hormonal Profile (TSH, Prolactin, Vitamin D, B12)',
      'Digital Bone Mineral Density (DEXA scan)',
      'Detailed Consultation with Senior Gynecologist'
    ],
    preparationInstructions: [
      'Best scheduled 10-14 days after onset of menstrual cycle.',
      'Full bladder required for pelvic ultrasound.'
    ],
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
    durationMinutes: 60,
    price: 2999,
    isPopular: false,
    isActive: true
  },
  {
    _id: 'srv-4',
    name: 'Comprehensive Diabetic Care & Complication Screen',
    slug: 'comprehensive-diabetic-care-screen',
    category: 'General Medicine',
    shortDescription: 'Detailed diabetes review covering HbA1c, urine microalbumin, diabetic foot screen, retinal photography, and dietary plan.',
    description: 'Dedicated to preventing long-term diabetic vascular complications through advanced biothesiometry, kidney microalbuminuria analysis, and tailored medical nutrition therapy.',
    features: [
      'HbA1c & Fasting / Post-Prandial Blood Sugar',
      'Urine Spot Microalbumin / Creatinine Ratio',
      'Diabetic Foot Neuropathy Biothesiometry Screen',
      'Dilated Retinal Eye Checkup',
      'Customized Medical Nutrition & Exercise Plan'
    ],
    preparationInstructions: [
      '8 hours fasting before first morning sample.',
      'Bring your current glucose log and medication strips.'
    ],
    icon: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800',
    durationMinutes: 45,
    price: 1899,
    isPopular: false,
    isActive: true
  },
  {
    _id: 'srv-5',
    name: 'Child Immunization & Growth Assessment',
    slug: 'child-immunization-growth-assessment',
    category: 'Pediatrics',
    shortDescription: 'Complete IAP-compliant vaccination schedule review, developmental milestone evaluation, pediatric dental & vision check.',
    description: 'Comprehensive milestone screening ensuring optimal growth, cognitive development, vision/hearing health, and vaccination compliance.',
    features: [
      'Pediatric Physical Examination & Growth Charting',
      'Milestone & Speech Development Screening',
      'IAP Vaccination Administration & Digital Record',
      'Dietary & Micronutrient Assessment'
    ],
    preparationInstructions: [
      'Please bring previous immunization card and health passport.'
    ],
    icon: 'Baby',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    durationMinutes: 30,
    price: 950,
    isPopular: false,
    isActive: true
  },
  {
    _id: 'srv-6',
    name: 'Orthopedic Joint & Spine Pain Relief Program',
    slug: 'orthopedic-joint-spine-pain-program',
    category: 'Orthopedics',
    shortDescription: 'Digital X-Rays, uric acid & inflammatory markers, posture ergonomics audit, and Orthopedic Specialist evaluation.',
    description: 'Specialized evaluation for persistent knee pain, frozen shoulder, lumbar sciatica, cervical spondylosis, and sports-related musculoskeletal injuries.',
    features: [
      'Digital High-Resolution Joint / Spine X-Rays (2 Views)',
      'Serum Uric Acid, Rheumatoid Factor (RA) & ESR',
      'Ergonomic Posture & Gait Analysis',
      'Orthopedic Specialist Evaluation & Physiotherapy Roadmap'
    ],
    preparationInstructions: [
      'Wear loose clothing for clinical joint range-of-motion examination.'
    ],
    icon: 'Crosshair',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    durationMinutes: 45,
    price: 1599,
    isPopular: false,
    isActive: true
  }
];

export const MOCK_SLOTS = [
  { time: '09:00 AM', isAvailable: true },
  { time: '09:30 AM', isAvailable: true },
  { time: '10:00 AM', isAvailable: true },
  { time: '10:30 AM', isAvailable: false, reason: 'Booked' },
  { time: '11:00 AM', isAvailable: true },
  { time: '11:30 AM', isAvailable: true },
  { time: '02:00 PM', isAvailable: true },
  { time: '02:30 PM', isAvailable: true },
  { time: '03:00 PM', isAvailable: true },
  { time: '03:30 PM', isAvailable: false, reason: 'Booked' },
  { time: '04:30 PM', isAvailable: true },
  { time: '05:00 PM', isAvailable: true }
];
