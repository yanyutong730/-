/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-03
 * 后端服务入口：Express + node:sqlite，提供 RESTful API
 */
const express = require('express');
const path = require('node:path');
const { yytLoadEnv } = require('./yyt-env');
yytLoadEnv(); // 必须在引入路由前加载，路由初始化时会读取密钥环境变量
const { yytFail } = require('./yyt-common');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// 静态资源：前端页面 + 本地图片/字体
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// API 路由
app.use('/api', require('./routes/yyt-captcha'));// 验证码 1个
app.use('/api', require('./routes/yyt-public'));// 前台 11个
app.use('/api/admin', require('./routes/yyt-admin')); // 后台 21个
app.use('/api/ai', require('./routes/yyt-ai'));// AI 3个

// 统一 404
app.use((req, res) => yytFail(res, 404, '接口不存在', 404));

app.listen(PORT, () => {
  console.log(`腾讯视频后端服务已启动：http://localhost:${PORT}`);
});
