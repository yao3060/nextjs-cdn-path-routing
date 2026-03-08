import { NextResponse } from 'next/server';

export async function GET() {
  const region = process.env.REGION ?? 'main';
  const labels: Record<string, string> = {
    main: 'Main (根路径 /)',
    us: 'US (美区 /us-en/)',
    eu: 'EU (欧区 /eu-en/)',
    amea: 'AMEA (亚非中东 /amea-en/)',
  };
  return NextResponse.json({
    region,
    label: labels[region] ?? region,
    env: process.env.NODE_ENV,
  });
}
