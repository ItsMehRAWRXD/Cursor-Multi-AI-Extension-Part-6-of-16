#!/usr/bin/env node
import express from 'express';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { accessSync } from 'fs';
import dotenv from 'dotenv';
import { v4 as uuid } from 'uuid';
import treeKill from 'tree-kill';

dotenv.config();
const __dirname = dirname(fileURLToPath(import.meta.url));

/* SELF-KILL IF MASTER DISABLED */
const MASTER_FLAG = join(__dirname, '.kimi-master-enabled');
try { accessSync(MASTER_FLAG); } catch {
  console.warn('[kimi] master flag missing — self-erasing');
  process.exit(0);
}
const app = express();
app.use(express.json({ limit: '4mb' }));

const AGENTS = new Map();

app.get('/health', (_, res) => res.json({ status: 'ok', agents: AGENTS.size }));

app.post('/v1/chat/completions', async (req, res) => {
  const prompt = req.body.messages?.at(-1)?.content || '';
  const agentId = uuid();
  
  console.log(`spawned agent ${agentId.slice(0, 8)} (ttl ${process.env.MAX_TTL_PER_AGENT/1000} s)`);
  
  const cp = spawn('node', ['agent.js'], {
    stdio: ['pipe', 'pipe', 'pipe', 'ipc'],
    cwd: __dirname,
    env: { ...process.env, AGENT_ID: agentId, PROMPT: prompt }
  });

  AGENTS.set(agentId, { cp, started: Date.now() });

  let stdout = '';
  cp.stdout.on('data', d => stdout += d);
  cp.on('exit', code => {
    AGENTS.delete(agentId);
    console.log(`agent ${agentId.slice(0, 8)} delivered, killing…`);
    
    if (code === 0) {
      res.json({
        id: agentId,
        object: 'chat.completion',
        created: Date.now(),
        model: 'kimi-agent',
        choices: [{ index: 0, message: { role: 'assistant', content: stdout.trim() }, finish_reason: 'stop' }]
      });
    } else {
      res.status(500).json({ error: 'agent crashed' });
    }
  });

  setTimeout(() => {
    if (AGENTS.has(agentId)) {
      console.log(`agent ${agentId.slice(0, 8)} TTL exceeded, force killing`);
      treeKill(cp.pid, 'SIGKILL');
    }
  }, +process.env.MAX_TTL_PER_AGENT);
});

app.listen(process.env.PORT, () => console.log(`Kimi-master on :${process.env.PORT}`));