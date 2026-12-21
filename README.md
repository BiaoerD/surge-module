# surge-module

我的 Surge 模块集合。**每个模块一个子目录**，目录里放 `.module` 文件 + 它引用的 `.js` 脚本。

导入方式：Surge 设置 → 模块管理 → 添加，粘贴「导入链接」即可。

## 模块列表

### 签到 / 领取类

| 模块 | 导入链接 | 说明 |
|---|---|---|
| **腾讯QQ音乐签到与金币** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/qqmusic/qqmusic.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/qqmusic/qqmusic.surge.module) | Quantumult X v2.0.1 移植；每日签到领金币 |
| **平安好车主每日领豆** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/pingme/pingme.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/pingme/pingme.surge.module) | Quantumult X v1.0.0 移植；领豆 + 领优惠券 |

### 各模块文件构成

```
qqmusic/       qqmusic.surge.module + qqmusic.surge.js
pingme/        pingme.surge.module + pingme.surge.js
```

## 使用说明

- **定时时间**：各模块沿用原作者的 `cronexp`（如 QQ 音乐 `0 9 * * *`）。要改时间直接编辑模块里的 `cronexp`。
- **立即签到**：访问 `http://1.1.1.1/checkin/<服务>`（如 `http://1.1.1.1/checkin/qqmusic`）可手动触发一次该服务签到。
- 修改定时时间后记得在 Surge「模块」里点该模块右侧的 **↻ 刷新**，或重新导入，否则新脚本不会生效。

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

- 脚本来源均为公开项目（QQ 音乐 v2.0.1 / 平安好车主 v1.0.0），本仓库只做模块拆分与客户端适配，脚本版权归原作者。
- `.module` 文件的 `script-path` 统一指向 `main` 分支，脚本更新后 Surge 会自动拉取最新版。
