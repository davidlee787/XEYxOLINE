export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/api/health") {
      return Response.json({ ok: true, service: "xxoline-savings-api" });
    }

    if (request.method === "GET" && url.pathname === "/api/config-check") {
      // Only report whether a secret exists. Never return its value.
      return Response.json({
        providerSecretConfigured: Boolean(env.PAYMENT_PROVIDER_API_KEY),
        mode: "savings-ledger-only",
        paymentProcessingEnabled: false
      });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  }
};
