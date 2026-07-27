import { NextRequest, NextResponse } from "next/server";

const DJANGO_URL = process.env.DJANGO_BACKEND_URL || "http://localhost:8000";

export async function proxyToBackend(
  request: NextRequest,
  path: string,
  options: { method?: string } = {},
) {
  const url = `${DJANGO_URL}/api/v1/${path}`;
  const method = options.method || request.method;

  const authHeader = request.headers.get("authorization");
  const accessToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;

  const headers = new Headers();

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  request.headers.forEach((value, key) => {
    // Skip headers you don't want to forward
    if (key.toLowerCase() === "host") return;
    if (key.toLowerCase() === "content-length") return;

    headers.set(key, value);
  });

  try {
    const response = await fetch(url, {
      method,
      headers,
      body:
        method !== "GET" && method !== "HEAD"
          ? await request.text()
          : undefined,
    });

    const body = await response.text();

    return new NextResponse(body, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("Content-Type") ?? "application/json",
      },
    });
  } catch (error) {
    console.error(`proxy error for ${url}:`, error);
    return NextResponse.json({ error: "Backend unavailable" }, { status: 502 });
  }
}
