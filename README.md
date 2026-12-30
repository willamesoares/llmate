# LLMate

**Your own LLM chat, hosted on your own Netlify site, behind a token only you hold.** It runs on free tiers, with 19 models from Google Gemini, Groq and Cloudflare Workers AI in one place.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/willamesoares/llmate)

![An LLMate chat: saved chats on the left, a model and effort picker on top, and a reply with highlighted code](docs/chat.png)

- **One chat, many models.** Pick a model from a list, and switch at any point in a chat.
- **Nobody else can use it.** Every request needs your access token, and your API keys never reach the browser.
- **Your chats follow you.** They are saved on your Netlify site and show up on every device where you log in.
- **Free to run.** Netlify's free plan plus the providers' free tiers, with no credit card needed. Each has [limits](#limits-worth-knowing).
- **Clear about your data.** Models whose provider may reuse your chats are flagged before you log in, in the model picker and when you start a chat.

You deploy your own copy, with your own token and API keys. There is no shared service and no sign-up.

## Is it private?

**From other people, yes. From the AI provider, no.** The token stops anyone else from using your site or reading your chats through it. But whichever provider you pick receives the whole conversation with every message, and what it may do with it depends on its terms:

| Provider | May it reuse your chats? | What its terms say about the free tier |
|---|---|---|
| **Google Gemini** | ⚠️ **Yes** | Google uses prompts and replies [to improve its products and machine learning](https://ai.google.dev/gemini-api/terms), and human reviewers may read them. It says it first disconnects them from your account and API key. The terms say not to send sensitive, confidential or personal information. |
| **Groq** | No training | Groq [may not train on your inputs or outputs](https://console.groq.com/docs/legal/services-agreement) unless you allow it, and [doesn't keep them by default](https://console.groq.com/docs/your-data). It may log some for up to 30 days to fix errors or investigate abuse. You can turn that off with **Zero Data Retention** under Data Controls in its console. |
| **Groq, preview models** (Qwen 3.8 27B) | ⚠️ **Unclear** | The same agreement says beta and preview services aren't covered as "Cloud Services", so it isn't clear that the no-training promise applies. |
| **Cloudflare Workers AI** | No training | Cloudflare [doesn't train AI models on your content](https://developers.cloudflare.com/workers-ai/platform/data-usage/) and doesn't keep standard requests after the reply is delivered. |

Two things change the Gemini row: if you are in the EEA, Switzerland or the UK, or if you turn on billing for your key, Google applies its paid terms, under which it doesn't use your chats to improve its products. It still logs them for a limited time to detect abuse.

Netlify is involved too. Each message passes through its servers, and your saved chats sit in [Netlify Blobs](https://docs.netlify.com/build/data-and-storage/netlify-blobs/) in your account. They are not end-to-end encrypted, so anyone with access to your Netlify account can read them. Deleting a chat in the sidebar removes it from there. LLMate doesn't log prompts or replies, only the reason when a provider call fails.

**In short:** don't send Gemini's free tier anything you wouldn't want read or reused, and leave out its key if you'd rather not have it as an option. This is a plain-language summary checked in December 2026, not legal advice. Terms change, so follow the links.

## Deploy your own

It takes about ten minutes. You need a GitHub account and a [Netlify](https://www.netlify.com) account.

### 1. Get at least one free API key

Each provider is optional. Its models show up only when its key is set.

- **Groq:** sign up at the [Groq console](https://console.groq.com/keys), click **Create API Key** and copy it.
- **Google Gemini:** sign in to [Google AI Studio](https://aistudio.google.com/apikey), click **Create API key** and copy it. No billing account is needed. See [what Google may do with your chats](#is-it-private).
- **Cloudflare Workers AI** (two values): sign up at [Cloudflare](https://dash.cloudflare.com) and copy your **Account ID** from the account home page. Then go to **My Profile → API Tokens → Create Token**, start from the **Workers AI** template, and copy the token.

### 2. Make up an access token

This is what you'll log in with. Any long random string works, for example:

```sh
openssl rand -base64 32
```

Keep it in your password manager. The server refuses tokens shorter than 16 characters; use at least 32.

### 3. Click the button

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/willamesoares/llmate)

Netlify copies this repository to your GitHub account, asks for the values from steps 1 and 2, then builds and deploys the site. Leave the fields of any provider you don't want blank. When it's done, open your site, paste your access token, and chat.

Your copy doesn't update by itself. To get later changes, pull them from this repository into yours.

<details>
<summary>Set it up by hand instead</summary>

1. Fork this repository.
2. In [Netlify](https://app.netlify.com), import your fork as a new project. Leave the build settings alone, since `netlify.toml` has them.
3. Add the [settings](#settings) below as environment variables, then trigger a deploy.

</details>

### Settings

Set these under **Environment variables** in your Netlify site. Any change needs a redeploy.

| Variable | Required | Value |
|---|---|---|
| `ACCESS_TOKEN` | yes | the token you log in with |
| `GEMINI_API_KEY` | at least one provider | key from Google AI Studio |
| `GROQ_API_KEY` | at least one provider | key from the Groq console |
| `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` | at least one provider | account ID and Workers AI token from Cloudflare |
| `SYSTEM_PROMPT` | no | instructions sent with every chat |

Mark the token and keys as **secret** if your plan offers it.

### Changing your token

Change `ACCESS_TOKEN` in Netlify and redeploy. Any browser holding the old token is logged out on its next request.

**This hides your saved chats.** Chats are filed under a hash of the token, so a new token starts with an empty list. The old chats aren't deleted: set the old token again to get them back. To clear them for good, delete each chat before changing the token, or delete the `chats` store under **Blobs** in Netlify.

### Sharing it

LLMate has a single token, so anyone you give it to sees the same saved chats and uses the same quota. It's built for one person. If you share it anyway, note that Google's terms allow only its paid service in apps offered to people in the EEA, Switzerland or the UK.

## Models

These were checked against the providers' lists in December 2026. The first in each group is that provider's default.

| Provider | Models | Effort levels |
|---|---|---|
| ⚠️ Gemini | Gemini 3.5 Flash-Lite | Minimal (default), Low, Medium, High |
| | Gemini 3.5 Flash (Google may answer with 3.6 Flash) | none |
| | Gemini 3 Flash (preview) | Minimal, Low, Medium, High (default) |
| | Gemini 3.1 Flash-Lite | none |
| Groq | GPT-OSS 120B, GPT-OSS 20B | Low, Medium (default), High |
| | ⚠️ Qwen 3.8 27B (preview) | none |
| Cloudflare | Llama 3.3 70B, Llama 4 Scout 17B, Llama 3.1 8B | none |
| | GPT-OSS 120B, GPT-OSS 20B | Low, Medium (default), High |
| | Qwen 3.8 27B | Low (default), Medium, Max |
| | Qwen 2.5 Coder 32B, Mistral Small 3.1 24B, Gemma 4 26B, GLM 4.7 Flash, Granite 4.0 Micro, SEA-LION v4 27B | none |

⚠️ marks models whose provider may reuse your chats, or whose terms are unclear. See [Is it private?](#is-it-private)

The list and the data-use labels live in [`shared/catalog.mjs`](shared/catalog.mjs), which feeds the model picker and the login page. To add or replace a model, edit that file and redeploy. Providers retire models now and then; picking a retired one shows the provider's error in the chat. Current lists: [Gemini](https://ai.google.dev/gemini-api/docs/models), [Groq](https://console.groq.com/docs/models), [Cloudflare](https://developers.cloudflare.com/workers-ai/models/).

## How it works

A small React app (`src/`, built with Vite and Tailwind CSS) talks to one Netlify Function (`netlify/functions/api.mjs`). The function checks your token with a constant-time compare, then calls the model you picked. There is no automatic fallback to another provider. Fonts and libraries are bundled, so the page loads nothing from other sites.

### The pieces

```mermaid
flowchart TB
    subgraph Browser["Your browser"]
        UI["React app (Vite build)<br/>login screen + chat<br/>(Markdown via marked,<br/>DOMPurify, highlight.js)"]
        LS[("localStorage<br/>token, last model and effort")]
    end

    subgraph Netlify["Netlify (free tier)"]
        STATIC["Static hosting<br/>dist/ (built from src/)"]
        FN["Netlify Function api.mjs<br/>/api/verify, /api/chat, /api/chats/*"]
        ENV[("Environment variables<br/>ACCESS_TOKEN and the<br/>provider API keys")]
        BLOBS[("Netlify Blobs<br/>saved chats")]
    end

    subgraph Providers["LLM providers (free tiers)"]
        GEM["Google Gemini<br/>gemini-3.5-flash-lite"]
        GROQ["Groq<br/>openai/gpt-oss-120b"]
        MORE["Cloudflare Workers AI<br/>Llama, Qwen, Gemma and more"]
    end

    STATIC -- "serves the page" --> UI
    UI <-- "remembers token" --> LS
    UI -- "token + provider + messages" --> FN
    ENV -. "secrets" .-> FN
    FN <-- "save and load chats" --> BLOBS
    FN -- "streaming request<br/>with server-side key" --> GEM
    FN -- "streaming request<br/>with server-side key" --> GROQ
    FN -- "streaming request<br/>with server-side key" --> MORE
    FN -- "reply streamed back<br/>as NDJSON" --> UI
```

The browser only ever talks to your own Netlify site. The provider API keys live in Netlify environment variables and are used only inside the function, so they never reach the browser.

### The user flow

```mermaid
sequenceDiagram
    autonumber
    actor You
    participant UI as Browser (chat page)
    participant FN as Netlify Function
    participant P as The provider you picked

    You->>UI: Open the site
    UI->>UI: Saved token in localStorage?
    alt No saved token
        UI-->>You: Show login screen
        You->>UI: Paste access token
    end
    UI->>FN: POST /api/verify (Bearer token)
    FN->>FN: Constant-time compare with ACCESS_TOKEN
    alt Token wrong
        FN-->>UI: 401
        UI-->>You: "That token is not valid"
    else Token right
        FN-->>UI: 200 + models of providers that have keys
        UI-->>You: Chat screen with model picker
    end

    You->>UI: Pick a model, type a message
    UI-->>You: "The model is thinking..."
    UI->>FN: POST /api/chat (token, provider, model, history)
    FN->>FN: Check token, model and message size
    FN->>P: Streaming request with the server-side API key
    alt Quota or error
        P-->>FN: 429 / 4xx / 5xx
        FN-->>UI: JSON error (429 includes daily vs per-minute)
        UI-->>You: Friendly quota note or error message
    else Success
        P-->>FN: Text chunks (server-sent events)
        loop For each chunk
            FN-->>UI: delta event (NDJSON line)
            UI-->>You: Reply grows, rendered as sanitized Markdown
        end
        FN-->>UI: done event
        UI-->>You: Code highlighted, provider and model shown
    end
```

### Details

- The login screen sends the token to `POST /api/verify`. On success the token is kept in the browser's `localStorage`, so you stay logged in on that device until you click **Log out**.
- Pick a model next to the title. The list is grouped by provider. You can switch at any point in a chat (except while a reply is streaming). The next message sends the whole conversation so far to the model you picked, and each reply is labeled with the provider and model that wrote it. The last choice is remembered on the device.
- Next to the model is an **Effort** picker, shown only for models that take one (see [Models](#models)), with a one-line note on each level. Gemini 3 takes a thinking level; GPT-OSS and Cloudflare's Qwen 3.8 take a reasoning effort. Higher effort is slower and spends more of the free quota. The choice is remembered per model, sent as `effort` to `/api/chat`, and shown under each reply. The model's thinking itself isn't shown, including models that write it into the reply inside `<think>` tags; it only keeps the stream alive so long thinks don't hit the 20-second idle timeout.
- Each message sends the conversation so far to `POST /api/chat` with `Authorization: Bearer <token>`. The function rejects anything without a valid token with `401` before touching any provider.
- **Saved chats.** Each chat is saved after every reply (or error) to Netlify Blobs, with its messages, the model and effort it last used, and a title taken from its first message. The sidebar (the panel icon at the top left; it slides over the chat on phones) lists them newest first, grouped by day, and you can reopen, rename or delete each one. Reopening a chat also switches back to its model and effort (chats saved before the model picker reopen on their provider's default model). Because the chats live on the server, they show up on every device where you log in with the same token.
- Chats are filed in a store named `chats` under `<hash of the token>/<chat id>`, plus a `<hash>/_index` entry with the titles the sidebar lists. Every `/api/chats/*` request (`list`, `get`, `save`, `rename`, `delete`) goes through the same token check as `/api/chat`, and the hash comes from the token on the request, so there is no way to ask for another token's chats. Blobs is free and needs no setup on Netlify: the function just uses it. The store uses strong consistency, so a chat saved on your phone lists right away on your laptop. If two devices save at the same moment, the list repairs itself the next time it loads.
- Replies stream in as the model writes them, with a "thinking" note until the first words arrive. The function relays the provider's stream to the browser as newline-delimited JSON. Each finished reply shows which provider and model answered.
- Messages (yours and the model's) are rendered as Markdown with [marked](https://marked.js.org), sanitized with [DOMPurify](https://github.com/cure53/DOMPurify) (no raw HTML, images, scripts or event handlers), and code blocks get [highlight.js](https://highlightjs.org) colors and a Copy button. The libraries are bundled into the app by Vite, so the strict Content-Security-Policy (`script-src 'self'`, no inline scripts) still holds. The site also sends `noindex` headers.
- While a reply streams, the page doesn't scroll on its own. It jumps to the bottom only when you send a message.

### Limits worth knowing

- Free tiers have per-minute and per-day request caps. When a provider's daily quota or a short per-minute limit is hit, the chat shows a friendly note saying when it resets and suggests another provider. Gemini and Groq count limits per model, so another model from the same provider may still work; Cloudflare's 10,000 Neurons are shared by all its models.
- Netlify caps how long a synchronous function may run (check [Netlify's function limits](https://docs.netlify.com/functions/overview/#default-deployment-options) for your plan). The function gives up if the provider sends nothing for 20 seconds. If Netlify's cap cuts a long streamed answer short, the text so far stays in the chat, marked as stopped early.
- History is capped at the last 40 messages and about 32,000 characters. That is what goes to the provider; a saved chat keeps everything, up to 1,000 messages and 2 million characters.
- Netlify Blobs is included on the free plan. Text chats are tiny, so storage is not a practical concern for one person's use (see [Netlify's pricing](https://www.netlify.com/pricing/) for current limits).

## Run it locally

You can run the whole app (frontend and function) on your own computer with your own API keys.

**Do you need a Netlify account?** No. `netlify dev` runs without logging in and without linking the folder to a Netlify site. It reads your keys from a local `.env` file instead of Netlify's environment variables. You only need an account to deploy.

### What you need

- [Node.js](https://nodejs.org) 20.19 or newer (22 matches what Netlify uses) and npm.
- At least one free API key (Gemini, Groq or Cloudflare). See [Get the free API keys](#1-get-at-least-one-free-api-key) above. These are your own keys, so free-tier usage counts against your own quota.

### Steps

1. **Clone and install.**

   ```sh
   git clone https://github.com/willamesoares/llmate.git
   cd llmate
   npm install
   ```

2. **Install the Netlify CLI.** It runs the Vite dev server and the function together behind one address, the same way Netlify routes them in production.

   ```sh
   npm install -g netlify-cli
   ```

   If you'd rather not install it globally, use `npx netlify-cli dev` in step 5 instead.

3. **Create your `.env` file.**

   ```sh
   cp .env.example .env
   npm run token            # prints a random access token
   ```

   Open `.env` and fill it in:

   ```sh
   ACCESS_TOKEN=paste-the-token-from-npm-run-token
   GEMINI_API_KEY=your-gemini-key     # leave empty to skip Gemini
   GROQ_API_KEY=your-groq-key         # leave empty to skip Groq
   CLOUDFLARE_ACCOUNT_ID=your-account-id   # leave both empty to skip Cloudflare
   CLOUDFLARE_API_TOKEN=your-workers-ai-token
   ```

   The optional `SYSTEM_PROMPT` line works the same as on Netlify (see [Settings](#settings)). `.env` is in `.gitignore`, so it won't be committed.

4. **Optional: run the checks.**

   ```sh
   npm test                 # unit tests for the function (providers mocked, no keys needed)
   npm run typecheck        # TypeScript check for the frontend
   ```

5. **Start it.**

   ```sh
   netlify dev
   ```

   The first run can take a minute while the CLI downloads its helpers. When it prints `Local dev server ready: http://localhost:8888`, open that address (not Vite's own port 5173, which has no `/api`), paste the `ACCESS_TOKEN` from your `.env`, and chat. `netlify dev` runs a local stand-in for Netlify Blobs, so saved chats work too; they're kept in a `.netlify/` folder in the project and are separate from the chats on your deployed site. Edits under `src/` reload in the browser. After you change `.env` or the function, stop `netlify dev` with Ctrl+C and start it again.

### If something goes wrong

- **The CLI asks you to log in or link a site.** You can skip it. Nothing in this project needs `netlify login` or `netlify link` to run locally.
- **"That token is not valid".** The token you pasted must match `ACCESS_TOKEN` in `.env` exactly, and be at least 16 characters.
- **A provider's models are missing from the picker.** Its key is empty in `.env`, or you changed `.env` without restarting `netlify dev`.
- **A provider replies with an error.** Check the key in its console, and check the terminal running `netlify dev`, where the function logs the reason.
- **A blank page.** Make sure you opened port 8888. The page uses the same strict Content-Security-Policy locally as in production, and `vite.config.ts` loads React's dev refresh code as a file so the policy doesn't block it.

## Contributing

Bug reports and pull requests are welcome. Run `npm test` and `npm run typecheck` before opening one. If you add a provider, include its data-use entry in `shared/catalog.mjs` with a link to its terms.

To add another Magic UI component, run `npx shadcn@latest add @magicui/<name>` (the registry is set up in `components.json`), or copy the file from the [Magic UI docs](https://magicui.design/docs) into `src/components/ui/`.

## License

[MIT](LICENSE). The components in `src/components/ui/` come from [Magic UI](https://magicui.design), also under the [MIT license](src/components/ui/LICENSE).
