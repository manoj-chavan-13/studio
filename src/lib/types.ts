export type Event = {
  id: number;
  title: string;
  category: 'Competition' | 'Workshop' | 'Fun' | 'Technical';
  description: string;
  date: string;
  prizeMoney: number;
  teamSize: {
    min: number;
    max: number;
  };
  rules: string[];
  imageUrl: string;
  imageHint: string;
  faq: FAQ[];
};

export type Sponsor = {
  id: number;
  name: string;
  tier: 'Platinum' | 'Gold' | 'Silver';
  logoUrl: string;
  website: string;
  imageHint: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type ScheduleItem = {
    id: number;
    day: string;
    time: string;
    title: string;
    category: string;
    location: string;
    eventId: number; // 0 for general items like ceremonies
};

export type UserRegistration = {
    id: number;
    eventId: number;
    userId: string;
    teamName: string | null;
    status: 'Approved' | 'Pending' | 'Rejected';
    registrationDate: string;
}
