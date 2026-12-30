import type { APIRoute } from 'astro';

export const prerender = false;

const ALLOWED_ORIGINS = new Set([
  'https://srb-studios.vercel.app',
  'http://127.0.0.1:4323',
  'http://localhost:4323',
  'http://127.0.0.1:4322',
  'http://localhost:4322',
]);

export const POST: APIRoute = async ({ request }) => {
  try {
    // 1. Origin check (blocks automated cross-site spam posts)
    const origin = request.headers.get('origin');
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Origin not allowed.' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const body = await request.json();

    // 2. Honeypot trap (bots fill hidden "website" field; silently succeed)
    if (body.website && String(body.website).trim() !== '') {
      return new Response(
        JSON.stringify({ ok: true }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const name = String(body.name ?? '').trim().slice(0, 120);
    const contact = String(body.contact ?? '').trim().slice(0, 160);
    const service = String(body.service ?? 'Not specified').trim().slice(0, 120);
    const brief = String(body.brief ?? '').trim().slice(0, 1000);

    if (!name || !contact || !brief) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please fill in your name, contact, and project brief.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const webhookUrl = import.meta.env.DISCORD_WEBHOOK_URL || process.env.DISCORD_WEBHOOK_URL;
    if (!webhookUrl) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Server notification channel is not configured.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const timestamp = new Date().toISOString();
    const discordPayload = {
      username: 'SRB Studios Leads',
      embeds: [
        {
          title: 'New Project Inquiry',
          color: 0xe2461c,
          fields: [
            { name: 'Name', value: name, inline: true },
            { name: 'Contact', value: contact, inline: true },
            { name: 'Project Type', value: service, inline: false },
            { name: 'Project Brief', value: brief, inline: false },
          ],
          footer: { text: 'srb-studios.vercel.app' },
          timestamp,
        },
      ],
    };

    const discordRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(discordPayload),
    });

    if (!discordRes.ok) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Could not deliver notification. Please use WhatsApp or Email.' }),
        { status: 502, headers: { 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ ok: true, receivedAt: timestamp }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid request. Please try again.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
