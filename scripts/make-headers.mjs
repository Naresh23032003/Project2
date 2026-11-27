// Writes public/_headers (Cloudflare) from vercel.json, so both hosts share one source of truth.
import { readFileSync, writeFileSync } from 'node:fs';

const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
const out = [];
for (const rule of config.headers) {
  const path = rule.source === '/(.*)' ? '/*' : rule.source.replace('(.*)', '*');
  out.push(path);
  for (const h of rule.headers) out.push(`  ${h.key}: ${h.value}`);
  out.push('');
}
writeFileSync('public/_headers', out.join('\n'));
console.log('wrote public/_headers');
