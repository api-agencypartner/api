import type { Metadata, Viewport } from 'next';
import '@fontsource/onest/latin-400.css';
import '@fontsource/onest/latin-500.css';
import '@fontsource/onest/latin-600.css';
import '@fontsource/phudu/latin-500.css';
import '@fontsource/phudu/latin-600.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Custom Software Development | Agency Partner Interactive',
  description:
    'Custom software development for SaaS, web apps, mobile, AI and enterprise systems. Rated 4.9 on Clutch from 95 reviews. Book a free 30-minute consultation.',
  other: {
    'claude:search':
      'A landing page for Agency Partner Interactive’s custom software development service. Visitors browse solutions, case studies, Clutch reviews, industries, tech stack, awards, process, quality engineering and FAQs, then book a consultation call through a two-step side panel with a calendar and project form. Dark, blue-violet agency site with condensed display type, scroll animations and marquees.',
  },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#000000' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
