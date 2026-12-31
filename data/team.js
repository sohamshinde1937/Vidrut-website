// Edit everything here. Replace each [INSERT_...] with verified information only.
export const CONTACT_EMAIL = 'vidrutdrones@vitbhopal.ac.in';
export const MOTTO = 'Innovate Elevate Inspire';
export const heroSubtitle = ''; // [INSERT_OPTIONAL_TAGLINE]
export const CAD_MODEL = '/models/vidrut-drone.glb';
export const SLIDES = [
  { src:'/assets/samvitya-guest-1.jpg', caption:'Captain Manas Sahu with Brig. Sushil Bhasin and Mr P K Jha at Samvitya' },
  { src:'/assets/drone-hero.png', caption:'Our custom quadcopter' },
  { src:'/assets/whole-team.jpg', caption:'Team Vidrut' },
];
export const FLEET_SPECS = ['[INSERT_SPEC_1]','[INSERT_SPEC_2]'];
export const SAMVITYA_ENDORSEMENTS = [
  { name:'Brig. Sushil Bhasin and Dr. P.K Jha with Captain Manas', title:'[INSERT_DESIGNATION]', quote:'[INSERT_VERIFIED_QUOTE]' },
  { name:'Brig. Sushil Bhasin and Dr. P.K Jha with The team', title:'[INSERT_DESIGNATION]', quote:'[INSERT_VERIFIED_QUOTE]' },
];
export const FILTERS = ['All Highlights','VIP Recognitions'];
export const ACHIEVEMENTS = [
  { cat:'VIP Recognitions', date:'04/12/2026', title:'Chief guests at Samvitya, VIT Bhopal', text:'Our captain presented Team Vidrut to the honoured chief guests.', photos:['/assets/samvitya-guest-1.jpg','/assets/samvitya-guest-2.jpg'], endorsements:true },
];
export const LEADERSHIP = [
  { role:'Team Captain', name:'Manas Sahu', img:'/assets/captain.jpg', specialty:'[INSERT_CAPTAIN_SPECIALTY]', breakthrough:'[INSERT_CAPTAIN_BREAKTHROUGH]' },
  { role:'Vice Captain', name:'Ayush Agarwal', img:'/assets/vice-captain.jpg', specialty:'[INSERT_VICE_CAPTAIN_SPECIALTY]', breakthrough:'[INSERT_VICE_CAPTAIN_BREAKTHROUGH]' },
  { role:'Team Manager', name:'Anoushka Bakshi', img:'/assets/manager.jpg', specialty:'[INSERT_MANAGER_SPECIALTY]', breakthrough:'[INSERT_MANAGER_BREAKTHROUGH]' },
].map(p => ({ specialty:'[Sample]}', breakthrough:'[INSERT_BREAKTHROUGH]', linkedin:'', ...p }));
export const TEAM_ROSTER = {
  'CAD CAM CAE ':['[INSERT_MEMBERS]'], 'Electronics ':['[INSERT_MEMBERS]'],
  'Programing ':['[INSERT_MEMBERS]'], 'Aerodynamics':['[INSERT_MEMBERS]'],
};

export const CONTACT_INFO = {
  email: CONTACT_EMAIL,
  affiliation: 'VIT Bhopal University',
  phones: [
    { label: 'Team Captain', name: 'Manas Sahu', phone: '+91-7208496544' },
    { label: 'Team Manager', name: 'Anoushka Bakshi', phone: '+91-9818118841' },
  ],
  socials: { LinkedIn: 'https://www.linkedin.com/company/vidrut-dronesofficial/', Instagram: 'https://www.instagram.com/vidrutdrones?knvt=cnlueHk0eWw4M2xh', GitHub: '[INSERT_GITHUB_URL]' },
};

export const DRONE_VIDEO = {
  title: 'Vidrut UAV in Flight',
  subtitle: 'Testing our drone',
  videoSrc: '/videos/drone-showcase.mp4',
  youtubeUrl: '', // optional: paste a YouTube link to use it instead of the MP4
  poster: '/assets/drone-poster.jpg',
};

// ---------- NEW: redesign settings (copy from here down into your own team.js) ----------
export const CONFIG = {
  eventName: '', // optional, shown with the countdown
  eventDate: '', // optional, e.g. '2027-03-15T10:00:00+05:30'. Empty hides the timer.
  gps: 'GPS 23.077°N 76.851°E',
  heroImage: '/assets/whole-team.jpg',
};
export const VALUES = [
  ['Innovate','We try new approaches.'], ['Elevate','We raise the bar with every build.'],
  ['Precision','We care about the details.'], ['Teamwork','We build and fly together.'],
];
export const JOURNEY = ['Idea','Design','Build','Test','Fly'];
