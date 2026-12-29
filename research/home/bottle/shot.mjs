// Dev tool: CDP screenshots of the home hero. usage: node shot.mjs <url> <outprefix> [reduced]
import { spawn } from "child_process";
import fs from "fs";
const url = process.argv[2], pre = process.argv[3], reducedArg = process.argv[4] === "reduced";
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const dir = fs.mkdtempSync((process.env.TEMP || "/tmp") + "/hmshot-");
const port = 9333;
const p = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs;
for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch {} await sleep(250); }
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;
const sizes = [[1440, 900], [1024, 768], [390, 844]];
await send("Page.enable");
if (reducedArg) await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
for (const [w, h] of sizes) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 });
  await send("Page.navigate", { url });
  await sleep(3800);
  await ev("document.querySelectorAll('img').forEach(i=>i.loading='eager')");
  const info = await ev("JSON.stringify({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth})");
  console.log(w, info);
  const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: w, height: Math.min(h * 1.0, 1000), scale: 1 } });
  fs.writeFileSync(`${pre}-${w}.png`, Buffer.from(shot.result.data, "base64"));
  if (process.argv[5] === "pop") {
    await ev("document.querySelector('.hmpop').click()");
    await sleep(500);
    const t = await ev("JSON.stringify({say:document.querySelector('#hm-say').textContent,salud:document.querySelector('.hmsalud').className})");
    console.log("pop", t);
    const s2 = await send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(`${pre}-${w}-pop.png`, Buffer.from(s2.result.data, "base64"));
  }
}
ws.close(); p.kill();
