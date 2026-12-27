# ZILO · Zilong Pan

[个人主页](https://zilo-pan.github.io/) · [精选项目](https://zilo-pan.github.io/#works) · [简历 PDF](https://zilo-pan.github.io/resume.pdf)

潘子龙的交互式作品集。按模型评测、数据策略、Physical AI、AI4S、Personal Agent、AI 硬件和多模态交互浏览项目。桌面与移动端共享同一套内容。

## 交互与数据

- 在首页上下滚动，或用底部章节和箭头，依次浏览序章、清华月面交互、华工智能座舱、奔驰企业智能体和字节模型评测。点击各幕的项目入口可阅读详情，返回时保留浏览位置。
- 首屏和座舱一幕均可打开 16 秒无声短片。短片使用 [Active Cabin OS 公开仓库](https://github.com/ZILO-Pan/Smart-Driving-Cockpit-2022-SCUT-/tree/main/docs/showcase) 的原型照片和界面图剪辑，按需加载。首页汽车和项目插画为概念视觉。
- 点击方向标签筛选，画廊和列表共享筛选结果。每篇项目详情都可独立分享，例如 [Active Cabin OS](https://zilo-pan.github.io/#project/cabin)。
- 用 Ctrl/⌘ K 打开本地简历问答。匹配预设问答、项目关键词和公开文字。无外部推理接口，不上传或持久化检索输入。
- 可暂停背景动效，也支持系统的减少动态效果设置。手机端降低粒子数和渲染分辨率。

## 维护

| 路径 | 用途 |
| --- | --- |
| index.html | 首页、导航、工作经历、个人介绍、联系方式和简历链接 |
| projects.js | 方向标签、项目、关键事实、关键词与正文 |
| scenes.js | 首页滚动进度、镜头、WebGL 粒子场景与降级显示 |
| app.js | 作品短片、筛选、问答、导航与项目路由 |
| style.css | 响应式排版和主题 |
| assets/ | WebP 图片、座舱短片、标志、二维码及本地 Geist / Geist Mono 字体和 OFL 授权 |
| resume.pdf | 在线阅读与下载共用的中文简历 |

无需构建。运行 `python -m http.server 8000` 即可在本地预览。GitHub Pages 从 main 分支根目录发布。更新经历时同时检查 PDF、网页和问答对应内容。只改视觉时保持原 PDF。提交后核对 Pages 部署、线上资源、项目深链接与 PDF。用 Git 的 revert 功能回退版本，保留历史。
