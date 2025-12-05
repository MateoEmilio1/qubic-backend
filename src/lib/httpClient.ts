export class HttpError extends Error {
  status: number;
  body: any;

  constructor(message: string, status: number, body: any) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

export async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  const text = await res.text();
  let json: any = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    // ignore parse error, json stays null
  }

  if (!res.ok) {
    throw new HttpError(
      `GET ${url} failed with status ${res.status}`,
      res.status,
      json ?? text
    );
  }

  return json as T;
}
