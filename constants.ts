import { User, Skill, Booking, Review, SkillLevel, Message } from './types';

// Map string levels from provided data to the SkillLevel enum
const mapLevel = (level: string): SkillLevel => {
  switch (level.toLowerCase()) {
    case 'beginner': return SkillLevel.Beginner;
    case 'intermediate': return SkillLevel.Intermediate;
    case 'advanced': return SkillLevel.Expert;
    case 'expert': return SkillLevel.Expert;
    default: return SkillLevel.Intermediate;
  }
};

const skillData = [
  { "name": "Python Programming", "category": "Technical", "level": "Intermediate" },
  { "name": "C++", "category": "Technical", "level": "Intermediate" },
  { "name": "JavaScript", "category": "Technical", "level": "Beginner" },
  { "name": "Web Development (HTML, CSS, JS)", "category": "Technical", "level": "Intermediate" },
  { "name": "React.js", "category": "Technical", "level": "Intermediate" },
  { "name": "Node.js", "category": "Technical", "level": "Intermediate" },
  { "name": "Machine Learning", "category": "Emerging Tech", "level": "Beginner" },
  { "name": "Data Science", "category": "Emerging Tech", "level": "Intermediate" },
  { "name": "Artificial Intelligence", "category": "Emerging Tech", "level": "Intermediate" },
  { "name": "IoT (Internet of Things)", "category": "Emerging Tech", "level": "Beginner" },
  { "name": "AutoCAD Design", "category": "Technical", "level": "Advanced" },
  { "name": "SolidWorks", "category": "Technical", "level": "Intermediate" },
  { "name": "Electrical Circuit Design", "category": "Technical", "level": "Intermediate" },
  { "name": "PLC Programming", "category": "Technical", "level": "Intermediate" },
  { "name": "MATLAB", "category": "Technical", "level": "Intermediate" },
  { "name": "Robotics (Arduino, Raspberry Pi)", "category": "Technical", "level": "Beginner" },
  { "name": "Cloud Computing (AWS, Azure)", "category": "Emerging Tech", "level": "Beginner" },
  { "name": "Cybersecurity Basics", "category": "Technical", "level": "Beginner" },
  { "name": "Ethical Hacking", "category": "Technical", "level": "Intermediate" },
  { "name": "Database Management (SQL, MongoDB)", "category": "Technical", "level": "Intermediate" },
  { "name": "UI/UX Design (Figma, Adobe XD)", "category": "Creative", "level": "Beginner" },
  { "name": "Graphic Design (Canva, Photoshop)", "category": "Creative", "level": "Intermediate" },
  { "name": "Video Editing (CapCut, DaVinci Resolve)", "category": "Creative", "level": "Beginner" },
  { "name": "Content Writing", "category": "Communication", "level": "Intermediate" },
  { "name": "Public Speaking", "category": "Communication", "level": "Beginner" },
  { "name": "Team Collaboration", "category": "Communication", "level": "Intermediate" },
  { "name": "Resume Building", "category": "Communication", "level": "Beginner" },
  { "name": "Leadership Skills", "category": "Communication", "level": "Intermediate" },
  { "name": "Project Management", "category": "Technical", "level": "Intermediate" },
  { "name": "Entrepreneurship Basics", "category": "Career", "level": "Beginner" },
  { "name": "Digital Marketing", "category": "Career", "level": "Beginner" },
  { "name": "Startup Pitching", "category": "Career", "level": "Beginner" },
  { "name": "Time Management", "category": "Personal Development", "level": "Beginner" },
  { "name": "Critical Thinking", "category": "Personal Development", "level": "Intermediate" },
  { "name": "English Communication", "category": "Communication", "level": "Intermediate" },
  { "name": "Drawing and Cartooning", "category": "Creative", "level": "Beginner" },
  { "name": "Acoustic Guitar", "category": "Creative", "level": "Expert" },
  { "name": "Italian Cooking", "category": "Creative", "level": "Intermediate" },
  { "name": "Sourdough Baking", "category": "Creative", "level": "Intermediate" },
];

export const PREDEFINED_SKILLS: Skill[] = skillData.map((skill, index) => ({
  id: 1000 + index,
  name: skill.name,
  category: skill.category,
  level: mapLevel(skill.level),
  description: `Offering ${skill.level} level guidance in ${skill.name}.`
}));

// Helper to find a skill by name and assign a new level and ID
const getSkill = (name: string, level: SkillLevel, overrideId: number): Skill => {
  const baseSkill = PREDEFINED_SKILLS.find(s => s.name === name) || {
    id: 9000 + Math.floor(Math.random() * 1000),
    name,
    category: 'General',
    description: `Proficient in ${name}.`,
    level: SkillLevel.Intermediate,
  };
  return {
    ...baseSkill,
    id: overrideId,
    level,
    description: `Offering ${level} level guidance in ${name}.`
  };
};

export const MOCK_USERS: User[] = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    profilePic: 'https://picsum.photos/seed/alice/200/200',
    bio: 'Frontend developer with a passion for beautiful UIs and a love for creative arts. Looking to learn guitar!',
    skillsOffered: [
      getSkill('React.js', SkillLevel.Expert, 101),
      getSkill('Sourdough Baking', SkillLevel.Intermediate, 102),
    ],
    skillsWanted: ['Acoustic Guitar', 'Italian Cooking', 'Leadership Skills'],
    reviews: [ { id: 201, reviewerId: 2, rating: 5, comment: 'Alice is an amazing React teacher!', date: '2023-10-15' } ],
  },
  {
    id: 2,
    name: 'Bob Williams',
    email: 'bob@example.com',
    profilePic: 'https://picsum.photos/seed/bob/200/200',
    bio: 'Professional musician and public speaker. I can teach you guitar or how to command a stage. I want to build a website for my band.',
    skillsOffered: [
      getSkill('Acoustic Guitar', SkillLevel.Expert, 103),
      getSkill('Public Speaking', SkillLevel.Expert, 104),
    ],
    skillsWanted: ['Web Development (HTML, CSS, JS)', 'React.js', 'Digital Marketing'],
    reviews: [ { id: 202, reviewerId: 3, rating: 5, comment: 'Bob helped me finally get over my stage fright. Great guy!', date: '2023-09-22' } ],
  },
  {
    id: 3,
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    profilePic: 'https://picsum.photos/seed/charlie/200/200',
    bio: 'Digital marketer by day, chef by night. I specialize in SEO and Italian cuisine. Looking to get better at data visualization.',
    skillsOffered: [
      getSkill('Digital Marketing', SkillLevel.Expert, 105),
      getSkill('Italian Cooking', SkillLevel.Intermediate, 106),
    ],
    skillsWanted: ['Public Speaking', 'Data Science'],
    reviews: [],
  },
  {
    id: 4,
    name: 'Diana Prince',
    email: 'diana@example.com',
    profilePic: 'https://picsum.photos/seed/diana/200/200',
    bio: 'Historian and linguist. Fluent in several languages and a skilled public speaker. I would love to learn how to bake.',
    skillsOffered: [
      getSkill('English Communication', SkillLevel.Expert, 107),
      getSkill('Critical Thinking', SkillLevel.Expert, 108),
    ],
    skillsWanted: ['Sourdough Baking', 'Python Programming'],
    reviews: [],
  },
  {
    id: 5,
    name: 'Ravi Kumar',
    email: 'ravi@example.com',
    profilePic: 'https://picsum.photos/seed/ravi/200/200',
    bio: 'Software engineer specializing in backend systems and cloud infrastructure. Eager to learn about UI/UX design.',
    skillsOffered: [
      getSkill('Python Programming', SkillLevel.Expert, 109),
      getSkill('Cloud Computing (AWS, Azure)', SkillLevel.Intermediate, 110),
      getSkill('Database Management (SQL, MongoDB)', SkillLevel.Intermediate, 111),
    ],
    skillsWanted: ['UI/UX Design (Figma, Adobe XD)', 'Project Management', 'Public Speaking'],
    reviews: [],
  },
  {
    id: 6,
    name: 'Priya Singh',
    email: 'priya@example.com',
    profilePic: 'https://picsum.photos/seed/priya/200/200',
    bio: 'Data scientist passionate about machine learning and telling stories with data. I want to improve my creative writing skills.',
    skillsOffered: [
      getSkill('Data Science', SkillLevel.Expert, 112),
      getSkill('Machine Learning', SkillLevel.Intermediate, 113),
    ],
    skillsWanted: ['Content Writing', 'Graphic Design (Canva, Photoshop)'],
    reviews: [],
  },
  {
    id: 7,
    name: 'Tom Chen',
    email: 'tom@example.com',
    profilePic: 'https://picsum.photos/seed/tom/200/200',
    bio: 'Mechanical engineer with expertise in CAD and 3D printing. Looking to get into IoT projects.',
    skillsOffered: [
      getSkill('AutoCAD Design', SkillLevel.Expert, 114),
      getSkill('SolidWorks', SkillLevel.Intermediate, 115),
    ],
    skillsWanted: ['IoT (Internet of Things)', 'Robotics (Arduino, Raspberry Pi)', 'C++'],
    reviews: [],
  },
  {
    id: 8,
    name: 'Sofia Rodriguez',
    email: 'sofia@example.com',
    profilePic: 'https://picsum.photos/seed/sofia/200/200',
    bio: 'Cybersecurity analyst and ethical hacker. I enjoy making the digital world a safer place. I want to learn video editing for my tutorials.',
    skillsOffered: [
      getSkill('Cybersecurity Basics', SkillLevel.Expert, 116),
      getSkill('Ethical Hacking', SkillLevel.Intermediate, 117),
    ],
    skillsWanted: ['Video Editing (CapCut, DaVinci Resolve)', 'Content Writing'],
    reviews: [],
  },
   {
    id: 9,
    name: 'Kenji Tanaka',
    email: 'kenji@example.com',
    profilePic: 'https://picsum.photos/seed/kenji/200/200',
    bio: 'Creative director and UI/UX designer. I believe in user-centric design. I want to understand the basics of AI.',
    skillsOffered: [
      getSkill('UI/UX Design (Figma, Adobe XD)', SkillLevel.Expert, 118),
      getSkill('Graphic Design (Canva, Photoshop)', SkillLevel.Expert, 119),
    ],
    skillsWanted: ['Artificial Intelligence', 'Machine Learning', 'Startup Pitching'],
    reviews: [],
  },
  {
    id: 10,
    name: 'Fatima Al-Sayed',
    email: 'fatima@example.com',
    profilePic: 'https://picsum.photos/seed/fatima/200/200',
    bio: 'Entrepreneur and project manager. I help teams build amazing products. I want to learn web development to build my own MVP.',
    skillsOffered: [
      getSkill('Project Management', SkillLevel.Expert, 120),
      getSkill('Leadership Skills', SkillLevel.Intermediate, 121),
      getSkill('Startup Pitching', SkillLevel.Intermediate, 122),
    ],
    skillsWanted: ['Web Development (HTML, CSS, JS)', 'JavaScript', 'Node.js'],
    reviews: [],
  },
];

export const MOCK_BOOKINGS: Booking[] = [
    { id: 301, requesterId: 1, providerId: 2, skillId: 103, date: '2024-08-10', time: '14:00', status: 'Awaiting Payment', sessionGoal: 'Learn the basic G, C, and D chords.' },
    { id: 302, requesterId: 2, providerId: 1, skillId: 101, date: '2024-08-12', time: '18:00', status: 'Completed', sessionGoal: 'Get help debugging a React hook issue.' },
    { id: 303, requesterId: 3, providerId: 4, skillId: 107, date: '2024-08-15', time: '10:00', status: 'Pending', sessionGoal: 'Get feedback on my 5-minute presentation intro.' },
    { id: 304, requesterId: 5, providerId: 9, skillId: 118, date: '2024-08-18', time: '11:00', status: 'Pending', sessionGoal: 'Understand the basics of creating a design system in Figma.' },
];

export const MOCK_MESSAGES: Message[] = [
  { id: 1, senderId: 1, receiverId: 2, text: 'Hey Bob! I saw you teach guitar. I would love to learn. I can teach you React!', timestamp: '2024-08-01T10:00:00Z' },
  { id: 2, senderId: 2, receiverId: 1, text: 'Hi Alice! That sounds great. I have been wanting to build a website for my band. When are you free?', timestamp: '2024-08-01T10:05:00Z' },
  { id: 3, senderId: 1, receiverId: 2, text: 'How about next Tuesday evening?', timestamp: '2024-08-01T10:06:00Z' },
];