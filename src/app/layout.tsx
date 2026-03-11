import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '会議システム',
  description: 'LiveKit会議システム',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
