import { checkCapacity } from './src/capacity.js';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { validateForm } from './src/validate.js';
const port = process.env.PORT ?? 4173;
const bookings = [];
http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/apply') {
    let body = '';
    for await (const c of req) body += c;
    const f = Object.fromEntries(new URLSearchParams(body));
    const errors = validateForm(f);
    res.setHeader('content-type', 'application/json; charset=utf-8');
    if (Object.keys(errors).length) { res.statusCode = 400; return res.end(JSON.stringify({ errors })); }
    const full = checkCapacity(bookings, Number(f.count));
    if (Object.keys(full).length) { res.statusCode = 409; return res.end(JSON.stringify({ errors: full })); }
    bookings.push({ name: f.name, phone: f.phone, zip: f.zip, count: Number(f.count) });
    return res.end(JSON.stringify({ ok: true, id: bookings.length, total: bookings.at(-1).count * 3500 }));
  }
  res.setHeader('content-type', 'text/html; charset=utf-8');
  res.end(await readFile(new URL('./index.html', import.meta.url)));
}).listen(port, () => console.log(`http://localhost:${port}`));
