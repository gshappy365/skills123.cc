---
title: 页面打不开怎么办
description: 网站研究卡住的几种原因：受限模式关了网络工具、页面要登录、净室读不到源码，各自怎么判断和处理。
group: 出问题
nav_title: 页面打不开怎么办
---
## 你要做什么

研究一个网站，卡在研究阶段，或者抓回来的页面是空白的。

## 先分清三种情况

| 现象 | 多半是 | 去哪 |
| --- | --- | --- |
| 说工具不可用 | MCP 服务器跑在受限模式，网络和抓取工具默认关着 | 情况一 |
| 页面空白、只有骨架 | 页面靠脚本渲染，或者要登录 | 情况二 |
| 想看页面源码被拒 | 净室模式不读内部 | 情况三 |

## 情况一：受限模式

`craft-anything-cli mcp --restricted` 会关掉网络工具和抓取工具。要用就明确打开：

```sh
craft-anything-cli mcp --restricted --allow-web --allow-capture
```

- `--allow-web`：开 `web_site_open`。
- `--allow-capture`：开 `web_site_capture`、`web_page_states_capture`。

++这不是故障，是共享主机上的默认收紧。++ 自己电脑上不加 `--restricted` 就没这回事。

## 情况二：页面要登录或脚本没跑完

- **要登录**：网站工具有 `web_site_sign_in`，你登录一次，之后以这个身份抓取；不再需要时 `web_site_sign_out` 让它忘掉。
- **脚本没跑完**：页面内容是 JS 渲染的。先 `web_page_watch` 观察一段时间，再 `web_site_capture` 抓。
- **菜单、弹窗、标签页看不到**：用 `web_page_states_capture` 专门抓这些状态。净室模式下这些展开后的样子是你仅有的依据，++一定要抓++。
- **后端数据拿不到**：`web_standin_build` 可以先造一个替身后端，让页面有东西可渲染。

## 情况三：净室

净室++绝不读页面源码和 JavaScript++。提示你开深度模式是按规矩办事，不是坏了。详见 <a href="/howto/clean-room/">净室下怎么研究</a>。

## 检查抓到了什么

```sh
craft-anything-cli --format text web-pages-list
craft-anything-cli web-page-screenshot-take
```

==你应该看到：== 页面列表里有你的目标，截图不是空白的。

## 不对怎么办

- 列表是空的：先 `web-browser-connect` 连上浏览器，再 `web-site-open` 打开网站。
- 截图全白：等一会儿再抓，或者目标屏蔽了自动化浏览器；++换一个目标++。
- 内网地址打不开：确认浏览器和你在一起（不是 SSH 主机上的）。
