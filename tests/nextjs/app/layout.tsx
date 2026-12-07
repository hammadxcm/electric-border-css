import type { ReactNode } from 'react';

export const metadata = {
  title: 'Electric Border - Next.js Test',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
