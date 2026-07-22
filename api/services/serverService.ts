import { spawn, execSync, type ChildProcess } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { loadConfig } from './configService.js';
import { scanModels } from './modelService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PID_FILE = path.resolve(__dirname, '../../server.pid');

let currentProcess: ChildProcess | null = null;

export interface ServerStatusInfo {
  running: boolean;
  modelId?: string;
  modelPath?: string;
  pid?: number;
  host?: string;
  port?: number;
}

function isProcessRunning(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

export function getServerStatus(): ServerStatusInfo {
  if (currentProcess && currentProcess.pid) {
    if (!currentProcess.killed && isProcessRunning(currentProcess.pid)) {
      const config = loadConfig();
      return {
        running: true,
        modelId: (currentProcess as any)._modelId,
        modelPath: (currentProcess as any)._modelPath,
        pid: currentProcess.pid,
        host: config.server.host,
        port: config.server.port,
      };
    }
  }

  try {
    if (fs.existsSync(PID_FILE)) {
      const pid = parseInt(fs.readFileSync(PID_FILE, 'utf-8').trim(), 10);
      if (isProcessRunning(pid)) {
        const config = loadConfig();
        return { running: true, pid, host: config.server.host, port: config.server.port };
      }
    }
  } catch {
  }

  return { running: false };
}

export function startServer(modelId: string): { success: boolean; message?: string; pid?: number } {
  const status = getServerStatus();
  if (status.running) {
    return { success: false, message: 'Server is already running' };
  }

  const config = loadConfig();
  const models = scanModels({ modelsDir: config.modelsDir });
  const model = models.find((m) => m.id === modelId);

  if (!model) {
    return { success: false, message: `Model "${modelId}" not found` };
  }

  const llamaServer = path.join(config.llamaBinDir, 'llama-server');

  if (!fs.existsSync(llamaServer)) {
    return { success: false, message: `llama-server not found at ${llamaServer}` };
  }

  const args: string[] = [
    '-m', model.path,
    '--host', config.server.host,
    '--port', String(config.server.port),
  ];

  if (config.params.jinja) {
    args.push('--jinja');
  } else {
    args.push('--no-jinja');
  }

  if (config.params.noMmap) {
    args.push('--no-mmap');
  }

  if (config.params.flashAttn) {
    args.push('--flash-attn', 'on');
  } else {
    args.push('--flash-attn', 'off');
  }

  console.log(`[llama-server] Starting: ${llamaServer} ${args.join(' ')}`);

  currentProcess = spawn(llamaServer, args, {
    stdio: 'pipe',
    env: { ...process.env },
  });

  (currentProcess as any)._modelId = model.id;
  (currentProcess as any)._modelPath = model.path;

  fs.writeFileSync(PID_FILE, String(currentProcess.pid));

  currentProcess.stdout?.on('data', (data) => {
    process.stdout.write(`[llama-server] ${data}`);
  });

  currentProcess.stderr?.on('data', (data) => {
    process.stderr.write(`[llama-server][stderr] ${data}`);
  });

  currentProcess.on('close', (code) => {
    console.log(`[llama-server] Process exited with code ${code}`);
    currentProcess = null;
    try {
      fs.unlinkSync(PID_FILE);
    } catch {
    }
  });

  currentProcess.on('error', (err) => {
    console.error(`[llama-server] Failed to start: ${err.message}`);
    currentProcess = null;
    try {
      fs.unlinkSync(PID_FILE);
    } catch {
    }
  });

  return {
    success: true,
    pid: currentProcess.pid,
    message: `Server started on ${config.server.host}:${config.server.port}`,
  };
}

export function stopServer(): { success: boolean; message?: string } {
  if (currentProcess && !currentProcess.killed) {
    currentProcess.kill('SIGTERM');
    currentProcess = null;
    try {
      fs.unlinkSync(PID_FILE);
    } catch {
    }
    return { success: true, message: 'Server stopped' };
  }

  try {
    if (fs.existsSync(PID_FILE)) {
      const pid = parseInt(fs.readFileSync(PID_FILE, 'utf-8').trim(), 10);
      if (isProcessRunning(pid)) {
        process.kill(pid, 'SIGTERM');
      }
      fs.unlinkSync(PID_FILE);
    }
  } catch {
  }

  return { success: true, message: 'Server stopped' };
}

export function getBuildInfo(): { version?: string; build?: string } {
  const config = loadConfig();
  const llamaServer = path.join(config.llamaBinDir, 'llama-server');
  if (!fs.existsSync(llamaServer)) {
    return {};
  }
  try {
    const output = execSync(`"${llamaServer}" --version`, { encoding: 'utf-8', timeout: 5000 });
    return { version: output.trim() };
  } catch {
    return {};
  }
}
