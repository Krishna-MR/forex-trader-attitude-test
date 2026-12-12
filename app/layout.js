import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  fallback: ['system-ui', 'arial', 'sans-serif'],
});

export const metadata = {
  title: 'Forex Trader – Psychological & Attitude Test',
  description:
    'A self-assessment for complete beginners: emotional control, discipline, patience, risk attitude, self-awareness, and long-term mindset.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
