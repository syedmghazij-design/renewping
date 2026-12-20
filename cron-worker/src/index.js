/**
 * RenewPing Daily Reminder Cron Worker
 * Runs automatically every morning at 08:00 UTC (Cloudflare Free Tier).
 * Calls your Pages backend /api/cron/reminders endpoint with CRON_SECRET.
 */

export default {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(triggerReminders(env));
  },

  // Manual test endpoint: GET https://renewping-cron.<you>.workers.dev/
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/run') {
      const result = await triggerReminders(env);
      return new Response(JSON.stringify(result, null, 2), {
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response('RenewPing Cron Worker is active. Visit /run to test.', { status: 200 });
  },
};

async function triggerReminders(env) {
  if (!env.APP_URL || !env.CRON_SECRET) {
    return { ok: false, error: 'Missing APP_URL or CRON_SECRET environment variables.' };
  }
  const target = `${env.APP_URL.replace(/\/$/, '')}/api/cron/reminders`;
  const res = await fetch(target, {
    method: 'POST',
    headers: { 'X-Cron-Secret': env.CRON_SECRET },
  });
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { ok: res.ok, status: res.status, body: text };
  }
}
