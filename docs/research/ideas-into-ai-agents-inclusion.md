> Historical packaging research archive. Not always-on agent context; open only when evaluating that upstream.

# 构想落地为 AI 智能体接入说明

研究/落地日期：2026-12-13

## 决策

- 形态：**专题知识库**（`整理与归档`），不是技能包。
- 稳定 id：`ideas-into-ai-agents`
- 路由：`/guides/ideas-into-ai-agents/`
- HTML 壳：保留源站本地阅读版。用户提供的是完整单页阅读器，不改写成 xxd。
- 工作台：挂在 Harness 层 `claude-code` 的 `siteRefs`。原文是 Anthropic 前线工程师把构想做成智能体的落地流程，和 Claude 编码会话同一层。
- 配图：六张本地图随快照发布，路径落在专题前缀下。

## 重建

```bash
node scripts/publish-anthropic-playbooks.mjs
```
