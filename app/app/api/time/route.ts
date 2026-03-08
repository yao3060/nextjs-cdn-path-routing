import { NextResponse } from 'next/server';

export async function GET() {
  const region = process.env.REGION ?? 'main';
  return NextResponse.json({
    iso: new Date().toISOString(),
    epoch: Date.now(),
    region,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
}
