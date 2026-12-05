import { FaFacebookF, FaLinkedinIn, FaTelegramPlane, FaTiktok } from 'react-icons/fa';
import type { SocialLink } from '@/types';

// TODO: replace each url with QF Media's actual profile link.
export const socialLinks: SocialLink[] = [
  { name: 'Telegram', url: 'https://t.me/QF_MEDIA', icon: FaTelegramPlane },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61590457329155', icon: FaFacebookF },
  { name: 'TikTok', url: 'https://tiktok.com/', icon: FaTiktok },
  { name: 'LinkedIn', url: 'https://linkedin.com/', icon: FaLinkedinIn },
];
