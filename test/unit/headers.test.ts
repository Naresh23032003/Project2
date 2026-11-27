import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('cloudflare headers file', () => {
  it('matches vercel.json, so both hosts send the same security headers', () => {
    const before = readFileSync('public/_headers', 'utf8');
    execFileSync('node', ['scripts/make-headers.mjs']);
    expect(readFileSync('public/_headers', 'utf8')).toBe(before);
  });

  it('carries the same content security policy', () => {
    const config = JSON.parse(readFileSync('vercel.json', 'utf8')) as { headers: { source: string; headers: { key: string; value: string }[] }[] };
    const csp = config.headers.find((h) => h.source === '/(.*)')?.headers.find((h) => h.key === 'Content-Security-Policy')?.value;
    expect(readFileSync('public/_headers', 'utf8')).toContain(`Content-Security-Policy: ${csp}`);
  });
});
