"use strict";
(() => {
  // ../../packages/core/dist/index.js
  var DEFAULT_ENDPOINT = "http://127.0.0.1:8787";
  function ensurePrompt(req) {
    if (!req.prompt || req.prompt.trim().length === 0) {
      throw new Error("prompt must not be empty");
    }
  }
  function getApiBase(endpoint2 = DEFAULT_ENDPOINT) {
    const cleaned = endpoint2.replace(/\/+$/, "");
    return cleaned.endsWith("/v1") ? cleaned : `${cleaned}/v1`;
  }
  async function parseResponse(response) {
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`request failed: ${response.status} ${text}`);
    }
    const data = await response.json();
    if (!data.jobId || !data.status) {
      throw new Error("invalid response payload");
    }
    return {
      jobId: data.jobId,
      status: data.status,
      message: data.message,
      resultBase64: data.resultBase64
    };
  }
  async function submitJob(req, endpoint2 = DEFAULT_ENDPOINT) {
    ensurePrompt(req);
    const response = await fetch(`${getApiBase(endpoint2)}/jobs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(req)
    });
    return parseResponse(response);
  }

  // src/index.ts
  var endpoint = "http://127.0.0.1:8787/v1";
  var promptInput = document.getElementById("prompt");
  var runButton = document.getElementById("run");
  var output = document.getElementById("output");
  function render(text) {
    if (output) {
      output.textContent = text;
    }
  }
  if (!promptInput || !runButton || !output) {
    throw new Error("missing required UI elements");
  }
  runButton.addEventListener("click", async () => {
    const prompt = promptInput.value.trim();
    if (!prompt) {
      render("prompt is required");
      return;
    }
    render("submitting...");
    runButton.disabled = true;
    try {
      const result = await submitJob({ prompt, mode: "mock" }, endpoint);
      render(JSON.stringify(result, null, 2));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      render(`error: ${message}`);
    } finally {
      runButton.disabled = false;
    }
  });
})();
//# sourceMappingURL=index.js.map
