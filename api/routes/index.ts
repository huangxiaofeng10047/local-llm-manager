import { Router, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { scanModels } from '../services/modelService.js';
import { startServer, stopServer, getServerStatus, getBuildInfo } from '../services/serverService.js';
import { loadConfig, updateConfig } from '../services/configService.js';

const router = Router();

router.get('/models', (_req: Request, res: Response) => {
  try {
    const config = loadConfig();
    const models = scanModels({ modelsDir: config.modelsDir });
    res.json({ success: true, data: models });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/server/status', (_req: Request, res: Response) => {
  try {
    const status = getServerStatus();
    res.json({ success: true, data: status });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/server/start', (req: Request, res: Response) => {
  try {
    const { modelId } = req.body as { modelId: string };
    if (!modelId) {
      res.status(400).json({ success: false, error: 'modelId is required' });
      return;
    }
    const result = startServer(modelId);
    if (result.success) {
      res.json({ success: true, data: result });
    } else {
      res.status(409).json({ success: false, error: result.message });
    }
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/server/stop', (_req: Request, res: Response) => {
  try {
    const result = stopServer();
    res.json({ success: true, data: result });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/config', (_req: Request, res: Response) => {
  try {
    const config = loadConfig();
    res.json({ success: true, data: config });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.put('/config', (req: Request, res: Response) => {
  try {
    const updated = updateConfig(req.body);
    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/docker/status', (_req: Request, res: Response) => {
  try {
    const config = loadConfig();
    const llamaServer = path.join(config.llamaBinDir, 'llama-server');
    const dockerAvailable = fs.existsSync(llamaServer);

    res.json({
      success: true,
      data: {
        status: dockerAvailable ? 'ok' : 'disconnected',
        llamaBinDir: config.llamaBinDir,
        modelsDir: config.modelsDir,
        buildInfo: dockerAvailable ? getBuildInfo() : null,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
