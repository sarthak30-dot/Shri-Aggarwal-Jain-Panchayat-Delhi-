// Local stand-in for the Vercel functions in api/ so the chatbot and the
// dharamshala booking form can be tested with `npm run dev` alone, without a
// Vercel account/login. Vite's dev server proxies /api/* to this process (see
// vite.config.js). Not used in production — Vercel runs api/*.js directly.
import http from 'node:http';
import {
  validateBookingPayload,
  generateReferenceId,
  formatRequestSummary,
} from '../src/lib/dharamshala-booking.js';
import { panchayatConfig } from '../src/lib/panchayat-config.js';

const PORT = 8787;
const NVIDIA_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';

const readBody = async (req) => {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  return raw;
};

const sendJson = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
};

async function handleChat(req, res) {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    sendJson(res, 500, { error: 'Server missing NVIDIA_API_KEY (check .env)' });
    return;
  }

  const raw = await readBody(req);

  let upstream;
  try {
    upstream = await fetch(NVIDIA_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: raw,
    });
  } catch (err) {
    sendJson(res, 502, { error: `Upstream fetch failed: ${err.message}` });
    return;
  }

  res.writeHead(upstream.status, {
    'Content-Type': upstream.headers.get('content-type') || 'application/json',
  });

  for await (const chunk of upstream.body) res.write(chunk);
  res.end();
}

// Mirrors api/dharamshala-booking.js, sharing the same validation module so
// what passes locally passes in production too.
async function handleDharamshalaBooking(req, res) {
  const raw = await readBody(req);

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON body' });
    return;
  }

  const { valid, errors, property } = validateBookingPayload(payload);
  if (!valid) {
    sendJson(res, 400, { error: 'Validation failed', errors });
    return;
  }

  const referenceId = generateReferenceId();
  const summary = formatRequestSummary(payload, property, referenceId);

  console.log(`[dev-api] dharamshala request ${referenceId}\n${summary}\n`);

  sendJson(res, 200, {
    referenceId,
    status: 'received',
    whatsappPrefillText: summary,
    whatsappNumber: property.contactWhatsApp || panchayatConfig.officeWhatsApp || null,
  });
}

const routes = {
  '/api/chat': handleChat,
  '/api/dharamshala-booking': handleDharamshalaBooking,
};

const server = http.createServer(async (req, res) => {
  const route = routes[req.url];
  if (req.method !== 'POST' || !route) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  try {
    await route(req, res);
  } catch (err) {
    console.error('[dev-api] handler error:', err);
    if (!res.headersSent) sendJson(res, 500, { error: 'Internal error' });
    else res.end();
  }
});

server.listen(PORT, () => {
  console.log(`[dev-api] listening on http://localhost:${PORT}`);
  Object.keys(routes).forEach((path) => console.log(`[dev-api]   POST ${path}`));
});
