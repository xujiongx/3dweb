export interface Project {
  id: string;
  title: string;
  client: string;
  category: string[];
  color: string;
  year: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: 'porter-robinson',
    title: 'SMILE! :D',
    client: 'Porter Robinson',
    category: ['websites', 'interactive'],
    color: '#ff6eb4',
    year: '2024',
    description: 'An immersive album experience with real-time visuals and interactive storytelling.',
  },
  {
    id: 'google-io',
    title: 'Google I/O',
    client: 'Google',
    category: ['websites', 'xr'],
    color: '#5cefff',
    year: '2023',
    description: 'Live 3D experience celebrating developer innovation at Google I/O.',
  },
  {
    id: 'air-force-echo',
    title: 'E.C.H.O.',
    client: 'U.S. Air Force',
    category: ['xr', 'games'],
    color: '#b388ff',
    year: '2023',
    description: 'Multi-platform VR recruitment experience spanning web, mobile, and headset.',
  },
  {
    id: 'chrome-pit-crew',
    title: 'Chrome Pit Crew',
    client: 'Google Chrome',
    category: ['websites', 'interactive'],
    color: '#c8ff6e',
    year: '2024',
    description: 'High-octane racing experience built for the Chrome browser.',
  },
  {
    id: 'distant-waves',
    title: 'Distant Waves',
    client: 'Studio Original',
    category: ['installations', 'interactive'],
    color: '#ff9a5c',
    year: '2024',
    description: 'Projection-mapped installation exploring sound and light in physical space.',
  },
  {
    id: 'studio-map',
    title: 'Studio Map',
    client: 'Active Theory',
    category: ['websites', 'multiplayer'],
    color: '#5cefff',
    year: '2024',
    description: 'A navigable 3D map of our Venice Beach and Amsterdam studios.',
  },
];

export const categories = [
  'all',
  'websites',
  'games',
  'multiplayer',
  'xr',
  'installations',
  'interactive',
] as const;

export type Category = (typeof categories)[number];
