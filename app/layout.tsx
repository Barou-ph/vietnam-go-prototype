import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Vietnam Go — Smart Traffic Flow', description: 'Cinematic smart mobility prototype for Ho Chi Minh City' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body>{children}</body></html>; }
