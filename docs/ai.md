<!-- 姓名：闫雨桐  学号：24001010730  时间：2026-12-03 -->
# AI 辅助开发与大模型调用说明

## 一、功能概述

本项目在视频详情页提供「✦ AI 推荐理由」功能：点击按钮后，后端根据视频标题、分类、标签生成一段个性化推荐理由并展示在页面上。

## 二、架构与安全

```
前端 detail.html ──POST /api/ai/recommend──> 后端 yyt-ai.js
                                              │
                                    ┌─────────┴─────────┐
                                    │                   │
                          配置了 API Key?        未配置 / 调用失败
                                    │                   │
                          OpenAI 兼容大模型       本地智能推荐算法
                          (密钥仅服务端读取)        (规则引擎兜底)
```

**安全约定（指导书高阶要求）**
- API Key 通过服务端环境变量 `YYT_LLM_API_KEY` 读取，**前端代码与网络响应中均不出现密钥**
- `.env` 文件已在 `.gitignore` 中，不会提交到公开仓库；仓库只提供 `.env.example` 模板
- `/api/ai/status` 接口只返回 `enabled` / `mode` / `model` 状态，不返回任何凭据
- 大模型请求设置 15 秒超时，失败自动降级，不影响页面功能

## 三、配置方法（可选）

1. 复制 `backend/.env.example` 为 `backend/.env`
2. 填入大模型密钥，例如阿里云百炼：
   ```
   YYT_LLM_API_KEY=sk-xxxxxxxx
   YYT_LLM_MODEL=qwen-plus
   YYT_LLM_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1
   ```
3. 重启后端服务即可。`GET /api/ai/status` 返回 `mode: "llm"` 表示已接入真实大模型。

**未配置密钥时**：自动使用本地智能推荐算法，`mode: "local"`，功能可完整演示（指导书允许"只做界面设计"的情形下也满足展示要求）。

## 四、接口说明

### POST /api/ai/recommend

请求体：
```json
{ "title": "庆余年", "tags": "古装,热播", "category": "电视剧" }
```

响应示例（本地模式）：
```json
{
  "code": 0,
  "message": "AI 推荐理由生成成功",
  "data": {
    "reason": "《庆余年》值得推荐：剧情节奏紧凑，适合追剧；服化道考究，东方美学氛围浓厚；当前平台热度居高不下。作为电视剧类作品，它在同类型内容中表现突出。（本地智能推荐引擎生成）",
    "source": "local",
    "model": "yyt-local-engine"
  }
}
```

参数校验：标题为空或超过 100 字符返回 `code: 400`。

### GET /api/ai/status

响应示例：
```json
{
  "code": 0,
  "data": {
    "enabled": false,
    "mode": "local",
    "model": "yyt-local-engine",
    "description": "未配置密钥，使用本地智能推荐算法（功能可正常演示）"
  }
}
```

## 五、本地推荐算法规则

| 规则 | 说明 |
|---|---|
| 分类映射 | 电视剧/电影/综艺/动漫/纪录片分别匹配对应的观看场景描述 |
| 标签映射 | 热播、古装、科幻、悬疑、喜剧、爱情、动作、经典映射到对应亮点 |
| 标题特征 | 「地球/宇宙/星际/未来」→ 宏大叙事；「花/梦/锦/余」→ 意境优美 |
| 兜底 | 无匹配标签时生成通用推荐语，保证任何视频都能出结果 |

最多取前 3 条规则拼接，输出 80～120 字推荐理由。

## 六、测试记录

| 测试项 | 请求 | 结果 |
|---|---|---|
| AI 状态查询 | GET /api/ai/status | ✅ code=0，mode=local |
| 电视剧推荐 | POST /api/ai/recommend（庆余年/古装/电视剧） | ✅ 生成 3 条规则理由 |
| 电影推荐 | POST /api/ai/recommend（流浪地球/科幻/电影） | ✅ 分类+标签命中正确 |
| 参数校验 | POST /api/ai/recommend（title 为空） | ✅ code=400 |
| 前端联动 | 详情页点击「AI 推荐理由」 | ✅ 显示生成结果 |

## 七、提示词记录

开发全过程共记录 **12 条** AI 辅助提示词（含时间、模型、提示词、产出与修改说明），见 `docs/prompts.md`。
