/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-03
 * 前台接口路由：分类、视频列表/详情/搜索、评论、登录、注册、个人中心
 */
const express = require('express');
const {
  yytDb, yytOk, yytFail, yytHashPassword, yytVerifyPassword,
  yytSignToken, yytAuthRequired
} = require('../yyt-common');
const { yytVerifyCaptcha } = require('./yyt-captcha');

const router = express.Router();

// GET /api/categories - 分类列表
router.get('/categories', (req, res) => {
  const list = yytDb.prepare('SELECT category_id, category_name, category_desc FROM yyt_category ORDER BY category_id').all();
  yytOk(res, list);
});

// GET /api/videos/list?page=1&size=12&categoryId=&hot= - 视频分页列表
router.get('/videos/list', (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const size = Math.min(50, Math.max(1, parseInt(req.query.size) || 12));
  const categoryId = parseInt(req.query.categoryId) || 0;
  const hasHot = req.query.hot === '1';
  // COUNT 查询无 JOIN，列名不加前缀；列表查询有 JOIN，列名必须加 v. 前缀避免歧义
  const whereCount = `${categoryId ? ` AND category_id = ${categoryId}` : ''}${hasHot ? ' AND hot = 1' : ''}`;
  const whereList = `${categoryId ? ` AND v.category_id = ${categoryId}` : ''}${hasHot ? ' AND v.hot = 1' : ''}`;
  const total = yytDb.prepare(`SELECT COUNT(*) AS n FROM yyt_video WHERE 1=1${whereCount}`).get().n;
  const list = yytDb.prepare(
    `SELECT v.*, c.category_name FROM yyt_video v LEFT JOIN yyt_category c ON v.category_id = c.category_id
     WHERE 1=1${whereList} ORDER BY v.video_id DESC LIMIT ? OFFSET ?`
  ).all(size, (page - 1) * size);
  yytOk(res, { list, total, page, size });
});

// GET /api/videos/banners - 首页轮播（用户指定的7张横版轮播图，双轨排第一）
router.get('/videos/banners', (req, res) => {
  // 轮播图为轮播专属素材，不写入视频表、不出现在任何卡片/分类页/详情页。
  // 有同名视频的关联其分类与跳转 ID；无对应视频的用占位数据（video_id=0）。
  const bannerList = [
    { title: '双轨', cover: 'images/banner-shuanggui.jpg' },
    { title: '你好星期六', cover: 'images/banner-nihao6.jpg' },
    { title: '海绵宝宝', cover: 'images/banner-haimianbaobao.jpg' },
    { title: '疯狂动物城', cover: 'images/banner-fengkuang.jpg' },
    { title: '这是我的西游', cover: 'images/banner-xiyou.jpg' },
    { title: '逐玉', cover: 'images/banner-zhuyu.jpg' },
    { title: '青春环游记', cover: 'images/banner-qingchun.jpg' }
  ];
  const rows = bannerList.map((b, i) => {
    const v = yytDb.prepare(
      `SELECT v.video_id, v.title, v.description, c.category_name FROM yyt_video v
       LEFT JOIN yyt_category c ON v.category_id = c.category_id
       WHERE v.title = ? LIMIT 1`
    ).get(b.title);
    return v
      ? { video_id: v.video_id, title: v.title, description: v.description, category_name: v.category_name, cover: b.cover }
      : { video_id: 0, title: b.title, description: '精彩内容，敬请期待。', category_name: '精选推荐', cover: b.cover };
  });
  yytOk(res, rows);
});

// GET /api/videos/detail?id=3 - 视频详情
router.get('/videos/detail', (req, res) => {
  const id = parseInt(req.query.id);
  if (!id) return yytFail(res, 400, '缺少 id 参数');
  const video = yytDb.prepare(
    `SELECT v.*, c.category_name FROM yyt_video v LEFT JOIN yyt_category c ON v.category_id = c.category_id WHERE v.video_id = ?`
  ).get(id);
  if (!video) return yytFail(res, 404, '视频不存在');
  yytDb.prepare('UPDATE yyt_video SET views = views + 1 WHERE video_id = ?').run(id);
  const related = yytDb.prepare(
    `SELECT video_id, title, cover, duration FROM yyt_video WHERE category_id = ? AND video_id != ? ORDER BY views DESC LIMIT 4`
  ).all(video.category_id, id);
  yytOk(res, { ...video, related });
});

// GET /api/videos/search?kw=xxx&page=1&size=12 - 搜索（精准匹配 + 相关度排序）
router.get('/videos/search', (req, res) => {
  const kw = (req.query.kw || '').trim();
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const size = Math.min(50, Math.max(1, parseInt(req.query.size) || 12));
  if (!kw) return yytOk(res, { list: [], total: 0, page, size });

  // 只在标题/标签/分类名中匹配，不再匹配简介/地区——避免"搜喜跳出疯狂动物城"这类误召回
  // 词元按空白/逗号/顿号/斜杠拆分；多个词元为 AND（都命中），单个词元直接匹配
  const terms = kw.split(/[\s,，、/]+/).map(s => s.trim()).filter(Boolean);
  const fields = ['v.title', 'v.tags', 'c.category_name'];
  const escLike = s => s.replace(/[\\%_]/g, '\\$&');

  // 召回：每个词元都必须在任一字段命中（词元间 AND）
  const termConds = terms.map(() =>
    '(' + fields.map(f => `${f} LIKE ? ESCAPE '\\'`).join(' OR ') + ')'
  );
  const where = termConds.join(' AND ');
  const whereParams = [];
  terms.forEach(t => {
    const like = `%${escLike(t)}%`;
    fields.forEach(() => whereParams.push(like));
  });

  // 相关度：标题完全相等 > 标题命中 > 标签 > 分类名，再按播放量兜底
  const scoreExpr = terms.map(() =>
    '(CASE WHEN v.title = ? THEN 8 ELSE 0 END' +
    " + CASE WHEN v.title LIKE ? ESCAPE '\\' THEN 4 ELSE 0 END" +
    " + CASE WHEN v.tags LIKE ? ESCAPE '\\' THEN 3 ELSE 0 END" +
    " + CASE WHEN c.category_name LIKE ? ESCAPE '\\' THEN 2 ELSE 0 END)"
  ).join(' + ');
  const scoreParams = [];
  terms.forEach(t => {
    const like = `%${escLike(t)}%`;
    scoreParams.push(escLike(t), like, like, like);
  });

  const baseFrom = `FROM yyt_video v LEFT JOIN yyt_category c ON v.category_id = c.category_id WHERE ${where}`;
  const total = yytDb.prepare(`SELECT COUNT(*) AS n ${baseFrom}`).get(...whereParams).n;
  const list = yytDb.prepare(
    `SELECT v.*, c.category_name, (${scoreExpr}) AS relevance ${baseFrom}
     ORDER BY relevance DESC, v.views DESC LIMIT ? OFFSET ?`
  ).all(...scoreParams, ...whereParams, size, (page - 1) * size);
  yytOk(res, { list, total, page, size, kw });
});

// GET /api/comments/list?videoId=3 - 评论列表
router.get('/comments/list', (req, res) => {
  const videoId = parseInt(req.query.videoId);
  if (!videoId) return yytFail(res, 400, '缺少 videoId 参数');
  const list = yytDb.prepare(
    `SELECT c.comment_id, c.content, c.create_time, u.nickname, u.avatar
     FROM yyt_comment c LEFT JOIN yyt_user u ON c.user_id = u.user_id
     WHERE c.video_id = ? ORDER BY c.comment_id DESC`
  ).all(videoId);
  yytOk(res, list);
});

// POST /api/comments/add - 发表评论（需登录）
router.post('/comments/add', yytAuthRequired, (req, res) => {
  const { videoId, content } = req.body || {};
  if (!videoId || !content || !String(content).trim()) return yytFail(res, 400, '参数不完整');
  yytDb.prepare('INSERT INTO yyt_comment (video_id, user_id, content) VALUES (?, ?, ?)')
    .run(videoId, req.yytUser.userId, String(content).trim());
  yytOk(res, null, '评论发表成功');
});

// POST /api/user/register - 注册
router.post('/user/register', (req, res) => {
  const { username, password, nickname, phone, email, captchaId, captcha } = req.body || {};
  if (captchaId || captcha) {
    if (!yytVerifyCaptcha(captchaId, captcha)) return yytFail(res, 400, '验证码错误或已过期');
  }
  if (!username || !password) return yytFail(res, 400, '用户名和密码不能为空');
  if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) return yytFail(res, 400, '用户名需为3-20位字母数字下划线');
  if (String(password).length < 6) return yytFail(res, 400, '密码长度不能少于6位');
  if (phone && !/^1[3-9]\d{9}$/.test(phone)) return yytFail(res, 400, '手机号格式不正确');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return yytFail(res, 400, '邮箱格式不正确');
  if (yytDb.prepare('SELECT user_id FROM yyt_user WHERE username = ?').get(username)) {
    return yytFail(res, 409, '用户名已存在');
  }
  const hashed = yytHashPassword(String(password));
  const info = yytDb.prepare(
    'INSERT INTO yyt_user (username, password, nickname, phone, email, role) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(username, hashed, nickname || username, phone || '', email || '', 'user');
  yytOk(res, { userId: Number(info.lastInsertRowid), username }, '注册成功');
});

// POST /api/user/login - 登录
router.post('/user/login', (req, res) => {
  const { username, password, captchaId, captcha } = req.body || {};
  if (captchaId || captcha) {
    if (!yytVerifyCaptcha(captchaId, captcha)) return yytFail(res, 400, '验证码错误或已过期');
  }
  if (!username || !password) return yytFail(res, 400, '用户名和密码不能为空');
  const user = yytDb.prepare('SELECT * FROM yyt_user WHERE username = ?').get(username);
  if (!user || !yytVerifyPassword(String(password), user.password)) {
    return yytFail(res, 401, '用户名或密码错误');
  }
  const token = yytSignToken(user);
  yytOk(res, {
    token,
    user: { userId: user.user_id, username: user.username, nickname: user.nickname, role: user.role, avatar: user.avatar }
  }, '登录成功');
});

// GET /api/user/profile - 当前用户信息（需登录）
router.get('/user/profile', yytAuthRequired, (req, res) => {
  const user = yytDb.prepare(
    'SELECT user_id, username, nickname, avatar, phone, email, role, create_time FROM yyt_user WHERE user_id = ?'
  ).get(req.yytUser.userId);
  if (!user) return yytFail(res, 404, '用户不存在');
  yytOk(res, user);
});

module.exports = router;
