<!-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-03 -->
# 接口文档

## 通用说明

- Base URL：`http://localhost:3000`
- 响应格式统一：`{ "code": 0, "message": "ok", "data": {...} }`
- 错误码：`0` 成功；`400` 参数错误；`401` 未登录；`403` 无权限；`404` 不存在；`409` 冲突
- 鉴权：后台接口须在请求头携带 `Authorization: Bearer <token>`

---

## 一、前台接口

### 1. 分类列表
- **GET** `/api/categories`
- 请求参数：无
- 响应示例：
```json
{ "code": 0, "message": "ok", "data": [
  { "category_id": 1, "category_name": "电视剧", "category_desc": "热播电视剧集" },
  { "category_id": 2, "category_name": "电影", "category_desc": "院线经典电影" }
] }
```

### 2. 首页轮播（用户指定的 7 张横版海报）
- **GET** `/api/videos/banners`
- 按指定顺序返回 7 部轮播：双轨 → 你好星期六 → 海绵宝宝 → 疯狂动物城 → 这是我的西游 → 逐玉 → 青春环游记（双轨排第一），无请求参数。
- 封面使用专属横版 `banner-*.jpg`，前端铺满展示 + 左侧渐变文案；缩略图导航条同步显示 7 张。
- 响应示例：
```json
{ "code": 0, "message": "ok", "data": [
  { "video_id": 1, "title": "醉梦", "cover": "images/cover-zuimeng.jpg", "category_name": "电视剧" },
  { "video_id": 12, "title": "一年一度喜剧大赛", "cover": "images/cover-yinian.jpg", "category_name": "综艺" }
] }
```

### 3. 视频列表（分页/分类筛选）
- **GET** `/api/videos/list?page=1&size=12&categoryId=1&hot=1`
- 请求参数：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| page | int | 否 | 页码，默认 1 |
| size | int | 否 | 每页条数，默认 12，最大 50 |
| categoryId | int | 否 | 分类 id，不传为全部 |
| hot | 0/1 | 否 | 传 1 只返回重磅热播 |

- 响应示例：
```json
{ "code": 0, "message": "ok", "data": {
  "list": [ { "video_id": 24, "title": "月亮上的仙人掌", "category_name": "短剧", "tags": "短剧,爱情,都市", "views": 140000 } ],
  "total": 24, "page": 1, "size": 12
} }
```

### 3. 视频详情（URL 传参 id）
- **GET** `/api/videos/detail?id=1`
- 请求参数：`id`（视频 id，必填）
- 响应示例：
```json
{ "code": 0, "message": "ok", "data": {
  "video_id": 1, "title": "庆余年 第二季", "category_name": "电视剧",
  "description": "范闲再度卷入朝堂风云……", "duration": "45分钟", "area": "中国大陆",
  "year": 2026, "tags": "古装,权谋,热播", "views": 1280001,
  "related": [ { "video_id": 3, "title": "长相思 第二季" } ]
} }
```

### 4. 搜索
- **GET** `/api/videos/search?kw=航拍中国&page=1&size=12`
- 请求参数：`kw`（关键词）、page、size
- 精准搜索：关键词按空白/逗号拆词，仅匹配标题、标签、分类名三个字段（不再匹配简介/地区，避免无关影片被简介里的字误召回）；多词元为 AND（都命中），按相关度排序（标题完全匹配 > 标题命中 > 标签 > 分类），再按播放量兜底。
- 响应示例：
```json
{ "code": 0, "message": "ok", "data": {
  "list": [ { "video_id": 6, "title": "流浪地球2", "category_name": "电影" } ],
  "total": 1, "page": 1, "size": 12, "kw": "流浪地球"
} }
```

### 5. 评论列表
- **GET** `/api/comments/list?videoId=1`
- 响应示例：
```json
{ "code": 0, "message": "ok", "data": [
  { "comment_id": 1, "content": "第二季太精彩了！", "nickname": "雨桐", "create_time": "2026-12-03 14:24:30" }
] }
```

### 6. 发表评论（需登录）
- **POST** `/api/comments/add`，Header 携带 token
- 请求体：`{ "videoId": 1, "content": "好看！" }`

### 7. 注册
- **POST** `/api/user/register`
- 请求体：`{ "username": "newuser01", "password": "123456", "nickname": "新用户", "phone": "", "email": "new@yyt.com" }`
- 校验：用户名 3-20 位字母数字下划线；密码 ≥6 位；手机号 `1[3-9]\d{9}`；邮箱格式
- 响应示例：`{ "code": 0, "message": "注册成功", "data": { "userId": 4, "username": "newuser01" } }`

### 8. 登录
- **POST** `/api/user/login`
- 请求体：`{ "username": "yytadmin", "password": "123456" }`
- 响应示例：
```json
{ "code": 0, "message": "登录成功", "data": {
  "token": "eyJ1c2VySWQiOjEsInVzZXJuYW1lIjoieXl0YWRtaW4i...",
  "user": { "userId": 1, "username": "yytadmin", "nickname": "管理员", "role": "admin" }
} }
```

### 9. 当前用户信息（需登录）
- **GET** `/api/user/profile`，Header 携带 token
- 响应示例：`{ "code": 0, "message": "ok", "data": { "user_id": 1, "username": "yytadmin", "nickname": "管理员", "role": "admin" } }`

---

## 二、后台管理接口（全部需 `Authorization: Bearer <token>` 且 role=admin）

> 未携带 token 返回 `{ "code": 401, "message": "未登录或登录已过期", "data": null }`；普通用户返回 403。

### 10. 视频管理
| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/admin/video/list?page=1&size=10&kw=` | 列表+搜索+分页 |
| GET | `/api/admin/video/detail?id=1` | 详情 |
| POST | `/api/admin/video/add` | 新增 |
| PUT | `/api/admin/video/1` | 修改 |
| DELETE | `/api/admin/video/1` | 删除（同时清理关联评论） |

新增/修改请求体示例：
```json
{ "title": "新视频", "category_id": 1, "cover": "", "description": "简介", "duration": "45分钟", "area": "中国大陆", "year": 2026, "tags": "热播", "hot": 1, "views": 0 }
```

### 11. 分类管理
| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/admin/category/list?page=1&size=10&kw=` | 列表+搜索+分页 |
| POST | `/api/admin/category/add` | 新增 `{ "category_name": "新分类", "category_desc": "描述" }` |
| PUT | `/api/admin/category/1` | 修改 |
| DELETE | `/api/admin/category/1` | 删除（有视频时拒绝） |

### 12. 用户管理
| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/admin/user/list?page=1&size=10&kw=` | 列表+搜索+分页 |
| POST | `/api/admin/user/add` | 新增（密码自动加密） |
| PUT | `/api/admin/user/1` | 修改（密码留空则不改） |
| DELETE | `/api/admin/user/1` | 删除（不能删当前账号） |

### 13. 评论管理
| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/admin/comment/list?page=1&size=10&kw=` | 列表+搜索+分页 |
| POST | `/api/admin/comment/add` | 新增 |
| PUT | `/api/admin/comment/1` | 修改 |
| DELETE | `/api/admin/comment/1` | 删除 |

### 14. 仪表盘统计
- **GET** `/api/admin/stat/overview`
- 响应示例：
```json
{ "code": 0, "message": "ok", "data": {
  "total": { "videos": 24, "users": 3, "comments": 7, "categories": 6 },
  "videosByCategory": [ { "name": "电视剧", "value": 4 }, { "name": "电影", "value": 4 } ],
  "recent7": [ { "day": "2026-12-03", "value": 24 } ]
} }
```

---

## 三、接口测试记录（2026-12-03 实测）

| 序号 | 接口 | 方法 | 结果 |
| --- | --- | --- | --- |
| 1 | /api/categories | GET | ✅ code=0，返回 6 个分类 |
| 2 | /api/videos/list | GET | ✅ code=0，total=24 |
| 3 | /api/videos/detail?id=1 | GET | ✅ code=0，含 related 数组 |
| 4 | /api/videos/search?kw=流浪地球 | GET | ✅ code=0，命中 1 条 |
| 5 | /api/admin/video/list（无 token） | GET | ✅ code=401 拦截成功 |
| 6 | /api/user/login | POST | ✅ code=0，返回 token |
| 7 | /api/admin/stat/overview（带 token） | GET | ✅ code=0，图表真实数据 |
| 8 | /api/user/register | POST | ✅ code=0，userId=4 |

## 四、阶段 4 补充测试记录（2026-12-03）

| 序号 | 接口 | 方法 | 结果 |
| --- | --- | --- | --- |
| 9 | /api/admin/video/list | GET | ✅ code=0，分页返回 |
| 10 | /api/admin/category/list | GET | ✅ code=0，6 个分类 |
| 11 | /api/admin/user/list | GET | ✅ code=0，用户列表 |
| 12 | /api/admin/comment/list | GET | ✅ code=0，评论列表 |
| 13 | /api/admin/category/detail?id=1 | GET | ✅ code=0，编辑回填数据 |
| 14 | /api/admin/user/detail?id=1 | GET | ✅ code=0 |
| 15 | /api/admin/comment/detail?id=1 | GET | ✅ code=0 |
| 16 | /api/admin/stat/overview | GET | ✅ code=0，图表真实数据 |
| 17 | /api/admin/category/add → put → delete | POST/PUT/DELETE | ✅ 新增ID=7、修改、删除全部成功 |
| 18 | /api/admin/category/list（无 token） | GET | ✅ code=401 拦截 |
| 19 | /api/admin/category/list（普通用户 token） | GET | ✅ code=403 拦截 |

### 后台 detail 接口补充

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/admin/category/detail?id=1` | 分类详情（编辑回填） |
| GET | `/api/admin/user/detail?id=1` | 用户详情（不含密码） |
| GET | `/api/admin/comment/detail?id=1` | 评论详情（编辑回填） |

## 五、阶段补充：轮播接口测试记录（2026-12-13）

| 序号 | 接口 | 方法 | 结果 |
| --- | --- | --- | --- |
| 20 | /api/categories | GET | ✅ code=0，返回 7 个分类（新增少儿） |
| 21 | /api/videos/banners | GET | ✅ code=0，返回 4 张轮播（电视剧/综艺/动漫/少儿各一张真实海报） |
| 22 | /api/videos/list?categoryId=7 | GET | ✅ code=0，少儿 13 部 |
| 23 | /api/videos/list?categoryId=4 | GET | ✅ code=0，动漫 5 部真实海报 |

## 六、阶段补充：纪录片/NBA/体育素材接入（2026-12-13）

| 序号 | 接口 | 方法 | 结果 |
| --- | --- | --- | --- |
| 24 | /api/categories | GET | ✅ code=0，返回 9 个分类（新增 NBA、体育） |
| 25 | /api/videos/banners | GET | ✅ code=0，返回 8 张轮播（电视剧/电影/综艺/动漫/纪录片/少儿/NBA/体育各一张真实海报） |
| 26 | /api/videos/list?categoryId=5 | GET | ✅ code=0，纪录片 10 部真实海报 |
| 27 | /api/videos/list?categoryId=8 | GET | ✅ code=0，NBA 10 部真实海报 |
| 28 | /api/videos/list?categoryId=9 | GET | ✅ code=0，体育 10 部真实海报 |

## 七、阶段补充：体验问题修复（2026-12-13）

| 问题 | 修复说明 |
| --- | --- |
| 为你推荐空白 | 首页推荐 tab 原用虚构词（旅行节目/美食文化等）导致搜索 0 条，改为真实标签（热播/喜剧/悬疑/励志/体育/爱情），实测分别命中 4/8/7/12/10/17 条 |
| 轮播封面异常 | 竖版海报曾以 contain 右对齐只露窄条、左侧纯黑；改为「海报虚化铺满背景 + 前景完整竖版海报卡片 + 左侧文案」，缩略图导航独立成行不遮挡 |
| 搜索不精准 | /api/videos/search 改为多字段分词匹配 + 相关度排序（原仅标题/标签整词 LIKE）；实测 航拍中国→2、篮球→10、哪吒→1、中国大陆→85 |
| VIP 会员页 | 新建 vip.html（金色主题会员横幅 + 6 项权益 + 3 档套餐 + 开通交互），全站 VIP 入口由 href="#" 统一指向该页 |

## 八、阶段补充：电视剧素材扩充（2026-12-13）
| 测试项 | 结果 |
| --- | --- |
| /api/videos/list?categoryId=1 | ✅ code=0，电视剧 65 部（原 7 部 + 新增 58 部真实海报，全部竖版 contain 自适应） |
| 新增电视剧海报 | ✅ 58 张按中文全名精确映射为 tv-*.jpg 英文文件名，图文一一对应无错位 |
| 数据库口径 | ✅ 视频总数 174（原 116 + 58），9 分类 / 14 评论不变；新增视频追加在末尾，评论引用 video_id 全部有效 |
| 导出 SQL | ✅ 24001010730-闫雨桐.sql 含 174 条视频，校验通过；新增 db/yyt-tv-import.js 素材导入工具 |

## 九、阶段补充：综艺素材扩充（2026-12-13）
| 测试项 | 结果 |
| --- | --- |
| /api/videos/list?categoryId=3 | ✅ code=0，综艺 27 部（原 11 部 + 新增 16 部真实海报，全部竖版 contain 自适应） |
| 新增综艺海报 | ✅ 16 张按中文全名精确映射为 zy-*.jpg 英文文件名，图文一一对应无错位 |
| 数据库口径 | ✅ 视频总数 190（原 174 + 16），9 分类 / 14 评论不变；新增视频追加末尾，评论引用 video_id 全部有效 |
| 导出 SQL | ✅ 24001010730-闫雨桐.sql 含 190 条视频，校验通过；新增 db/yyt-zy-import.js 素材导入工具 |

## 十、阶段补充：轮播图更换（2026-12-13）
| 测试项 | 结果 |
| --- | --- |
| /api/videos/banners | ✅ code=0，返回 7 张轮播，顺序：双轨(第一) → 你好星期六 → 海绵宝宝 → 疯狂动物城 → 这是我的西游 → 逐玉 → 青春环游记 |
| 横版适配 | ✅ 7 张为横版海报(16:9/4:3)，轮播改为横版图铺满主视觉 + 左侧渐变文案；缩略图用 object-fit:cover 横版展示 |
| 验证截图 | ✅ docs/testing/banner-shuanggui.png：双轨横版清晰铺满、标题可读、7 缩略图首张高亮 |

## 十一、阶段补充：轮播图与视频库解耦（2026-12-13）
| 调整项 | 结果 |
| --- | --- |
| 需求 | 轮播图只放在轮播，不出现在其他位置 |
| 问题 | 上一版为让 7 张轮播都能跳转详情，补录了"这是我的西游""青春环游记"两部视频并直接以 banner-*.jpg 作封面，导致轮播图出现在重磅热播与综艺分类页 |
| 修复 | ✅ 删除这两部补录视频；banners 接口改为静态 7 条轮播配置（轮播专属，不写视频表），5 条关联同名视频取分类/简介/跳转 ID，2 条无关联视频用占位数据 video_id=0 |
| 前端兼容 | ✅ video_id=0 的轮播项按钮显示"查看相关"并跳转 search.html?kw=片名，不再出现 detail.html?id=0 无效链接 |
| 校验 | ✅ 全量 190 条视频列表中无任何 banner-* 封面；banners 仍返回 7 张、双轨第一；视频总数 190，9 分类 / 14 评论不变 |
| 验证截图 | ✅ docs/testing/banner-only.png：轮播双轨横版铺满、7 缩略图首张高亮，重磅热播区恢复为竖版海报、无横版轮播图混入 |

## 十二、阶段补充：播放选集与体验优化（2026-12-14）
| 优化项 | 说明 |
| --- | --- |
| 在线播放页 play.html | 新增播放器（模拟播放/进度条）+ 选集面板（剧集分两组、VIP/SVIP/点映角标）；受限集未登录跳登录、已登录弹开通会员；电影整片标 VIP。轮播封面与"立即播放"统一跳转该页 |
| 搜索精准度 | /api/videos/search 去掉简介/地区匹配，仅标题/标签/分类名；多词元改 AND。搜"喜"不再因简介误召回无关影片，结果按标题命中>标签>分类相关度排序 |
| 顶部图标栏 | 会员→vip.html；游戏/快捷访问/历史/创作/应用→explore.html?tab=*（通用探索页，真实读取 localStorage 搜索历史） |
| 个人中心 | profile.html 新增"开通腾讯视频会员"金色横幅→vip.html |
| 轮播显示 | 轮播恢复横版海报整图铺满（cover/center）+ 左侧渐变文案；封面整图可点击跳转播放 |

## 十三、阶段补充：图形验证码（2026-12-14）
| 项目 | 说明 |
| --- | --- |
| 接口 | `GET /api/captcha` → `{ code:0, data:{ captchaId, image, ttl } }`，image 为 SVG DataURL |
| 实现 | 纯 Node 本地生成 SVG（彩色字符 + 干扰线 + 噪点），零第三方依赖、无 CDN；字符表去掉 0/O/1/I 易混淆字符 |
| 校验 | 登录/注册提交携带 `captchaId` + `captcha`；后端 `yytVerifyCaptcha` 5 分钟过期、大小写不敏感、**一次性消费**（无论对错即删除，防暴力破解） |
| 兼容性 | 不传验证码字段时接口仍放行，兼容早期接口文档与 Apifox 测试示例；前端登录/注册页强制填写并校验 |
| 测试 | ✅ 生成成功（字符识别正确）；错误验证码→400 拒绝；正确验证码→登录成功；重复使用→400 拒绝；注册页错误/正确验证码校验均通过 |
| 验证截图 | `docs/testing/captcha-page.png`：登录页图形验证码显示（彩色字符+干扰线），点击图片刷新 |


## 十四、阶段补充：接入真实大模型（2026-12-14）
| 项目 | 说明 |
| --- | --- |
| 平台 | 硅基流动（SiliconFlow），OpenAI 兼容接口 `https://api.siliconflow.cn/v1` |
| 模型 | `Qwen/Qwen2.5-7B-Instruct`（账号可用 91 个模型，选轻量稳定款） |
| 配置 | 密钥仅存服务端 `backend/.env`（已在 .gitignore，不进仓库）；`yyt-env.js` 纯 Node 加载，零第三方依赖 |
| 接口 | `GET /api/ai/status` 返回 `mode:llm`；`POST /api/ai/recommend` 由 LLM 实时生成推荐理由 |
| 安全 | 密钥只在服务端读取，前端无法访问；未配置或调用失败自动降级到本地算法，保证功能可演示 |
| 实测 | ✅ status=llm；`双轨` 推荐理由返回 `source:llm`、`model:Qwen/Qwen2.5-7B-Instruct`，内容为模型实时生成（非模板） |


## 十五、阶段补充：AI 观影助手问答（2026-12-14）
| 项目 | 说明 |
| --- | --- |
| 接口 | `POST /api/ai/ask`，body 传 `{ title, tags, category, description, question }`，返回 `{ answer, source, model }` |
| 功能 | 在视频详情页底部"AI 观影助手·小腾"面板，用户输入任意关于本片的问题（或点快捷问题），大模型结合影片信息实时回答 |
| 提示词 | 把片名/分类/标签/简介 + 用户问题一起发给 LLM，要求 120 字内、亲切口吻、不编造剧情细节 |
| 交互 | 对话式展示（我的提问 + 小腾回答），发送按钮 loading 态，输入框回车即发送，4 个快捷问题按钮 |
| 降级 | 未配置密钥或调用失败时用 `yytLocalAsk` 本地规则回答（按问题关键词匹配剧情/好看/演员/结局/会员等），功能始终可演示 |
| 校验 | 标题必填且≤100字、问题必填且≤300字，非法返回 400 |
| 实测 | ✅ 问题"这部剧主要讲什么？值得看吗？"→ `source:llm`、模型基于《醉梦》剧情实时作答；空问题→400；前端点快捷问题→对话区出现提问+回答两条，按钮正确复原 |
