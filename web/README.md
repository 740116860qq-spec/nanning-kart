# 南宁国际卡丁车 · Web 源码

南宁国际卡丁车 v8.2.0 单人计时练习的 Three.js 源码。根目录保存可部署的静态构建；本目录保留开发、测试与打离线包的入口。

## 运行与构建

需要 Node.js 20 或更新版本。使用本机已有依赖时直接运行下列命令；新环境先执行 npm ci。

- npm run dev：启动源码开发服务。
- npm run build:online：构建不含联机入口的静态站点到 dist。
- node publish-local.mjs：构建在线单机版，并同步到仓库根目录及上级本地发布目录。
- npm run build:offline：生成 dist-offline/Nanning-Kart-Offline/index.html 及同目录说明。
- npm test：运行五车型制动与赛道/碰撞回归。

离线包把脚本、样式、模型、贴图、音效及音乐内嵌到一个 HTML。当前约 35 MB，不依赖 Node、网络或本地服务器。构建脚本可与上游分包资源一起使用：NKS1 资源包校验 FNV 哈希，gzip 使用现代浏览器的 DecompressionStream；NKC1 碰撞与 NKI1 轮胎实例化由 src/asset-package.js、src/collision.js 和 src/track.js 处理。

## 功能入口

| 模块 | 内容 |
|---|---|
| src/controls.js、src/input.js | 标准手柄、键盘渐进转向、键鼠触控统一输入、菜单手柄焦点 |
| src/road.js、src/kart.js | 双轴简化抓地、制动转移、路肩阻力、四轮坡度采样 |
| src/audio.js、src/music.js | 引擎与滑移音效、原创循环车库音乐 |
| src/display.js、src/garage.js | 全屏、横屏手势防护、启动页与三维车库预览 |
| src/surfaces.js、bake-track.mjs | 颗粒与胎迹渲染层和离线烘焙 |
| src/asset-package.js、src/asset-manifest.json | 上游按需分包资源的下载、校验、解压与差分解码 |
| src/collision.js | NKC1 解包、兼容旧格式、空间索引碰撞查询 |
| src/track.js | 材质、普通网格与 NKI1 轮胎实例化 |

## 操控与数值

- 手柄：左摇杆转向、RT 油门、LT 刹车、A 确认、B 返回、X 复位、Y 视角、Start 暂停。设置包含死区、转向/踏板曲线、高速柔化、震动及键盘渐进时间。
- 启动页支持触摸、鼠标、Enter/空格和手柄 A；部分手机仍需真实手势解锁音乐。
- 新物理版本使用独立成绩键 phys3，旧 phys2 成绩未迁移。轮胎、音效与胎迹为可调模拟参数，未使用实车遥测标定。
- 修改源码中的 style.css 或 garage.css 后应重新构建，根目录静态文件不会自动更新。
