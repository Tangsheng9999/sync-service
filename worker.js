export default {
  async fetch(request, env, ctx) {
    try {
      const mod = await import("./_worker.js");
      return await mod.default.fetch(request, env, ctx);
    } catch (err) {
      return new Response(String((err && err.stack) || err), { status: 500, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
  },
};
