# 灿刺饭店 V15.11 原程序网页测试版

- 使用原始 `CanciRestaurant_V15_11_Web_Free_Original.sb3`，由 TurboWarp Scaffolding 3.14.0 在浏览器内运行原 Scratch/Mind+ VM。
- 保留原工程 301 个角色、舞台、原始积木脚本与素材；不是 JavaScript 重写版。
- 网页测试副本只修改 `V15.10文案4/5/8` 三组简/繁/英提示，明确会员与首充免费，不接真实支付；原 Steam SB3 未修改。
- 通过 IndexedDB 独立保存网页运行时变量和列表，不覆盖 Steam 版存档。
- 工程文件分成 20 个 Base64 静态分片，加载时按 SHA-256 校验并重组为原始 SB3，再交给 Scaffolding 加载。
- 运行依赖固定版本 CDN：`@turbowarp/packager@3.14.0`。

网页：`https://rushairer.github.io/GDT/apps/canci-restaurant/`

首次打开需要网络下载约 15 MB 工程数据与 TurboWarp 引擎。完整浏览器回归测试仍需在用户真实浏览器完成。