import { submitJob } from '@fr/core';

const endpoint = 'http://127.0.0.1:8787/v1';

const promptInput = document.getElementById('prompt') as HTMLInputElement | null;
const runButton = document.getElementById('run') as HTMLButtonElement | null;
const output = document.getElementById('output') as HTMLPreElement | null;

function render(text: string): void {
  if (output) {
    output.textContent = text;
  }
}

if (!promptInput || !runButton || !output) {
  throw new Error('missing required UI elements');
}

runButton.addEventListener('click', async () => {
  const prompt = promptInput.value.trim();
  if (!prompt) {
    render('prompt is required');
    return;
  }

  render('submitting...');
  runButton.disabled = true;

  try {
    const result = await submitJob({ prompt, mode: 'mock' }, endpoint);
    render(JSON.stringify(result, null, 2));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    render(`error: ${message}`);
  } finally {
    runButton.disabled = false;
  }
});
