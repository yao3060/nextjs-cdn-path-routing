'use client';

import React, { useEffect, useState } from 'react';
import BackLink from '../components/BackLink';
import { useBasePath } from '../hooks/useBasePath';

export default function HelloPage() {
  const basePath = useBasePath();
  const [data, setData] = useState<{
    message: string;
    from: string;
    timestamp: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('Next.js');

  useEffect(() => {
    setLoading(true);
    fetch(`${basePath}/api/hello?name=${encodeURIComponent(name)}`)
      .then((res) => res.json())
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [name, basePath]);

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>BFF: /api/hello</h1>
      <p>
        <label>
          名字:{' '}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ padding: '0.25rem' }}
          />
        </label>
      </p>
      {loading && <p>加载中...</p>}
      {error && <p>错误: {error}</p>}
      {data && !loading && (
        <pre style={{ background: '#f5f5f5', padding: '1rem', borderRadius: 4 }}>
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
      <BackLink />
    </main>
  );
}
