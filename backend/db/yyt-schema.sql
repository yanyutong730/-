-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-03
-- 腾讯视频三级项目 - 建表 SQL（按执行顺序）

-- 1. 分类表 yyt_category
CREATE TABLE IF NOT EXISTS yyt_category (
  category_id   INTEGER PRIMARY KEY AUTOINCREMENT,
  category_name TEXT NOT NULL UNIQUE,
  category_desc TEXT,
  create_time   TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);

-- 2. 用户表 yyt_user
CREATE TABLE IF NOT EXISTS yyt_user (
  user_id      INTEGER PRIMARY KEY AUTOINCREMENT,
  username     TEXT NOT NULL UNIQUE,
  password     TEXT NOT NULL,           -- scrypt$盐$哈希 加密存储（Node 内置 crypto）
  nickname     TEXT,
  avatar       TEXT DEFAULT '',
  phone        TEXT,
  email        TEXT,
  role         TEXT NOT NULL DEFAULT 'user',  -- user / admin
  create_time  TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);

-- 3. 视频表 yyt_video
CREATE TABLE IF NOT EXISTS yyt_video (
  video_id     INTEGER PRIMARY KEY AUTOINCREMENT,
  title        TEXT NOT NULL,
  category_id  INTEGER NOT NULL,
  cover        TEXT DEFAULT '',
  description  TEXT DEFAULT '',
  duration     TEXT DEFAULT '',
  area         TEXT DEFAULT '',
  year         INTEGER DEFAULT 2026,
  tags         TEXT DEFAULT '',
  hot          INTEGER DEFAULT 0,       -- 1=重磅热播
  views        INTEGER DEFAULT 0,
  create_time  TEXT NOT NULL DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (category_id) REFERENCES yyt_category(category_id)
);

-- 4. 评论表 yyt_comment
CREATE TABLE IF NOT EXISTS yyt_comment (
  comment_id   INTEGER PRIMARY KEY AUTOINCREMENT,
  video_id     INTEGER NOT NULL,
  user_id      INTEGER NOT NULL,
  content      TEXT NOT NULL,
  create_time  TEXT NOT NULL DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (video_id) REFERENCES yyt_video(video_id),
  FOREIGN KEY (user_id) REFERENCES yyt_user(user_id)
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_yyt_video_category ON yyt_video(category_id);
CREATE INDEX IF NOT EXISTS idx_yyt_comment_video ON yyt_comment(video_id);
