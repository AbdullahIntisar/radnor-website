import "server-only";

/**
 * Reads a small JSON body safely: rejects oversized or malformed requests
 * before any validation runs.
 */
export async function readJsonBody(request: Request, maxBytes: number): Promise<
  { ok: true; body: unknown } | { ok: false; status: 400 | 413 }
> {
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > maxBytes) return { ok: false, status: 413 };

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return { ok: false, status: 400 };
  }
  if (raw.length === 0) return { ok: false, status: 400 };
  if (raw.length > maxBytes) return { ok: false, status: 413 };

  try {
    return { ok: true, body: JSON.parse(raw) };
  } catch {
    return { ok: false, status: 400 };
  }
}
