/**
 * 姓名：闫雨桐  学号：24001010730  时间：2026-12-03
 * AI 推荐路由：大模型代理 + 本地智能推荐降级
 * 安全约定：API Key 只从服务端环境变量读取，绝不返回前端
 */
const express = require('express');
const { yytOk, yytFail } = require('../yyt-common');

const router = express.Router();

// 从环境变量读取配置（前端无法访问）
const YYT_LLM_API_KEY = process.env.YYT_LLM_API_KEY || '';
const YYT_LLM_MODEL = process.env.YYT_LLM_MODEL || 'qwen-plus';
const YYT_LLM_BASE_URL = process.env.YYT_LLM_BASE_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1';

/**
 * 本地智能推荐算法（未配置 API Key 时的降级方案）
 * 根据视频标题、标签、分类生成结构化的推荐理由
 */
function yytLocalRecommend(title, tags, category) {
  const tagList = String(tags || '').split(/[,，、\s]+/).filter(Boolean);
  const reasons = [];

  // 规则 1：分类匹配
  const categoryMap = {
    '电视剧': '剧情节奏紧凑，适合追剧',
    '电影': '影院级叙事，适合周末观影',
    '综艺': '轻松解压，适合碎片时间',
    '动漫': '画风鲜明，粉丝口碑稳定',
    '纪录片': '知识性强，适合深度观看'
  };
  if (categoryMap[category]) reasons.push(categoryMap[category]);

  // 规则 2：标签匹配
  const tagMap = {
    '热播': '当前平台热度居高不下',
    '古装': '服化道考究，东方美学氛围浓厚',
    '科幻': '世界观设定新颖，特效制作精良',
    '悬疑': '反转密集，推理线设计巧妙',
    '喜剧': '笑点密集，适合合家观看',
    '爱情': '情感刻画细腻，共鸣感强',
    '动作': '打戏拳拳到肉，节奏爽快',
    '经典': '口碑经得起时间检验'
  };
  tagList.forEach(tag => {
    if (tagMap[tag]) reasons.push(tagMap[tag]);
  });

  // 规则 3：通用兜底
  if (reasons.length === 0) {
    reasons.push('题材独特，内容完整度高');
    reasons.push('用户评分稳定，值得一看');
  }

  // 规则 4：标题特征
  if (/地球|宇宙|星际|未来/.test(title)) reasons.push('宏大叙事带来沉浸式观影体验');
  if (/花|梦|锦|余/.test(title)) reasons.push('片名意境优美，风格清新');

  const reason = `《${title}》值得推荐：${reasons.slice(0, 3).join('；')}。`
    + (category ? `作为${category}类作品，它在同类型内容中表现突出。` : '')
    + '（本地智能推荐引擎生成）';

  return reason;
}

/**
 * 调用 OpenAI 兼容格式的大模型接口（阿里云百炼 / DeepSeek 等）
 */
async function yytCallLLM(title, tags, category) {
  const prompt = `你是腾讯视频的观影推荐助手。请为下面这部作品写一段 80-120 字的推荐理由，语气亲切自然，突出题材亮点，不要使用夸张营销词汇。
作品名称：${title}
分类：${category || '未分类'}
标签：${tags || '无'}
只输出推荐理由正文，不要加标题或前缀。`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const resp = await fetch(`${YYT_LLM_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${YYT_LLM_API_KEY}`
      },
      body: JSON.stringify({
        model: YYT_LLM_MODEL,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 300
      }),
      signal: controller.signal
    });
    if (!resp.ok) throw new Error(`大模型接口返回 ${resp.status}`);
    const result = await resp.json();
    const reason = result.choices?.[0]?.message?.content?.trim();
    if (!reason) throw new Error('大模型返回内容为空');
    return { reason, source: 'llm', model: YYT_LLM_MODEL };
  } finally {
    clearTimeout(timer);
  }
}

// POST /api/ai/recommend —— AI 推荐理由
router.post('/recommend', async (req, res) => {
  const { title, tags, category } = req.body || {};
  if (!title || typeof title !== 'string' || title.length > 100) {
    return yytFail(res, 400, '视频标题不合法');
  }

  // 配置了密钥：走真实大模型；失败自动降级到本地算法
  if (YYT_LLM_API_KEY) {
    try {
      const result = await yytCallLLM(title, tags, category);
      return yytOk(res, result, 'AI 推荐理由生成成功');
    } catch (err) {
      console.warn('[AI] 大模型调用失败，降级到本地算法：', err.message);
    }
  }

  const reason = yytLocalRecommend(title, tags, category);
  return yytOk(res, { reason, source: 'local', model: 'yyt-local-engine' }, 'AI 推荐理由生成成功');
});

// GET /api/ai/status —— 查询当前 AI 模式（只返回状态，不返回密钥）
router.get('/status', (req, res) => {
  yytOk(res, {
    enabled: !!YYT_LLM_API_KEY,
    mode: YYT_LLM_API_KEY ? 'llm' : 'local',
    model: YYT_LLM_API_KEY ? YYT_LLM_MODEL : 'yyt-local-engine',
    description: YYT_LLM_API_KEY
      ? '已配置大模型密钥，使用真实 LLM 生成推荐理由'
      : '未配置密钥，使用本地智能推荐算法（功能可正常演示）'
  });
});

module.exports = router;
