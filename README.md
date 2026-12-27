# ZILO · Zilong Pan

[个人主页](https://zilo-pan.github.io/) · [精选项目](https://zilo-pan.github.io/#works) · [简历 PDF](https://zilo-pan.github.io/resume.pdf)

潘子龙的交互式作品集。按模型评测、数据策略、Physical AI、AI4S、Personal Agent、AI 硬件和多模态交互浏览项目。桌面与移动端共享同一套内容。

## 交互与数据

- 点击工牌翻面，拖动可摆动，用左右箭头按钮切换插画。背面二维码指向官网。
- 点击方向标签筛选，画廊和列表共享筛选结果。每篇项目详情都可独立分享，例如 [Active Cabin OS](https://zilo-pan.github.io/#project/cabin)。
- 用 Ctrl/⌘ K 打开本地简历问答。匹配预设问答、项目关键词和公开文字。无外部推理接口，不上传或持久化检索输入。
- 支持系统减少动态效果设置。所有插图均为 AI 概念插画，仅表达项目主题。

## 维护

| 路径 | 用途 |
| --- | --- |
| index.html | 首页、导航、工作经历、个人介绍、联系方式和简历链接 |
| projects.js | 方向标签、项目、关键事实、关键词与正文 |
| app.js | 工牌、字符动效、筛选、问答、导航与项目路由 |
| style.css | 响应式排版和主题 |
| assets/ | WebP 插图、标志、二维码及本地 Geist / Geist Mono 字体和 OFL 授权 |
| resume.pdf | 在线阅读与下载共用的中文简历 |

无需构建。运行 `python -m http.server 8000` 即可在本地预览。GitHub Pages 从 main 分支根目录发布。更新经历时同时检查 PDF、网页和问答对应内容。只改视觉时保持原 PDF。提交后核对 Pages 部署、线上资源、项目深链接与 PDF。用 Git 的 revert 功能回退版本，保留历史。
