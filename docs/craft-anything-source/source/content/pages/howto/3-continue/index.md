---
title: 在同一个项目里继续改
description: 提后续要求、从上次停下的地方恢复、控制收敛轮次，不用从头再来。
group: 上手
nav_title: 在同一个项目里继续改
---
## 你要做什么

第一轮结果不够像，想接着改，而不是重新研究、重新构建。

## 提后续要求

桌面应用：项目页底部的输入框，直接写「把页头改成蓝色」。

命令行：

```sh
craft-anything-cli rebuild https://example.com "把页头改成蓝色" --continue-in "D:\Documents\Craft Anything\my-project"
```

==目标参数会被项目里保存的目标替代。== 所以写成什么都行，要求才是重点。

## 从上次停下的地方恢复

运行中断了（你暂停过，或者应用、电脑停过）：

```sh
craft-anything-cli rebuild - "" --continue-in "<项目文件夹>" --resume
```

++`--resume` 时要求被忽略。++ 它只是接着跑，不接收新指令。

## 控制收敛轮次

默认第一次构建之后再收敛 2 轮。想多试几轮：

```sh
craft-anything-cli rebuild https://example.com "复刻这个网站" --rounds 4
```

++轮次越多越花你的编码 agent 额度。++ 先 1 轮看看检查清单，再决定要不要加。

## 先看清单再决定改哪

成果在 `app/`，每轮比对结果在 `checks/`。打开最新一份，==按不一致清单提要求，比凭感觉提更有效==。

## 不对怎么办

- 说「找不到项目」：`--continue-in` 的路径要指向含 `craft.json` 的那个文件夹。
- 改完发现研究阶段又跑了一遍：那不是 `--continue-in`，是新建了项目。检查路径。
