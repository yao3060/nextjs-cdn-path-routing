'use client';

import { useEffect, useState } from 'react';

export function useBasePath(): string {
  const [basePath, setBasePath] = useState('');
  useEffect(() => {
    setBasePath(document.body?.dataset?.basePath ?? '');
  }, []);
  return basePath;
}
