export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return new Response("NEXUS OS Workers AI Edge Active.");
    }

    if (url.pathname === "/orchestrate" && request.method === "POST") {
      try {
        const body = await request.json();
        const userPrompt = body.prompt || "Execute standard protocol.";

        // Using a current, active Workers AI model
        const response = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
          messages: [
            { role: "system", content: "You are Project NEXUS OS core intelligence." },
            { role: "user", content: userPrompt }
          ],
        });

        return new Response(JSON.stringify(response), {
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return new Response("Not Found", { status: 404 });
  },
};