import test from 'node:test'
import assert from 'node:assert/strict'
import { ApiError, createApiClient } from './lib/api'

const realFetch = globalThis.fetch

function withFetch<T>(impl: typeof fetch, run: () => Promise<T>): Promise<T> {
  globalThis.fetch = impl
  return run().finally(() => {
    globalThis.fetch = realFetch
  })
}

const isApiError = (code: string) => (error: unknown) =>
  error instanceof ApiError && error.code === code

test('a network failure becomes one Persian sentence, not a raw TypeError', async () => {
  await withFetch(
    (async () => {
      throw new TypeError('Failed to fetch')
    }) as typeof fetch,
    async () => {
      const client = createApiClient({ baseUrl: 'https://api.example.test' })
      await assert.rejects(
        client.get('/v1/me'),
        (error) =>
          isApiError('network')(error) &&
          (error as ApiError).message.includes('ارتباط با سرور برقرار نشد'),
      )
    },
  )
})

test('HTTP statuses map to actionable Persian messages', async () => {
  for (const [status, expected] of [
    [401, 'نشست شما منقضی شده است'],
    [403, 'مجاز نیست'],
    [404, 'پیدا نشد'],
    [429, 'بیش از حد مجاز'],
    [503, 'سرور موقتاً پاسخ نمی‌دهد'],
  ] as const) {
    await withFetch(
      (async () => new Response('{}', { status })) as typeof fetch,
      async () => {
        const client = createApiClient({ baseUrl: 'https://api.example.test' })
        await assert.rejects(
          client.get('/v1/me'),
          (error) =>
            isApiError('http')(error) &&
            (error as ApiError).status === status &&
            (error as ApiError).message.includes(expected),
        )
      },
    )
  }
})

test('a Persian message from the server is shown as-is', async () => {
  await withFetch(
    (async () =>
      new Response(JSON.stringify({ message: 'این محتوا قبلاً ذخیره شده است.' }), {
        status: 400,
      })) as typeof fetch,
    async () => {
      const client = createApiClient({ baseUrl: 'https://api.example.test' })
      await assert.rejects(
        client.post('/v1/content', {}),
        (error) =>
          error instanceof ApiError &&
          error.message === 'این محتوا قبلاً ذخیره شده است.',
      )
    },
  )
})

test('a stuck gateway is cut off by the timeout', async () => {
  await withFetch(
    ((_url: string, init?: RequestInit) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () =>
          reject(new DOMException('Aborted', 'AbortError')),
        )
      })) as unknown as typeof fetch,
    async () => {
      const client = createApiClient({
        baseUrl: 'https://api.example.test',
        timeoutMs: 10,
      })
      await assert.rejects(client.get('/slow'), isApiError('timeout'))
    },
  )
})

test('requests carry JSON and the session token', async () => {
  let captured: { url?: string; init?: RequestInit } = {}
  await withFetch(
    (async (url: string, init?: RequestInit) => {
      captured = { url, init }
      return new Response(JSON.stringify({ ok: true }), { status: 200 })
    }) as unknown as typeof fetch,
    async () => {
      const client = createApiClient({
        baseUrl: 'https://api.example.test/',
        getToken: () => 'session-token',
      })
      const data = await client.post<{ ok: boolean }>('/v1/content', { title: 'x' })
      assert.equal(data.ok, true)
    },
  )
  assert.equal(captured.url, 'https://api.example.test/v1/content')
  assert.equal(captured.init?.method, 'POST')
  assert.equal(
    (captured.init?.headers as Record<string, string>).Authorization,
    'Bearer session-token',
  )
  assert.equal(
    (captured.init?.headers as Record<string, string>)['Content-Type'],
    'application/json',
  )
})

test('a relative call without a configured server fails loudly and clearly', async () => {
  const client = createApiClient({ baseUrl: '' })
  await assert.rejects(client.get('/v1/me'), isApiError('config'))
})
