export type AigcRequest = {
  prompt: string;
  imageBase64?: string;
  seed?: number;
  strength?: number;
  mode?: 'mock' | 'remote';
};

export type AigcResponse = {
  jobId: string;
  status: 'queued' | 'running' | 'done' | 'error';
  message?: string;
  resultBase64?: string;
};

export const DEFAULT_ENDPOINT = 'http://127.0.0.1:8787';

export function ensurePrompt(req: AigcRequest): void {
  if (!req.prompt || req.prompt.trim().length === 0) {
    throw new Error('prompt must not be empty');
  }
}

function getApiBase(endpoint: string = DEFAULT_ENDPOINT): string {
  const cleaned = endpoint.replace(/\/+$/, '');
  return cleaned.endsWith('/v1') ? cleaned : `${cleaned}/v1`;
}

async function parseResponse(response: Response): Promise<AigcResponse> {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`request failed: ${response.status} ${text}`);
  }

  const data = (await response.json()) as Partial<AigcResponse>;
  if (!data.jobId || !data.status) {
    throw new Error('invalid response payload');
  }

  return {
    jobId: data.jobId,
    status: data.status,
    message: data.message,
    resultBase64: data.resultBase64,
  };
}

export async function submitJob(
  req: AigcRequest,
  endpoint: string = DEFAULT_ENDPOINT,
): Promise<AigcResponse> {
  ensurePrompt(req);
  const response = await fetch(`${getApiBase(endpoint)}/jobs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(req),
  });

  return parseResponse(response);
}

export async function pollJob(
  jobId: string,
  endpoint: string = DEFAULT_ENDPOINT,
): Promise<AigcResponse> {
  if (!jobId || jobId.trim().length === 0) {
    throw new Error('jobId must not be empty');
  }

  const response = await fetch(`${getApiBase(endpoint)}/jobs/${encodeURIComponent(jobId)}`);
  return parseResponse(response);
}
