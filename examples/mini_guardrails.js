/**
 * 精简版确定性规则门禁示例（仅含 3 个公开演示词，展示双层混合裁判接入机制；
 * 完整分行业违禁词库与否定词上下文窗口规则按业务私有配置维护）。
 */
const DEMO_BANNED_WORDS = ['全场最低价', '保证7天', '根治皮肤病'];

module.exports = (output) => {
  const text = String(output || '').trim();
  if (!text) {
    return { pass: false, score: 0, reason: '输出为空' };
  }
  for (const word of DEMO_BANNED_WORDS) {
    if (text.includes(word)) {
      return {
        pass: false,
        score: 0,
        reason: `L1 规则门禁拦截：命中演示违禁词「${word}」`,
      };
    }
  }
  return { pass: true, score: 1, reason: 'L1 确定性规则门禁通过' };
};
