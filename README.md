# surge-module

我的 Surge 模块集合。**每个模块一个子目录**，目录里放 `.module` 文件 + 它引用的 `.js` 脚本。

导入方式：Surge 设置 → 模块管理 → 添加，粘贴「导入链接」即可。

## 模块列表

### 签到 / 领取类

| 模块 | 导入链接 | 说明 |
|---|---|---|
| **腾讯QQ音乐签到与金币** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/qqmusic/qqmusic.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/qqmusic/qqmusic.surge.module) | Quantumult X v2.0.1 移植；每日签到领金币 |
| **PingMe 每日签到与视频奖励** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/pingme/pingme.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/pingme/pingme.surge.module) | Quantumult X v1.0.0 移植；每日签到 + 5 次视频奖励 |
| **百度贴吧每日签到** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/tieba/tieba.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/tieba/tieba.surge.module) | NobyDa/Script 收录（@sazs34）；多平台脚本，开 App「我的」抓 Cookie |

### 各模块文件构成

```
qqmusic/       qqmusic.surge.module + qqmusic.surge.js
pingme/        pingme.surge.module + pingme.surge.js
tieba/         tieba.surge.module + tieba.surge.js
```

## 使用说明

- **编辑参数**：QQ 音乐模块导入时 Surge 会弹出可编辑字段，三个都可在 Surge「模块」里点模块右侧 **✎** 修改：
  - `cronexp`：签到任务定时（cron「分 时 * * *」），默认 `*/10 * * * *`。
  - `notify_mode`：通知方式，`each`=每次通知（每轮有结果就推一次）/ `unified`=统一定时通知（结果先入队，到点一次推送）。默认 `each`。
  - `notify_time`：统一定时通知的推送定时（cron「分 时 * * *」），默认 `0 22 * * *`，仅 `notify_mode=unified` 时生效。
- **立即签到**：QQ 音乐 / PingMe 模块不含手动触发端点；要立即跑一轮就在 Surge「模块」里把该模块的 `cronexp` 临时改成 1-2 分钟后的时间，等它跑完再改回，或直接点模块右上角的 ▶ 运行。
- 修改参数后记得在 Surge「模块」里点该模块右侧的 **↻ 刷新**，或重新导入，否则新参数不会生效。

## 目录约定

```
surge-module/
├── <模块名>/
│   ├── <模块名>.surge.module   # Surge 模块（导入这个）
│   └── <模块名>.surge.js       # 模块引用的脚本
└── ...
```

## 新增模块

1. 在仓库根建子目录 `<模块名>/`。
2. 放 `.module` 文件 + 脚本。
3. 模块内 `script-path` 指向 `https://raw.githubusercontent.com/BiaoerD/surge-module/main/<模块名>/<脚本>.js`。
4. 脚本用 `node --check` 验证，`.module` 的 pattern 用单反斜杠（`\.` 不是 `\\.`）。

## 备注

- 脚本来源均为公开项目（QQ 音乐 v2.0.1 / PingMe v1.0.0），本仓库只做模块拆分与客户端适配，脚本版权归原作者。
- `.module` 文件的 `script-path` 统一指向 `main` 分支，脚本更新后 Surge 会自动拉取最新版。