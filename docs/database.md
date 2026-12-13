<!-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-03 -->
# 数据库文档

## 1. 数据库概况

- 数据库类型：SQLite（Node.js 内置 `node:sqlite`，无需额外依赖）
- 数据库文件：`backend/db/yyt-video.db`
- 建表脚本：`backend/db/yyt-schema.sql`
- 测试数据：`backend/db/yyt-seed.sql`
- 初始化命令：`cd backend && npm run db:init`（删除旧库，按 SQL 重建并导入测试数据）

## 2. 实体关系（ER）

```
yyt_category (1) ──< (N) yyt_video ──< (N) yyt_comment >── (1) yyt_user
```

- 一个分类下有多个视频；一个视频属于一个分类
- 一个视频下有多条评论；一个用户可发表多条评论

## 3. 数据表结构

### 3.1 yyt_category 分类表

| 字段 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| category_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 主键 |
| category_name | TEXT | NOT NULL UNIQUE | 分类名称 |
| category_desc | TEXT | | 分类描述 |
| create_time | TEXT | NOT NULL DEFAULT | 创建时间 |

测试数据：电视剧、电影、综艺、动漫、纪录片、短剧、少儿、NBA、体育（9 条）。

### 3.2 yyt_user 用户表

| 字段 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| user_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 主键 |
| username | TEXT | NOT NULL UNIQUE | 用户名 |
| password | TEXT | NOT NULL | scrypt$盐$哈希 加密存储 |
| nickname | TEXT | | 昵称 |
| avatar | TEXT | DEFAULT '' | 头像路径 |
| phone | TEXT | | 手机号 |
| email | TEXT | | 邮箱 |
| role | TEXT | NOT NULL DEFAULT 'user' | user / admin |
| create_time | TEXT | NOT NULL DEFAULT | 注册时间 |

测试数据（密码均为 `123456`）：
| username | nickname | role |
| --- | --- | --- |
| yytadmin | 管理员 | admin |
| yanyutong | 雨桐 | user |
| testuser | 测试用户 | user |

### 3.3 yyt_video 视频表

| 字段 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| video_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 主键 |
| title | TEXT | NOT NULL | 标题 |
| category_id | INTEGER | NOT NULL FK | 分类 id |
| cover | TEXT | DEFAULT '' | 封面图路径 |
| description | TEXT | DEFAULT '' | 简介 |
| duration | TEXT | DEFAULT '' | 时长 |
| area | TEXT | DEFAULT '' | 地区 |
| year | INTEGER | DEFAULT 2026 | 年份 |
| tags | TEXT | DEFAULT '' | 标签（逗号分隔） |
| hot | INTEGER | DEFAULT 0 | 1=重磅热播 |
| views | INTEGER | DEFAULT 0 | 播放量 |
| create_time | TEXT | NOT NULL DEFAULT | 创建时间 |

测试数据：190 条，全部使用真实海报素材。电视剧 65 条（原 7 条：醉梦、百花杀、古月风华录、尚公主、美人余、花开锦绣、这一秒过火；新增 58 条：一笑随歌、九重紫、云之羽、云初令、今天是太阳雨、以家人之名、你微笑时很美、你是我的荣耀、值得爱、偷偷藏不住、入青云、六姊妹、十万狂花入梦来、卿卿日常、双轨、周生如故、嘉南传、嘘国王在冬眠、因为遇见你、国色芳华、嫁金钗、子夜归、宁安如梦、小巷人家、少年派、当我飞奔向你、很想很想你、成何体统、折腰、早春晴朗、月鳞绮纪、永夜星河、江湖夜雨十年灯、滤镜、灿如繁星、点燃我温暖你、炽夏、玫瑰的故事、琉璃、甄嬛传、白日提灯、白月梵星、神隐、耀眼、苍兰诀、藏海传、蜀锦人家、许我耀眼、逍遥、逐玉、野狗骨头、长月烬明、陷入我们的热恋、难哄、雀骨、青丘狐传说、韶华若锦、骄阳似我），电影 15 条（哪吒、冰雪奇缘、疯狂动物城、人生大事、你的婚礼、功夫熊猫、第二十条、小小的我、去你的岛、如果声音不记得、念念相忘、想你了、我要我们在一起、错过你的那些年、功夫女足），综艺 27 条（原 11 条：一年一度喜剧大赛、五哈、你好星期六、后会友期、喜人奇妙夜、喜剧之王、密室大逃脱、我们的宿舍、王牌对王牌、现在就出发、花儿与少年；新增 16 条：中餐厅、乘风2026、偏爱之恋、向往的生活、声生不息、奔跑吧、女子推理社、妈妈我要恋爱啦、开始推理吧、心动的信号、怦然心动20岁、我们的客栈、我家那闺女、披荆斩棘、爸爸当家、麻花特开心），动漫 17 条（一杯奶茶治百病、你想活出怎样的人生、大鱼海棠、铃芽之旅、龙猫、你的名字、鬼灭之刃、名侦探柯南、仙逆、剑来、完美世界、神印王座、沧元图、斩神、时光代理人、声之形、美少女战士），纪录片 10 条（不止考古、何以中国、我在故宫修文物、守护解放西、文物守护人、方寸之间、百西专廊、航拍中国第一季、航拍中国第三季、外太空的莫扎特），短剧 23 条（一家三口在同班、一江春水、一闪一闪亮晶晶、下雨天、为你钟情、予你深情侵入余生、假装在月亮心口撒个娇、冰冷重遇、十八岁太奶奶驾到、大叔罗曼史、夫人走的第三年、女相师、昼以继夜、漂亮的恶意、爱我万岁、穿书富家妯娌、第七日蝉鸣、糟糕和闺蜜穿书后、红糖姜汁、许你万丈光芒好、败犬与天鹅颈、那年冬至、飞鸟之渊），少儿 13 条（哆啦A梦、喜羊羊与灰太狼、小公主苏菲亚、小猪佩奇、小马宝莉、小鲤鱼历险记、成龙历险记、海绵宝宝、猫和老鼠、神兵小将、米奇妙妙屋、芭比、蓝精灵），NBA 10 条（0号魔法少年、雷霆核心、步行者控场大师、欧洲天才的冠军路、二轮秀的逆袭、杜克状元的闪耀新秀季、绿军夺冠之路、圣安东尼奥的新天才、独行侠当家球星、汽车城的复兴核心），体育 10 条（一箭一心、握紧弯道的速度、借一根杆越过自己、力量与克制的艺术、网球每一分都算数、迎着浪突破那道关、阳光沙滩的起跳、雨夜球网临门一脚、雪板切开粉雪、风在耳边速度就是答案）。所有封面统一采用 object-fit: contain + 竖版容器自适应显示，竖版海报完整不裁切。首页轮播使用 7 张用户指定横版海报（接口 /api/videos/banners，按 双轨 → 你好星期六 → 海绵宝宝 → 疯狂动物城 → 这是我的西游 → 逐玉 → 青春环游记 顺序，双轨排第一），横版图铺满展示、左侧渐变承载文案。轮播图为轮播专属素材，不写入视频表、不出现在卡片/分类页/详情页。

### 3.4 yyt_comment 评论表

| 字段 | 类型 | 约束 | 说明 |
| --- | --- | --- | --- |
| comment_id | INTEGER | PRIMARY KEY AUTOINCREMENT | 主键 |
| video_id | INTEGER | NOT NULL FK | 视频 id |
| user_id | INTEGER | NOT NULL FK | 用户 id |
| content | TEXT | NOT NULL | 评论内容 |
| create_time | TEXT | NOT NULL DEFAULT | 评论时间 |

测试数据：14 条，关联不同视频与用户。

## 4. 重建数据库步骤

```bash
cd backend
npm install
npm run db:init
# 输出：yyt_category: 9 rows / yyt_user: 3 rows / yyt_video: 190 rows / yyt_comment: 14 rows
npm start
```

执行顺序：yyt-schema.sql（建表 + 索引）→ yyt-seed.sql（测试数据）。

数据库需要导出为 SQL 交付文件时，执行 `cd backend && node db/yyt-export.js`，会生成根目录的 `24001010730-闫雨桐.sql`（含完整建表语句与全部测试数据）。
