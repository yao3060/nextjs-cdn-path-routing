import React from 'react';
import { headers } from 'next/headers';
import Nav from './components/Nav';

export const metadata = {
  title: 'CDN Next.js 模拟',
  description: '同一域名下多区域 Next.js',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const basePath = headersList.get('x-forwarded-prefix') ?? '';
  return (
    <html lang="zh-CN">
      <body data-base-path={basePath}>
        <Nav basePath={basePath} />
        {children}
      </body>
    </html>
  );
}
