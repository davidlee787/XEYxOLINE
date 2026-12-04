# XxOline Cloudflare Worker (safe starter)

This Worker is a small server-side starting point. It does **not** create payment invoices,
process QRIS payments, submit withdrawals, or modify a cash balance.

## 1. Deploy

From this directory, create a Worker in the Cloudflare dashboard or use Wrangler.
Set the Worker entry point to `worker.js`.

## 2. Store a secret safely

If you have a legitimate, authorized reason to keep a provider credential for a separate
approved project, add it as a Cloudflare Worker Secret (not a plain text variable):

```sh
npx wrangler secret put PAYMENT_PROVIDER_API_KEY
```

Paste the key only into Wrangler's secure prompt. Do not put it in this repository,
HTML, frontend JavaScript, screenshots, or chat.

## 3. Verify configuration

After deployment:
- `GET /api/health` confirms that the Worker responds.
- `GET /api/config-check` reports only whether the secret exists.
- The secret value is never returned.

## Important

The secret placeholder is not connected to a payment provider. This starter is intended
for a manual savings ledger only. Do not use it to collect, store, or move real money.
