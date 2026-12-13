import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { uploadsDir } from '@/lib/admin/store';

const TYPES: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };

/** Serves images uploaded in the admin panel. Names are generated server-side; anything else is refused. */
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const match = /^[A-Za-z0-9-]+-[0-9a-f]{8}\.(png|jpg|webp)$/.exec(file);
  if (!match) return new Response('Not found', { status: 404 });
  try {
    const data = await readFile(join(uploadsDir(), file));
    return new Response(new Uint8Array(data), {
      headers: { 'Content-Type': TYPES[match[1]!]!, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
