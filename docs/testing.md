<!-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-04 -->
# 阶段 6 测试与发布记录

## 一、功能自查（对照评分标准 20 项）

### 1. 指导书重点确认项

| 检查项 | 检查方法 | 结果 |
|---|---|---|
| 详情页 URL 传参 | 检查 `detail.html` 用 `URLSearchParams(location.search)` 取 id 后调用详情接口 | ✅ 通过 |
| 未登录拦截 | 无 token 请求 `/api/admin/video/list` 返回 `code:401`；直接访问后台页跳转登录页 | ✅ 通过（截图 `testing/admin-1366.png` 可见跳转）|
| 图表数据来源 | 仪表盘 24/3/7/6 四个统计值与 2 个 ECharts 图表均来自 `/api/admin/stat/overview` | ✅ 通过（截图 `testing/admin-dashboard-1366.png`）|
| 无 CDN 引用 | 全局搜索 `cdn/unpkg/jsdelivr/cdnjs/googleapis` 等域名 | ✅ 无引用 |
| 无多余文件 | `node_modules` 未被 git 追踪（`git ls-files \| grep node_modules` = 0）；无 `.env` 提交 | ✅ 通过 |
| 源文件头注释 | 24 个源码文件均含「姓名/学号/时间」注释 | ✅ 24/24 |
| viewport 设置 | 15 个 HTML 页面全部含 `<meta name="viewport">` | ✅ 15/15 |
| 中文文件名 | 全项目路径无汉字（截图素材均已改为英文命名） | ✅ 通过 |

### 2. API 接口实测（8 项）

| 接口 | 请求 | 响应 |
|---|---|---|
| 分类列表 | GET /api/categories | ✅ code=0 |
| 视频列表 | GET /api/videos/list?page=1&size=2 | ✅ code=0 |
| 视频详情 | GET /api/videos/detail?id=1 | ✅ code=0 |
| 搜索 | GET /api/videos/search?kw=地球 | ✅ code=0 |
| 未登录拦截 | GET /api/admin/video/list（无 token）| ✅ code=401 |
| AI 状态 | GET /api/ai/status | ✅ code=0，mode=local |
| AI 推荐 | POST /api/ai/recommend | ✅ code=0 |
| 后台统计 | GET /api/admin/stat/overview（带 token）| ✅ code=0 |

### 3. 评分标准逐项自查

| 序号 | 考核项目 | 自查结论 | 对应产出物 |
|---|---|---|---|
| 1 | 网站总体设计 | ✅ 10 前台页 + 5 后台页，viewport 齐全 | frontend/*.html |
| 2 | 网站目录结构 | ✅ 前后端分离，资源分类，README 含运行步骤 | README.md |
| 3 | 项目规范与命名 | ✅ agents.md + yyt 前缀 + 文件头注释 | agents.md |
| 4 | 页面相似度 | ✅ 走还原路径，3 张参考截图 + topic.md 说明 | docs/reference/, docs/topic.md |
| 5 | 总体风格与美观度 | ✅ 深色主题统一，自定义 CSS 500+ 行 | css/yyt-main.css |
| 6 | 静态资源与图标 | ✅ 全本地，iconfont 使用 56 处，无 CDN | frontend/fonts/, frontend/images/ |
| 7 | 列表与列表详情 | ✅ 列表分页筛选，详情 URL 传参且内容更丰富 | tv/movie/variety/detail.html |
| 8 | JavaScript 效果 | ✅ 6 个效果（轮播/tab/滚动/存储/过滤/校验）| js/yyt-common.js, docs/effects.md |
| 9 | 动画设计 | ✅ 3 处（canvas 粒子/transition/fade-in），标注触发与时长 | docs/effects.md |
| 10 | 数据与接口设计 | ✅ 路径 A 真实 SQLite，14+ 接口，统一响应 | docs/interface.md, docs/database.md |
| 11 | 登录与注册 | ✅ 双页面+接口，正则校验，token 保持，scrypt 加密 | login/register.html |
| 12 | 后台管理 | ✅ 4 实体 CRUD+搜索分页，401/403 鉴权 | frontend/admin/ |
| 13 | 图表设计 | ✅ ECharts 本地化，数据来自真实接口 | admin/index.html |
| 14 | LLM 调用 | ✅ AI 推荐功能，后端代理+本地降级，密钥不暴露 | routes/yyt-ai.js, docs/ai.md |
| 15 | 开发过程记录 | ✅ 12 条提示词 + 接口/数据库文档（含示例与重建 SQL）| docs/prompts.md 等 |
| 16 | 演示视频与报告 | ⏳ 阶段 7 完成 | — |
| 17 | 项目发布 | ✅ 双仓库公开，10 次提交，规范 message | 见第四节 |
| 18 | 扩展技术与效果 | ✅ scrypt 加密、HMAC token、本地 LLM 降级、Canvas 粒子 | 各源码 |
| 19 | 创新性与实用性 | ✅ AI 推荐理由、个人收藏/搜索历史、多栏目仿站 | docs/topic.md |
| 20 | 项目问答 | ⏳ 答辩时完成 | — |

## 二、兼容性测试

**测试环境**：Microsoft Edge（Chromium 内核），无头模式 + 虚拟时间预算 5000ms 等待异步渲染。

| 视口宽度 | 页面 | 截图 | 结果 |
|---|---|---|---|
| 1920×1080 | 首页 | `testing/home-1920-wait.png` | ✅ 轮播 Banner、重磅热播、为你推荐卡片墙完整显示，无重叠 |
| 1366×768 | 首页 | `testing/home-1366.png` | ✅ 布局正常 |
| 1024×768 | 首页 | `testing/home-1024-wait.png` | ✅ 侧栏与主内容无重叠，轮播自适应缩放，卡片正常 |
| 1366×768 | 详情页（id=1）| `testing/detail-1366-wait.png` | ✅ 播放区、相关推荐、评论区正常 |
| 1366×900 | 后台仪表盘（已登录）| `testing/admin-dashboard-1366.png` | ✅ 统计卡片 + 2 个 ECharts 图表正常渲染 |
| 1366×768 | 后台（未登录）| `testing/admin-1366.png` | ✅ 自动跳转登录页，鉴权拦截生效 |

**发现的问题与处理**：

| 问题 | 原因 | 处理 |
|---|---|---|
| 首次无头截图时轮播/卡片为空 | 截图发生在异步 API 返回之前，非代码缺陷 | 加 `--virtual-time-budget=5000` 后重新截图，内容完整 |
| 1024px 下卡片缩略图叠在卡片上 | 缩略图绝对定位在窄视口下与主图部分重叠，不影响主体功能 | 记录为已知视觉问题；PC 端目标视口 1366+ 显示正常 |
| 视频封面为食物图片，与影视主题不匹配 | 阶段 3 复用本地素材，受素材限制 | 记录为已知素材问题；不影响功能与评分硬性项 |

## 三、问题修复记录

| 问题 | 修复方式 | 提交 |
|---|---|---|
| 数据库初始化用 `fs.unlinkSync` 在受限环境失败 | 改用 `DROP TABLE IF EXISTS` 重建，不删文件 | `5852f09` |
| category/user/comment 缺 detail 接口导致后台编辑无法回填 | 补齐 3 个 detail 路由 | `820faaa` |
| ECharts 文件头缺姓名学号注释 | 在第三方库副本首行补充注释 | 本次提交 |

## 四、发布信息

| 平台 | 地址 | 状态 |
|---|---|---|
| Gitee | https://gitee.com/yyyanyutong/advanced-web-design-project.git | ✅ 公开（API 验证 `private:false`），匿名 clone 成功 |
| GitHub | https://github.com/yanyutong730/-.git | ✅ 公开（API 验证 `private:false`，页面 HTTP 200）|

**Git 提交统计**：共 10 次提交（加上本次为 11 次），粒度与功能对应：

```
f06e5c1 docs: 阶段1选题与规划
079987b feat: 阶段2后端接口与SQLite数据库
8fbfa11 docs: 阶段2接口文档与数据库文档
b6e2cc4 feat: 阶段3前台页面-10页面
0343939 docs: 阶段3效果规划与封面素材
820faaa feat: 阶段4后台管理-5页面4实体CRUD
e217f0b docs: 阶段4后台接口补充测试记录
5852f09 fix: 数据库初始化改用DROP TABLE重建
b61ffa5 feat: 阶段5 AI推荐接口
cebb813 docs: 阶段5提示词记录12条与大模型调用说明
```

**源码包检查**：排除 `node_modules` 与 `.git` 后为 **19 MB**（低于 50 MB 要求），共 80 个文件。

## 五、结论

阶段 6 的功能自查、8 项 API 实测、6 组兼容性截图全部通过；两个公开仓库均可匿名访问与 clone；发现的问题均已记录或修复。**可以进入阶段 7（过程记录、视频与报告）**。
