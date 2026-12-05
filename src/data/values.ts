import { FiCompass, FiHeart, FiTrendingUp, FiUsers } from 'react-icons/fi';
import type { StatItem, ValueItem, ProcessStep } from '@/types';

export const stats: StatItem[] = [
  { id: 'years', label: 'Years in Business', value: 9 },
  { id: 'projects', label: 'Projects Delivered', value: 240, suffix: '+' },
  { id: 'clients', label: 'Happy Clients', value: 110, suffix: '+' },
  { id: 'awards', label: 'Industry Awards', value: 18 },
];

export const values: ValueItem[] = [
  {
    id: 'craft',
    title: 'Craft Over Trends',
    description: 'We chase the right answer for the brief, not whatever look is popular this quarter.',
    icon: FiCompass,
  },
  {
    id: 'partnership',
    title: 'Real Partnership',
    description: 'We work like an extension of your team, not a vendor that disappears after delivery.',
    icon: FiUsers,
  },
  {
    id: 'craftsmanship',
    title: 'Obsessive Detail',
    description: 'From a single frame to a full campaign, the small decisions get the same attention as the big ones.',
    icon: FiHeart,
  },
  {
    id: 'results',
    title: 'Built to Perform',
    description: 'Every deliverable is judged by whether it moves the metric you actually care about.',
    icon: FiTrendingUp,
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: 'discover',
    timecode: '01',
    title: 'CONSULTATION',
    description: 'Understanding your project, objectives, audience, and production requirements.',
  },
  {
    id: 'concept',
    timecode: '02',
    title: 'PREPARATION',
    description: 'Planning the timeline, crew, equipment, and creative workflow before production begins.',
  },
  {
    id: 'produce',
    timecode: '03',
    title: 'PRODUCTION',
    description: 'Capturing every important moment through professional livestreaming, photography, videography, or studio production.',
  },
  {
    id: 'refine',
    timecode: '04',
    title: 'POST-PRODUCTION',
    description: 'Refining every detail with professional editing, color grading, audio enhancement, and quality control.',
  },
  {
    id: 'deliver',
    timecode: '05',
    title: 'DELIVERY',
    description: 'Delivering polished, platform-ready content on schedule, with continued support whenever needed.',
  },
];
