const fs = require('fs');
const path = require('path');

(async () => {
  try {
    const portFile = path.join(process.env.APPDATA, 'Antigravity', 'DevToolsActivePort');
    const port = parseInt(fs.readFileSync(portFile, 'utf8').trim().split(/\r?\n/)[0].trim(), 10);
    const res = await fetch(`http://127.0.0.1:${port}/json`);
    const pages = await res.json();
    const page = pages.find(p => p.type === 'page' && p.url && (/^https?:\/\/127\.0\.0\.1:\d+\//.test(p.url) || p.url.includes('antigravity')));
    if (!page) throw new Error('No Antigravity page target found in CDP /json');

    const ws = new WebSocket(page.webSocketDebuggerUrl);
    const contexts = [];

    const patchPath = path.join(__dirname, '..', 'live_patch.js');
    const patchCode = fs.readFileSync(patchPath, 'utf8');

    const runnerExpr = '(function () {\n' +
      '  try {\n' +
      '    try { document.dispatchEvent(new CustomEvent("mgga:appearance-dispose", { detail: { from: "live_inject" } })); } catch (e0) {}\n' +
      '    if (window.__MGGA_SPLIT_INTERVAL) { clearInterval(window.__MGGA_SPLIT_INTERVAL); delete window.__MGGA_SPLIT_INTERVAL; }\n' +
      '    delete window.__MGGA_SPLIT_GUARD_V2;\n' +
    '    delete window.__MGGA_SPLIT_GUARD_V3;\n' +
    '    delete window.__MGGA_MAIN_SPLIT_GUARD_ACTIVE;\n' +
    '    const oldB4 = document.getElementById("mgga-split-guard-main-bridge-v4");\n' +
    '    if (oldB4) oldB4.remove();\n' +
      '    const oldS = document.getElementById("mgga-split-badge-style");\n' +
      '    if (oldS) oldS.remove();\n' +
      '    (function() {\n' +
      patchCode + '\n' +
      '    })();\n' +
      '    const s = document.getElementById("mgga-split-badge-style");\n' +
      '    return JSON.stringify({\n' +
      '      styleMounted: !!s,\n' +
      '      hasSection8: s ? s.textContent.includes("/* 8.") : false\n' +
      '    });\n' +
      '  } catch (e) {\n' +
      '    return "ERR:" + e.message + " stack: " + e.stack;\n' +
      '  }\n' +
      '})();';

    ws.onopen = () => {
      ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
      setTimeout(() => {
        const isolated = contexts.filter(c => c.name === 'Electron Isolated Context' && /^https?:\/\/127\.0\.0\.1:\d+/.test(c.origin || ''));
        isolated.forEach((c, idx) => {
          ws.send(JSON.stringify({
            id: 100 + idx,
            method: 'Runtime.evaluate',
            params: {
              contextId: c.id,
              expression: `(function(){
                if (window.__MGGA_MULTI_BAR_INTERVAL) { clearInterval(window.__MGGA_MULTI_BAR_INTERVAL); delete window.__MGGA_MULTI_BAR_INTERVAL; }
                if (window.__MGGA_SPLIT_INTERVAL) { clearInterval(window.__MGGA_SPLIT_INTERVAL); delete window.__MGGA_SPLIT_INTERVAL; }
                if (window.__MGGA_PULSE_OBSERVER) { try { window.__MGGA_PULSE_OBSERVER.disconnect(); } catch(e){} delete window.__MGGA_PULSE_OBSERVER; }
                if (window.__MGGA_MENU_OBSERVER) { try { window.__MGGA_MENU_OBSERVER.disconnect(); } catch(e){} delete window.__MGGA_MENU_OBSERVER; }
              })()`
            }
          }));
        });
        const main = contexts.find(c => c.name === '' && /^https?:\/\/127\.0\.0\.1:\d+/.test(c.origin || ''));
        const targetCtxIds = [main ? main.id : 1];
        targetCtxIds.forEach((cid, idx) => {
          ws.send(JSON.stringify({
            id: 10 + idx,
            method: 'Runtime.evaluate',
            params: {
              contextId: cid,
              expression: runnerExpr
            }
          }));
        });
      }, 500);
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method === 'Runtime.executionContextCreated') {
        contexts.push(msg.params.context);
      } else if (msg.id >= 10 && msg.id < 100) {
        console.log(`[Context msg#${msg.id}] FULL RESULT:`, JSON.stringify(msg, null, 2));
        ws.close();
      }
    };
  } catch (e) {
    console.error('Error:', e);
  }
})();
