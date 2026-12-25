/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * POST /api/inquiry
 *
 * Runs as a Vercel serverless function in production, and is reused by the
 * local Express server (server.ts) so both paths behave identically.
 *
 * Delivery: configure RESEND_API_KEY and INQUIRY_TO_EMAIL in Vercel.
 * Missing delivery configuration is an error, not a successful inquiry.
 */

import { checkBotId } from 'botid/server';
import type { IncomingHttpHeaders } from 'node:http';

export interface InquiryResult {
  status: number;
  body: { success: boolean; message: string };
}

const OPPORTUNITY_TYPES = new Set([
  'Business Financing',
  'Private Lending',
  'Real Estate',
  'MSP/Technology',
  'Other Investment',
  'Advisory/Consulting',
]);

/** Caps on the optional `details` map sent by the private lending application. */
const MAX_DETAIL_ROWS = 24;
const MAX_DETAIL_LABEL = 80;
const MAX_DETAIL_VALUE = 600;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Normalises the optional `details` map into ordered label/value rows, dropping
 * anything empty or malformed. Values are escaped at render time.
 */
function cleanDetails(raw: unknown): [string, string][] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return [];
  const rows: [string, string][] = [];
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (rows.length >= MAX_DETAIL_ROWS) break;
    const label = clean(key, MAX_DETAIL_LABEL);
    const text = clean(value, MAX_DETAIL_VALUE);
    if (label && text) rows.push([label, text]);
  }
  return rows;
}

export async function processInquiry(raw: unknown): Promise<InquiryResult> {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const name = clean(input.name, 200);
  const company = clean(input.company, 200);
  const email = clean(input.email, 320);
  const opportunityType = clean(input.opportunityType, 100);
  const message = clean(input.message, 10000);
  const details = cleanDetails(input.details);

  if (!name || !email || !opportunityType || !message) {
    return {
      status: 400,
      body: {
        success: false,
        message: 'All core submission fields (Name, Email, Opportunity Type, Message) are required.',
      },
    };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: 400, body: { success: false, message: 'Please enter a valid email address.' } };
  }
  if (!OPPORTUNITY_TYPES.has(opportunityType)) {
    return { status: 400, body: { success: false, message: 'Please choose a valid opportunity type.' } };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL || 'Shoebox Inquiries <onboarding@resend.dev>';

  if (apiKey && to) {
    const rows: [string, string][] = [
      ['Name', name],
      ['Company', company || '—'],
      ['Email', email],
      ['Opportunity', opportunityType],
      ...details,
    ];
    const html =
      `<h2>New inquiry: ${escapeHtml(opportunityType)}</h2>` +
      `<table cellpadding="6">${rows
        .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
        .join('')}</table>` +
      `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;
    const text =
      rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${message}`;

    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to: to.split(',').map((s) => s.trim()).filter(Boolean),
          reply_to: email,
          subject: `New inquiry (${opportunityType}) from ${name}${company ? ` — ${company}` : ''}`,
          html,
          text,
        }),
      });
      if (!resp.ok) {
        console.error('Inquiry email failed', { status: resp.status });
        return {
          status: 502,
          body: { success: false, message: 'We could not deliver your inquiry. Please try again shortly.' },
        };
      }
      const sent = await resp.json().catch(() => null) as { id?: string } | null;
      console.info('Inquiry email accepted', { providerId: sent?.id || null });
    } catch {
      console.error('Inquiry email error');
      return {
        status: 502,
        body: { success: false, message: 'We could not deliver your inquiry. Please try again shortly.' },
      };
    }
  } else {
    console.error('Inquiry delivery is not configured');
    return {
      status: 503,
      body: { success: false, message: 'The inquiry service is temporarily unavailable. Please try again shortly.' },
    };
  }

  return {
    status: 200,
    body: {
      success: true,
      message: 'Inquiry received. Our team will review your submission and follow up directly.',
    },
  };
}

// Vercel Node.js function handler. The dependency is injected only by tests;
// no request field or header can opt out of verification.
type BotVerifier = (headers: IncomingHttpHeaders) => Promise<{ isBot: boolean; isHuman: boolean }>;
const verifyWithBotId: BotVerifier = (headers) => checkBotId({
  developmentOptions: { isDevelopment: process.env.VERCEL !== '1' && process.env.NODE_ENV !== 'production' },
  advancedOptions: { headers, checkLevel: 'basic' },
});

export function createInquiryHandler(verify: BotVerifier = verifyWithBotId) {
  return async function handler(req: any, res: any) {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ success: false, message: 'Method not allowed.' });
    }
    res.setHeader('Cache-Control', 'no-store');

    // Fail closed if the verification service is unavailable. A failed attempt
    // must never reach Resend, and the visitor can retry without losing their form.
    try {
      const verdict = await verify(req.headers);
      if (verdict.isBot !== false || verdict.isHuman !== true) {
        console.warn('Inquiry bot verification rejected');
        return res.status(403).json({ success: false, message: 'We could not verify your submission. Please try again in your browser.' });
      }
    } catch {
      console.error('Inquiry bot verification unavailable');
      return res.status(503).json({ success: false, message: 'Verification is temporarily unavailable. Please try again shortly.' });
    }

    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        body = {};
      }
    }
    const result = await processInquiry(body);
    return res.status(result.status).json(result.body);
  };
}

export default createInquiryHandler();
