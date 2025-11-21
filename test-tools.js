import { toolHandlers } from "./mcp-tools.js";

async function run() {
  console.log("Testing tool handlers locally");

  const tests = [
    { name: "ping", input: {} },
    { name: "echo", input: { message: "hello" } },
    { name: "sum", input: { numbers: [1, 2, 3, 4.5] } },
    { name: "reverse", input: { text: "abcde" } },
    { name: "time", input: {} },
  ];

  for (const t of tests) {
    const handler = toolHandlers[t.name];
    if (!handler) {
      console.error(`Handler not found for ${t.name}`);
      continue;
    }

    try {
      const res = await handler(t.input);
      console.log(`=> ${t.name}:`, JSON.stringify(res));
    } catch (err) {
      console.error(`Error invoking ${t.name}:`, err);
    }
  }
}

run().catch((err) => {
  console.error("Test run failed:", err);
  process.exit(1);
});
