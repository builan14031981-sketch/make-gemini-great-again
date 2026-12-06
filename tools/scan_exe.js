const fs = require('fs');
const os = require('os');
const path = require('path');
const exePath = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'Programs', 'antigravity', 'resources', 'bin', 'language_server.exe');

console.log('Reading language_server.exe...');
const buffer = fs.readFileSync(exePath);
console.log('Size:', buffer.length, 'bytes');

function search(str) {
  const target = Buffer.from(str, 'utf8');
  let idx = 0;
  let matches = 0;
  while ((idx = buffer.indexOf(target, idx)) !== -1) {
    matches++;
    const start = Math.max(0, idx - 60);
    const end = Math.min(buffer.length, idx + target.length + 60);
    const slice = buffer.subarray(start, end).toString('latin1');
    console.log(`[MATCH: ${str}] offset=${idx}: ...${slice.replace(/[\x00-\x1f]/g, ' ')}...`);
    idx += target.length;
    if (matches >= 3) break;
  }
  console.log(`Total [${str}]: ${matches}`);
}

search('tok/s');
search('缓存命中');
search('cachedContentTokenCount');
search('cache hit');
search('Ask anything');
