'use client';

import React from 'react';
import Link from 'next/link';

const links = [
  { href: '/', label: '首页' },
  { href: '/region', label: 'Region API' },
  { href: '/hello', label: 'Hello API' },
  { href: '/time', label: 'Time API' },
  { href: '/health', label: 'Health API' },
];

export default function Nav({ basePath = '' }: { basePath?: string }) {
  return (
    <nav style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
      {links.map(({ href, label }) => (
        <React.Fragment key={href}>
          <Link href={`${basePath}${href}`} style={{ marginRight: '1rem' }}>
            {label}
          </Link>
        </React.Fragment>
      ))}
    </nav>
  );
}
