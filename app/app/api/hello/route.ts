import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get('name') ?? 'World';
  const region = process.env.REGION ?? 'main';
  return NextResponse.json({
    message: `Hello, ${name}!`,
    from: region,
    timestamp: new Date().toISOString(),
  });
}
