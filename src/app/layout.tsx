import type { Metadata } from 'next';
import './globals.css';
import { site } from '@/data/site';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: `${site.name} – Portfolio`,
  description: site.description,
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: `${site.name} – Portfolio`,
    description: site.description,
    url: 'https://your-domain.com',
    siteName: site.name,
    type: 'website',
  },
  metadataBase: new URL('https://your-domain.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
