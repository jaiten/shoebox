import assert from 'node:assert/strict';
import { test, before, after } from 'node:test';
import express from 'express';
import type { Server } from 'node:http';
import { createInquiryHandler } from '../api/inquiry';

const general = { name: 'Test Lead', company: 'Example', email: 'lead@example.test', opportunityType: 'MSP/Technology', message: 'Synthetic inquiry' };
const lending = { ...general, opportunityType: 'Private Lending', details: { 'Loan amount requested': 'CAD $100', 'Property / project location': 'Test property', '<test-label>': '<test-value>' } };
let server: Server;
let base: string;
const nativeFetch = globalThis.fetch;
const sent: Record<string, any>[] = [];
let providerStatus = 200;
let verdict: 'human' | 'bot' | 'error' | 'malformed' = 'human';
const oldKey = process.env.RESEND_API_KEY;
const oldTo = process.env.INQUIRY_TO_EMAIL;
const oldFrom = process.env.INQUIRY_FROM_EMAIL;

before(async () => {
  process.env.RESEND_API_KEY = 'mock-key';
  process.env.INQUIRY_TO_EMAIL = 'test@example.test';
  process.env.INQUIRY_FROM_EMAIL = 'test@example.test';
  // No network call to the mail provider is possible in this suite.
  globalThis.fetch = async (input, init) => {
    if (input === 'https://api.resend.com/emails') {
      sent.push(JSON.parse(String(init?.body)));
      return new Response(JSON.stringify({ id: 'test-id' }), { status: providerStatus });
    }
    if (String(input).startsWith(base ?? 'uninitialized:')) return nativeFetch(input, init);
    throw new Error('Unexpected outbound request in synthetic test');
  };
  const app = express();
  app.use(express.json());
  app.all('/api/inquiry', createInquiryHandler(async () => {
    if (verdict === 'error') throw new Error('offline');
    if (verdict === 'malformed') return {} as any;
    return { isBot: verdict === 'bot', isHuman: verdict === 'human' };
  }));
  await new Promise<void>(resolve => { server = app.listen(0, '127.0.0.1', resolve); });
  const addr = server.address();
  assert(addr && typeof addr !== 'string');
  base = `http://127.0.0.1:${addr.port}`;
});
after(async () => {
  globalThis.fetch = nativeFetch;
  for (const [key, value] of [['RESEND_API_KEY', oldKey], ['INQUIRY_TO_EMAIL', oldTo], ['INQUIRY_FROM_EMAIL', oldFrom]] as const) {
    if (value === undefined) delete process.env[key]; else process.env[key] = value;
  }
  await new Promise<void>(resolve => server.close(() => resolve()));
});
async function post(payload: object) {
  const res = await nativeFetch(`${base}/api/inquiry`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  return { status: res.status, body: await res.json() };
}
test('verified general inquiry sends one notification', async () => {
  const before = sent.length;
  const r = await post(general);
  assert.equal(r.status, 200); assert.equal(r.body.success, true);
  assert.equal(sent.length, before + 1);
  assert.match(sent.at(-1)!.subject, /MSP\/Technology/);
  assert.equal(sent.at(-1)!.reply_to, general.email);
});
test('verified lending inquiry retains detail rows and escapes HTML labels and values', async () => {
  const before = sent.length;
  const r = await post(lending);
  assert.equal(r.status, 200); assert.equal(r.body.success, true);
  assert.equal(sent.length, before + 1);
  const mail = sent.at(-1)!;
  assert.match(mail.subject, /Private Lending/); assert.match(mail.html, /Loan amount requested/);
  assert.match(mail.html, /&lt;test-label&gt;/); assert.match(mail.html, /&lt;test-value&gt;/);
  assert.doesNotMatch(mail.html, /<test-label>/);
});
test('rejected bot cannot send on either path or opt out with request fields', async () => {
  verdict = 'bot'; const before = sent.length;
  for (const payload of [general, lending]) {
    const r = await post({ ...payload, bypass: true, isHuman: true });
    assert.equal(r.status, 403); assert.equal(r.body.success, false);
  }
  assert.equal(sent.length, before);
});
test('verification errors and invalid verdicts never send mail', async () => {
  const before = sent.length;
  verdict = 'error'; const error = await post(general);
  assert.equal(error.status, 503); assert.equal(error.body.success, false);
  verdict = 'malformed'; const malformed = await post(lending);
  assert.equal(malformed.status, 403); assert.equal(malformed.body.success, false);
  assert.equal(sent.length, before);
});
test('invalid inquiry is rejected after verification', async () => {
  verdict = 'human'; const before = sent.length;
  const r = await post({ ...general, email: 'bad' });
  assert.equal(r.status, 400); assert.equal(r.body.success, false);
  assert.equal(sent.length, before);
});
test('provider rejection or missing config does not indicate success', async () => {
  providerStatus = 429; const before = sent.length;
  const r = await post(general);
  assert.equal(r.status, 502); assert.equal(r.body.success, false);
  assert.equal(sent.length, before + 1);
  delete process.env.RESEND_API_KEY;
  const missing = await post(lending);
  assert.equal(missing.status, 503); assert.equal(missing.body.success, false);
  assert.equal(sent.length, before + 1);
  process.env.RESEND_API_KEY = 'mock-key'; providerStatus = 200;
});
test('GET cannot send', async () => {
  const before = sent.length;
  const r = await nativeFetch(`${base}/api/inquiry`);
  assert.equal(r.status, 405); assert.equal(sent.length, before);
});
