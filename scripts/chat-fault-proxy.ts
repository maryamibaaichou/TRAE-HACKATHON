/**
 * Local browser regression harness; never loaded by the product.
 * Start the production app on 3020, then:
 * TIMEBRIDGE_DIST_DIR=.next-chat-release npm run build
 * TIMEBRIDGE_DIST_DIR=.next-chat-release npm run start -- --port 3020 --hostname 127.0.0.1
 * node node_modules/vite-node/vite-node.mjs --config vitest.config.ts scripts/chat-fault-proxy.ts
 * Open http://127.0.0.1:3021 and send [test:failure|malformed|timeout|body|late|scripted].
 * Ordinary turns proxy to the real app. /provider/chat/completions deliberately stalls
 * for a separate app instance configured with a dummy key and this local provider URL.
 */
import http from "node:http";
import { scriptedChat } from "@/lib/ai/scripted";
import type { ChatRequest } from "@/lib/types";

const upstream = "http://127.0.0.1:3020";

http.createServer(async (req, res) => {
  if (req.url === "/provider/chat/completions") {
    res.on("close", () => console.log(JSON.stringify({ event: "provider-aborted" })));
    return;
  }
  if (req.method === "POST" && req.url === "/api/chat") {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(Buffer.from(chunk));
    const raw = Buffer.concat(chunks);
    const body = JSON.parse(raw.toString()) as ChatRequest;
    const last = [...body.history].reverse().find((m) => m.role === "user")?.text ?? "";
    const scenario = last.match(/\[test:(failure|malformed|timeout|body|late|scripted)\]/)?.[1];
    const started = performance.now();
    res.on("close", () => console.log(JSON.stringify({
      event: "chat-finished", scenario: scenario ?? "live", target: body.target,
      elapsedMs: Math.round(performance.now() - started),
      memoryProvided: body.memory?.length ?? 0,
    })));
    if (scenario === "timeout") return;
    if (scenario === "body") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.write('{"reply":');
      return;
    }
    if (scenario === "failure") {
      res.writeHead(503, { "Content-Type": "application/json" });
      res.end('{"error":"deliberate regression test"}');
      return;
    }
    if (scenario === "malformed") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end('{"reply":{"unexpected":"object"}}');
      return;
    }
    if (scenario === "scripted" || scenario === "late") {
      const reply = scriptedChat(body.target, last.replace(/\[test:\w+\]/g, ""), body.lang);
      const respond = () => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(reply));
      };
      if (scenario === "late") setTimeout(respond, 12_000);
      else respond();
      return;
    }
    const outgoing = http.request(`${upstream}/api/chat`, {
      method: "POST", headers: { "Content-Type": "application/json" },
    }, (incoming) => {
      res.writeHead(incoming.statusCode ?? 502, incoming.headers);
      incoming.pipe(res);
    });
    outgoing.on("error", () => { res.writeHead(502); res.end(); });
    outgoing.end(raw);
    return;
  }
  const outgoing = http.request(`${upstream}${req.url}`, {
    method: req.method, headers: req.headers,
  }, (incoming) => {
    res.writeHead(incoming.statusCode ?? 502, incoming.headers);
    incoming.pipe(res);
  });
  outgoing.on("error", () => { res.writeHead(502); res.end(); });
  req.pipe(outgoing);
}).listen(3021, "127.0.0.1", () => console.log("Chat regression proxy: http://127.0.0.1:3021"));
