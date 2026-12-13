-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-13
-- 腾讯视频三级项目 SQLite 数据库完整导出（含建表与测试数据）

BEGIN TRANSACTION;
CREATE TABLE yyt_category (
  category_id   INTEGER PRIMARY KEY AUTOINCREMENT,
  category_name TEXT NOT NULL UNIQUE,
  category_desc TEXT,
  create_time   TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);
INSERT INTO "yyt_category" VALUES(1,'电视剧','热播电视剧集','2026-12-13 21:46:31');
INSERT INTO "yyt_category" VALUES(2,'电影','院线经典电影','2026-12-13 21:46:31');
INSERT INTO "yyt_category" VALUES(3,'综艺','热门综艺节目','2026-12-13 21:46:31');
INSERT INTO "yyt_category" VALUES(4,'动漫','精彩动漫番剧','2026-12-13 21:46:31');
INSERT INTO "yyt_category" VALUES(5,'纪录片','优质纪录片','2026-12-13 21:46:31');
INSERT INTO "yyt_category" VALUES(6,'短剧','精品微短剧','2026-12-13 21:46:31');
INSERT INTO "yyt_category" VALUES(7,'少儿','欢乐少儿动画','2026-12-13 21:46:31');
CREATE TABLE yyt_comment (
  comment_id   INTEGER PRIMARY KEY AUTOINCREMENT,
  video_id     INTEGER NOT NULL,
  user_id      INTEGER NOT NULL,
  content      TEXT NOT NULL,
  create_time  TEXT NOT NULL DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (video_id) REFERENCES yyt_video(video_id),
  FOREIGN KEY (user_id) REFERENCES yyt_user(user_id)
);
INSERT INTO "yyt_comment" VALUES(1,1,2,'《醉梦》的悬疑剧情太抓人了，一宗三起命案反转不断！','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(2,1,3,'刘诗诗和李乃文的对手戏看得过瘾，期待大结局。','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(3,2,2,'百花杀的权谋戏份很精彩，画面也漂亮。','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(4,9,2,'冰雪奇缘的画面太梦幻了，主题曲百听不厌！','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(5,8,3,'哪吒逆天改命看得热血沸腾，国产动画之光。','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(6,23,2,'一年一度喜剧大赛每期都追，笑得停不下来！','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(7,27,3,'喜人奇妙夜的喜剧人太有才了，支持国产喜剧。','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(8,36,3,'大鱼海棠的画面太美了，国漫崛起支持！','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(9,39,2,'你的名字每次看都很感动，新海诚yyds。','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(10,52,2,'地球脉动III的画面太惊艳了，强烈推荐。','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(11,78,2,'哆啦A梦的道具太神奇了，童年回忆满满。','2026-12-13 21:46:31');
INSERT INTO "yyt_comment" VALUES(12,81,3,'小猪佩奇每集都看，孩子特别喜欢。','2026-12-13 21:46:31');
CREATE TABLE yyt_user (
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
INSERT INTO "yyt_user" VALUES(1,'yytadmin','scrypt$61f06be3ce9440e139f22658f177f066$3e3737293142d0785003d35d97b3cceb770ec48c7ea7b4cf5ad8974e0bb65e5ca3bf446a438754705a51a66755afb65f7d1a83b24684f12cb58362aa8276c327','管理员','','13800000000','admin@yyt.com','admin','2026-12-13 21:46:31');
INSERT INTO "yyt_user" VALUES(2,'yanyutong','scrypt$61f06be3ce9440e139f22658f177f066$3e3737293142d0785003d35d97b3cceb770ec48c7ea7b4cf5ad8974e0bb65e5ca3bf446a438754705a51a66755afb65f7d1a83b24684f12cb58362aa8276c327','雨桐','','13842026924','yanyutong@yyt.com','user','2026-12-13 21:46:31');
INSERT INTO "yyt_user" VALUES(3,'testuser','scrypt$61f06be3ce9440e139f22658f177f066$3e3737293142d0785003d35d97b3cceb770ec48c7ea7b4cf5ad8974e0bb65e5ca3bf446a438754705a51a66755afb65f7d1a83b24684f12cb58362aa8276c327','测试用户','','13900000000','test@yyt.com','user','2026-12-13 21:46:31');
CREATE TABLE yyt_video (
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
INSERT INTO "yyt_video" VALUES(1,'醉梦',1,'images/cover-zuimeng.jpg','一宗三起命案？报案人变嫌疑人，刘诗诗、李乃文探寻真相。','45分钟','中国大陆',2026,'古装,悬疑,热播',1,1280000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(2,'百花杀',1,'images/cover-baihuasha.jpg','百花杀局，权谋与情感交织的年度古装大剧。','42分钟','中国大陆',2026,'古装,权谋,热播',1,1100000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(3,'古月风华录',1,'images/cover-guyue.jpg','古月照山河，风华绝代的一代传奇。','45分钟','中国大陆',2026,'古装,传奇,热播',1,1050000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(4,'尚公主',1,'images/cover-shanggongzhu.jpg','尚公主，宫廷权谋与真挚情感的碰撞。','40分钟','中国大陆',2026,'古装,宫廷',0,960000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(5,'美人余',1,'images/cover-meirenyu.jpg','美人余香，爱恨纠葛的都市情感传奇。','40分钟','中国大陆',2026,'爱情,都市',0,880000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(6,'花开锦绣',1,'images/cover-huakai.jpg','花开锦绣，一段荡气回肠的匠人成长史。','45分钟','中国大陆',2026,'古装,励志',0,820000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(7,'这一秒过火',1,'images/cover-zheyimiao.jpg','这一秒过火，消防战士的热血与柔情。','42分钟','中国大陆',2026,'都市,消防,热血',0,760000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(8,'哪吒',2,'images/movie-nezha.jpg','我命由我不由天，哪吒逆天改命的热血传奇。','1小时50分','中国大陆',2025,'动画,奇幻,热血',1,2100000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(9,'冰雪奇缘',2,'images/movie-bingxue.jpg','艾莎与安娜的冰雪奇缘，寻找真正的自我。','1小时42分','美国',2024,'动画,奇幻,音乐',1,1880000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(10,'疯狂动物城',2,'images/movie-fengkuangdongwucheng.jpg','兔子警官与狐狸的携手破案之旅。','1小时48分','美国',2023,'动画,喜剧,冒险',0,1650000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(11,'人生大事',2,'images/movie-renshengdash.jpg','殡葬师与孤女之间的温情治愈故事。','1小时52分','中国大陆',2025,'剧情,温情,现实',1,1320000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(12,'你的婚礼',2,'images/movie-nidehunli.jpg','从校服到婚纱，一场跨越青春的浪漫约定。','1小时55分','中国大陆',2024,'爱情,青春,剧情',0,1180000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(13,'功夫熊猫',2,'images/movie-gongfuxiongmao.jpg','胖熊猫阿宝的武术梦想与成长之路。','1小时35分','美国',2023,'动画,喜剧,功夫',0,1450000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(14,'第二十条',2,'images/movie-diershitiao.jpg','正当防卫背后的法理与人情交织。','2小时01分','中国大陆',2025,'剧情,法治,现实',0,1080000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(15,'小小的我',2,'images/movie-xiaoxiaodewo.jpg','脑瘫青年勇敢追梦的励志人生。','1小时43分','中国大陆',2025,'剧情,励志,温情',0,960000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(16,'去你的岛',2,'images/movie-qunidedao.jpg','奇幻岛屿上的治愈冒险与自我发现。','1小时46分','中国大陆',2026,'奇幻,剧情,治愈',0,720000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(17,'如果声音不记得',2,'images/movie-ruguoshengyin.jpg','失声少女与音乐少年的唯美爱恋。','1小时34分','中国大陆',2024,'爱情,音乐,青春',0,680000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(18,'念念相忘',2,'images/movie-niannianxiangwang.jpg','青春校园里的暗恋与遗憾。','1小时35分','中国大陆',2024,'爱情,青春,校园',0,750000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(19,'想你了',2,'images/movie-xiangnile.jpg','异地恋人的思念与守候。','1小时40分','中国大陆',2025,'爱情,剧情,温情',0,620000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(20,'我要我们在一起',2,'images/movie-woyaowomen.jpg','十年爱情的坚持与抉择。','1小时45分','中国大陆',2024,'爱情,剧情,现实',0,830000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(21,'错过你的那些年',2,'images/movie-cuoguoninedexie.jpg','跨越多年的错过与重逢。','1小时38分','中国大陆',2025,'爱情,青春,剧情',0,590000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(22,'功夫女足',2,'images/movie-gongfunvzu.jpg','女足少女们的热血拼搏与团队荣耀。','1小时48分','中国大陆',2026,'运动,励志,热血',0,660000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(23,'一年一度喜剧大赛',3,'images/cover-yinian.jpg','喜剧人同台竞演，用 sketches 点亮每一个笑点。','120分钟','中国大陆',2025,'喜剧,竞演,爆笑',1,1350000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(24,'五哈',3,'images/cover-wuha.jpg','兄弟团一路同行，边走边笑的治愈旅行综艺。','90分钟','中国大陆',2025,'综艺,搞笑,旅行',0,880000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(25,'你好星期六',3,'images/cover-nihao6.jpg','周末快乐陪伴，明星嘉宾畅聊互动的脱口秀舞台。','90分钟','中国大陆',2026,'综艺,脱口秀,访谈',1,990000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(26,'后会友期',3,'images/cover-houhui.jpg','老友重聚，在相处中重温友情与成长的温度。','90分钟','中国大陆',2025,'综艺,情感,观察',0,620000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(27,'喜人奇妙夜',3,'images/cover-xiren.jpg','新锐喜剧人欢乐集结，夜晚限定爆笑现场。','110分钟','中国大陆',2026,'喜剧,竞演,爆笑',1,1080000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(28,'喜剧之王',3,'images/cover-xijuwang.jpg','致敬经典喜剧，演员用实力诠释喜剧之王的诞生。','100分钟','中国大陆',2025,'喜剧,竞演,经典',0,710000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(29,'密室大逃脱',3,'images/cover-mishi.jpg','沉浸式解谜综艺，脑力与胆量的双重考验。','95分钟','中国大陆',2025,'悬疑,解谜,综艺',0,920000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(30,'我们的宿舍',3,'images/cover-qinshi.jpg','室友日常真实记录，同住一屋的欢乐生活。','60分钟','中国大陆',2025,'综艺,生活,真人秀',0,540000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(31,'王牌对王牌',3,'images/cover-wangpai.jpg','王牌家族欢乐集结，经典游戏与爆笑对决。','100分钟','中国大陆',2026,'综艺,搞笑,竞技',0,1250000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(32,'现在就出发',3,'images/cover-chufa.jpg','说走就走的旅行真人秀，邂逅沿途风景与故事。','90分钟','中国大陆',2025,'综艺,旅行,真人秀',0,680000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(33,'花儿与少年',3,'images/cover-huaer.jpg','少年搭档远行海外，在旅途中收获成长与友谊。','90分钟','中国大陆',2025,'综艺,旅行,青春',0,830000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(34,'一杯奶茶治百病',4,'images/cover-naicha.jpg','一杯奶茶治愈一切烦恼，古装轻喜剧爆笑开场。','24分钟','中国大陆',2026,'国漫,搞笑,奇幻',1,690000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(35,'你想活出怎样的人生',4,'images/cover-renSheng.jpg','宫崎骏匠心之作，少年在奇幻世界中寻找自我。','2小时04分','日本',2024,'动画,奇幻,治愈',1,1560000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(36,'大鱼海棠',4,'images/cover-dayu.jpg','东方奇幻动画巅峰，一段关于守护与轮回的传说。','1小时45分','中国大陆',2025,'国漫,奇幻,唯美',0,1180000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(37,'铃芽之旅',4,'images/cover-lingya.jpg','新海诚唯美新作，少女与闭门师的灾难冒险。','2小时02分','日本',2024,'动画,爱情,冒险',0,1330000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(38,'龙猫',4,'images/cover-longmao.jpg','吉卜力经典温情之作，森林精灵与姐妹的奇妙相遇。','1小时26分','日本',2023,'动画,治愈,经典',0,1020000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(39,'你的名字',4,'images/anime-nidemingzi.jpg','新海诚唯美力作，跨越时空的思念与相遇。','1小时46分','日本',2024,'动画,爱情,奇幻',1,1790000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(40,'鬼灭之刃',4,'images/anime-guimie.jpg','炭治郎为家人复仇的热血战斗之旅。','24分钟','日本',2025,'日漫,热血,战斗',1,1680000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(41,'名侦探柯南',4,'images/anime-kenan.jpg','小学生侦探的推理冒险，真相只有一个。','24分钟','日本',2024,'日漫,推理,经典',0,1540000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(42,'仙逆',4,'images/anime-xianni.jpg','凡人逆天修仙，通往巅峰的传奇之路。','24分钟','中国大陆',2026,'国漫,玄幻,热血',1,1420000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(43,'剑来',4,'images/anime-jianlai.jpg','少年剑客的江湖行，一剑破万法。','24分钟','中国大陆',2026,'国漫,武侠,热血',0,1350000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(44,'完美世界',4,'images/anime-wanmeishijie.jpg','荒天帝的传奇成长，独断万古的神话。','24分钟','中国大陆',2025,'国漫,玄幻,热血',0,1290000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(45,'神印王座',4,'images/anime-shenyinwangzuo.jpg','骑士与魔族的史诗对决，守护之光永不熄灭。','24分钟','中国大陆',2025,'国漫,玄幻,冒险',0,980000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(46,'沧元图',4,'images/anime-cangyuantu.jpg','少年孟川的斩妖除魔成长之路。','24分钟','中国大陆',2026,'国漫,玄幻,热血',0,920000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(47,'斩神',4,'images/anime-zhanshen.jpg','守夜人斩神除魔，守护人间最后防线。','24分钟','中国大陆',2026,'国漫,热血,奇幻',0,870000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(48,'时光代理人',4,'images/anime-shiguangdailiren.jpg','穿越照片掌控时间，完成一个个委托背后的故事。','24分钟','中国大陆',2025,'国漫,悬疑,奇幻',0,1100000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(49,'声之形',4,'images/anime-shengzhixing.jpg','京都动画治愈之作，关于沟通与理解的声音。','2小时10分','日本',2024,'动画,治愈,剧情',0,760000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(50,'美少女战士',4,'images/anime-meishaonv.jpg','月野兔与伙伴们守护地球的魔法冒险。','24分钟','日本',2023,'日漫,魔法,经典',0,830000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(51,'舌尖上的中国',5,'images/17.jpg','中国各地美食文化与人文故事。','50分钟','中国大陆',2025,'美食,文化,纪录片',0,380000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(52,'地球脉动 III',5,'images/18.jpg','BBC 自然纪录片巅峰之作。','50分钟','英国',2026,'自然,科普,高清',1,920000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(53,'河西走廊',5,'images/1.jpg','千年走廊的历史变迁与文明传承。','45分钟','中国大陆',2024,'历史,文化,纪录片',0,290000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(54,'夜色中的地球',5,'images/2.jpg','夜间野生动物世界的神秘面纱。','50分钟','英国',2025,'自然,动物,夜景',0,340000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(55,'一家三口在同班',6,'images/drama-yijia.jpg','一家人重返校园同班，笑泪交织的温情喜剧。','12分钟','中国大陆',2026,'短剧,家庭,喜剧',0,320000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(56,'一江春水',6,'images/drama-yijiang.jpg','江水流年里的爱恨纠葛与命运浮沉。','10分钟','中国大陆',2026,'短剧,年代,情感',0,280000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(57,'一闪一闪亮晶晶',6,'images/drama-yishan.jpg','跨越时空的思念与重逢，浪漫爱情奇遇。','11分钟','中国大陆',2025,'短剧,爱情,奇幻',1,890000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(58,'下雨天',6,'images/drama-xiayu.jpg','雨天邂逅的浪漫与心事。','9分钟','中国大陆',2025,'短剧,爱情,治愈',0,430000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(59,'为你钟情',6,'images/drama-weini.jpg','只为一人钟情的执着守候与甜蜜爱恋。','10分钟','中国大陆',2026,'短剧,爱情,都市',0,360000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(60,'予你深情，侵入余生',6,'images/drama-yuni.jpg','深情入骨，余生皆是你的浪漫羁绊。','12分钟','中国大陆',2026,'短剧,爱情,虐甜',0,410000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(61,'假装在月亮心口撒个娇',6,'images/drama-yueliang.jpg','月光下的甜蜜告白与青春悸动。','8分钟','中国大陆',2026,'短剧,爱情,青春',0,290000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(62,'冰冷重遇',6,'images/drama-bingleng.jpg','冰封情感再度重逢，爱恨交织的都市虐恋。','10分钟','中国大陆',2026,'短剧,都市,虐恋',0,340000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(63,'十八岁太奶奶驾到，重整家族荣耀',6,'images/drama-tanaijia.jpg','十八岁太奶奶回归，带领家族重铸辉煌。','12分钟','中国大陆',2026,'短剧,逆袭,家族',1,760000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(64,'大叔罗曼史',6,'images/drama-dashu.jpg','成熟大叔的浪漫爱情与人生第二春。','10分钟','中国大陆',2026,'短剧,爱情,成熟',0,380000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(65,'夫人走的第三年',6,'images/drama-furen.jpg','夫人离去三年后的追忆与放手。','11分钟','中国大陆',2026,'短剧,情感,虐心',0,310000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(66,'女相师',6,'images/drama-nvxiang.jpg','女相师观相断案，破解奇案守护正义。','12分钟','中国大陆',2026,'短剧,悬疑,古装',0,450000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(67,'昼以继夜',6,'images/drama-zhouyi.jpg','日夜交替中的悬疑追凶与真相博弈。','10分钟','中国大陆',2026,'短剧,悬疑,犯罪',0,540000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(68,'漂亮的恶意',6,'images/drama-piaoliang.jpg','美丽外表下隐藏的恶意与惊天反转。','10分钟','中国大陆',2026,'短剧,悬疑,惊悚',0,580000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(69,'爱我万岁',6,'images/drama-aiwo.jpg','为爱奔赴的无畏勇气与甜蜜日常。','9分钟','中国大陆',2026,'短剧,爱情,甜宠',0,330000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(70,'穿书富家妯娌，我和闺蜜齐上阵3',6,'images/drama-chuanshu.jpg','穿书成富家妯娌，与闺蜜联手逆袭人生。','11分钟','中国大陆',2026,'短剧,穿越,搞笑',0,470000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(71,'第七日蝉鸣',6,'images/drama-chanming.jpg','第七日蝉鸣响起时的悬疑谜团与救赎。','10分钟','中国大陆',2026,'短剧,悬疑,青春',0,350000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(72,'糟糕，和闺蜜一起穿书后，把反派玩坏了',6,'images/drama-zaogao.jpg','与闺蜜穿书后爆笑改造反派的奇妙旅程。','12分钟','中国大陆',2026,'短剧,穿越,喜剧',0,520000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(73,'红糖姜汁',6,'images/drama-hongtang.jpg','一杯红糖姜汁般的温暖都市治愈故事。','9分钟','中国大陆',2026,'短剧,温情,都市',0,470000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(74,'许你万丈光芒好',6,'images/drama-xuni.jpg','逆境中绽放的璀璨人生与极致宠爱。','11分钟','中国大陆',2026,'短剧,励志,甜宠',1,620000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(75,'败犬与天鹅颈',6,'images/drama-baiquan.jpg','败犬逆袭，舞出属于自己的优雅人生。','10分钟','中国大陆',2026,'短剧,励志,都市',0,390000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(76,'那年冬至',6,'images/drama-dongzhi.jpg','那年冬至的重逢，温暖整个寒冬的爱。','10分钟','中国大陆',2026,'短剧,爱情,温情',0,410000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(77,'飞鸟之渊',6,'images/drama-feiniao.jpg','飞鸟与深渊的宿命羁绊与逆命抗争。','11分钟','中国大陆',2026,'短剧,奇幻,冒险',0,480000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(78,'哆啦A梦',7,'images/cover-doraemon.jpg','万能口袋里的神奇道具，陪伴童年的经典动画。','24分钟','日本',2025,'少儿,动画,经典',1,1450000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(79,'喜羊羊与灰太狼',7,'images/cover-xiyangyang.jpg','青青草原上的智慧对决，欢乐羊村日常。','15分钟','中国大陆',2026,'少儿,动画,搞笑',1,1280000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(80,'小公主苏菲亚',7,'images/cover-sophia.jpg','平凡女孩成长为公主的奇妙旅程。','22分钟','美国',2025,'少儿,动画,公主',0,860000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(81,'小猪佩奇',7,'images/cover-peiqi.jpg','粉红小猪一家的温馨欢乐日常。','5分钟','英国',2025,'少儿,动画,启蒙',1,1680000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(82,'小马宝莉',7,'images/cover-baoli.jpg','魔法小马们的友谊与成长故事。','22分钟','美国',2025,'少儿,动画,友谊',0,940000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(83,'小鲤鱼历险记',7,'images/cover-liyu.jpg','小鲤鱼泡泡勇闯龙门，励志成长冒险。','20分钟','中国大陆',2024,'少儿,动画,冒险',0,620000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(84,'成龙历险记',7,'images/cover-chenglong.jpg','成龙叔叔与侄女小玉的奇幻冒险之旅。','22分钟','美国',2024,'少儿,动画,冒险',0,780000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(85,'海绵宝宝',7,'images/cover-haimian.jpg','比奇堡海底世界的爆笑日常。','11分钟','美国',2025,'少儿,动画,搞笑',0,1320000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(86,'猫和老鼠',7,'images/cover-maoshu.jpg','汤姆与杰瑞的经典追逐，永不过时的欢乐。','8分钟','美国',2023,'少儿,动画,经典',0,1520000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(87,'神兵小将',7,'images/cover-shenbing.jpg','少年英雄与神兵的奇幻冒险。','20分钟','中国大陆',2024,'少儿,动画,冒险',0,550000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(88,'米奇妙妙屋',7,'images/cover-miqi.jpg','米奇和伙伴们的互动启蒙乐园。','12分钟','美国',2025,'少儿,动画,启蒙',0,700000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(89,'芭比',7,'images/cover-babi.jpg','芭比的梦想生活与友谊故事。','25分钟','美国',2025,'少儿,动画,公主',0,810000,'2026-12-13 21:46:31');
INSERT INTO "yyt_video" VALUES(90,'蓝精灵',7,'images/cover-lanjingling.jpg','森林里蓝色小精灵们的欢乐冒险。','12分钟','美国',2024,'少儿,动画,奇幻',0,660000,'2026-12-13 21:46:31');
CREATE INDEX idx_yyt_video_category ON yyt_video(category_id);
CREATE INDEX idx_yyt_comment_video ON yyt_comment(video_id);
DELETE FROM "sqlite_sequence";
INSERT INTO "sqlite_sequence" VALUES('yyt_category',7);
INSERT INTO "sqlite_sequence" VALUES('yyt_user',3);
INSERT INTO "sqlite_sequence" VALUES('yyt_video',90);
INSERT INTO "sqlite_sequence" VALUES('yyt_comment',12);
COMMIT;
