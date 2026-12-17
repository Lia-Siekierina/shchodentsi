import type { NextRequest } from 'next/server';
import { proxy } from '../proxy';

export async function GET(request: NextRequest) {
  return proxy(`/api/users${request.nextUrl.search}`);
}
