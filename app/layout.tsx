import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KINEMIX — Where Mechanics Meets Intelligence',
  description: 'Learn, build, simulate and collaborate across the world of mechatronics.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
