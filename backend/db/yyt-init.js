/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-03
 * 数据库初始化脚本：执行建表 SQL 与测试数据 SQL，生成 yyt-video.db
 */
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');

const yytDbPath = path.join(__dirname, 'yyt-video.db');
const yytSchema = fs.readFileSync(path.join(__dirname, 'yyt-schema.sql'), 'utf8');
const yytSeed = fs.readFileSync(path.join(__dirname, 'yyt-seed.sql'), 'utf8');

// 删除旧库重建
if (fs.existsSync(yytDbPath)) fs.unlinkSync(yytDbPath);

const yytDb = new DatabaseSync(yytDbPath);
yytDb.exec(yytSchema);
yytDb.exec(yytSeed);

for (const table of ['yyt_category', 'yyt_user', 'yyt_video', 'yyt_comment']) {
  const row = yytDb.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get();
  console.log(`${table}: ${row.n} rows`);
}
yytDb.close();
console.log('数据库初始化完成：' + yytDbPath);
