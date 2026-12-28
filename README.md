# ZILO · Zilong Pan

[个人主页](https://zilo-pan.github.io/) · [精选项目](https://zilo-pan.github.io/#works) · [简历 PDF](https://zilo-pan.github.io/resume.pdf)

潘子龙的个人作品集。开场用航拍、森林扫描和动态图示串起无人机仿真、清华月面交互、华工智能座舱、奔驰企业智能体、字节跳动的工业评测、具身智能与 AI for Science。各幕的机构或项目名均可打开详情。首屏左下角可跳过动画，直达项目列表。

## 浏览与维护

- 右上角菜单可切换动效、直达经历、打开简历问答。系统减少动态效果或省流量时默认显示海报。影片为静音，非当前场景停止播放。
- 按七个标签筛选项目，支持画廊与列表两种模式。详情可独立分享，例如 [Active Cabin OS](https://zilo-pan.github.io/#project/cabin)。
- Ctrl/⌘ K 打开本地简历问答。仅匹配预设问答、项目关键词与公开文字，不上传或持久化输入。
- index.html 维护首页各幕、工作经历、个人介绍、联系方式和简历入口。projects.js 维护项目内容和标签。app.js 处理筛选、问答、短片和项目路由。scenes.js 处理镜头、扫描框、协作关系图和动效控制。style.css 维护桌面与移动排版。
- 无需构建。运行 `python -m http.server 8000` 即可在本地预览。GitHub Pages 从 main 分支根目录发布。更新经历时同步检查 PDF、网页和问答内容。仅改视觉时保持原 PDF。

## 素材

- 首页的视觉节奏参考 [Pheratech / Mesh3D](https://www.mesh3d.gallery/website/pheratech)。用自有代码与独立素材呈现个人履历。
- [荒野公路航拍](https://www.pexels.com/video/drone-footage-of-a-car-driving-on-desert-9318299/) 与 [道路俯拍](https://www.pexels.com/video/aerial-shot-of-a-car-driving-on-the-dirt-road-9212616/) 取自 Pexels，经裁剪、调色与静音压缩。森林、热成像与项目插画是 AI 概念画面，地形与节点为程序绘制的示意，均非公司内部图像。
- 16 秒座舱短片选用 [Active Cabin OS](https://github.com/ZILO-Pan/Smart-Driving-Cockpit-2022-SCUT-/tree/main/docs/showcase) 的界面、原型及实拍图制作。字体在 assets 中本地托管并附 OFL 许可。
