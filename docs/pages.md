<!-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-03 -->
# 页面清单

## 表 1 前台页面清单（13 页，后台管理页另计）

| 序号 | 页面文件 | 页面名称 | 层级 | 是否必选 | 主要功能 |
| --- | --- | --- | --- | --- | --- |
| 1 | index.html | 首页 | 一级 | 必选 | 左侧固定导航、顶部搜索、轮播 Banner、重磅热播、为你推荐、页脚 |
| 2 | tv.html | 电视剧列表页 | 二级 | 必选 | 分类 tab 筛选、卡片列表、分页 |
| 3 | movie.html | 电影列表页 | 二级 | 必选 | 分类 tab 筛选、卡片列表、分页 |
| 4 | variety.html | 综艺列表页 | 二级 | 必选 | 分类 tab 筛选、卡片列表、分页 |
| 5 | detail.html | 视频详情页 | 三级 | 必选 | URL 传参取 id、播放区、简介、相关推荐 |
| 6 | play.html | 在线播放页 | 三级 | 自选 | 播放器、选集列表（分集/分期）、VIP/SVIP/点映角标、会员拦截弹层、相关推荐 |
| 7 | search.html | 搜索结果页 | — | 必选 | 关键词搜索、结果过滤、分页 |
| 8 | login.html | 登录页 | — | 必选 | 表单校验、登录接口、token 保持 |
| 9 | register.html | 注册页 | — | 必选 | 表单校验、注册接口 |
| 10 | profile.html | 个人中心（我的） | — | 必选 | 用户信息、观看历史、收藏、购买会员入口 |
| 11 | about.html | 关于我们 | — | 自选 | 静态信息展示 |
| 12 | vip.html | VIP 会员页 | — | 自选 | 会员横幅、权益卡片、套餐选择与开通交互 |
| 13 | explore.html | 探索页（顶部图标栏） | — | 自选 | URL tab 参数驱动：游戏/快捷访问/历史/创作/应用，快捷入口与搜索历史 |

## 页面跳转关系

```
首页 index.html
├─ 左侧导航 → tv.html / movie.html / variety.html（列表页）
├─ 卡片点击 → detail.html?id=3（详情页，URL 传参）
├─ 轮播封面/立即播放 → play.html?id=N（在线播放与选集，封面整图可点）
├─ 搜索框 → search.html?kw=xxx（搜索结果页）
├─ 顶部登录 → login.html → 成功后回跳来源页
│              └─ 注册入口 → register.html
├─ 头像 → profile.html（个人中心，需登录；含购买会员入口 → vip.html）
├─ 顶部图标栏 → vip.html / explore.html?tab=game|shortcut|history|creator|app
├─ VIP会员入口 → vip.html（会员权益与套餐）
└─ 页脚 → about.html
列表页卡片 → detail.html?id=N
详情页立即播放 → play.html?id=N（选集页）
播放页受限集 → 未登录跳 login.html；已登录弹开通会员 → vip.html
详情页相关推荐 → detail.html?id=M
后台入口（登录后可见）→ admin/index.html
```

## 表 2 后台管理页面清单（不计入前台 10 页）

| 序号 | 页面文件 | 页面名称 | 主要功能 |
| --- | --- | --- | --- |
| 1 | admin/index.html | 仪表盘 | ECharts 图表（分类数量、近 7 天新增），数据来自统计接口 |
| 2 | admin/video.html | 视频管理 | 列表、搜索、分页、新增、编辑、删除 |
| 3 | admin/category.html | 分类管理 | 列表、搜索、分页、新增、编辑、删除 |
| 4 | admin/user.html | 用户管理 | 列表、搜索、分页、新增、编辑、删除 |
| 5 | admin/comment.html | 评论管理 | 列表、搜索、分页、新增、编辑、删除 |
