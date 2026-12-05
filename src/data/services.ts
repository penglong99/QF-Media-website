import {
  FiCast,
  FiFilm,
  FiPenTool,
  FiCamera,
  FiHome,
  FiMusic,
  FiZap,
  FiVideo,
} from 'react-icons/fi';
import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'livestream-production',
    title: 'LIVESTREAM PRODUCTION',
    shortDescription: 'Deliver professional multi-camera livestreams for conferences, corporate events, ceremonies, concerts, and online broadcasts with reliable, broadcast-quality production.',
    description:
      'Deliver seamless, broadcast-quality livestreams for conferences, ceremonies, corporate events, and hybrid experiences. Our team manages every technical detail, ensuring your audience enjoys a reliable and engaging live broadcast.',
    icon: FiCast,
    features: ['Multi-camera production', 'Facebook • YouTube • Zoom streaming', 'Live graphics & presentations', 'Professional audio & technical support'],
    timecode: '00:01',
  },
  {
    id: 'videography',
    title: 'VIDEOGRAPHY',
    shortDescription: 'Transform your ideas into cinematic videos—from promotional films and event highlights to documentaries, interviews, and commercial productions.',
    description:
      'From concept to final edit, we produce compelling videos that capture attention and communicate your message. Every production combines creative storytelling, professional cinematography, and meticulous post-production.',
    icon: FiVideo,
    features: ['Corporate & promotional videos', 'Event highlight films', 'Documentary & interview production', 'Editing, color grading & sound design'],
    timecode: '00:02',
  },
  {
    id: 'photography',
    title: 'PHOTOGRAPHY',
    shortDescription: 'Capture every important moment with professional photography for events, corporate branding, products, portraits, and marketing campaigns.',
    description:
      'Capture every important moment with high-quality photography tailored for businesses, organizations, events, and marketing campaigns. Every image is crafted to tell a story and strengthen your brand.',
    icon: FiCamera,
    features: ['Corporate & event photography', 'Photoshooting', 'Product photography', 'Professional photo editing'],
    timecode: '00:03',
  },
  {
    id: 'studio-rental',
    title: 'STUDIO RENTAL',
    shortDescription: 'A modern, fully equipped studio designed for video production, photography sessions, podcasts, interviews, and creative content creation.',
    description:
      'A modern creative space designed for photography, video production, podcasts, interviews, livestreams, and content creation—fully equipped to bring your ideas to life.',
    icon: FiHome,
    features: ['Photography & video studio', 'Podcast & interview setup', 'Professional lighting', 'Flexible hourly & daily rental'],
    timecode: '00:04',
  },
  {
    id: 'podcast-audio',
    title: 'PODCAST & AUDIO',
    shortDescription: 'Record crystal-clear podcasts, voice-overs, interviews, and music in a professional acoustic environment with high-quality equipment.',
    description:
      'Produce professional podcasts, voice-overs, interviews, and audio recordings with crystal-clear sound. From recording to editing, we ensure every word is heard with clarity.',
    icon: FiMusic,
    features: ['Podcast recording', 'Voice-over production', 'Audio editing & mastering', 'Multi-microphone recording'],
    timecode: '00:05',
  },
  {
    id: 'graphic-design',
    title: 'GRAPHIC DESIGN PACKAGE',
    shortDescription: 'Professional design packages for logos, social media, event materials, and marketing—keeping your brand consistent and memorable.',
    description:
      'From brand identity to event and marketing materials, our graphic design packages give your brand a polished, consistent look across every platform. Each package is tailored to your needs, combining creative concepts with professional design execution.',
    icon: FiPenTool,
    features: ['Logo & brand identity design', 'Social media graphics & templates', 'Event posters, banners & backdrops', 'Print materials & presentations'],
    timecode: '00:06',
  },
];
