import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AnimatedBackground } from '@/components/landing/animated-background';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'Exnus Protocol',
  description: 'A new standard for decentralized collaboration, rewarding contribution and fostering collective intelligence on-chain.',
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/logo.png" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-page-background">
        <FirebaseClientProvider>
          <AnimatedBackground />
          {children}
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
