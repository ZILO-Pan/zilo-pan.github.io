# ZILO · Zilong Pan

[个人主页](https://zilo-pan.github.io/) · [精选项目](https://zilo-pan.github.io/#works) · [简历 PDF](https://zilo-pan.github.io/resume.pdf)

潘子龙的个人作品集。开场用航拍、森林扫描和动态图示串起无人机仿真、清华月面交互、华工智能座舱、奔驰企业智能体、字节跳动的工业评测、具身智能与 AI for Science。各幕的机构或项目名均可打开详情。首屏左下角可跳过动画，直达项目列表。

## 浏览与维护

- 右上角菜单可切换动效、直达经历、打开简历问答。系统减少动态效果或省流量时默认显示海报。影片为静音，非当前场景停止播放。
- 按七个标签筛选项目，支持瀑布流与列表两种模式。窄屏可展开分类。瀑布流里的静音预览进入视口才加载，可逐个暂停。列表模式只显示静态缩略图。详情可独立分享，例如 [Active Cabin OS](https://zilo-pan.github.io/#project/cabin)。
- Ctrl/⌘ K 打开本地简历问答。仅匹配预设问答、项目关键词与公开文字，不上传或持久化输入。
- index.html 维护首页各幕、工作经历、个人介绍、联系方式和简历入口。projects.js 维护项目内容和标签。project-media.js 维护各项目的视频、图片及流程示意。app.js 处理瀑布流、筛选、问答、短片与项目路由。scenes.js 处理镜头、扫描框、协作关系图和动效控制。style.css 维护桌面与移动排版。
- 无需构建。运行 `python -m http.server 8000` 即可在本地预览。GitHub Pages 从 main 分支根目录发布。更新经历时同步检查 PDF、网页和问答内容。仅改视觉时保持原 PDF。

## 素材

- 首页的视觉节奏参考 [Pheratech / Mesh3D](https://www.mesh3d.gallery/website/pheratech)。用自有代码与独立素材呈现个人履历。
- [荒野公路航拍](https://www.pexels.com/video/drone-footage-of-a-car-driving-on-desert-9318299/) 与 [道路俯拍](https://www.pexels.com/video/aerial-shot-of-a-car-driving-on-the-dirt-road-9212616/) 取自 Pexels，经裁剪、调色与静音压缩。森林、热成像与项目插画是 AI 概念画面，地形与节点为程序绘制的示意，均非公司内部图像。
- 16 秒座舱短片选用 [Active Cabin OS](https://github.com/ZILO-Pan/Smart-Driving-Cockpit-2022-SCUT-/tree/main/docs/showcase) 的界面、原型及实拍图制作。字体在 assets 中本地托管并附 OFL 许可。


## 项目阅读页

- 列表与文章的留白、媒体层级参考 [OpenAI Research](https://openai.com/research/index/) 和 [图文介绍页](https://openai.com/index/introducing-4o-image-generation/)。桌面端的配图跟随章节切换，窄屏及低高度窗口改为图文顺排。项目图支持放大，文章末尾可进入其他项目。
- 在 projects.js 更新 sections 条目时，按相同顺序更新 project-media.js 的 panels。照片、概念图和流程示意在图注中区分。没有视频的项目使用 art 对应的 WebP 封面。
- assembly、routes 和 signal 是用代码渲染的无声示意动画，分别表现轴承组件拆合、协作路径和信号波形。它们仅用于解释概念，不包含真实评测题、内部数据或实测脑电。配套 WebP 用作视频海报。航拍一节复用首页的 field 素材，并标注来源。
- 提交前可检查八个项目的独立链接、筛选后返回、视频暂停、窄屏排版、系统减少动态效果与简历入口。网页直接加载静态资源，更新 CSS 或脚本时同步更新 index.html 中对应的版本号。
