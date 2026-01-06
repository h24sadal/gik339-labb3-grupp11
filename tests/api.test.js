const TITLE_CREATE = 'Köp kaffe';
const TITLE_GET = 'Köp te';

// tests/api.test.js
const { spawn } = require('child_process');
const net = require('net');
const request = require('supertest');

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, () => {
      const port = srv.address().port;
      srv.close(() => resolve(port));
    });
    srv.on('error', reject);
  });
}

async function waitUntilUp(agent, attempts = 20, delayMs = 200) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await agent.get('/tasks');
      if (res.status >= 200 && res.status < 500) return;
    } catch {}
    await new Promise((r) => setTimeout(r, delayMs));
  }
  throw new Error('Servern startade inte i tid');
}

describe('', () => {
  let child;
  let agent;

  async function startServer() {
    const port = await getFreePort();
    const debugServer = !!process.env.DEBUG_SERVER;

    child = spawn(process.execPath, ['server.js'], {
      env: { ...process.env, PORT: String(port) },
      stdio: ['ignore', 'pipe', 'pipe'] // alltid pipe
    });

    if (debugServer) {
      child.stdout.on('data', (d) => process.stdout.write(`\n[server log]: ${d}`));
      child.stderr.on('data', (d) => process.stderr.write(`\n[server log]: ${d}`));
    }
    agent = request(`http://127.0.0.1:${port}`);
    await waitUntilUp(agent);
  }

  async function stopServer() {
    if (!child) return;
    child.kill();
    await new Promise((r) => setTimeout(r, 150));
  }

  beforeEach(async () => {
    await startServer();
  });
  afterEach(async () => {
    await stopServer();
  });

  test('Uppgift 1) Initiera express', async () => {
    const res = await agent.get('/tasks');
    expect(res.status).toBeGreaterThanOrEqual(200);
    expect(res.status).toBeLessThan(500);
  });

  test('Uppgift 2) GET /tasks', async () => {
    const res = await agent.get('/tasks');
    expect(res.status).toBeGreaterThanOrEqual(200);
    expect(res.status).toBeLessThan(300);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.headers['content-type']).toMatch(/application\/json/i);
  });

  test('Uppgift 3) POST /tasks', async () => {
    const res = await agent.post('/tasks').set('Content-Type', 'application/json').send({ title: TITLE_CREATE });

    expect(res.status).toBeGreaterThanOrEqual(200);
    expect(res.status).toBeLessThan(300);
    expect(res.body).toHaveProperty('id');

    expect(typeof res.body.title).toBe('string');
    expect(typeof res.body.done).toBe('boolean');
  });

  test('Uppgift 4) GET /tasks/:id', async () => {
    const created = await agent.post('/tasks').set('Content-Type', 'application/json').send({ title: TITLE_GET });

    const id = created.body.id;
    const res = await agent.get(`/tasks/${id}`);

    expect(res.status).toBeGreaterThanOrEqual(200);
    expect(res.status).toBeLessThan(300);

    expect(typeof res.body.title).toBe('string');
    expect(typeof res.body.done).toBe('boolean');
  });
});
