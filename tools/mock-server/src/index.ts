import { randomUUID } from 'node:crypto';

import cors from 'cors';
import express from 'express';

type AigcRequest = {
  prompt: string;
  imageBase64?: string;
  seed?: number;
  strength?: number;
  mode?: 'mock' | 'remote';
};

type AigcResponse = {
  jobId: string;
  status: 'queued' | 'running' | 'done' | 'error';
  message?: string;
  resultBase64?: string;
};

const app = express();
const port = Number(process.env.PORT ?? 8787);

const jobs = new Map<string, AigcResponse>();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.post('/v1/jobs', (req, res) => {
  const body = req.body as Partial<AigcRequest>;
  if (!body.prompt || body.prompt.trim().length === 0) {
    res.status(400).json({
      jobId: 'invalid',
      status: 'error',
      message: 'prompt must not be empty',
    } satisfies AigcResponse);
    return;
  }

  const jobId = randomUUID();
  const response: AigcResponse = {
    jobId,
    status: 'done',
    message: 'mock',
    resultBase64: body.imageBase64,
  };

  jobs.set(jobId, response);
  res.json(response);
});

app.get('/v1/jobs/:id', (req, res) => {
  const { id } = req.params;
  const response =
    jobs.get(id) ??
    ({
      jobId: id,
      status: 'done',
      message: 'mock',
    } satisfies AigcResponse);

  res.json(response);
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`mock-server listening on http://127.0.0.1:${port}`);
});
