> Historical packaging research archive. Not always-on agent context; open only when evaluating that upstream.

# 创业者实战手册接入说明

研究/落地日期：2026-12-13

## 决策

- 形态：**专题知识库**（`整理与归档`），不是技能包。
- 稳定 id：`founders-playbook`
- 路由：`/guides/founders-playbook/`
- HTML 壳：保留源站本地阅读版。用户提供的是完整单页阅读器，不改写成 xxd。
- 工作台：业务层新增节点 `founders-playbook`。手册讲的是 AI 原生初创公司的构想、MVP、发布和规模化，现有业务节点没有对应场景。
- PDF：继续链到 Anthropic 的公开资源地址。

## 重建

```bash
node scripts/publish-anthropic-playbooks.mjs
```
