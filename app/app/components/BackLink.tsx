'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function BackLink() {
  const [basePath, setBasePath] = useState('');
  useEffect(() => {
    setBasePath(document.body?.dataset?.basePath ?? '');
  }, []);
  return (
    <p style={{ marginTop: '1rem' }}>
      <Link href={`${basePath}/`}>← 首页</Link>
    </p>
  );
}
