// 姓名：闫雨桐  学号：24001010730
// 电视剧素材导入工具：将 E:/高级网页设计/img/dianshiju 的新剧海报复制为英文文件名，
// 并生成追加到 yyt-seed.sql 的 INSERT 语句（追加到视频表末尾，不影响已有 ID 与评论引用）。
const fs = require('fs');
const path = require('path');

const SRC = 'E:/高级网页设计/img/dianshiju';
const DST = path.join(__dirname, '../../frontend/images');

// 现有 7 部旧剧（封面已有 cover-*.jpg，不重复导入）
const OLD = new Set(['醉梦', '百花杀', '古月风华录', '尚公主', '美人余', '花开锦绣', '这一秒过火']);

// 中文剧名 -> 拼音英文名（精确映射，按中文全名匹配，避免排序错位）
const MAP = {
  '一笑随歌': 'yixiaosuige', '九重紫': 'jiuchongzi', '云之羽': 'yunzhiyu', '云初令': 'yunchuling',
  '今天是太阳雨': 'jintianshitiyangyu', '以家人之名': 'yijiarenzhiming', '你微笑时很美': 'niweixiaoshihenmei',
  '你是我的荣耀': 'nishiwoderongyao', '值得爱': 'zhideai', '偷偷藏不住': 'toutoucangbuzhu',
  '入青云': 'ruqingyun', '六姊妹': 'liuzimei', '十万狂花入梦来': 'shiwankuanghuarumenglai',
  '卿卿日常': 'qingqingrichang', '双轨': 'shuanggui', '周生如故': 'zhoushengrugu',
  '嘉南传': 'jiananzhuan', '嘘，国王在冬眠': 'xuguowangzaidongmian', '因为遇见你': 'yinweiyujianni',
  '国色芳华': 'guosefanghua', '嫁金钗': 'jiajinchai', '子夜归': 'ziyegui', '宁安如梦': 'ninganrumeng',
  '小巷人家': 'xiaoxiangrenjia', '少年派': 'shaonianpai', '当我飞奔向你': 'dangwofeibenxiangni',
  '很想很想你': 'henxianghenxiangni', '成何体统': 'chenghetitong', '折腰': 'zheyao',
  '早春晴朗': 'zaochunqinglang', '月鳞绮纪': 'yuelinqiji', '永夜星河': 'yongyexinghe',
  '江湖夜雨十年灯': 'jianghuyeyushiniandeng', '滤镜': 'lvjing', '灿如繁星': 'canrufanxing',
  '点燃我，温暖你': 'dianranwowennuanni', '炽夏': 'chixia', '玫瑰的故事': 'meiguidegushi',
  '琉璃': 'liuli', '甄嬛传': 'zhenhuanzhuan', '白日提灯': 'bairitideng', '白月梵星': 'baiyuefanxing',
  '神隐': 'shenyin', '耀眼': 'yaoyan', '苍兰诀': 'canglanjue', '藏海传': 'canghaizhuan',
  '蜀锦人家': 'shujinrenjia', '许我耀眼': 'xuwoyaoyan', '逍遥': 'xiaoyao', '逐玉': 'zhuyu',
  '野狗骨头': 'yegougutou', '长月烬明': 'changyuejinming', '陷入我们的热恋': 'xianruwomenderelian',
  '难哄': 'nanhong', '雀骨': 'queu', '青丘狐传说': 'qingqiuhuchuanshuo', '韶华若锦': 'shaohuaruojin',
  '骄阳似我': 'jiaoyangsiwo'
};

// 根据剧名推断类型：返回 [tags, 简介模板]
function classify(name) {
  if (/紫|华|锦|国色|金钗|传|风华|公主|嬛|甄|昭|贵|妃|朝|谋/.test(name))
    return ['古装,权谋,爱情', '《' + name + '》讲述宫廷权谋与儿女情长的古装传奇。'];
  if (/仙|神|魔|妖|星|月|夜|云|玉|灵|狐|穹|苍|玄/.test(name))
    return ['古装,奇幻,仙侠', '《' + name + '》开启一段奇幻瑰丽的仙侠冒险之旅。'];
  if (/你|爱|恋|甜|藏不住|飞奔|荣耀|微笑|热恋|哄|爱|耀/.test(name))
    return ['爱情,都市,青春', '《' + name + '》谱写一段细腻动人的都市爱情故事。'];
  if (/家|人|姊妹|巷|少年|日常|雨|晴|夏|光/.test(name))
    return ['家庭,温情,都市', '《' + name + '》描绘平凡生活中的温情与成长。'];
  return ['电视剧,剧情,热播', '《' + name + '》情节跌宕起伏，精彩不断。'];
}

// 复制图片（仅新剧）
const files = fs.readdirSync(SRC).filter(f => /\.(jpg|jpeg|png)$/i.test(f));
let copied = 0;
const imported = [];
for (const f of files) {
  const name = f.replace(/\.(jpg|jpeg|png)$/i, '');
  if (OLD.has(name)) continue;
  const en = MAP[name];
  if (!en) { console.error('缺少映射:', name); continue; }
  fs.copyFileSync(path.join(SRC, f), path.join(DST, 'tv-' + en + '.jpg'));
  imported.push(name);
  copied++;
}

// 生成 SQL（追加到视频表末尾）
const lines = [];
let views = 960000;
let i = 0;
for (const name of imported) {
  const en = MAP[name];
  const [tags, desc] = classify(name);
  const hot = i < 6 ? 1 : 0;           // 前 6 部设为热播
  const year = 2024 + (i % 3);         // 2024/2025/2026
  const dur = ['42分钟', '45分钟', '40分钟', '48分钟'][i % 4];
  lines.push(`  ('${name}', 1, 'images/tv-${en}.jpg', '${desc}', '${dur}', '中国大陆', ${year}, '${tags}', ${hot}, ${views}),`);
  views -= 12000;
  i++;
}
// 最后一行去掉末尾逗号，由调用方拼接分号
if (lines.length) lines[lines.length - 1] = lines[lines.length - 1].replace(/,$/, '');

console.log('复制完成:', copied, '张');
console.log('---SQL_BEGIN---');
console.log(lines.join('\n'));
console.log('---SQL_END---');
