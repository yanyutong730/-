/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-14
 * 图形验证码：SVG 本地生成（零第三方依赖）、内存存储、5 分钟过期、一次性使用
 */
const express = require('express');
const crypto = require('node:crypto');
const { yytOk } = require('../yyt-common');

const router = express.Router();

const YYT_CAPTCHA_TTL = 5 * 60 * 1000; // 5 分钟
const yytStore = new Map();             // captchaId -> { code, expireAt }
const YYT_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 去掉 0/O/1/I 等易混淆字符
const YYT_COLORS = ['#c0392b', '#2980b9', '#27ae60', '#d35400', '#8e44ad', '#16a085'];

function yytCleanExpired() {
  const now = Date.now();
  for (const [id, item] of yytStore) {
    if (item.expireAt < now) yytStore.delete(id);
  }
}

function yytRandomCode(len = 4) {
  let code = '';
  for (let i = 0; i < len; i++) code += YYT_CHARS[crypto.randomInt(YYT_CHARS.length)];
  return code;
}

function yytBuildSvg(code) {
  const w = 120, h = 40;
  const rand = n => crypto.randomInt(n);
  const pick = arr => arr[rand(arr.length)];
  const parts = [`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`];
  parts.push(`<rect width="${w}" height="${h}" fill="#f2f5fc"/>`);
  // 干扰线
  for (let i = 0; i < 5; i++) {
    parts.push(`<line x1="${rand(w)}" y1="${rand(h)}" x2="${rand(w)}" y2="${rand(h)}" stroke="${pick(YYT_COLORS)}" stroke-width="1" opacity="0.45"/>`);
  }
  // 字符：随机颜色 / 大小 / 倾斜
  const step = (w - 16) / code.length;
  for (let i = 0; i < code.length; i++) {
    const x = 8 + i * step + rand(6);
    const y = 28 + rand(5);
    const angle = rand(31) - 15;
    const size = 21 + rand(6);
    parts.push(`<text x="${x}" y="${y}" font-size="${size}" font-family="Arial,sans-serif" font-weight="bold" fill="${pick(YYT_COLORS)}" transform="rotate(${angle} ${x} ${y})">${code[i]}</text>`);
  }
  // 噪点
  for (let i = 0; i < 16; i++) {
    parts.push(`<circle cx="${rand(w)}" cy="${rand(h)}" r="1" fill="#95a5a6" opacity="0.6"/>`);
  }
  parts.push('</svg>');
  return parts.join('');
}

// GET /api/captcha - 生成图形验证码，返回 captchaId 与 SVG DataURL
router.get('/captcha', (req, res) => {
  yytCleanExpired();
  const code = yytRandomCode(4);
  const captchaId = crypto.randomBytes(16).toString('hex');
  yytStore.set(captchaId, { code, expireAt: Date.now() + YYT_CAPTCHA_TTL });
  const svg = yytBuildSvg(code);
  const image = 'data:image/svg+xml;base64,' + Buffer.from(svg, 'utf8').toString('base64');
  yytOk(res, { captchaId, image, ttl: YYT_CAPTCHA_TTL });
});

// 校验验证码（一次性消费，无论对错都删除，防暴力破解）
function yytVerifyCaptcha(captchaId, input) {
  if (!captchaId || !input) return false;
  const key = String(captchaId);
  const item = yytStore.get(key);
  yytStore.delete(key);
  return !!item && item.expireAt >= Date.now() && String(input).trim().toUpperCase() === item.code;
}

module.exports = router;
module.exports.yytVerifyCaptcha = yytVerifyCaptcha;
