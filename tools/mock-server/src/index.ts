import { randomUUID } from 'node:crypto';

import cors from 'cors';
import express from 'express';

import type { AigcRequest, AigcResponse } from '@fr/core';

const MAX_JOBS = 1000;

const app = express();
const port = Number(process.env.PORT ?? 8787);

const jobs = new Map<string, AigcResponse>();

app.use(cors());

const jsonParser = express.json({ limit: '10mb' });

app.post('/v1/jobs', jsonParser, (req, res) => {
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

  if (jobs.size >= MAX_JOBS) {
    const oldest = jobs.keys().next().value;
    if (oldest !== undefined) jobs.delete(oldest);
  }

  jobs.set(jobId, response);
  res.json(response);
});

app.get('/v1/jobs/:id', (req, res) => {
  const { id } = req.params;
  const response = jobs.get(id);
  if (!response) {
    res.status(404).json({
      jobId: id,
      status: 'error',
      message: 'job not found',
    } satisfies AigcResponse);
    return;
  }

  res.json(response);
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`mock-server listening on http://127.0.0.1:${port}`);
});
