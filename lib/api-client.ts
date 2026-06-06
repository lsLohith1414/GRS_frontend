/* =============================================================================
 * api-client.ts
 * -----------------------------------------------------------------------------
 * PLACEHOLDER — FOR FUTURE BACKEND CONNECTION ONLY.
 *
 * This is a lightweight fetch wrapper intended to be used by the service
 * modules once a real backend exists. It is NOT used yet — the app currently
 * runs entirely on hardcoded data.
 *
 * To connect a backend later:
 *   1. Set NEXT_PUBLIC_API_BASE_URL to your API origin (e.g. your Node/Express server).
 *   2. Uncomment the `apiRequest(...)` calls inside services/*.ts.
 * ========================================================================== */

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api"

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, headers, ...rest } = options

  const res = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    let message = `Request failed with status ${res.status}`
    try {
      const data = await res.json()
      message = data?.error ?? data?.message ?? message
    } catch {
      // ignore non-JSON error bodies
    }
    throw new ApiError(message, res.status)
  }

  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}
