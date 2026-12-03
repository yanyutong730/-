<!-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-03 -->
# agents.md — 项目规则（AI 协作与代码规范）

本文件是《高级网页设计 I》三级项目的开发规则，所有源码、AI 生成代码与人工修改均须遵守。

## 1. 项目基本信息

- 项目名称：腾讯视频（仿腾讯视频 PC 端）视频网站
- 选题人：闫雨桐（学号 24001010730）
- 端：PC 端（不做移动端响应式，viewport 正确设置即可）
- 技术路径：路径 A —— 真实后端（Node.js + Express）+ 真实数据库（SQLite）
- 发布：Gitee 公开仓库 https://gitee.com/yyyanyutong/advanced-web-design-project.git

## 2. 命名约定（所有类名、变量、函数、表名以本人姓或名拼音 yyt 开头）

以下前缀强制使用 `yyt`（姓"闫"与名"雨桐"拼音首字母）：

| 对象 | 约定 | 示例 |
| --- | --- | --- |
| CSS 类名 | `yyt-` + 语义 | `.yyt-header`、`.yyt-card`、`.yyt-nav` |
| JS 变量 | `yyt` + 驼峰 | `yytVideoList`、`yytCurrentPage` |
| JS 函数 | `yyt` + 动词/驼峰 | `yytFetchList()`、`yytRenderCards()` |
| JS 常量 | `YYT_` + 大写 | `YYT_API_BASE`、`YYT_PAGE_SIZE` |
| 数据库表 | `yyt_` + 名词 | `yyt_video`、`yyt_category`、`yyt_user` |
| 数据库字段 | 常规 snake_case 即可 | `video_id`、`category_id` |
| CSS 文件 | `yyt-` + 用途 | `yyt-main.css` |
| JS 文件 | `yyt-` + 用途 | `yyt-common.js` |
| 接口路径 | `/api/...`，RESTful 风格 | `/api/videos/list` |

## 3. 目录约定

```
yyt三级项目/
├── frontend/               # 前台静态资源（前端）
│   ├── index.html          # 首页
│   ├── tv.html             # 电视剧列表页
│   ├── movie.html          # 电影列表页
│   ├── variety.html        # 综艺列表页
│   ├── detail.html         # 详情页（URL 传参 id）
│   ├── search.html         # 搜索结果页
│   ├── login.html          # 登录页
│   ├── register.html       # 注册页
│   ├── profile.html        # 个人中心
│   ├── about.html          # 关于我们
│   ├── css/yyt-main.css    # 全局样式（共用一个外部 CSS）
│   ├── js/yyt-common.js    # 公共脚本
│   ├── js/yyt-*.js         # 各页面脚本
│   ├── images/             # 本地图片素材
│   └── fonts/              # 本地 iconfont 字体文件
├── backend/                # 后端（Express + SQLite）
│   ├── app.js              # 入口
│   ├── routes/             # 路由
│   ├── middleware/         # 鉴权中间件
│   ├── db/                 # 建表 SQL 与数据库文件
│   └── package.json
├── docs/                   # 文档
│   ├── reference/          # 参考截图（页面相似度依据）
│   ├── topic.md            # 选题说明
│   ├── pages.md            # 页面清单
│   ├── interface.md        # 接口文档
│   ├── database.md         # 数据库文档
│   └── prompts.md          # 提示词记录
├── agents.md
└── README.md
```

- 所有文件名与目录名一律使用英文，禁止汉字命名。
- 前台页面统一放在 `frontend/`，后端代码统一放在 `backend/`，前后端分离。
- 图片、图标、字体全部放本地目录，禁止 CDN，禁止用带文字的截图充当页面图片。

## 4. 代码风格

- HTML：语义化标签，缩进 2 空格；`<head>` 必须含 viewport 与文件头注释。
- CSS：一个规则一行，属性按 布局 → 盒模型 → 文字 → 视觉 顺序书写。
- JavaScript：ES6+，使用 `const`/`let`，禁止 `var`；分号结尾；异步统一用 fetch + async/await。
- 每个源文件顶部必须有注释块，写明：姓名、学号、时间。
- 接口响应统一格式：`{ "code": 0, "message": "ok", "data": {...} }`，未登录为 `code: 401`。
- Git 提交信息使用 Conventional Commits：`feat:` / `fix:` / `docs:` / `chore:`，每完成一个功能提交一次，禁止一次性 push。

## 5. AI 协作约定

- 每次向 AI 提问后，将提示词追加到 `docs/prompts.md`，记录时间、模型、提示词全文、产出与修改。
- AI 生成的代码须逐行验证，确认命名符合本文件第 2 节约定后再合入。
