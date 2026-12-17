import { NextResponse } from 'next/server';

export async function proxy(path: string) {
  try {
    const res = await fetch(`${process.env.BACKEND_URL}${path}`, {
      cache: 'no-store',
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json(
      { message: 'Backend unavailable' },
      { status: 502 },
    );
  }
}
