# 花满渡口 · 六日花铺

**[开始经营](game/index.html)**　[看六天来客](input/start.html)　[原始需求](brief/commission.md)　[通关路线与评分](rubric/agent.md)　[开发记录](rubric/history.md)　[许可](LICENSE.md)

渡口花船六天后启航。用 26 枚花币开一家花铺，给取花的客人留出两束花。你要在每天收摊前决定，今天买完明天的花，还是空出桶位等下一批进货。第六晚需要留下至少 143 枚花币和 4 枚船印。

## 先看一次交接

从第一天的空店开始，点“按单备花”。猫店长会用 10 枚花币买 2 枝红山茶和 2 枝黄秋菊，扎成两束双岸。小浣熊接过花。点原位置的“重看接花”，选“接花”和“同握”，再点“0.25×”播放余下动作。也可点“翻掌”或“托稳”，对照[来客双臂原帧](rubric/proof/receive.png)。看完返回花铺，按一次“撤销”即可还原空店。下方喇叭可打开水声、雨声和包花纸的声音，初始静音。

[手部近景](rubric/proof/hand.png)　[手机回放](rubric/proof/mobile-gift.png)　[原帧](rubric/proof/grip.png)　[关节轨迹](rubric/proof/joints.png)　[次日行情](rubric/proof/outlook.png)

## 第一笔生意

1. 点击红山茶的加号 6 次，黄秋菊的加号 2 次。保持平价，扎 2 束绯霞和 2 束双岸。桶内刚好用完，销售 48，奖励 4，进货 18，扣 5 枚租金，今晚净收 29 枚。
2. 看小浣熊接花。点“重看接花”或手机上的“看接花”，拖动进度条，观察猫店长松手前双方共同握住纸束的瞬间。点“撤销”少扎一束，动作退回，奖励跟着取消。补回最后一束。
3. 点“比价与留花”。同样的数量，切到精品价时绯霞与双岸各超出需求 1 束，平价结余 55。关掉比较页，试按“收摊结账”再返回，计划应保留。确认后第二天以 55 枚花币、1 枚船印开店。
4. 点击日历查看行情，左右翻页，切换三个售价查看各款需求。试算会保留柜台上的价格和计划。第三天先买明天要用的 2 枝山茶，第四天会少付 2 枚花币。点“账本”展开第四天，看旧花如何先行消耗。可将已结业务与今日试算一起导出为本地 JSON。

5. 每天配齐订单并确认收摊后，可在[花笺册](rubric/proof/album.png)看当天小故事，回放顾客接花，另存一张带结余和损耗的 [2000 × 1214 纪念花笺](rubric/proof/postcard.png)。错过的印章在册中留空。

[晨市](rubric/proof/daybreak.png)　[雨天](rubric/proof/storm.png)　[窄屏](rubric/proof/narrow.png)　[手机配花](rubric/proof/phone.png)　[交接](rubric/proof/gift.png)　[比价](rubric/proof/compare.png)　[留花](rubric/proof/inventory.png)　[账本](rubric/proof/book.png)　[夜航](rubric/proof/lantern.png)　[结果](rubric/proof/arrival.png)

## 启动与发题

完整解压 petal-quay，使用当前桌面 Chromium 打开 [游戏](game/index.html)。也可在根目录运行 `python -m http.server 8186 --bind 127.0.0.1`，从本机打开 [游戏入口](http://127.0.0.1:8186/game/index.html)。游戏支持鼠标、触摸、Tab 和 Enter。浏览器允许本地存储时会保存已结计划与今日草稿，刷新后逐日重算。浏览器限制存储时可在本页完成整局。文件模式的跨会话保存随浏览器策略而定。

发题时可单独复制 brief、input 两目录与 LICENSE.md，保留相对路径。[素材室](input/README.md) 能切换六天、试摆花架、播放交接和输出 2200 × 1140 PNG。[预览](rubric/proof/kit.png)　[白兔接花](rubric/proof/kit-motion.png)　[双倍尺寸样图](rubric/proof/rabbit.png)

成品用 [Cocos2d-HTML5 2.2.2](game/vendor/LICENSE.md) 的 41 个本地模块，Canvas 模式。[quay.js](game/quay.js) 管理应用、导演、单场景和八个子节点。[trade.js](game/trade.js) 决定成交，[ledger-view.js](game/ledger-view.js) 计算比价、库存与报表。[atelier.js](game/atelier.js) 负责行情插画、花笺、四种回放镜头与导出。[foley.js](game/foley.js) 用浏览器本机合成渡口声音。场景与动作素材来自 input。运行免构建，浏览器可离线完成六天。

## 素材与许可如何核对

[来源及许可](LICENSE.md) 列明六日供需、来客、动作、场景、脚本、画面和账本的形成方式。所有花束、动物、天气和渡口均可在 [素材室](input/README.md) 按源文件定位。原创内容许可覆盖商业 AI 训练、微调、评测、分发和改写加工。第三方 Cocos 引擎单列 [MIT 文本和模块来源](game/vendor/LICENSE.md)。浏览器、系统字形及测试工具由本机提供。

## 两类验收

手工使用 [Agent 试玩表](rubric/agent.md)，R1–R8 共 100 分。自动验收从项目根目录运行以下命令。

| 命令 | 观测值 |
|---|---|
| `node game/verify.cjs` | 核查 183,456 个计划、14,013 个有效计划及按单备花、483 个存档分支和 16 个异常输入，另跑账本、动作与音效检查。结尾为 RESULT PASS，余额 199，船印 6 |
| `node game/bookcheck.cjs rubric/proof/six-days.json` | 用逐日采购与配花记录重算 [随附的实际导出](rubric/proof/six-days.json)。27 束，净收 173，结余 199，损耗 0。可把末项换成玩家自己的文件路径 |
| `node game/transfer.cjs` | 正放和倒放共 2,172 次采样，检查两肩间距、肘部朝向、腕掌衔接、握点、柜台支点、双足支撑及六条交接轨迹 |
| `node rubric/browser.cjs` | BROWSER PASS，六天经营、空铺、存储、触摸和 12 种宽度 |
| `node rubric/counter.cjs` | COUNTER PASS，59 处布局观测，检查旧档、按单备花、日历试算、动作撤回、花笺与原帧导出、账本及素材输出 |

前 3 项只用 Node.js 标准库，建议使用 Node.js 22.17.0 或 24.14.1。后 2 项另需 Playwright 与 Chromium，可用 PW_BROWSER 指定浏览器可执行文件。默认只复测，加 `--proof` 会重写对应示例。实测版本与边界见[开发记录](rubric/history.md)。
