export const lessons = [
  {
    id: 1,
    title: 'Introduction to Renewable Energy',
    category: 'Renewable Energy',
    level: 'Beginner',
    duration: '15 min',
    description:
      'Understand the basics of solar, wind, and hydro power, and how they reduce greenhouse gas emissions.'
  },
  {
    id: 2,
    title: 'Waste Reduction at Home',
    category: 'Waste Reduction',
    level: 'Beginner',
    duration: '20 min',
    description:
      'Learn simple strategies to reduce food waste, packaging, and single-use plastics in your daily life.'
  },
  {
    id: 3,
    title: 'Designing an Eco-Friendly Lifestyle',
    category: 'Eco Lifestyle',
    level: 'Intermediate',
    duration: '25 min',
    description:
      'Explore sustainable habits across transport, energy, food, and clothing to lower your personal footprint.'
  },
  {
    id: 4,
    title: 'Community Solar Projects',
    category: 'Renewable Energy',
    level: 'Advanced',
    duration: '30 min',
    description:
      'Dive into how communities can co-invest in solar installations and share clean power locally.'
  }
];

export const projects = [
  {
    id: 1,
    title: 'Neighborhood Compost Hub',
    theme: 'Waste Reduction',
    difficulty: 'Intermediate · 4–6 weeks',
    impact: '10–20 households engaged',
    description:
      'Set up a shared composting site, schedule pickups, and create guides to help neighbors divert food waste.'
  },
  {
    id: 2,
    title: 'School Energy Audit',
    theme: 'Renewable Energy',
    difficulty: 'Beginner · 2–3 weeks',
    impact: 'Measure & cut electricity use',
    description:
      'Audit classroom energy use, identify wasteful habits, and present a report with simple energy-saving changes.'
  },
  {
    id: 3,
    title: 'Plastic-Free Challenge',
    theme: 'Eco Lifestyle',
    difficulty: 'Beginner · 1–2 weeks',
    impact: 'Personal & social awareness',
    description:
      'Organize a challenge to live plastic-free for seven days, tracking wins and sharing practical alternatives.'
  }
];

export const progressData = {
  lessonsCompleted: 8,
  totalLessons: 16,
  co2SavedKg: 46,
  waterSavedLiters: 780,
  categories: [
    { id: 'renewable', label: 'Renewable energy actions', value: 65 },
    { id: 'waste', label: 'Waste reduction habits', value: 80 },
    { id: 'lifestyle', label: 'Eco lifestyle choices', value: 52 }
  ],
  weeklyFootprint: [82, 77, 74, 71, 66, 61, 58]
};

export const engagementStats = {
  activeUsers: 2340,
  weeklyLessonStarts: 620,
  completionRate: 72,
  topLesson: 'Waste Reduction at Home',
  mostPopularCategory: 'Eco Lifestyle'
};

