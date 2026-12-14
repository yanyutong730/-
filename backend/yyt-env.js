/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-14
 * 纯 Node 环境变量加载器：读取同目录 .env 到 process.env（零第三方依赖）
 * 仅用于服务端密钥配置，.env 已在 .gitignore 中不会提交
 */
const fs = require('node:fs');
const path = require('node:path');

function yytLoadEnv() {
  const file = path.join(__dirname, '.env');
  if (!fs.existsSync(file)) return;
  const text = fs.readFileSync(file, 'utf8');
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq < 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    // 去掉包裹的引号
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = val;
  }
}

module.exports = { yytLoadEnv };
