export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method !== "POST") {
      return new Response("JARVIS AI is online!", {
        headers: cors
      });
    }

    try {
      const { message } = await request.json();

      if (!message) {
        return Response.json(
          { reply: "Please enter a message." },
          { headers: cors }
        );
      }

      const result = await env.AI.run(
        "@cf/meta/llama-3.1-8b-instruct",
        {
          messages: [
            {
              role: "system",
              content: "You are Jarvis, a helpful AI assistant. Reply clearly and politely."
            },
            {
              role: "user",
              content: message
            }
          ]
        }
      );

      return Response.json(
        { reply: result.response },
        { headers: cors }
      );

    } catch (error) {
      return Response.json(
        { reply: "Jarvis AI connection error." },
        { status: 500, headers: cors }
      );
    }
  }
};
