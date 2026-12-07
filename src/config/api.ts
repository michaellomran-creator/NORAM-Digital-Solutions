/**
 * Resolves API request URLs cleanly across environments:
 * - Local development (VITE_API_BASE_URL unset): relative '/api/...' handled by Vite dev proxy.
 * - Production split hosting (VITE_API_BASE_URL set): 'https://your-backend.example/api/...'.
 */
export function buildApiUrl(path: string, baseUrl: string | undefined = import.meta.env.VITE_API_BASE_URL): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const trimmedBase = (baseUrl || '').trim().replace(/\/+$/, '');
  return trimmedBase ? `${trimmedBase}${normalizedPath}` : normalizedPath;
}
