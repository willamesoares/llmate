// The models LLMate supports and how each provider treats your chats. Shared by
// the Netlify Function (which models to call) and the login page (what to list),
// so the two can't drift apart. Nothing secret belongs in this file: it ships to
// the browser.

// The models offered for each provider, all on its free tier (as of December
// 2026). The first one is the provider's default. "effort" lists the levels a
// model takes and the one picked by default; models without it get none.
// Gemini 3.x takes a thinking level; the others take a reasoning effort.
const GEMINI_LEVELS = ["minimal", "low", "medium", "high"];
const GPT_OSS = { levels: ["low", "medium", "high"], default: "medium" };
export const MODELS = {
  gemini: [
    { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite", effort: { levels: GEMINI_LEVELS, default: "minimal" } },
    { id: "gemini-3.5-flash", label: "Gemini 3.5 Flash" },
    { id: "gemini-3-flash-preview", label: "Gemini 3 Flash (preview)", effort: { levels: GEMINI_LEVELS, default: "high" } },
    { id: "gemini-3.1-flash-lite", label: "Gemini 3.1 Flash-Lite" },
  ],
  groq: [
    { id: "openai/gpt-oss-120b", label: "GPT-OSS 120B", effort: GPT_OSS },
    { id: "openai/gpt-oss-20b", label: "GPT-OSS 20B", effort: GPT_OSS },
    // Groq returns Qwen's reasoning inside the reply unless told to hide it.
    { id: "qwen/qwen3.8-27b", label: "Qwen 3.8 27B (preview)", extra: { reasoning_format: "hidden" } },
  ],
  cloudflare: [
    { id: "@cf/meta/llama-3.3-70b-instruct-fp8-fast", label: "Llama 3.3 70B" },
    { id: "@cf/meta/llama-4-scout-17b-16e-instruct", label: "Llama 4 Scout 17B" },
    { id: "@cf/meta/llama-3.1-8b-instruct-fp8-fast", label: "Llama 3.1 8B" },
    { id: "@cf/openai/gpt-oss-120b", label: "GPT-OSS 120B", effort: GPT_OSS },
    { id: "@cf/openai/gpt-oss-20b", label: "GPT-OSS 20B", effort: GPT_OSS },
    { id: "@cf/qwen/qwen3.8-27b", label: "Qwen 3.8 27B", effort: { levels: ["low", "medium", "xhigh"], default: "low" } },
    { id: "@cf/qwen/qwen2.5-coder-32b-instruct", label: "Qwen 2.5 Coder 32B" },
    { id: "@cf/mistralai/mistral-small-3.1-24b-instruct", label: "Mistral Small 3.1 24B" },
    { id: "@cf/google/gemma-4-26b-a4b-it", label: "Gemma 4 26B" },
    { id: "@cf/zai-org/glm-4.7-flash", label: "GLM 4.7 Flash" },
    { id: "@cf/ibm-granite/granite-4.0-h-micro", label: "Granite 4.0 Micro" },
    { id: "@cf/aisingapore/gemma-sea-lion-v4-27b-it", label: "SEA-LION v4 27B" },
  ],
};

// What each provider may do with chats sent on its free tier, from its own terms
// (checked December 2026). "reuse" says whether chats may be used for training or
// other purposes: "yes", "no", or "unclear" when the terms don't settle it. If you
// add a provider, read its terms first, and use "unclear" when in doubt.
export const DATA_USE = {
  gemini: {
    reuse: "yes",
    label: "May use your chats",
    summary:
      "On the free tier, Google uses chats to improve its products and AI models, and human reviewers may read them. Don't send anything sensitive or personal. Google's stricter paid terms apply instead if whoever set up this site is in the EEA, Switzerland or the UK.",
    source: "https://ai.google.dev/gemini-api/terms",
  },
  groq: {
    reuse: "no",
    label: "No training",
    summary:
      "Groq's terms don't let it train on chats. It doesn't keep them by default, but may log some for up to 30 days to fix errors or look into abuse.",
    source: "https://console.groq.com/docs/your-data",
    // Models whose terms differ from the provider's, by model id.
    models: {
      "qwen/qwen3.8-27b": {
        reuse: "unclear",
        label: "Terms unclear",
        summary: "Groq's terms don't clearly say whether the no-training promise covers preview models like Qwen 3.8 27B.",
      },
    },
  },
  cloudflare: {
    reuse: "no",
    label: "No training",
    summary: "Cloudflare says it doesn't train AI models on chats, or keep them once the reply is delivered.",
    source: "https://developers.cloudflare.com/workers-ai/platform/data-usage/",
  },
};

// The data-use entry for one model: its own if it has one, else its provider's.
export const dataUse = (provider, id) => DATA_USE[provider]?.models?.[id] || DATA_USE[provider];
