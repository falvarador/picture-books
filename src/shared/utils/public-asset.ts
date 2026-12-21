import { existsSync } from 'node:fs';
import { join } from 'node:path';

export function withBase(path: string): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

export function publicAsset(path?: string): string | undefined {
  if (!path) return undefined;
  const relative = path.replace(/^\/+/, '');
  return existsSync(join(process.cwd(), 'public', relative)) ? withBase(path) : undefined;
}
