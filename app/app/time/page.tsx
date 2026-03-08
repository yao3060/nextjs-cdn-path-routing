'use client';

import React, { useEffect, useState } from 'react';
import BackLink from '../components/BackLink';
import { useBasePath } from '../hooks/useBasePath';

export default function TimePage() {
  const basePath = useBasePath();
  const [data, setData] = useState<{
    iso: string;
    epoch: number;
    region: string;
    tz: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = () => {
    setLoading(true);
    fetch(`${basePath}/api/time`)
      .then((res) => res.json())
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    refresh();
  }, [basePath]);

  if (loading && !data) return <p>加载中...</p>;
  if (error && !data) return <p>错误: {error}</p>;

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>BFF: /api/time</h1>
      <p>用于验证请求落在哪个区域实例（不同实例时间可能略有差异）。</p>
      {data && (
        <pre style={{ background: '#f5f5f5', padding: '1rem', borderRadius: 4 }}>
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
      <button type="button" onClick={refresh} style={{ padding: '0.5rem 1rem' }}>
        刷新
      </button>
      <BackLink />
    </main>
  );
}
