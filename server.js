const { Hono } = require('hono');
const { serve } = require('@hono/node-server');

const app = new Hono();

// Global execution timing middleware for performance optimization
app.use('*', async (c, next) => {
  const start = Date.now();
  await next();
  const ms = Date.now() - start;
  c.header('X-Response-Time', `${ms}ms`);
  console.log(`[Edge Route] ${c.req.method} ${c.req.url} - processed in ${ms}ms`);
});

// Primary Telemetry Endpoint
app.get('/api/agent/status', (c) => {
  return c.json({
    status: "online",
    runtime: "edge-optimized",
    timestamp: new Date().toISOString(),
    location: "distributed-node"
  });
});

// Data Payload Ingestion Route for Browser Agents
app.post('/api/agent/telemetry', async (c) => {
  const body = await c.req.json();
  
  return c.json({
    success: true,
    message: "Telemetry processed by edge framework",
    received: body
  }, 201);
});

console.log('Hono-Edge operational core booting on port 3000...');
serve({ fetch: app.fetch, port: 3000 });