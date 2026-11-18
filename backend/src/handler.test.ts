import { describe, expect, it } from 'vitest';
import type { APIGatewayProxyEventV2 } from 'aws-lambda';
import { handler } from './handler';

describe('handler', () => {
  const ev = (method: string, rawPath: string) =>
    ({ rawPath, requestContext: { http: { method } } }) as unknown as APIGatewayProxyEventV2;

  it('ok true for health', async () => {
    const res = await handler(ev('GET', '/api/health'));
    expect(JSON.parse(res.body ?? '')).toEqual({ ok: true });
  });

  it('200 for health', async () => {
    expect(await handler(ev('GET', '/api/health'))).toHaveProperty('statusCode', 200);
  });

  it('return JSON content-type', async () => {
    expect(await handler(ev('GET', '/api/health'))).toHaveProperty(
      ['headers', 'content-type'],
      'application/json',
    );
  });

  it('404 for POST', async () => {
    expect(await handler(ev('POST', '/api/health'))).toHaveProperty('statusCode', 404);
  });

  it('404 for nonexistent route', async () => {
    expect(await handler(ev('GET', '/api/nope'))).toHaveProperty('statusCode', 404);
  });
});
