import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TagSwap AI (秒改标出海版) - Shoot Once, List All Sizes',
  description: '专为海外多码服装卖家打造的 AI 领标尺码无痕裂变与合规纯白底工作台',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#0F172A" />
      </head>
      <body className="bg-[#0F172A] text-slate-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
