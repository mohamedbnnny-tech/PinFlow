export interface SaveAllTool {
  id: 'tinksnap' | 'instagrab' | 'grapgo' | 'pinflow' | 'facesnap';
  name: string;
  baseUrl: string;
  current?: boolean;
}

export const SAVEALL_TOOLS: SaveAllTool[] = [
  {
    id: 'tinksnap',
    name: 'TinkSnap',
    baseUrl: 'https://tinksnap.pages.dev',
  },
  {
    id: 'instagrab',
    name: 'InstaGrab',
    baseUrl: 'https://instagrab-a5p.pages.dev',
  },
  {
    id: 'grapgo',
    name: 'GrapGo',
    baseUrl: 'https://grapgo.pages.dev',
  },
  {
    id: 'pinflow',
    name: 'PinFlow',
    baseUrl: 'https://pinflow-85o.pages.dev',
    current: true,
  },
  {
    id: 'facesnap',
    name: 'FaceSnap',
    baseUrl: 'https://facesnap.pages.dev',
  },
];
