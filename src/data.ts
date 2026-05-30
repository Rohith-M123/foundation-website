/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Program, ImpactStat, SuccessStory, GalleryItem, QuoteItem, UpcomingEvent, DonationOption } from './types';

export const ABOUT_US_CONTENT = {
  title: "A Haven of Healing, Learning, and Promise",
  subtitle: "Every child holds a universe of potential. We exist to ensure that neither tragedy, poverty, nor isolation can dim their light.",
  story: "Founded in 2018, HopeBridge Foundation was born out of a profound determination to bridge the gap between vulnerable orphanages and the resources children need to thrive. We began as a small group of volunteers serving 15 children in a community shelter. Today, HopeBridge stands as a beacon of complete sanctuary, providing over 450 orphaned and abandoned children with a loving, holistic eco-system of nutrition, world-class medical attention, accredited primary-to-secondary schooling, and vocational trade courses. Our team believes that charity is not just about survival, but about dignifying every young life with choices and joy.",
  quote: "We don't just provide shelter; we cultivate hopes, nurture talents, and celebrate the small triumphs that shape resilient leaders.",
  director: "Sarah Jenkins, Founder & Executive Director",
  directorTitle: "HopeBridge Foundation"
};

export const MISSION_VISION = {
  mission: {
    title: "Our Mission",
    tagline: "Unconditional Care, Unlimited Growth",
    description: "To salvage, support, and raise orphaned and vulnerable children in secure home-family environments. We render absolute dignity through comprehensive education, mental and physical therapeutic care, nutrition, spiritual support, and life skills to empower self-sufficiency."
  },
  vision: {
    title: "Our Vision",
    tagline: "A World Where No Child is Left Behind",
    description: "A world where every orphaned child is safely harbored in a community of compassion, grows up to break free from the intergenerational cycle of neglect, and has the path open to realize their grandest aspirations."
  },
  coreValues: [
    {
      title: "Inherent Dignity",
      desc: "Every child carries infinite value. We honor their individual personality, voice, and dreams as sacred."
    },
    {
      title: "Holistic Restoration",
      desc: "We mend more than basic physiological needs—we heal emotional scars through professional therapy and family counseling."
    },
    {
      title: "Radical Transparency",
      desc: "We treat every contribution with meticulous financial stewardship, showing dynamic impact maps of donor funding."
    },
    {
      title: "Sustainable Empowerment",
      desc: "We focus on long-term viability, providing educational scholarships and vocational training until a child is securely independent."
    }
  ]
};

export const PROGRAMS: Program[] = [
  {
    id: "educ",
    title: "Education Support",
    description: "Quality schooling and college preparation to empower children to write their own futures.",
    iconName: "GraduationCap",
    longDescription: "Our signature educational program provides full scholarships, school uniforms, learning materials, and after-school academic tutoring. We cover government board examinations, pay college application expenses, and track individualized academic portfolios overseen by professional mentors.",
    impactMetrics: "280 scholars currently enrolled, 42 graduates in universities.",
    keyHighlights: [
      "Digital computer literacy labs with internet coaching",
      "One-on-one English speaking & mathematics mentoring",
      "Sponsorships for university & full trade qualifications"
    ],
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "food",
    title: "Food & Nutrition",
    description: "Nutritious, hot meals calculated by expert dieticians to ensure proper developmental growth.",
    iconName: "Apple",
    longDescription: "An malnourished child cannot learn, play, or heal. HopeBridge supplies three nutrient-dense organic meals daily plus energy snacks, customized to address immune developmental gaps. Our foundation supports vertical kitchen gardens maintained collaboratively with the community.",
    impactMetrics: "Over 480,000 balanced meals served to children annually.",
    keyHighlights: [
      "Weekly nutritional profiling led by clinical dietitians",
      "Organic farming training module for local self-sustenance",
      "Vitamins and micro-nutrient supplemental schemes"
    ],
    imageUrl: "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "health",
    title: "Comprehensive Healthcare",
    description: "Round-the-clock medical attention, dental sanitation, and essential pediatric therapies.",
    iconName: "HeartPulse",
    longDescription: "We manage an on-site professional clinic staffed by resident registered nurses and visiting pediatricians. This covers preventative immunization, specialized visual/hearing aids, dental sanitations, and dedicated mental health clinical therapy to address PTSD and early trauma.",
    impactMetrics: "100% full immunization rates, 24/7 clinic triage access.",
    keyHighlights: [
      "Bimonthly comprehensive health assessments",
      "Trauma-informed cognitive play therapy chambers",
      "Fully stocked emergency pharmacy and ambulance corridor"
    ],
    imageUrl: "https://images.unsplash.com/photo-1484659619207-9165d119dafe?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "shelter",
    title: "Shelter & Safety",
    description: "Family-style group cottages that feel like a loving home, with full-time caretakers.",
    iconName: "Home",
    longDescription: "We design cottage homes mimicking familial settings instead of austere institutional dormitories. Each cottage houses 8 to 10 children managed by a loving full-time housemother, offering cozy private beds, modern sanitary bathrooms, comfortable living circles, and absolute physical safety.",
    impactMetrics: "8 model cottages running with round-the-clock physical security.",
    keyHighlights: [
      "Loving housemother structural caretakers for familial attachment",
      "High-security gated campuses with advanced fire-safety monitoring",
      "Communal play lawns and library activity corners"
    ],
    imageUrl: "https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "skills",
    title: "Skill Development",
    description: "Practical trade apprenticeships, vocational crafts, and technology coaching.",
    iconName: "Cpu",
    longDescription: "We ensure our teenagers leave HopeBridge with immediate economic readiness. Program components integrate professional cooking classes, plumbing/carpentry masterclasses, computer programming, digital graphic design, jewelry crafting, and micro-entrepreneurship incubation.",
    impactMetrics: "94% of our graduating 18-year-olds secure jobs or high-income apprenticeship roles within 3 months.",
    keyHighlights: [
      "Hands-on local business internships",
      "Tech acceleration programs covering web development",
      "Craft exhibitions showcasing children's visual artwork"
    ],
    imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800"
  }
];

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: "stat1",
    value: "450+",
    label: "Children Under Care",
    description: "Receiving complete housing, education, healthcare, and guidance.",
    iconName: "Users"
  },
  {
    id: "stat2",
    value: "98%",
    label: "School Graduation Rate",
    description: "Significantly outpacing regional averages through constant tracking.",
    iconName: "Trophy"
  },
  {
    id: "stat3",
    value: "1.2M+",
    label: "Meals Served To-Date",
    description: "Carefully designed, hygienically prepared, and rich in love.",
    iconName: "Utensils"
  },
  {
    id: "stat4",
    value: "150+",
    label: "Scholars in Higher Ed",
    description: "Young adults thriving in engineering, teaching, art, and medicine.",
    iconName: "Briefcase"
  }
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "story-aarav",
    name: "Aarav Sharma",
    age: 19,
    title: "From Shelter Child to Software Engineer",
    story: "Losing both parents at age seven left Aarav feeling completely abandoned. Moving through several community centers in Delhi, he fell behind in speech and education. At age nine, he arrived at HopeBridge in Noida. His foster group cottage mother worked patiently with his speech block, and a volunteer discovered his aptitude for logic. HopeBridge sponsored his computer programming training and supported him through his Bachelor's in Software Engineering. Today, Aarav is a junior developer at an international tech company.",
    transformation: "Overcame severe childhood trauma and educational neglect to lead a tech project, proving that access to technology changes life trajectories.",
    imageUrl: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=600",
    currentStatus: "Software Engineer & HopeBridge Mentor"
  },
  {
    id: "story-mercy",
    name: "Priya Patel",
    age: 18,
    title: "An Aspiring Medical Student Saving Lives",
    story: "Priya spent her toddler years on local streets of Mumbai before being brought to the HopeBridge residential sanctuary in Pune at age five. Highly inquisitive, she spent hours in our study library asking doctors questions during their immunization visits. We secured an annual specialized boarding school scholarship for her in Bangalore, and she excelled as classes valedictorian. HopeBridge donors funded her full tuition for her pre-med studies, where she is now entering her senior year of medical school.",
    transformation: "From an undocumented child on street curbs in Mumbai to an honors medical student, now dedicating her career to caring for underprivileged infants.",
    imageUrl: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=600",
    currentStatus: "Medical Student (Full Scholar)"
  },
  {
    id: "story-lucia",
    name: "Ananya Sen",
    age: 17,
    title: "Mastering the Brush and Reclaiming Her Voice",
    story: "Ananya was non-verbal when she walked into our trauma recovery room in Delhi five years ago. Devastated by loss, words failed her. Our staff introduced expressive art therapy. Ananya began painting vibrant landscapes of sunset skies and strong trees, using art to navigate her grief. We enrolled her in specialized craft courses in Jaipur. Recently, Ananya held her first local gallery auction in New Delhi, donating 60% of the proceeds back to HopeBridge to set up art supplies for other kids.",
    transformation: "Found voice and financial healing through creative painter pathways, now educating younger group children in local weekend classes.",
    imageUrl: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600",
    currentStatus: "Acclaimed Youth Artist & Community Teacher"
  }
];

export const INSPIRATIONAL_QUOTES: QuoteItem[] = [
  {
    quote: "Every child deserves a chance to dream.",
    author: "HopeBridge Philosophy",
    tagline: "Unlocking Infinite Hope"
  },
  {
    quote: "Small acts of kindness can change a child's future.",
    author: "Aarav Sharma, Alumnus",
    tagline: "The Ripple Effect of Caring"
  },
  {
    quote: "Together, we can build a brighter tomorrow.",
    author: "Sarah Jenkins, Founder",
    tagline: "Our Unified Promise"
  },
  {
    quote: "Education is the key that unlocks a child's potential.",
    author: "African Proverb",
    tagline: "The Core of Independence"
  },
  {
    quote: "Be the reason a child believes in a better future.",
    author: "Inspirational Legacy",
    tagline: "A Beacon of Kindness"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "First Day of School Classrooms",
    category: "education",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
    description: "Bright smiles and pristine desks as kids unpack their sponsorship bags."
  },
  {
    id: "g2",
    title: "Warm Meal Serving Circle",
    category: "recreation",
    imageUrl: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=800",
    description: "Our volunteer team serving organic harvest meals to families."
  },
  {
    id: "g3",
    title: "Pediatric Dental Checkup Camps",
    category: "healthcare",
    imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800",
    description: "Friendly localized clinics ensuring radiant health and oral hygiene."
  },
  {
    id: "g4",
    title: "Playtime and Soccer Tournaments",
    category: "recreation",
    imageUrl: "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?auto=format&fit=crop&q=80&w=800",
    description: "Releasing laughter and energy on our expansive community field."
  },
  {
    id: "g5",
    title: "Computer Coding & Software Lab",
    category: "skills",
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    description: "Young minds mastering computer coding, logic, and graphic layouts."
  },
  {
    id: "g6",
    title: "Safe Home Cottage Community",
    category: "shelter",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
    description: "A beautiful, serene living complex surrounded by trees, symbolizing security."
  }
];

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: "e1",
    title: "Back to School Backpack & Supply Drive",
    date: "July 12, 2026",
    time: "09:00 AM - 04:00 PM",
    location: "Main Campus, HopeBridge Hall, Pune",
    description: "Help volunteers sort and pack 500+ premium backpacks loaded with books, geometry kits, warm sweaters, and math calculators for the upcoming autumn high school intake.",
    category: "drive",
    capacity: 60
  },
  {
    id: "e2",
    title: "Annual Benefit Gala & Silent Art Auction",
    date: "August 20, 2026",
    time: "06:30 PM - 10:00 PM",
    location: "The Taj Palace Ballroom, Mumbai & Online Livestream",
    description: "Celebrate the survival and empowerment stories of orphan children. The event displays beautiful paintings produced during our Art Therapy courses. All proceeds fund the Higher-Ed Scholarship Pool.",
    category: "fundraiser",
    capacity: 250
  },
  {
    id: "e3",
    title: "Kids Coding & Mentorship Weekend",
    date: "September 05, 2026",
    time: "10:00 AM - 02:00 PM",
    location: "HopeBridge Tech Hub Studio, Whitefield, Bengaluru",
    description: "A wonderful interactive afternoon connecting corporate digital experts with curious school minds to teach basic scratch scripts, build game assets, and foster STEM careers.",
    category: "workshop",
    capacity: 35
  }
];

export const DONATION_OPTIONS: DonationOption[] = [
  {
    amount: 1000,
    label: "Nourish a Child",
    impactDescription: "Provides a child with healthy, dietician-planned hot meals, fresh fruits, and high-energy nutrition bars for a full month."
  },
  {
    amount: 3000,
    label: "Sponsor Education",
    impactDescription: "Covers complete academic fees, textbooks, learning files, uniform sets, and writing packages for one child for an entire semester.",
    isPopular: true
  },
  {
    amount: 6000,
    label: "Complete Pediatric Care",
    impactDescription: "Funds an entire season of comprehensive pediatric wellness screenings, dental sanitation, psychological play counseling, and clinical vitamins."
  },
  {
    amount: 15000,
    label: "Safe Home & Support",
    impactDescription: "Sustains a child's secure residency in one of our family-style cottages, covering housemother support, high security, and warm home environments."
  }
];
