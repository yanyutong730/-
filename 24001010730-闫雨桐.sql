-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-13
-- 腾讯视频三级项目 SQLite 数据库完整导出（含建表与测试数据）

BEGIN TRANSACTION;
CREATE TABLE yyt_category (
  category_id   INTEGER PRIMARY KEY AUTOINCREMENT,
  category_name TEXT NOT NULL UNIQUE,
  category_desc TEXT,
  create_time   TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);
INSERT INTO "yyt_category" VALUES(1,'电视剧','热播电视剧集','2026-12-13 21:15:19');
INSERT INTO "yyt_category" VALUES(2,'电影','院线经典电影','2026-12-13 21:15:19');
INSERT INTO "yyt_category" VALUES(3,'综艺','热门综艺节目','2026-12-13 21:15:19');
INSERT INTO "yyt_category" VALUES(4,'动漫','精彩动漫番剧','2026-12-13 21:15:19');
INSERT INTO "yyt_category" VALUES(5,'纪录片','优质纪录片','2026-12-13 21:15:19');
INSERT INTO "yyt_category" VALUES(6,'短剧','精品微短剧','2026-12-13 21:15:19');
INSERT INTO "yyt_category" VALUES(7,'少儿','欢乐少儿动画','2026-12-13 21:15:19');
CREATE TABLE yyt_comment (
  comment_id   INTEGER PRIMARY KEY AUTOINCREMENT,
  video_id     INTEGER NOT NULL,
  user_id      INTEGER NOT NULL,
  content      TEXT NOT NULL,
  create_time  TEXT NOT NULL DEFAULT (datetime('now','localtime')),
  FOREIGN KEY (video_id) REFERENCES yyt_video(video_id),
  FOREIGN KEY (user_id) REFERENCES yyt_user(user_id)
);
INSERT INTO "yyt_comment" VALUES(1,1,2,'《醉梦》的悬疑剧情太抓人了，一宗三起命案反转不断！','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(2,1,3,'刘诗诗和李乃文的对手戏看得过瘾，期待大结局。','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(3,2,2,'百花杀的权谋戏份很精彩，画面也漂亮。','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(4,9,2,'流浪地球2的视觉效果真的震撼，国产科幻之光。','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(5,9,3,'看了三遍还是觉得很棒，细节满满。','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(6,12,2,'一年一度喜剧大赛每期都追，笑得停不下来！','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(7,16,3,'喜人奇妙夜的喜剧人太有才了，支持国产喜剧。','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(8,23,3,'大鱼海棠的画面太美了，国漫崛起支持！','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(9,29,2,'地球脉动III的画面太惊艳了，强烈推荐。','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(10,36,2,'哆啦A梦的道具太神奇了，童年回忆满满。','2026-12-13 21:15:19');
INSERT INTO "yyt_comment" VALUES(11,39,3,'小猪佩奇每集都看，孩子特别喜欢。','2026-12-13 21:15:19');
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
INSERT INTO "yyt_user" VALUES(1,'yytadmin','scrypt$61f06be3ce9440e139f22658f177f066$3e3737293142d0785003d35d97b3cceb770ec48c7ea7b4cf5ad8974e0bb65e5ca3bf446a438754705a51a66755afb65f7d1a83b24684f12cb58362aa8276c327','管理员','','13800000000','admin@yyt.com','admin','2026-12-13 21:15:19');
INSERT INTO "yyt_user" VALUES(2,'yanyutong','scrypt$61f06be3ce9440e139f22658f177f066$3e3737293142d0785003d35d97b3cceb770ec48c7ea7b4cf5ad8974e0bb65e5ca3bf446a438754705a51a66755afb65f7d1a83b24684f12cb58362aa8276c327','雨桐','','13842026924','yanyutong@yyt.com','user','2026-12-13 21:15:19');
INSERT INTO "yyt_user" VALUES(3,'testuser','scrypt$61f06be3ce9440e139f22658f177f066$3e3737293142d0785003d35d97b3cceb770ec48c7ea7b4cf5ad8974e0bb65e5ca3bf446a438754705a51a66755afb65f7d1a83b24684f12cb58362aa8276c327','测试用户','','13900000000','test@yyt.com','user','2026-12-13 21:15:19');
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
INSERT INTO "yyt_video" VALUES(1,'醉梦',1,'images/cover-zuimeng.jpg','一宗三起命案？报案人变嫌疑人，刘诗诗、李乃文探寻真相。','45分钟','中国大陆',2026,'古装,悬疑,热播',1,1280000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(2,'百花杀',1,'images/cover-baihuasha.jpg','百花杀局，权谋与情感交织的年度古装大剧。','42分钟','中国大陆',2026,'古装,权谋,热播',1,1100000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(3,'古月风华录',1,'images/cover-guyue.jpg','古月照山河，风华绝代的一代传奇。','45分钟','中国大陆',2026,'古装,传奇,热播',1,1050000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(4,'尚公主',1,'images/cover-shanggongzhu.jpg','尚公主，宫廷权谋与真挚情感的碰撞。','40分钟','中国大陆',2026,'古装,宫廷',0,960000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(5,'美人余',1,'images/cover-meirenyu.jpg','美人余香，爱恨纠葛的都市情感传奇。','40分钟','中国大陆',2026,'爱情,都市',0,880000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(6,'花开锦绣',1,'images/cover-huakai.jpg','花开锦绣，一段荡气回肠的匠人成长史。','45分钟','中国大陆',2026,'古装,励志',0,820000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(7,'这一秒过火',1,'images/cover-zheyimiao.jpg','这一秒过火，消防战士的热血与柔情。','42分钟','中国大陆',2026,'都市,消防,热血',0,760000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(8,'周处除三害',2,'images/5.jpg','通缉犯陈桂林的救赎与自我抉择。','2小时14分','中国台湾',2025,'犯罪,动作,高分',1,1500000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(9,'流浪地球2',2,'images/6.jpg','人类文明延续的宏大史诗，太空探索视觉盛宴。','3小时08分','中国大陆',2024,'科幻,灾难,视效',1,2100000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(10,'满江红',2,'images/7.jpg','南宋奇案，层层反转的悬疑喜剧。','2小时39分','中国大陆',2025,'悬疑,喜剧,古装',0,980000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(11,'奥本海默',2,'images/8.jpg','原子弹之父的传奇人生与内心挣扎。','3小时','美国',2024,'传记,剧情,诺兰',0,640000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(12,'一年一度喜剧大赛',3,'images/cover-yinian.jpg','喜剧人同台竞演，用 sketches 点亮每一个笑点。','120分钟','中国大陆',2025,'喜剧,竞演,爆笑',1,1350000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(13,'五哈',3,'images/cover-wuha.jpg','兄弟团一路同行，边走边笑的治愈旅行综艺。','90分钟','中国大陆',2025,'综艺,搞笑,旅行',0,880000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(14,'你好星期六',3,'images/cover-nihao6.jpg','周末快乐陪伴，明星嘉宾畅聊互动的脱口秀舞台。','90分钟','中国大陆',2026,'综艺,脱口秀,访谈',1,990000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(15,'后会友期',3,'images/cover-houhui.jpg','老友重聚，在相处中重温友情与成长的温度。','90分钟','中国大陆',2025,'综艺,情感,观察',0,620000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(16,'喜人奇妙夜',3,'images/cover-xiren.jpg','新锐喜剧人欢乐集结，夜晚限定爆笑现场。','110分钟','中国大陆',2026,'喜剧,竞演,爆笑',1,1080000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(17,'喜剧之王',3,'images/cover-xijuwang.jpg','致敬经典喜剧，演员用实力诠释喜剧之王的诞生。','100分钟','中国大陆',2025,'喜剧,竞演,经典',0,710000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(18,'密室大逃脱',3,'images/cover-mishi.jpg','沉浸式解谜综艺，脑力与胆量的双重考验。','95分钟','中国大陆',2025,'悬疑,解谜,综艺',0,920000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(19,'我们的宿舍',3,'images/cover-qinshi.jpg','室友日常真实记录，同住一屋的欢乐生活。','60分钟','中国大陆',2025,'综艺,生活,真人秀',0,540000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(20,'王牌对王牌',3,'images/cover-wangpai.jpg','王牌家族欢乐集结，经典游戏与爆笑对决。','100分钟','中国大陆',2026,'综艺,搞笑,竞技',0,1250000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(21,'现在就出发',3,'images/cover-chufa.jpg','说走就走的旅行真人秀，邂逅沿途风景与故事。','90分钟','中国大陆',2025,'综艺,旅行,真人秀',0,680000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(22,'花儿与少年',3,'images/cover-huaer.jpg','少年搭档远行海外，在旅途中收获成长与友谊。','90分钟','中国大陆',2025,'综艺,旅行,青春',0,830000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(23,'一杯奶茶治百病',4,'images/cover-naicha.jpg','一杯奶茶治愈一切烦恼，古装轻喜剧爆笑开场。','24分钟','中国大陆',2026,'国漫,搞笑,奇幻',1,690000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(24,'你想活出怎样的人生',4,'images/cover-renSheng.jpg','宫崎骏匠心之作，少年在奇幻世界中寻找自我。','2小时04分','日本',2024,'动画,奇幻,治愈',1,1560000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(25,'大鱼海棠',4,'images/cover-dayu.jpg','东方奇幻动画巅峰，一段关于守护与轮回的传说。','1小时45分','中国大陆',2025,'国漫,奇幻,唯美',0,1180000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(26,'铃芽之旅',4,'images/cover-lingya.jpg','新海诚唯美新作，少女与闭门师的灾难冒险。','2小时02分','日本',2024,'动画,爱情,冒险',0,1330000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(27,'龙猫',4,'images/cover-longmao.jpg','吉卜力经典温情之作，森林精灵与姐妹的奇妙相遇。','1小时26分','日本',2023,'动画,治愈,经典',0,1020000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(28,'舌尖上的中国',5,'images/17.jpg','中国各地美食文化与人文故事。','50分钟','中国大陆',2025,'美食,文化,纪录片',0,380000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(29,'地球脉动 III',5,'images/18.jpg','BBC 自然纪录片巅峰之作。','50分钟','英国',2026,'自然,科普,高清',1,920000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(30,'河西走廊',5,'images/1.jpg','千年走廊的历史变迁与文明传承。','45分钟','中国大陆',2024,'历史,文化,纪录片',0,290000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(31,'夜色中的地球',5,'images/2.jpg','夜间野生动物世界的神秘面纱。','50分钟','英国',2025,'自然,动物,夜景',0,340000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(32,'老家伙',6,'images/3.jpg','三位老戏骨爆笑同居日常。','10分钟','中国大陆',2026,'短剧,搞笑,生活',0,210000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(33,'哎呀！皇后娘娘来打工',6,'images/4.jpg','古装皇后穿越现代的爆笑故事。','8分钟','中国大陆',2026,'短剧,穿越,喜剧',0,180000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(34,'无双',6,'images/7.jpg','小人物逆袭的热血短剧。','12分钟','中国大陆',2025,'短剧,逆袭,热血',0,160000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(35,'月亮上的仙人掌',6,'images/8.jpg','都市爱情轻喜剧短剧。','9分钟','中国大陆',2025,'短剧,爱情,都市',0,140000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(36,'哆啦A梦',7,'images/cover-doraemon.jpg','万能口袋里的神奇道具，陪伴童年的经典动画。','24分钟','日本',2025,'少儿,动画,经典',1,1450000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(37,'喜羊羊与灰太狼',7,'images/cover-xiyangyang.jpg','青青草原上的智慧对决，欢乐羊村日常。','15分钟','中国大陆',2026,'少儿,动画,搞笑',1,1280000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(38,'小公主苏菲亚',7,'images/cover-sophia.jpg','平凡女孩成长为公主的奇妙旅程。','22分钟','美国',2025,'少儿,动画,公主',0,860000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(39,'小猪佩奇',7,'images/cover-peiqi.jpg','粉红小猪一家的温馨欢乐日常。','5分钟','英国',2025,'少儿,动画,启蒙',1,1680000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(40,'小马宝莉',7,'images/cover-baoli.jpg','魔法小马们的友谊与成长故事。','22分钟','美国',2025,'少儿,动画,友谊',0,940000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(41,'小鲤鱼历险记',7,'images/cover-liyu.jpg','小鲤鱼泡泡勇闯龙门，励志成长冒险。','20分钟','中国大陆',2024,'少儿,动画,冒险',0,620000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(42,'成龙历险记',7,'images/cover-chenglong.jpg','成龙叔叔与侄女小玉的奇幻冒险之旅。','22分钟','美国',2024,'少儿,动画,冒险',0,780000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(43,'海绵宝宝',7,'images/cover-haimian.jpg','比奇堡海底世界的爆笑日常。','11分钟','美国',2025,'少儿,动画,搞笑',0,1320000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(44,'猫和老鼠',7,'images/cover-maoshu.jpg','汤姆与杰瑞的经典追逐，永不过时的欢乐。','8分钟','美国',2023,'少儿,动画,经典',0,1520000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(45,'神兵小将',7,'images/cover-shenbing.jpg','少年英雄与神兵的奇幻冒险。','20分钟','中国大陆',2024,'少儿,动画,冒险',0,550000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(46,'米奇妙妙屋',7,'images/cover-miqi.jpg','米奇和伙伴们的互动启蒙乐园。','12分钟','美国',2025,'少儿,动画,启蒙',0,700000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(47,'芭比',7,'images/cover-babi.jpg','芭比的梦想生活与友谊故事。','25分钟','美国',2025,'少儿,动画,公主',0,810000,'2026-12-13 21:15:19');
INSERT INTO "yyt_video" VALUES(48,'蓝精灵',7,'images/cover-lanjingling.jpg','森林里蓝色小精灵们的欢乐冒险。','12分钟','美国',2024,'少儿,动画,奇幻',0,660000,'2026-12-13 21:15:19');
CREATE INDEX idx_yyt_video_category ON yyt_video(category_id);
CREATE INDEX idx_yyt_comment_video ON yyt_comment(video_id);
DELETE FROM "sqlite_sequence";
INSERT INTO "sqlite_sequence" VALUES('yyt_category',7);
INSERT INTO "sqlite_sequence" VALUES('yyt_user',3);
INSERT INTO "sqlite_sequence" VALUES('yyt_video',48);
INSERT INTO "sqlite_sequence" VALUES('yyt_comment',11);
COMMIT;
