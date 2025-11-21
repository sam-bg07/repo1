export const capabilitiesTools = {
  echo: {
    description: "Echo input text",
    inputSchema: {
      type: "object",
      properties: { message: { type: "string" } },
      required: ["message"],
    },
  },
  ping: {
    description: "No-input health check",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  sum: {
    description: "Sum an array of numbers",
    inputSchema: {
      type: "object",
      properties: { numbers: { type: "array", items: { type: "number" } } },
      required: ["numbers"],
    },
  },
  reverse: {
    description: "Reverse a string",
    inputSchema: {
      type: "object",
      properties: { text: { type: "string" } },
      required: ["text"],
    },
  },
  time: {
    description: "Return server time",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
};

export const tools = {
  echo: {
    description: "Echo input text",
    inputSchema: capabilitiesTools.echo.inputSchema,
  },
  ping: {
    description: "No-input health check",
    inputSchema: capabilitiesTools.ping.inputSchema,
  },
  sum: {
    description: "Sum an array of numbers",
    inputSchema: capabilitiesTools.sum.inputSchema,
  },
  reverse: {
    description: "Reverse a string",
    inputSchema: capabilitiesTools.reverse.inputSchema,
  },
  time: {
    description: "Return server time",
    inputSchema: capabilitiesTools.time.inputSchema,
  },
};

export const toolHandlers = {
  echo: async ({ message }) => ({
    content: [{ type: "text", text: `You said: ${message}` }],
  }),
  ping: async () => ({ content: [{ type: "text", text: "pong" }] }),
  sum: async ({ numbers }) => {
    const total = (numbers || []).reduce((s, n) => s + Number(n || 0), 0);
    return { content: [{ type: "text", text: `Sum: ${total}` }] };
  },
  reverse: async ({ text }) => ({
    content: [{ type: "text", text: text.split("").reverse().join("") }],
  }),
  time: async () => ({
    content: [{ type: "text", text: new Date().toISOString() }],
  }),
};

export default { capabilitiesTools, tools, toolHandlers };
