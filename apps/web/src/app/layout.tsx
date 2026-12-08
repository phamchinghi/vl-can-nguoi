import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { MESSAGES } from '@can-nguoi/shared';

export const metadata: Metadata = {
  title: MESSAGES.common.appName,
  description: MESSAGES.common.appTagline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
