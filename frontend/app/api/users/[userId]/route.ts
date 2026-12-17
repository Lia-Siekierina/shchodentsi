import type { NextRequest } from 'next/server';
import { proxy } from '../../proxy';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  const { userId } = await params;
  return proxy(
    `/api/users/${encodeURIComponent(userId)}${request.nextUrl.search}`,
  );
}
