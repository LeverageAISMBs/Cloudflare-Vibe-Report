
import { AppData } from './types';

export const appData: AppData = {
    stats: {
        files: 371,
        size: "1.11 MB",
        tokens: "280,658"
    },
    fileTypes: {
        "TypeScript (.ts)": 150,
        "JSON (.json)": 80,
        "Markdown (.md)": 15,
        "Python (.py)": 10,
        "Shell (.sh)": 5,
        "Other": 111,
    },
    config: {
        worker: {
            title: "Vibesdk Worker",
            description: "The main worker script that serves as the application's entry point. It coordinates requests and interacts with all other bound Cloudflare services.",
            code: `name = "vibesdk"\nmain = "src/worker.ts"\ncompatibility_date = "2024-03-18"\n\n[ai]\nbinding = "AI"`
        },
        ai: {
            title: "AI Gateway Binding",
            description: "Connects the worker to Cloudflare's AI Gateway, allowing it to run inference against various AI models directly from the worker.",
            code: `[ai]\nbinding = "AI"`
        },
        do: {
            title: "Durable Objects",
            description: "Provides strongly consistent, stateful storage. Each object has a unique ID and can be accessed globally. Used for things like user sessions or collaborative documents.",
            code: `[[durable_objects.bindings]]\nname = "CodeGeneratorAgent"\nclass_name = "CodeGeneratorAgent"\n\n[[durable_objects.bindings]]\nname = "UserAppSandboxService"\nclass_name = "UserAppSandboxService"`
        },
        r2: {
            title: "R2 Buckets",
            description: "Object storage for large amounts of unstructured data, such as images, videos, or other static files. Ideal for assets that don't require low-latency access.",
            code: `[[r2_buckets]]\nbinding = "TEMPLATES_BUCKET"\nbucket_name = "vibesdk-templates"\nremote = true`
        },
        kv: {
            title: "KV Namespace",
            description: "A global, low-latency key-value data store. It's best for high-read, low-write scenarios like storing configuration data or feature flags.",
            code: `[[kv_namespaces]]\nbinding = "VibecoderStore"\nid = "f066f3c2e4824981b48e8586c04db9c1"\nremote = true`
        },
        routes: {
            title: "Routes",
            description: "Defines the URLs that trigger this worker. The worker will execute for any request matching these patterns.",
            code: `[[routes]]\npattern = "build.cloudflare.dev"\ncustom_domain = true\n\n[[routes]]\npattern = "*build-preview.cloudflare.dev/*"\ncustom_domain = false`
        },
    },
    fileTree: {
        "vibesdk": {
            type: 'folder',
            children: {
                "container": { type: 'folder', children: {} },
                "docs": { type: 'folder', children: {
                    "projectreport.md": { type: 'file', content: "Project: Vibesdk\n\nThis report outlines the architecture and components of the Vibesdk, a Cloudflare Worker-based application framework..."},
                    "v1dev-api-collection.postman_collection.json": { type: 'file', content: JSON.stringify({ info: { name: "Vibesdk API" }, item: [{ name: "Get Status", request: { method: "GET", url: "https://build.cloudflare.dev/status" }}] }, null, 2)}
                }},
                "src": { type: 'folder', children: {
                     "worker.ts": { type: 'file', content: `export default {\n  async fetch(request, env, ctx) {\n    // Main worker logic goes here\n    // It will handle incoming requests and route them\n    // to the appropriate services or Durable Objects.\n\n    const ai_response = await env.AI.run(\n      '@cf/meta/llama-2-7b-chat-int8',\n      { prompt: 'What is the origin of the name Cloudflare?' }\n    );\n\n    return new Response(JSON.stringify(ai_response));\n  },\n};`},
                     "agents": { type: 'folder', children: {
                        "CodeGeneratorAgent.ts": { type: 'file', content: `// Durable Object Class for Code Generation\nexport class CodeGeneratorAgent {\n  state: DurableObjectState;\n\n  constructor(state: DurableObjectState, env: Env) {\n    this.state = state;\n  }\n\n  async fetch(request: Request) {\n    // Handle requests for this specific object\n    return new Response("Hello from Code Generator Agent!");\n  }\n}`}
                     }}
                }},
                "wrangler.toml": { type: 'file', content: `name = "vibesdk"\nmain = "src/worker.ts"\ncompatibility_date = "2024-03-18"\n\n# Service Bindings\n[ai]\nbinding = "AI"\n\n# Durable Objects\n[[durable_objects.bindings]]\nname = "CodeGeneratorAgent"\nclass_name = "CodeGeneratorAgent"\n\n[[durable_objects.bindings]]\nname = "UserAppSandboxService"\nclass_name = "UserAppSandboxService"\n\n[[durable_objects.bindings]]\nname = "DORateLimitStore"\nclass_name = "DORateLimitStore"\n\n# R2 Storage\n[[r2_buckets]]\nbinding = "TEMPLATES_BUCKET"\nbucket_name = "vibesdk-templates"\nremote = true\n\n# KV Storage\n[[kv_namespaces]]\nbinding = "VibecoderStore"\nid = "f066f3c2e4824981b48e8586c04db9c1"\nremote = true\n\n# Routes\n[[routes]]\npattern = "build.cloudflare.dev"\ncustom_domain = true\n\n[[routes]]\npattern = "*build-preview.cloudflare.dev/*"\ncustom_domain = false`},
                "package.json": { type: 'file', content: JSON.stringify({ name: "vibesdk", version: "1.0.0", private: true, scripts: { deploy: "wrangler deploy" }, devDependencies: { wrangler: "^3.0.0" }}, null, 2) },
            }
        }
    }
};

export const repoDigest = `
    Repository: vibesdk
    Files Analyzed: 371
    Total Text Size: 1.11 MB

    DIRECTORY STRUCTURE:
    vibesdk/
    ├── container/
    ├── docs/
    │   ├── projectreport.md
    │   └── v1dev-api-collection.postman_collection.json
    ├── src/
    │   ├── worker.ts
    │   └── agents/
    │       └── CodeGeneratorAgent.ts
    ├── wrangler.toml
    └── package.json

    KEY FILE CONTENT:
    File: wrangler.toml
    Content:
    name = "vibesdk"
    main = "src/worker.ts"
    compatibility_date = "2024-03-18"
    [ai]
    binding = "AI"
    [[durable_objects.bindings]]
    name = "CodeGeneratorAgent"
    class_name = "CodeGeneratorAgent"
    [[r2_buckets]]
    binding = "TEMPLATES_BUCKET"
    bucket_name = "vibesdk-templates"
    [[routes]]
    pattern = "build.cloudflare.dev"

    File: src/worker.ts
    Content:
    export default {
      async fetch(request, env, ctx) {
        // Main worker logic
        const ai_response = await env.AI.run('@cf/meta/llama-2-7b-chat-int8', { prompt: '...' });
        return new Response(JSON.stringify(ai_response));
      },
    };
`;
