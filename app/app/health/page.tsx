'use client';

import React, { useEffect, useState } from 'react';
import BackLink from '../components/BackLink';
import { useBasePath } from '../hooks/useBasePath';

export default function HealthPage() {
  const basePath = useBasePath();
  const [data, setData] = useState<{
    ok: boolean;
    region: string;
    service: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${basePath}/api/health`)
      .then((res) => res.json())
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [basePath]);

  if (loading) return <p>加载中...</p>;
  if (error) return <p>错误: {error}</p>;
  if (!data) return null;

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>BFF: /api/health</h1>
      <pre style={{ background: '#f5f5f5', padding: '1rem', borderRadius: 4 }}>
        {JSON.stringify(data, null, 2)}
      </pre>
      <BackLink />
    </main>
  );
}
