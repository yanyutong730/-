/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-13
 * 数据库导出脚本：把 yyt-video.db 的建表语句与全部数据导出为完整 SQL 交付文件
 */
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');

const yytDbPath = path.join(__dirname, 'yyt-video.db');
const yytOutPath = path.resolve(__dirname, '../../24001010730-闫雨桐.sql');
const yytDb = new DatabaseSync(yytDbPath);

const esc = (v) => {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return String(v);
  return "'" + String(v).replace(/'/g, "''") + "'";
};

const lines = [
  '-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-13',
  '-- 腾讯视频三级项目 SQLite 数据库完整导出（含建表与测试数据）',
  '',
  'BEGIN TRANSACTION;',
  ''
];

// 建表与索引语句
const schema = yytDb.prepare("SELECT sql FROM sqlite_master WHERE sql IS NOT NULL AND type IN ('table','index') ORDER BY CASE type WHEN 'table' THEN 0 ELSE 1 END, name").all();
for (const row of schema) lines.push(row.sql + ';', '');

// 各表数据
for (const table of ['yyt_category', 'yyt_user', 'yyt_video', 'yyt_comment']) {
  const cols = yytDb.prepare(`PRAGMA table_info(${table})`).all().map(c => c.name);
  const rows = yytDb.prepare(`SELECT ${cols.join(', ')} FROM ${table}`).all();
  lines.push(`-- ${table} 数据（${rows.length} 行）`);
  for (const r of rows) {
    lines.push(`INSERT INTO ${table} (${cols.join(', ')}) VALUES (${cols.map(c => esc(r[c])).join(', ')});`);
  }
  lines.push('');
}

lines.push('COMMIT;', '');
fs.writeFileSync(yytOutPath, lines.join('\n'), 'utf8');
yytDb.close();
console.log('SQL 导出完成：' + yytOutPath);
