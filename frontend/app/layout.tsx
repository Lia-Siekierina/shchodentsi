import type { ReactNode } from 'react';
import 'modern-normalize/modern-normalize.css';

export const metadata = { title: 'Щоденці' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
