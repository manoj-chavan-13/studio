import type { Event, Sponsor, FAQ, ScheduleItem, UserRegistration } from '@/lib/types';

export const events: Event[] = [
  {
    id: 1,
    title: 'RoboWars',
    category: 'Competition',
    description:
      'Build and battle your own robot in an epic showdown of engineering and strategy. Only one can be the champion.',
    date: '2024-12-15T10:00:00.000Z',
    prizeMoney: 5000,
    teamSize: { min: 2, max: 4 },
    rules: [
      'Robot weight must not exceed 15kg.',
      'All power sources must be on-board.',
      'No flammable or projectile weapons allowed.',
    ],
    imageUrl: 'https://picsum.photos/seed/robo-wars/600/400',
    imageHint: 'robot combat',
    faq: [
        { question: 'What are the arena dimensions?', answer: 'The arena is a 10x10 feet enclosed cube.'},
        { question: 'Can we use a drone?', answer: 'No, all robots must be ground-based.'},
    ]
  },
  {
    id: 2,
    title: 'CodeSprint',
    category: 'Competition',
    description:
      'A 24-hour competitive programming challenge. Solve complex algorithmic problems and race against the clock.',
    date: '2024-12-14T09:00:00.000Z',
    prizeMoney: 3000,
    teamSize: { min: 1, max: 2 },
    rules: [
      'Solutions must be written in Python, Java, or C++.',
      'Use of external libraries is limited.',
      'Plagiarism will result in immediate disqualification.',
    ],
    imageUrl: 'https://picsum.photos/seed/codesprint/600/400',
    imageHint: 'programming code',
     faq: [
        { question: 'What platforms will be used?', answer: 'We will be using HackerRank for the competition.'},
        { question: 'Is internet access allowed?', answer: 'Yes, but collaboration with non-team members is forbidden.'},
    ]
  },
  {
    id: 3,
    title: 'AI & Machine Learning Workshop',
    category: 'Workshop',
    description:
      'An interactive workshop covering the fundamentals of machine learning, from linear regression to neural networks.',
    date: '2024-12-15T13:00:00.000Z',
    prizeMoney: 0,
    teamSize: { min: 1, max: 1 },
    rules: ['Laptop with Python and Jupyter pre-installed is required.', 'No prior experience necessary, but basic programming knowledge is helpful.'],
    imageUrl: 'https://picsum.photos/seed/ai-workshop/600/400',
    imageHint: 'artificial intelligence',
     faq: [
        { question: 'Will certificates be provided?', answer: 'Yes, all participants will receive a certificate of completion.'},
    ]
  },
  {
    id: 4,
    title: 'Startup Pitch Battle',
    category: 'Competition',
    description:
      'Pitch your innovative startup idea to a panel of venture capitalists and industry experts. Win seed funding and mentorship.',
    date: '2024-12-16T11:00:00.000Z',
    prizeMoney: 10000,
    teamSize: { min: 1, max: 5 },
    rules: ['Each team gets 5 minutes to pitch and 3 minutes for Q&A.', 'A pitch deck is required.', 'The idea must be original.'],
    imageUrl: 'https://picsum.photos/seed/startup-pitch/600/400',
    imageHint: 'business presentation',
     faq: [
        { question: 'Who are the judges?', answer: 'The judging panel consists of local VCs and successful entrepreneurs. The list will be revealed closer to the event.'},
    ]
  },
    {
    id: 5,
    title: 'Drone Racing',
    category: 'Fun',
    description:
      'Navigate a custom-built drone through a challenging obstacle course. Test your piloting skills and reaction time.',
    date: '2024-12-16T15:00:00.000Z',
    prizeMoney: 1500,
    teamSize: { min: 1, max: 1 },
    rules: ['Participants must bring their own FPV drone.', 'Battery limit of 4S.', 'A spotter is required for each pilot.'],
    imageUrl: 'https://picsum.photos/seed/drone-race/600/400',
    imageHint: 'drone racing',
     faq: [
        { question: 'Is there a practice session?', answer: 'Yes, there will be a one-hour practice session before the main event.'},
    ]
  },
   {
    id: 6,
    title: 'Web Dev Hackathon',
    category: 'Competition',
    description:
      'A 12-hour hackathon focused on building a web application for a social cause. Showcase your front-end and back-end skills.',
    date: '2024-12-14T12:00:00.000Z',
    prizeMoney: 4000,
    teamSize: { min: 2, max: 4 },
    rules: ['The project must be built from scratch during the event.', 'APIs and frameworks are allowed.', 'A live demo is required for judging.'],
    imageUrl: 'https://picsum.photos/seed/web-hackathon/600/400',
    imageHint: 'web development',
     faq: [
        { question: 'What is the theme?', answer: 'The theme will be announced at the beginning of the hackathon.'},
    ]
  },
];

export const sponsors: Sponsor[] = [
    { id: 1, name: 'Innovate Corp', tier: 'Platinum', logoUrl: 'https://picsum.photos/seed/logo1/200/100', website: '#', imageHint: "company logo" },
    { id: 2, name: 'Quantum Solutions', tier: 'Platinum', logoUrl: 'https://picsum.photos/seed/logo2/200/100', website: '#', imageHint: "company logo" },
    { id: 3, name: 'Data Dynamics', tier: 'Gold', logoUrl: 'https://picsum.photos/seed/logo3/200/100', website: '#', imageHint: "company logo" },
    { id: 4, name: 'Cyber Systems', tier: 'Gold', logoUrl: 'https://picsum.photos/seed/logo4/200/100', website: '#', imageHint: "company logo" },
    { id: 5, name: 'NextGen Tech', tier: 'Gold', logoUrl: 'https://picsum.photos/seed/logo5/200/100', website: '#', imageHint: "company logo" },
    { id: 6, name: 'LogicLeap', tier: 'Silver', logoUrl: 'https://picsum.photos/seed/logo6/200/100', website: '#', imageHint: "company logo" },
    { id: 7, name: 'CodeCrafters', tier: 'Silver', logoUrl: 'https://picsum.photos/seed/logo7/200/100', website: '#', imageHint: "company logo" },
    { id: 8, name: 'Future Forge', tier: 'Silver', logoUrl: 'https://picsum.photos/seed/logo8/200/100', website: '#', imageHint: "company logo" },
];

export const faqs: FAQ[] = [
    { question: 'When and where is the festival?', answer: 'TechFest Central will be held from December 14th to 16th, 2024, at the main campus of Tech University.' },
    { question: 'Who can participate?', answer: 'Participation is open to all college students. Some events may have specific prerequisites, so please check the event details.' },
    { question: 'Is there a registration fee?', answer: 'Most events are free to participate in. Some specialized workshops may have a nominal fee for materials, which will be mentioned on the event page.' },
    { question: 'How do I register for an event?', answer: 'You can register for any event by navigating to the event\'s page and clicking the "Register Now" button. You will need to create an account first.' },
    { question: 'Will accommodation be provided for out-of-station participants?', answer: 'Limited accommodation is available on a first-come, first-served basis. Please contact our hospitality team for more details after you have registered for an event.' },
];

export const schedule: ScheduleItem[] = [
    { id: 1, day: '1', time: '09:00 AM - 10:00 AM', title: 'Opening Ceremony', category: 'General', location: 'Main Auditorium', eventId: 0 },
    { id: 2, day: '1', time: '10:00 AM - 05:00 PM', title: 'RoboWars - Prelims', category: 'Competition', location: 'Hall A', eventId: 1 },
    { id: 3, day: '1', time: '12:00 PM - 11:00 PM', title: 'Web Dev Hackathon', category: 'Competition', location: 'Lab 3', eventId: 6 },
    { id: 4, day: '2', time: '09:00 AM - 09:00 PM', title: 'CodeSprint', category: 'Competition', location: 'Lab 1 & 2', eventId: 2 },
    { id: 5, day: '2', time: '01:00 PM - 04:00 PM', title: 'AI & Machine Learning Workshop', category: 'Workshop', location: 'Seminar Hall 2', eventId: 3 },
    { id: 6, day: '3', time: '11:00 AM - 02:00 PM', title: 'Startup Pitch Battle', category: 'Competition', location: 'Main Auditorium', eventId: 4 },
    { id: 7, day: '3', time: '03:00 PM - 05:00 PM', title: 'Drone Racing Finals', category: 'Fun', location: 'Outdoor Arena', eventId: 5 },
    { id: 8, day: '3', time: '06:00 PM - 07:00 PM', title: 'Closing & Prize Ceremony', category: 'General', location: 'Main Auditorium', eventId: 0 },
];

export const userRegistrations: UserRegistration[] = [
    { id: 1, eventId: 1, userId: 'user123', teamName: 'Team Annihilator', status: 'Approved', registrationDate: '2024-11-10T10:00:00.000Z' },
    { id: 2, eventId: 2, userId: 'user123', teamName: null, status: 'Approved', registrationDate: '2024-11-12T14:30:00.000Z' },
    { id: 3, eventId: 4, userId: 'user123', teamName: 'Innovators Inc.', status: 'Pending', registrationDate: '2024-11-15T09:00:00.000Z' },
    { id: 4, eventId: 6, userId: 'user123', teamName: 'Web Warriors', status: 'Rejected', registrationDate: '2024-11-16T11:20:00.000Z' },
];
