/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-03
 * 后台接口路由：4 个实体 CRUD + 搜索分页 + 仪表盘统计（全部需 admin 鉴权）
 */
const express = require('express');
const { yytDb, yytOk, yytFail, yytAdminRequired, yytHashPassword } = require('../yyt-common');

const router = express.Router();
router.use(yytAdminRequired); // 统一管理接口鉴权：未登录 401，非 admin 403

// 通用分页列表助手
function yytPageList(req, res, table, fields, searchFields) {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const size = Math.min(50, Math.max(1, parseInt(req.query.size) || 10));
  const kw = (req.query.kw || '').trim();
  let where = '1=1';
  const args = [];
  if (kw && searchFields.length) {
    where = `(${searchFields.map(f => `${f} LIKE ?`).join(' OR ')})`;
    const like = `%${kw.replace(/[%_]/g, '\\$&')}%`;
    searchFields.forEach(() => args.push(like));
  }
  const total = yytDb.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${where}`).get(...args).n;
  const list = yytDb.prepare(`SELECT ${fields} FROM ${table} WHERE ${where} ORDER BY 1 DESC LIMIT ? OFFSET ?`)
    .all(...args, size, (page - 1) * size);
  yytOk(res, { list, total, page, size });
}

// ============ 视频管理 ============
router.get('/video/list', (req, res) => yytPageList(req, res, 'yyt_video', '*', ['title', 'tags']));
router.get('/video/detail', (req, res) => {
  const row = yytDb.prepare('SELECT * FROM yyt_video WHERE video_id = ?').get(parseInt(req.query.id));
  row ? yytOk(res, row) : yytFail(res, 404, '视频不存在');
});
router.post('/video/add', (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.category_id) return yytFail(res, 400, '标题和分类必填');
  const info = yytDb.prepare(
    `INSERT INTO yyt_video (title, category_id, cover, description, duration, area, year, tags, hot, views)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(b.title, b.category_id, b.cover || '', b.description || '', b.duration || '', b.area || '',
    b.year || 2026, b.tags || '', b.hot ? 1 : 0, b.views || 0);
  yytOk(res, { videoId: Number(info.lastInsertRowid) }, '新增成功');
});
router.put('/video/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const b = req.body || {};
  if (!b.title || !b.category_id) return yytFail(res, 400, '标题和分类必填');
  const info = yytDb.prepare(
    `UPDATE yyt_video SET title=?, category_id=?, cover=?, description=?, duration=?, area=?, year=?, tags=?, hot=?, views=? WHERE video_id=?`
  ).run(b.title, b.category_id, b.cover || '', b.description || '', b.duration || '', b.area || '',
    b.year || 2026, b.tags || '', b.hot ? 1 : 0, b.views || 0, id);
  info.changes ? yytOk(res, null, '修改成功') : yytFail(res, 404, '视频不存在');
});
router.delete('/video/:id', (req, res) => {
  const videoId = parseInt(req.params.id);
  yytDb.prepare('DELETE FROM yyt_comment WHERE video_id = ?').run(videoId);
  const info = yytDb.prepare('DELETE FROM yyt_video WHERE video_id = ?').run(videoId);
  info.changes ? yytOk(res, null, '删除成功') : yytFail(res, 404, '视频不存在');
});

// ============ 分类管理 ============
router.get('/category/list', (req, res) => yytPageList(req, res, 'yyt_category', '*', ['category_name']));
router.get('/category/detail', (req, res) => {
  const row = yytDb.prepare('SELECT * FROM yyt_category WHERE category_id = ?').get(parseInt(req.query.id));
  row ? yytOk(res, row) : yytFail(res, 404, '分类不存在');
});
router.post('/category/add', (req, res) => {
  const { category_name, category_desc } = req.body || {};
  if (!category_name) return yytFail(res, 400, '分类名称必填');
  try {
    const info = yytDb.prepare('INSERT INTO yyt_category (category_name, category_desc) VALUES (?, ?)')
      .run(category_name, category_desc || '');
    yytOk(res, { categoryId: Number(info.lastInsertRowid) }, '新增成功');
  } catch (e) { yytFail(res, 409, '分类名称已存在'); }
});
router.put('/category/:id', (req, res) => {
  const { category_name, category_desc } = req.body || {};
  if (!category_name) return yytFail(res, 400, '分类名称必填');
  const info = yytDb.prepare('UPDATE yyt_category SET category_name=?, category_desc=? WHERE category_id=?')
    .run(category_name, category_desc || '', parseInt(req.params.id));
  info.changes ? yytOk(res, null, '修改成功') : yytFail(res, 404, '分类不存在');
});
router.delete('/category/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (yytDb.prepare('SELECT COUNT(*) AS n FROM yyt_video WHERE category_id = ?').get(id).n) {
    return yytFail(res, 409, '该分类下存在视频，不能删除');
  }
  const info = yytDb.prepare('DELETE FROM yyt_category WHERE category_id = ?').run(id);
  info.changes ? yytOk(res, null, '删除成功') : yytFail(res, 404, '分类不存在');
});

// ============ 用户管理 ============
router.get('/user/detail', (req, res) => {
  const row = yytDb.prepare('SELECT user_id, username, nickname, phone, email, role FROM yyt_user WHERE user_id = ?').get(parseInt(req.query.id));
  row ? yytOk(res, row) : yytFail(res, 404, '用户不存在');
});
router.get('/user/list', (req, res) =>
  yytPageList(req, res, 'yyt_user', 'user_id, username, nickname, avatar, phone, email, role, create_time', ['username', 'nickname', 'phone', 'email']));
router.post('/user/add', (req, res) => {
  const { username, password, nickname, phone, email, role } = req.body || {};
  if (!username || !password) return yytFail(res, 400, '用户名和密码必填');
  if (yytDb.prepare('SELECT user_id FROM yyt_user WHERE username = ?').get(username)) return yytFail(res, 409, '用户名已存在');
  const info = yytDb.prepare(
    'INSERT INTO yyt_user (username, password, nickname, phone, email, role) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(username, yytHashPassword(String(password)), nickname || username, phone || '', email || '', role || 'user');
  yytOk(res, { userId: Number(info.lastInsertRowid) }, '新增成功');
});
router.put('/user/:id', (req, res) => {
  const b = req.body || {};
  const id = parseInt(req.params.id);
  const old = yytDb.prepare('SELECT * FROM yyt_user WHERE user_id = ?').get(id);
  if (!old) return yytFail(res, 404, '用户不存在');
  const password = b.password ? yytHashPassword(String(b.password)) : old.password;
  yytDb.prepare('UPDATE yyt_user SET nickname=?, phone=?, email=?, role=?, password=? WHERE user_id=?')
    .run(b.nickname ?? old.nickname, b.phone ?? old.phone, b.email ?? old.email, b.role ?? old.role, password, id);
  yytOk(res, null, '修改成功');
});
router.delete('/user/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (id === req.yytUser.userId) return yytFail(res, 400, '不能删除当前登录账号');
  yytDb.prepare('DELETE FROM yyt_comment WHERE user_id = ?').run(id);
  const info = yytDb.prepare('DELETE FROM yyt_user WHERE user_id = ?').run(id);
  info.changes ? yytOk(res, null, '删除成功') : yytFail(res, 404, '用户不存在');
});

// ============ 评论管理 ============
router.get('/comment/detail', (req, res) => {
  const row = yytDb.prepare('SELECT * FROM yyt_comment WHERE comment_id = ?').get(parseInt(req.query.id));
  row ? yytOk(res, row) : yytFail(res, 404, '评论不存在');
});
router.get('/comment/list', (req, res) =>
  yytPageList(req, res, 'yyt_comment', 'comment_id, video_id, user_id, content, create_time', ['content']));
router.post('/comment/add', (req, res) => {
  const { video_id, user_id, content } = req.body || {};
  if (!video_id || !user_id || !content) return yytFail(res, 400, '参数不完整');
  const info = yytDb.prepare('INSERT INTO yyt_comment (video_id, user_id, content) VALUES (?, ?, ?)')
    .run(video_id, user_id, content);
  yytOk(res, { commentId: Number(info.lastInsertRowid) }, '新增成功');
});
router.put('/comment/:id', (req, res) => {
  const info = yytDb.prepare('UPDATE yyt_comment SET content=?, video_id=?, user_id=? WHERE comment_id=?')
    .run(req.body.content, req.body.video_id, req.body.user_id, parseInt(req.params.id));
  info.changes ? yytOk(res, null, '修改成功') : yytFail(res, 404, '评论不存在');
});
router.delete('/comment/:id', (req, res) => {
  const info = yytDb.prepare('DELETE FROM yyt_comment WHERE comment_id = ?').run(parseInt(req.params.id));
  info.changes ? yytOk(res, null, '删除成功') : yytFail(res, 404, '评论不存在');
});

// ============ 仪表盘统计（图表真实数据） ============
router.get('/stat/overview', (req, res) => {
  const videosByCategory = yytDb.prepare(
    `SELECT c.category_name AS name, COUNT(v.video_id) AS value FROM yyt_category c
     LEFT JOIN yyt_video v ON c.category_id = v.category_id GROUP BY c.category_id ORDER BY c.category_id`
  ).all();
  const recent7 = yytDb.prepare(
    `SELECT date(create_time) AS day, COUNT(*) AS value FROM yyt_video
     WHERE date(create_time) >= date('now','-6 days') GROUP BY date(create_time) ORDER BY day`
  ).all();
  const total = {
    videos: yytDb.prepare('SELECT COUNT(*) AS n FROM yyt_video').get().n,
    users: yytDb.prepare('SELECT COUNT(*) AS n FROM yyt_user').get().n,
    comments: yytDb.prepare('SELECT COUNT(*) AS n FROM yyt_comment').get().n,
    categories: yytDb.prepare('SELECT COUNT(*) AS n FROM yyt_category').get().n
  };
  yytOk(res, { total, videosByCategory, recent7 });
});

module.exports = router;
