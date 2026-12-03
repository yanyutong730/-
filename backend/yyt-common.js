/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-03
 * 公共模块：数据库连接、统一响应、token 鉴权（HMAC 签名，无需额外依赖）
 */
const { DatabaseSync } = require('node:sqlite');
const crypto = require('node:crypto');
const path = require('node:path');

// ============ 数据库 ============
const yytDb = new DatabaseSync(path.join(__dirname, 'db', 'yyt-video.db'));
yytDb.exec('PRAGMA foreign_keys = ON');

// ============ 统一响应 ============
function yytOk(res, data, message = 'ok') {
  res.json({ code: 0, message, data });
}
function yytFail(res, code, message, status = 200) {
  res.status(status).json({ code, message, data: null });
}

// ============ 密码加密（scrypt） ============
function yytHashPassword(plain) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(plain, salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}
function yytVerifyPassword(plain, stored) {
  const [alg, salt, hash] = stored.split('$');
  if (alg !== 'scrypt') return false;
  const computed = crypto.scryptSync(plain, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(computed, 'hex'), Buffer.from(hash, 'hex'));
}

// ============ Token（HMAC-SHA256） ============
const YYT_SECRET = 'yyt-video-project-2026-secret-key';
function yytSignToken(user) {
  const payload = Buffer.from(JSON.stringify({
    userId: user.user_id, username: user.username, role: user.role,
    exp: Date.now() + 7 * 24 * 3600 * 1000
  })).toString('base64url');
  const sig = crypto.createHmac('sha256', YYT_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}
function yytVerifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', YYT_SECRET).update(payload).digest('base64url');
  if (sig !== expected) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (data.exp < Date.now()) return null;
    return data;
  } catch { return null; }
}

// ============ 鉴权中间件 ============
function yytAuthRequired(req, res, next) {
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '') || req.query.token;
  const user = yytVerifyToken(token);
  if (!user) return yytFail(res, 401, '未登录或登录已过期');
  req.yytUser = user;
  next();
}
function yytAdminRequired(req, res, next) {
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '') || req.query.token;
  const user = yytVerifyToken(token);
  if (!user) return yytFail(res, 401, '未登录或登录已过期');
  if (user.role !== 'admin') return yytFail(res, 403, '无管理权限');
  req.yytUser = user;
  next();
}

module.exports = {
  yytDb, yytOk, yytFail, yytHashPassword, yytVerifyPassword,
  yytSignToken, yytVerifyToken, yytAuthRequired, yytAdminRequired
};
