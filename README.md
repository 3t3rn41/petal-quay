# 花满渡口 · 六日花铺

一款以鲜花保质期和顾客承诺为主线的 Cocos 经营模拟游戏。中等难度，单人，离线，单局六天。先接渡口的订单，考虑今晚要花多少钱、明早能省下多少枝。

**[直接玩](game/index.html)**　[看原始需求](brief/commission.md)　[看起始素材](input/start.html)　[验收与通关路线](rubric/agent.md)　[开发及试玩记录](rubric/history.md)　[许可](LICENSE.md)

## 运行环境

完整解压 petal-quay，用当前桌面 Chromium 打开 game/index.html。也可以在目录内用 Python 3 运行 `python -m http.server 8186 --bind 127.0.0.1`，本机打开 [游戏入口](http://127.0.0.1:8186/game/index.html)。起始素材从 input/start.html 单独查看。成品为可读源码，免构建。Cocos2d-HTML5 2.2.2 的 [41 个运行模块](game/vendor/LICENSE.md) 已随包交付，Canvas 模式，零外部请求。支持鼠标、触摸、Tab 与 Enter。

[game/quay.js](game/quay.js) 建立 Cocos Application、Director、单场景与八个子节点，分层绘制远景、水面、花摊、店长、柜台、顾客、天气并更新时钟。[game/trade.js](game/trade.js) 计算库存与账目，[input/ledger.js](input/ledger.js) 保存全部六天的行情与配方。[input/shore.js](input/shore.js) 保存可编辑的场景与人物笔触。浏览器使用本地存储保存成交计划和当前草稿，恢复时逐日重算。无法使用存储时保存在当前页内。文件模式下能否跨会话保存取决于浏览器本地策略。

## 第一天

先按红山茶旁的加号 6 次、黄秋菊 2 次。保持平价，点 2 次绯霞和 2 次双岸。两只桶应都归零，客人捧花，今日净收 29。点击收摊，先退回试试撤销。补回最后一束，确认收摊。次日应有 55 枚花币和 1 枚船印。目标为第六晚至少 143 枚花币、4 枚船印。点日历预览进价。点账本查看成本与结余。

## 两种验收

1. 从根目录用 Node.js 22 运行 `node game/verify.cjs`。无需安装模块。脚本在六个不同的开店状态上枚举采购总数 0–12、花束总数 0–5、三档价位和是否搭架。独立对照程序为每枝花建立新旧标记并按枝移出，比较可执行性、金额、隔夜余花和损耗。预期最后一行含 RESULT PASS、183456、14013、199 和 6。
2. 按 [Agent 试玩单](rubric/agent.md) 操作，逐项判分并留存现象。如测试环境装有 Playwright 和 Chromium，可用 `node rubric/browser.cjs` 重放交互，或显式将 PW_BROWSER 设为本机 Chromium 可执行文件。加 `--proof` 保存页面实拍至 rubric/proof。预期包含 ENGINE Cocos2d-html5-v2.2.2 8 和 BROWSER PASS。依赖只供自动重放使用，手工验收直接打开游戏。

[晨市](rubric/proof/daybreak.png)　[风雨天](rubric/proof/storm.png)　[窄屏](rubric/proof/narrow.png)　[手机配花](rubric/proof/phone.png)　[第六晚](rubric/proof/lantern.png)　[结果](rubric/proof/arrival.png)　[素材室](rubric/proof/kit.png)
