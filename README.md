<!-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-03 -->
# 腾讯视频（仿腾讯视频 PC 端）—《高级网页设计 I》三级项目

## 一、项目概况

本项目以腾讯视频 PC 端为模仿对象，实现一个视频网站，包含前台页面与后台管理。

- 选题：腾讯视频（视频网站）
- 端：PC 端
- 后端路径：路径 A —— Node.js + Express + SQLite 真实数据库
- 选题人：闫雨桐（学号 24001010730）

## 二、技术架构

| 层 | 技术 |
| --- | --- |
| 表现层 | HTML5 + CSS3 + 原生 JavaScript（ES6+），Flex/Grid 布局 |
| 动效 | CSS transition / animation + Canvas，Swiper 轮播（本地） |
| 数据层 | Node.js + Express REST API + SQLite（better-sqlite3） |
| 鉴权 | HMAC token + localStorage 保持登录态，scrypt 加盐密码哈希，SVG 图形验证码（一次性），后端中间件拦截 401 |
| 图表 | ECharts（本地文件），数据来自统计接口 |
| 大模型 | 阿里云百炼 / 火山引擎免费额度，智能推荐或 AI 客服（密钥仅存后端） |
| 版本管理 | Git + Gitee 公开仓库 |

## 三、目录结构

```
frontend/   前台页面与静态资源（HTML / CSS / JS / images / fonts）
backend/    后端服务（Express 路由、鉴权中间件、SQLite 数据库）
docs/       项目文档（选题说明、页面清单、接口文档、数据库文档、提示词记录、参考截图）
```

详见 `agents.md`。

## 四、本地运行步骤

> **最快方式（推荐）**：直接双击项目根目录下的 `一键启动.bat`，它会自动启动后端服务并打开浏览器访问 `http://localhost:3000/index.html`。使用期间保持弹出的黑色窗口开启，关闭该窗口即停止服务。前提是已安装 Node.js（18+）。

如需手动启动，按下列步骤：

1. 安装 Node.js（18+），在项目根目录执行：

   ```bash
   cd backend
   npm install
   ```

2. 初始化数据库（执行建表 SQL，导入测试数据）：

   ```bash
   npm run db:init
   ```

3. 启动后端服务（默认端口 3000）：

   ```bash
   npm start
   ```

4. 用浏览器打开 `frontend/index.html`（或启动静态服务后访问 `http://localhost:3000`）。

5. 接口测试：使用 Apifox / Postman 访问 `http://localhost:3000/api/...`。

## 五、成果物

- Git 仓库（Gitee，公开）：https://gitee.com/yyyanyutong/advanced-web-design-project.git
- Git 仓库（GitHub，公开）：https://github.com/yanyutong730/-.git
- 页面清单：`docs/pages.md`
- 接口文档：`docs/interface.md`
- 数据库文档：`docs/database.md`
- 提示词记录：`docs/prompts.md`
- AI 调用说明：`docs/ai.md`
- 测试与发布记录：`docs/testing.md`（含兼容性截图 `docs/testing/`）
- 视频脚本与录制指引：`docs/video-script.md`

## 六、提交成果物（按学号-姓名命名）

| 成果物 | 文件 |
|---|---|
| 项目报告（Word / PDF）| `24001010730-闫雨桐.docx` / `.pdf` |
| 源码包（23 MB，不含 node_modules/.git/.env）| `24001010730-闫雨桐.zip` |
| 提示词记录 | `24001010730-闫雨桐-prompt.md` |
| 接口文档 | `24001010730-闫雨桐-interface.md` |
| 数据库文档 | `24001010730-闫雨桐-database.md` |
| 数据库导出（含建表与测试数据）| `24001010730-闫雨桐.sql` |
| 演示视频 | `24001010730-闫雨桐.mp4`（需本人按 `docs/video-script.md` 录制，1–3 分钟）|

> 注：视频需本人出镜或语音讲解，脚本已写好，录制后放入项目根目录即可。
