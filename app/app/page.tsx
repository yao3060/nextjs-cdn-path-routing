import React from 'react';
import Image from 'next/image';

export default function Home() {
  const region = process.env.REGION ?? 'main';
  const labels: Record<string, string> = {
    main: 'Main (根路径 /)',
    us: 'US (美区 /us-en/)',
    eu: 'EU (欧区 /eu-en/)',
    amea: 'AMEA (亚非中东 /amea-en/)',
  };
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Next.js 区域: {labels[region] ?? region}</h1>
      <p>REGION env = <code>{region}</code></p>
      <p>当前路径由 Nginx 按规则路由到对应后端。</p>

      <section style={{ marginTop: '2rem' }}>
        <h2>BFF 测试页</h2>
        <p>见上方导航：Region API、Hello API、Time API、Health API。</p>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2>Image 组件测试</h2>
        <p>本地图片（public/）：</p>
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={120}
          height={24}
          priority
          unoptimized
        />
        <p style={{ marginTop: '1rem' }}>远程图片（picsum.photos）：</p>
        <Image
          src="https://picsum.photos/400/200"
          alt="测试用占位图"
          width={400}
          height={200}
        />
      </section>
    </main>
  );
}
