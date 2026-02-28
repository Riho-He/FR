import { afterEach, describe, expect, it, vi } from 'vitest';

import { pollJob, submitJob } from './index';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('submitJob', () => {
  it('throws when prompt is empty', async () => {
    await expect(submitJob({ prompt: '   ' })).rejects.toThrow('prompt must not be empty');
  });

  it('returns valid response shape in mock mode', async () => {
    const payload = { jobId: 'job-1', status: 'done', message: 'mock' };
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify(payload), { status: 200 }));

    vi.stubGlobal('fetch', fetchMock);

    const result = await submitJob(
      { prompt: 'hello', mode: 'mock' },
      'http://127.0.0.1:8787/v1',
    );

    expect(fetchMock).toHaveBeenCalledWith('http://127.0.0.1:8787/v1/jobs', expect.any(Object));
    expect(result).toMatchObject(payload);
  });
});

describe('pollJob', () => {
  it('returns valid response shape in mock mode', async () => {
    const payload = { jobId: 'job-1', status: 'done', message: 'mock' };
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify(payload), { status: 200 }));

    vi.stubGlobal('fetch', fetchMock);

    const result = await pollJob('job-1', 'http://127.0.0.1:8787');

    expect(fetchMock).toHaveBeenCalledWith('http://127.0.0.1:8787/v1/jobs/job-1');
    expect(result).toMatchObject(payload);
  });
});
