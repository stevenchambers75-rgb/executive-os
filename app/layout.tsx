import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Executive OS v3.1',
  description: 'AI CEO Ruleset - Two-Tier Code-Gated'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-[#0A0A0B] text-[#EDEDED]">
        {children}
      </body>
    </html>
  );
}
