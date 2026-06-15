import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Contracts Dashboard | Seventh Ray',
  description: 'Manage and track your contracts in real-time.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-neutral-950 text-white min-h-screen antialiased selection:bg-indigo-500/30`}>
        {children}
      </body>
    </html>
  );
}
