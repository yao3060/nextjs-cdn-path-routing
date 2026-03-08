import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    ok: true,
    region: process.env.REGION ?? 'main',
    service: 'nextjs-bff',
  });
}
