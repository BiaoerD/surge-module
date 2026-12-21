# surge-module

我的 Surge 模块集合。**每个模块一个子目录**，目录里放 `.module` 文件 + 它引用的 `.js` 脚本。

## 模块列表

| 模块 | 导入链接 | 说明 |
|---|---|---|
| QQ音乐签到与金币领奖 | https://raw.githubusercontent.com/BiaoerD/surge-module/main/qqmusic/qqmusic.surge.module | 由 Quantumult X v2.0.1 移植 |

## 目录约定

```
surge-module/
├── qqmusic/              # 模块名
│   ├── qqmusic.surge.module   # Surge 模块（导入这个）
│   └── qqmusic.surge.js       # 模块引用的脚本
└── <下一个模块>/
    └── ...
```

## 新增模块

1. 在仓库根建子目录 `<模块名>/`。
2. 放 `.module` 文件 + 脚本。
3. 模块内 `script-path` 指向 `https://raw.githubusercontent.com/BiaoerD/surge-module/main/<模块名>/<脚本>.js`。
