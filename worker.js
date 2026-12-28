export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("My AI SMS Worker is running!");
    }

    try {
      const body = await request.json();

      console.log("Received Linq webhook:", body);

      return new Response("OK", { status: 200 });
    } catch (error) {
      console.log("Error:", error.message);
      return new Response("Error", { status: 400 });
    }
  }
};
