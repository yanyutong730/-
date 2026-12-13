// 姓名：闫雨桐  学号：24001010730
// 综艺素材导入工具：将 E:/高级网页设计/img/zongyi 的新综艺海报复制为英文文件名，
// 并生成追加到 yyt-seed.sql 的 INSERT 语句（追加到视频表末尾，不影响已有 ID 与评论引用）。
const fs = require('fs');
const path = require('path');

const SRC = 'E:/高级网页设计/img/zongyi';
const DST = path.join(__dirname, '../../frontend/images');

// 现有 11 部综艺（封面已有 cover-*.jpg，不重复导入）
const OLD = new Set(['一年一度喜剧大赛', '五哈', '你好星期六', '后会友期', '喜人奇妙夜',
  '喜剧之王', '密室大逃脱', '我们的宿舍', '王牌对王牌', '现在就出发', '花儿与少年']);

// 中文综艺名 -> 拼音英文名（精确映射）
const MAP = {
  '中餐厅': 'zhongcanting', '乘风2026': 'chengfeng2026', '偏爱之恋': 'pianaizhilian',
  '向往的生活': 'xiangwangdeshenghuo', '声生不息': 'shengshengbuxi', '奔跑吧': 'benpaoba',
  '女子推理社': 'nvzituilishi', '妈妈我要恋爱啦': 'mamawoyaolianaila', '开始推理吧': 'kaishituiliba',
  '心动的信号': 'xindongdexinhao', '怦然心动20岁': 'pengranxindong20sui', '我们的客栈': 'womendkezhan',
  '我家那闺女': 'wojianaguilv', '披荆斩棘': 'pijingzhanji', '爸爸当家': 'badangjia',
  '麻花特开心': 'mahuatexinkaixin'
};

// 按名称推断类型：返回 [tags, 简介]
function classify(name) {
  if (/推理|推理社/.test(name)) return ['推理,悬疑,综艺', '《' + name + '》烧脑推理，层层揭开真相的答案。'];
  if (/恋爱|心动| signal|信号|偏爱|怦然/.test(name)) return ['恋爱,情感,综艺', '《' + name + '》记录心动瞬间，见证浪漫情感的萌芽。'];
  if (/餐厅|客栈|生活|家|爸爸|妈妈/.test(name)) return ['生活,慢综艺,真人秀', '《' + name + '》慢节奏真实记录，品味生活的温度。'];
  if (/声|音乐|歌/.test(name)) return ['音乐,竞演,综艺', '《' + name + '》天籁歌声同台竞演，唱响动人旋律。'];
  if (/奔跑|披荆|乘风/.test(name)) return ['竞技,励志,综艺', '《' + name + '》挑战自我突破极限，热血竞技不停歇。'];
  if (/喜剧|麻花|开心/.test(name)) return ['喜剧,搞笑,综艺', '《' + name + '》欢乐集结，用笑声点亮每一刻。'];
  return ['综艺,真人秀,热播', '《' + name + '》精彩内容，欢乐陪伴每一刻。'];
}

const files = fs.readdirSync(SRC).filter(f => /\.(jpg|jpeg|png)$/i.test(f));
let copied = 0;
const imported = [];
for (const f of files) {
  const name = f.replace(/\.(jpg|jpeg|png)$/i, '');
  if (OLD.has(name)) continue;
  const en = MAP[name];
  if (!en) { console.error('缺少映射:', name); continue; }
  fs.copyFileSync(path.join(SRC, f), path.join(DST, 'zy-' + en + '.jpg'));
  imported.push(name);
  copied++;
}

const lines = [];
let views = 880000;
let i = 0;
for (const name of imported) {
  const en = MAP[name];
  const [tags, desc] = classify(name);
  const hot = i < 3 ? 1 : 0;           // 前 3 部设为热播
  const year = 2025 + (i % 2);         // 2025/2026
  const dur = ['100分钟', '95分钟', '90分钟', '110分钟'][i % 4];
  lines.push(`  ('${name}', 3, 'images/zy-${en}.jpg', '${desc}', '${dur}', '中国大陆', ${year}, '${tags}', ${hot}, ${views}),`);
  views -= 11000;
  i++;
}
if (lines.length) lines[lines.length - 1] = lines[lines.length - 1].replace(/,$/, '');

console.log('复制完成:', copied, '张');
console.log('---SQL_BEGIN---');
console.log(lines.join('\n'));
console.log('---SQL_END---');
