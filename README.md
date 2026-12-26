# 雾海邮局 · 最后一班船

末班船就要离港，一封信的地址却被雨水淋花了。你能从夜班柜台上找出收件岛吗？

[打开试玩](https://large-su.github.io/mist-post/) · 下载 `index.html` 也能离线运行。游戏没有登录、广告或联网依赖。

[Play Mist Post · Island Routes in English](https://large-su.github.io/mist-post/night/). This separate game features 24 navigation puzzles. Deliver the numbered letters in order and reach the lighthouse on your last move. Tap adjacent tiles, drag from the boat or use the arrow keys. Solved charts are saved locally when browser storage is available.

点击桌上的物件收集线索。再次点击邮袋中的物件，可以翻看笔记。收齐三件后核对船班记录，选出目的地。也可以用 Tab 在可操作的物件间切换，用回车或空格确认。

## 场景制作

这是用 AI 辅助编程制作的原创单关练习。港口、柜台、灯塔和邮袋道具由 SVG 路径与渐变绘制。三件物品各有独立图层、坐标和点击区域，收取后显露下方的信件、桌垫和航海日志。四座岛各有三项记录，每条线索都能排除一条错误航线。

- [分层场景与道具](src/harbour.svg)
- [可调整的道具位置、提示与航线](src/rules.js)
- [界面与交互](src/ui.js)

## 本地验证

在装有 Node.js 20 或更高版本的环境中执行下面两条命令，无需安装其他依赖。

```sh
node build.js
node --test test.js
```

测试覆盖所有六种拾取顺序、四个目的地、误选后重试、重置、窄屏点击区和单文件资源引用。

## 合作咨询

可以按新主题定制场景、独立道具和交互小样。欢迎在 [Issues](https://github.com/large-su/mist-post/issues) 留下公开的需求范围、预算和期望时间。请勿公开联系方式、私人资料或未发布素材。

