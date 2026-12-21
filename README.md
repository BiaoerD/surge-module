# surge-module

我的 Surge 模块集合。**每个模块一个子目录**，目录里放 `.module` 文件 + 它引用的 `.js` 脚本。

导入方式：Surge 设置 → 模块管理 → 添加，粘贴「导入链接」即可。

## 模块列表

### 签到 / 领取类

| 模块 | 导入链接 | 说明 |
|---|---|---|
| **WPS 签到与福利** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/wps/wps.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/wps/wps.surge.module) | 抓 Cookie + 定时签到；WPS 客户端登录后自动领取奖励 |
| **高德地图签到** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/amap/amap.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/amap/amap.surge.module) | 抓 Cookie（HTTP 响应/请求各一条）+ 定时签到 |
| **扫描全能王抽奖** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/camscanner/camscanner.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/camscanner/camscanner.surge.module) | 抓 Cookie + 定时抽奖 |
| **什么值得买签到** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/smzdm/smzdm.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/smzdm/smzdm.surge.module) | 抓 Cookie + 定时签到 |
| **网上国网签到** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/sgcc/sgcc.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/sgcc/sgcc.surge.module) | ⚠️ 账号密码登录，**无 Cookie**；导入时填手机号 / 密码 / 短信验证码 |
| **中国移动签到** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/cmcc/cmcc.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/cmcc/cmcc.surge.module) | 抓 Cookie（3 条）+ 定时签到 |
| **腾讯QQ音乐签到与金币** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/qqmusic/qqmusic.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/qqmusic/qqmusic.surge.module) | Quantumult X v2.0.1 移植；每日签到领金币 |
| **平安好车主每日领豆** | [https://raw.githubusercontent.com/BiaoerD/surge-module/main/pingme/pingme.surge.module](https://raw.githubusercontent.com/BiaoerD/surge-module/main/pingme/pingme.surge.module) | Quantumult X v1.0.0 移植；领豆 + 领优惠券 |

> 前 6 个「签到/领取类」由 [MaYIHEI/paperclip](https://github.com/MaYIHEI/paperclip) 签到合集按服务**逐个独立拆出**，每个服务一个自包含模块（脚本 + Cookie 抓取 + 定时签到）。

### 各模块文件构成

```
wps/            wps.surge.module      模块（导入这个）
                wps.surge.js          定时签到脚本
                wps.cookie.surge.js   Cookie 抓取脚本

amap/           amap.surge.module + amap.surge.js（签到脚本内同时负责抓 Cookie）
camscanner/     camscanner.surge.module + camscanner.surge.js + camscanner.cookie.surge.js
smzdm/          smzdm.surge.module + smzdm.surge.js
sgcc/           sgcc.surge.module + sgcc.surge.js（账号密码登录，无 Cookie 抓取）
cmcc/           cmcc.surge.module + cmcc.surge.js
qqmusic/        qqmusic.surge.module + qqmusic.surge.js
pingme/         pingme.surge.module + pingme.surge.js
```

## 使用说明

- **导入后编辑参数**：每个模块导入时 Surge 会弹出可编辑字段——
  - `cronexp`：签到定时（cron 表达式，如 `0 10 * * *`），改这里即可换签到时间；
  - 网上国网额外有 `phone`（手机号）、`password`（密码）、`sms`（首次登录短信验证码）三个必填字段。
- **立即签到**：访问 `http://1.1.1.1/checkin/<服务>`（如 `http://1.1.1.1/checkin/sgcc`）可手动触发一次该服务签到（高德 / 什么值得买 / 网上国网 / 中国移动支持；WPS 与扫描全能王原合集未提供该入口）。
## 使用说明

- **抓 Cookie 的模块**（WPS / 高德 / 扫描全能王 / 什么值得买 / 中国移动）：首次使用前，先在手机 App 里正常登录一次对应服务；模块的 MITM 会自动改写请求并把 Cookie 存入 `$persistentStore`，之后定时任务即可正常运行。
- **网上国网**：账号密码登录，导入时填手机号 `phone`、密码 `password`、短信验证码 `sms`；首次登录会触发短信验证，收到短信后填入 `sms` 再手动「立即签到」一次。
- **定时时间**：各模块沿用原合集作者的 `cronexp`（如 WPS `0 10 * * *`、移动 `20 8 * * *`）。要改时间直接编辑模块里的 `cronexp`。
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

- 脚本来源均为公开项目（paperclip 签到合集 / QQ 音乐 v2.0.1 / 平安好车主 v1.0.0），本仓库只做模块拆分与客户端适配，脚本版权归原作者。
- `.module` 文件的 `script-path` 统一指向 `main` 分支，脚本更新后 Surge 会自动拉取最新版。
