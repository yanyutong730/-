<!-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-03（2026-12-07 补充图标整合） -->
# JavaScript 效果与动画规划

## 图标字体说明（2026-12-07 补充）
项目使用两套本地图标字体，均无 CDN：
- `frontend/fonts/iconfont.*`：主图标字体（分类、浏览、我的等），`.yyt-icon` 类以 Unicode 实体引用。
- `frontend/fonts/iconfont-extra.*`：补充图标字体（会员、游戏、快捷访问、历史、创作、应用管理），`.yyt-icon-extra` 类引用。通过 `yyt-common.js` 的 `yytInitHeaderTools()` 在页头统一注入「会员/游戏/快捷访问/历史/创作/应用」图标工具条，各页面无需重复改 HTML。


## 表 3 JavaScript 效果（6 个，覆盖 6 种类型）

| 编号 | 类型 | 效果 | 用途 | 触发方式 | 实现位置 |
| --- | --- | --- | --- | --- | --- |
| 1 | JS | 轮播图 | 首页 Banner 自动/手动切换，7 张指定横版海报（双轨第一） | 自动 3s 播放 + 左右箭头 + 指示点/缩略图 + 缩放动效 | `yyt-common.js` `yytInitBanner()`，index.html，数据源 `/api/videos/banners` |
| 2 | JS | tab 选项卡 | 重磅热播分类切换、为你推荐分类切换、列表页分类切换 | 点击标签 | `yytInitTabs()`，index/tv/movie/variety.html |
| 3 | JS | 滚动监听 | 导航吸顶阴影、返回顶部按钮显隐 | window scroll 事件 | `yytInitScroll()`，全页面 |
| 4 | JS | 本地存储 | 搜索历史、收藏视频、登录态保持 | 输入/点击时读写 localStorage | `yytSaveHistory()`/收藏逻辑，search/detail/profile.html |
| 5 | JS | 搜索过滤 | 列表页与搜索结果页关键词实时过滤 | input 事件 | `yytInitFilter()`，tv/movie/variety/search.html |
| 6 | JS | 表单校验 | 登录/注册页用户名、密码、手机、邮箱正则校验 | submit 事件 | `yytValidateField()`，login/register.html |

## 图片自适应显示（竖版海报完整呈现）

所有视频封面均为竖版海报素材，为保证整张海报完整显示、不被裁切，统一采用以下方案：
- 卡片封面容器 `.yyt-card-cover` 使用 `aspect-ratio: 3/4` 竖版比例，图片 `object-fit: contain` + 深色底填充留白，海报完整可见（如少儿「芭比」不再只露一半）。
- 首页轮播使用 7 张专属横版海报（banner-*.jpg），`.yyt-banner-bg` 以 `background-size: cover` 铺满主视觉，左侧渐变遮罩承载标题文案；缩略图用 `object-fit: cover` 横版展示，容器加 `overflow-x: auto` 兜底避免溢出。轮播图为轮播专属素材，不写入视频表，故不会出现在卡片、分类页或详情页。
- 详情页播放器采用 `contain`，确保任意比例素材自适应完整显示。
- 圆形头像保留 `object-fit: cover`（符合头像裁切惯例，非视频封面）。
- 纪录片（doc-）、NBA（nba-）、体育（sport-）三批素材共 30 张真实海报已全部接入，沿用同一套 `contain` 自适应方案。

## 表 4 动画设计（3 处，覆盖 3 种类型）

| 编号 | 类型 | 效果 | 触发条件 | 时长/缓动 | 实现位置 |
| --- | --- | --- | --- | --- | --- |
| 1 | Canvas | 粒子背景 | 页面加载后 requestAnimationFrame 持续绘制 | 持续动画 | `yytInitCanvas()`，全页面 `<canvas id="yyt-canvas">` |
| 2 | transition | 卡片悬停上浮 + 封面缩放、按钮悬停反馈 | 鼠标 hover | 0.3s ease / 0.5s ease | `yyt-main.css` `.yyt-card:hover` 等 |
| 3 | animation | 内容淡入 `yyt-fade-in`、轮播指示点呼吸 `yyt-pulse` | 页面加载/自动播放 | 0.5s ease / 1.5s ease-in-out infinite | `yyt-main.css` @keyframes |

## 页面与文件对应关系

| 页面 | 调用的 JS 效果 | 动画 |
| --- | --- | --- |
| index.html | 1 轮播、2 tab、3 滚动、4 本地存储、5 过滤 | Canvas + transition + fade-in |
| tv/movie/variety.html | 2 tab、3 滚动、5 过滤、4 本地存储 | Canvas + transition + fade-in |
| detail.html | 3 滚动、4 收藏、6 表单（评论） | Canvas + transition + fade-in |
| search.html | 3 滚动、4 历史、5 过滤 | Canvas + transition + fade-in |
| login/register.html | 6 表单校验、3 滚动 | Canvas + transition + fade-in |
| profile.html | 4 本地存储、3 滚动 | Canvas + transition + fade-in |
| about.html | 3 滚动 | Canvas + fade-in |
