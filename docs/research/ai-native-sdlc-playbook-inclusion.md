> Historical packaging research archive. Not always-on agent context; open only when evaluating that upstream.

# AI 原生 SDLC 实战手册接入说明

研究/落地日期：2026-12-08

## 决策

- 形态：**专题知识库**（`整理与归档`），不是技能包。
- 稳定 id：`ai-native-sdlc-playbook`
- 路由：`/guides/ai-native-sdlc-playbook/`
- HTML 壳：精简 xxd（左栏本页 H2/H3 目录，无右栏）；对比过 Shopify 文章页壳后选定。
- 工作台：不再单独占 Skill 组合层节点；专题挂在 `mattpocock-skills` 的 `siteRefs`，首页仍可进入
- 开篇视频：X `dotey/status/.../video/2` 本地 720p 快照，页内可点播

## 重建

```bash
# 默认读取本机翻译路径；可覆盖：
# AI_NATIVE_SDLC_MD=/path/to/translation.md
node scripts/build-ai-native-sdlc-playbook.mjs
```
