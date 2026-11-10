# pyxGames 项目交接文档

> 整理日期：2026-11-10（Asia/Shanghai）。基线提交：`55e3e6a57935508fe6509e6fa76e8090a062bdbf`。
> 用途：将现有项目纳入新的 ChatGPT 学习项目，持续提升游戏客户端工程能力。

## 1. 资料范围与可信度

本文依据本次 Codex 对话可见历史、当前仓库全部 TypeScript 脚本、关键场景/Prefab/地图及项目设置、当前本地 Git 历史整理。

**无法访问其他 Codex 对话，也无法保证覆盖作者此前全部设计讨论、问题记录或未提交工作。** 提交说明只作为历史线索，不能替代运行验证。

本文使用以下状态：

- **代码确认**：当前代码或序列化资源中确实存在；不等于已在编辑器中运行验收。
- **本次对话验证**：当前云环境实际执行过的检查。
- **待实现/建议**：代码注释中的后续意图、用户此次提出的方向，或本文建议；均不代表已经完成。
- **无法确认**：现有资料不足，需补充环境或作者信息。

本次交接只新增文档，不修改游戏功能代码。

## 2. 背景、目标与技术栈

### 2.1 项目定位

**代码确认**：pyxGames 是包含扫雷与俯视角赛车原型的 Cocos 客户端项目。应用以启动场景进入主菜单，再按玩法加载 Asset Bundle 与入口预制体。

**用户本次明确目标**：以此为长期学习载体，提升游戏客户端工程能力，并规划联机系统。此前可见对话主要涉及云环境准备，没有可访问的完整玩法需求书、联机架构约定或排期。

### 2.2 技术信息

| 项目 | 当前依据与状态 |
| --- | --- |
| 编辑器 | `package.json` 指定 **Cocos Creator 3.8.8** |
| 编程语言 | TypeScript，组件通过 `cc` 与引擎交互 |
| TS 配置 | `tsconfig.json` 继承编辑器生成的 `temp/tsconfig.cocos.json`，`strict: false` |
| UI/资源 | Cocos Scene、Prefab、Sprite、Label、ProgressBar、Asset Bundle |
| 地图 | Tiled TMX/TSX，`TiledMap` / `TiledLayer`；地图文件记录 Tiled 1.12.2 |
| 运动 | 自定义纯 TypeScript 数值模型；当前赛车运动未使用刚体驱动 |
| 网络/后端 | 未发现网络客户端、服务端工程、协议或后端依赖 |
| 包管理 | `package.json` 无 npm dependencies、scripts；未发现依赖锁文件 |
| 测试/CI | 未发现提交到仓库的测试套件、测试运行器或 `.github` CI 工作流 |

`settings/v2/packages/project.json` 设置设计分辨率 750 × 1334，并定义 `RACING_WORLD` 层。`engine.json` 包含 2D、TiledMap 等模块配置；存在物理模块配置不能证明已实现碰撞。

## 3. 当前目录与入口资源

以下为关键目录，省略大部分图片及 `.meta` 文件：

```text
pyxGames/
├── package.json
├── tsconfig.json
├── settings/v2/packages/              # 项目、引擎、构建等编辑器设置
├── assets/
│   ├── scenes/LoadingScene.scene      # 仓库中的应用启动场景
│   ├── app_init/                      # 启动 Bundle
│   │   ├── prefabs/MainPanel.prefab
│   │   └── prefabs/LoadingPanel.prefab
│   ├── gamePlays/
│   │   ├── minesweeper/               # 扫雷 Bundle
│   │   │   └── prefabs/               # MineGameScreen、MineBoard、MineCell、MineDifficultyBoard
│   │   └── superRacers/               # 赛车 Bundle
│   │       └── prefabs/               # RacersScreen、PlayerCar
│   ├── maps/racersMap1/               # racersMap1.tmx、RacingTiles.tsx、图集
│   ├── scripts/
│   │   ├── LoadingScene.ts
│   │   ├── Utils.ts
│   │   ├── boot/                      # 启动加载、初始化任务、进度
│   │   ├── app/navigation/            # 玩法标识、资源加载、页面导航
│   │   ├── game/minesweeper/          # model、rules、controller
│   │   ├── game/superRacing/          # car、track
│   │   ├── common/camera/CameraFollow.ts
│   │   ├── ui/panel/                  # MainPanel、LoadingPanel
│   │   ├── ui/screens/MineGameScreen.ts
│   │   ├── ui/components/             # MineBoardView、MineCellView、MineGameHud
│   │   └── system/                    # 仅发现 audio/scene/save 的目录元数据，无实现脚本
│   ├── font/
│   ├── audio/
│   ├── textures/
│   └── prefabs/
└── PROJECT_HANDOFF.md
```

注意大小写和命名不同：脚本路径使用 `superRacing`，玩法标识与资源目录使用 `superRacers`。`assets/scripts/data.meta` 的存在不代表已有数据系统。

`assets/app_init.meta` 与两个 `assets/gamePlays/*.meta` 均声明 `isBundle: true`；当前加载器使用对应目录名称作为 Bundle 名。

## 4. 已实现功能与关键脚本

### 4.1 启动、菜单和玩法导航

| 路径（相对仓库根目录） | 类/函数与职责 |
| --- | --- |
| `assets/scripts/LoadingScene.ts` | `LoadingScene.start()` → `runLoading()`；并行加载启动资源、执行初始化，创建导航器并显示主菜单；`onDestroy()` 销毁导航器 |
| `assets/scripts/boot/StartupResourceLoader.ts` | `load()` 加载 `app_init` 与 `prefabs` 目录，`requirePrefab()` 校验 MainPanel/LoadingPanel，拒绝重复名称 |
| `assets/scripts/boot/AppInitializer.ts` | `AppInitializationTask` 接口、`AppInitializer.initialize()` 顺序执行注入任务；**当前调用传入空数组** |
| `assets/scripts/boot/StartupProgress.ts` | `setAssetProgress()` / `setInitializerProgress()` 合并进度；默认资源 70%、初始化 30% |
| `assets/scripts/ui/panel/MainPanel.ts` | `GameBtn1`、`GameBtn2` 上报 `GameId.Minesweeper` / `GameId.SuperRacers`，不直接加载玩法 |
| `assets/scripts/app/navigation/GameId.ts` | 两种玩法的稳定枚举标识 |
| `assets/scripts/app/navigation/GameBundleLoader.ts` | `load()` 缓存进行中及已完成的 Promise；失败删除缓存以便重试；Bundle/入口 Prefab 加载进度按 10%/90% 合并 |
| `assets/scripts/app/navigation/GameNavigator.ts` | `showMainPanel()`、`openGame()`、`destroy()` 管理 UI 层与玩法层；阻止重复进入；加载期间销毁后不再实例化玩法 |
| `assets/scripts/ui/panel/LoadingPanel.ts` | `reset()` / `setProgress()` 更新运行期加载条 |

入口映射由 `GameBundleLoader.ts` 中 `gameBundleDefinitions` 明确维护：

| GameId | Bundle | 入口路径（不含扩展名） |
| --- | --- | --- |
| Minesweeper | `minesweeper` | `prefabs/MineGameScreen` |
| SuperRacers | `superRacers` | `prefabs/RacersScreen` |

场景自带 `Load` 是启动加载界面，Prefab `LoadingPanel` 是进入玩法时的加载界面，两者职责不同。加载失败目前输出日志；主菜单在玩法加载成功前保留。

### 4.2 扫雷

**代码确认实现**：

- `assets/scripts/game/minesweeper/model/`：`MineCell`、`MineCellState`、`MineGameState`、`MineGameConfig`、`MineActionResult`；`BEGINNER_CONFIG` 为 9 × 9、10 雷。
- `rules/MineBoard.ts`：`open()`、`toggleFlag()`、`chordOpen()`、`reset()`；首次点击后才布雷，排除首点九宫格；计算邻雷数、零区展开、旗帜数限制、胜负判定；失败结果包含踩中雷、其他雷和错误旗帜。
- `MineBoard.validateConfig()` 预先限制雷数，以保证最大首点安全区；随机数可由构造函数注入。
- `controller/MineGameController.ts`：`startNewGame()`、`resetGame()`、`openCell()`、`toggleCellFlag()`、`chordOpenCell()`；复制难度配置并对外暴露规则查询。
- `assets/scripts/ui/screens/MineGameScreen.ts`：连接规则控制器、棋盘与 HUD；`resolveCellInput()` 将主输入映射为普通开格/和弦，将次输入映射为插旗；`applyActionResult()` 分发变化。
- `assets/scripts/ui/components/MineBoardView.ts`：`build()` 实例化格子并居中布局，`applyActionResult()` 增量刷新，`renderAll()` 全量刷新，`clear()` 清理节点。
- `MineCellView.ts`：数字颜色、图片状态、按下反馈；鼠标左键开格/和弦，右键插旗；触摸长按阈值 0.45 秒。
- `MineGameHud.ts`：剩余旗帜、秒级计时、状态文字、重新开始；仅 Playing 状态计时。

**边界**：存在 `MineDifficultyBoard.prefab`，且代码支持传入自定义难度，但未发现与难度选择面板对应的脚本和完整交互接线，不能把“难度选择 UI 已完成”当成事实。

### 4.3 赛车

**代码确认实现**：单车键盘控制、前进/倒车、随速度变化的转向、道路/草地运动参数差异、地图道路查询、相机平滑跟随和地图范围限制。具体组织见下一节。

**尚无代码证据**：比赛倒计时、检查点、圈数/名次、车辆碰撞、漂移、AI 对手、移动端赛车输入、赛车结算、多人比赛。

## 5. 车辆、输入、相机和碰撞的组织

### 5.1 车辆数值模型

路径：`assets/scripts/game/superRacing/car/CarModel.ts`。

`CarModel` 不导入 `cc`，保存 `x`、`y`、`heading`、`speed`。`CarInput` 只包含数值型 `throttle`、`steering`。

`update(dt, input, isOnRoad)` 依次调用：

1. `updateSpeed()`：油门加速或无油门摩擦减速。
2. `updateRotation()`：速度绝对值小于 1 时不转向；转向强度随速度增加，在 180 时达到系数上限；倒车反转转向方向。
3. `updatePosition()`：`x += sin(heading) * speed * dt`，`y += cos(heading) * speed * dt`；heading 为弧度，0 表示朝模型的 +Y。

默认参数：加速度 450、摩擦 200、前进限速 500、倒车限速 150、转向速度 `π × 0.8`。草地加速度系数 0.6、限速系数 0.45、摩擦系数 2、超速减速度 600。道路上直接截断速度，草地上逐步减至草地限速。

这是简化运动学模型，目前没有质量、轮胎力、侧向速度或刚体碰撞解算。相反方向油门通过改变带符号速度实现减速并最终反向，不存在独立刹车输入。

### 5.2 输入、控制器和视图

路径：`assets/scripts/game/superRacing/car/PlayerCarController.ts`、`CarView.ts`。

- `onLoad()` 读取车辆节点**局部坐标**初始化模型，并从 `startHeadingDegrees` 初始化朝向；读取同节点 `CarView`。
- `start()` 通过 `findTrackSystem()` 沿父节点向上寻找赛道组件。
- `onEnable()` / `onDisable()` 对称订阅/解绑全局键盘事件；禁用时清空按键集合。
- `update(dt)` 构造 `throttle = W - S`、`steering = D - A`，查询当前节点世界位置是否在道路上，再调用模型与视图。
- `CarView.render()` 把模型位置写回节点局部坐标，将弧度转换成角度后，以 **负角度**设置 Z 旋转。

`startHeadingDegrees` 脚本默认 90；`RacersScreen.prefab` 中车辆实例存在覆盖值 **0**。调试实际朝向时应同时检查脚本默认与 Prefab 实例覆盖。

### 5.3 赛道/地表查询

路径：`assets/scripts/game/superRacing/track/TrackSystem.ts`。

`start()` 要求绑定 `mapNode`、`playerCar`，读取 `TiledMap`、`UITransform`、名称精确为 `road` 的图层。`isOnRoad(worldPos)`：

1. 世界坐标转地图节点局部坐标。
2. 根据锚点补偿，转换为从地图边缘起算的位置。
3. 按瓦片宽高求列/行，Y 轴转换成从地图顶部起算。
4. 越界返回 false；对应道路瓦片 GID 非零则为道路。

`update()` 仅在道路状态变化时打印“处于赛道/草地”。查询按车辆中心点所在整块瓦片分类，不检测车辆轮廓与道路图片形状。

地图 `assets/maps/racersMap1/racersMap1.tmx` 为正交地图，16 × 14 格，每格 128 × 128，总尺寸 2048 × 1792，包含 `Ground` 和 `road` 图层。

### 5.4 相机

路径：`assets/scripts/common/camera/CameraFollow.ts`。

- `start()` 要求同节点 Camera 和 target，首次立即定位。
- `lateUpdate(dt)` 在车辆更新之后跟随。
- `follow()` 使用世界坐标，保持相机 Z；插值系数 `1 - exp(-followSpeed * dt)`，默认 followSpeed = 5。
- 开启 `limitToMap` 时，用地图 `UITransform.getBoundingBoxToWorld()` 与正交高度、屏幕宽高比约束目标位置；地图小于视口时居中。

`RacersScreen.prefab` 包含 RacingCamera、Cars/车辆实例、TrackMap，并配置相机 target/mapNode 与 TrackSystem mapNode/playerCar。相机正交高度序列化值为 360。资源接线已读取，实际显示与生命周期仍需编辑器验证。

### 5.5 碰撞状态

**未发现已实现碰撞系统**：已读赛车脚本与 `PlayerCar.prefab` / `RacersScreen.prefab` 未发现刚体、碰撞体或碰撞回调；`CarModel` 直接积分位置。

`TrackSystem.isOnRoad()` 是地表分类，不是墙体碰撞或边界阻挡。离开地图被当作非道路，模型仍可运动；相机限制也不会限制车辆位置。不能将当前原型描述为“已有物理碰撞”。

## 6. 已有架构与技术决策

以下描述当前代码形态，不推测其他对话中的决策过程：

1. **启动编排、资源加载、进度计算、导航分离**：LoadingScene 负责组织流程，独立类承担具体职责。
2. **应用层 UI 与玩法层节点分开挂载**：GameNavigator 分别持有 UILayer、GameLayer；玩法入口通过稳定 GameId 映射资源路径。
3. **按玩法拆 Bundle**：主菜单启动不直接实例化全部游戏；加载器复用已加载资源并合并相同玩法请求。
4. **扫雷规则与 Cocos 展示分离**：模型/规则/控制器不依赖场景节点；Screen 负责协调；HUD 通过回调上报重开。
5. **赛车开始采用 Model/View/Controller 分离**：CarModel 可独立计算，但 PlayerCarController 仍同时负责输入、环境查询与帧调度。
6. **变化结果驱动视图刷新**：MineActionResult 描述变化与失败特殊信息，避免 UI 重做规则。
7. **显式生命周期处理**：多数组件对称解绑输入；GameNavigator 有销毁标志与异步完成检查。但启动流程尚未获得同等保护。
8. **初始化任务为扩展点**：AppInitializationTask 已定义，但音频、存档、配置任务尚未注入。`Utils` 虽是数值工具，仍通过装饰器依赖 `cc`，并非真正无引擎依赖。

未发现 ECS、依赖注入框架、全局事件总线或通用网络层；不应在新学习项目中假设它们已经存在。

## 7. 已知问题、未完成项与技术债务

### 7.1 可由代码直接确认的问题或限制

| 项目 | 证据与影响 |
| --- | --- |
| 移动端无法通过现有长按路径取消旗帜 | `MineCellView.onTouchStart()` 只为 Covered 格启动长按；Flagged 格松手走 Primary，而 `MineBoard.open()` 拒绝 Flagged 格。现有触摸映射缺少取消旗帜入口；需真机确认事件表现后修复 |
| 失败特殊显示可能被后续指针反馈覆盖 | `showRevealedMine()` / `showWrongFlag()` 仅改图片，不持久保存显示模式；`setPressed()` 会按 currentCell 重绘 Covered 格。代码存在覆盖路径，需编辑器复现 |
| 启动异步结果缺少销毁后保护 | `LoadingScene.runLoading()` 在 await 后直接建导航器、访问节点；`onDestroy()` 不能阻止尚未完成的启动 Promise 继续执行 |
| 地表查询与运动采样时序有限 | 控制器先查询旧节点位置再更新模型；地表效果基于移动前中心点，而不是运动后的接触情况 |
| 地图越界没有车辆约束 | TrackSystem 只返回 false，CarModel 没有边界/阻挡求解 |
| 玩法退出缺少现成用户流程 | 有 `showMainPanel()` 和节点清理能力，但未发现玩法 UI 接入返回大厅按钮/回调 |
| 错误反馈不足 | 启动/玩法加载失败主要 console.error，无玩家可见错误面板与明确重试入口；玩法加载失败后可通过主菜单再次点击重试 |
| 资源释放策略未定义 | 加载 Promise 和 Bundle 被保留；销毁玩法节点不等于释放资源，无显式卸载/缓存预算策略 |

以上静态分析不等于已完成引擎内 Bug 复现。当前没有已验证的赛车碰撞、摄像机画面或资源导入运行结果。

### 7.2 需验证的工程风险

- `PlayerCarController` 通过父链隐式发现 TrackSystem，没有找到时默认道路；找到但赛道尚未初始化或已因配置缺失禁用时，查询可能返回非道路。应检查生命周期顺序、缺失引用诊断与一致的降级策略。
- CarModel 使用车辆父空间数值，赛道查询使用世界坐标；当前写法需要保持坐标转换约定。父节点存在旋转/缩放时，数值速度与世界运动尺度未必符合预期。
- 输入没有窗口失焦清键处理，失焦时未收到 KEY_UP 可能残留按键状态。
- 可变帧长直接驱动模拟；大 dt、不同刷新率和未来网络重放的误差尚无测试基线。
- CameraFollow 用全局可见尺寸估算宽高比，未专门处理非全屏相机视口；边界先限制目标再插值，不能保证从任意越界初始位置开始的每一帧都位于地图范围。
- `MineBoard.validatePosition()` 未校验整数/NaN；注入随机数的范围检查也未排除 NaN。当前普通 UI 输入不一定触发，但公开规则接口应增强契约。
- `Readonly<MineCell>` 是编译期限制，不是不可变快照；规则返回的是内部对象引用，未来日志、回放、网络层不能直接当作历史快照保存。

### 7.3 代码明确留待后续的内容

- `MineGameScreen.applyActionResult()` 注释明确：结算弹窗、音效、存档后续接入。
- `AppInitializationTask` 注释提出配置读取、存档初始化、音频初始化；当前没有对应任务实现。
- 难度参数接口已有，难度选择 UI 流程未确认完成。
- 未发现稳定测试工程、自动构建、持续集成、性能基线或资源预算。

## 8. 后续功能与联机规划

### 8.1 状态声明

**用户已提出联机方向，但当前仓库未实现联机。** 本次可见历史没有选定协议、服务端语言、同步方案或服务器部署方式。`engine.json` 的 websocket 配置当前为 false；未发现 WebSocket、HTTP 请求、房间、玩家身份、快照同步等脚本。

下述均是**本次交接建议**，不能作为此前已经通过的产品/技术决议。

### 8.2 联机前的单机基础

- 明确赛车玩法规则：开始/结束、检查点、圈数、计时、重置与退出。
- 明确碰撞需求与方案：地图边界、障碍、车辆间碰撞；选择自定义简化解算或引擎物理，并评估与服务器模拟的一致性。
- 补充桌面/触摸输入策略、失焦处理、暂停及重开行为。
- 分离比赛状态、车辆配置、车辆运行状态与显示组件，减少控制器职责。

### 8.3 建议的联机演进顺序

| 阶段 | 建议交付物 | 验收重点 |
| --- | --- | --- |
| 1. 可重放模拟 | 固定 tick；含 tick/序号的输入命令；车辆状态快照；固定种子与回放记录 | 同一初态和输入可重复得到可比较结果；明确浮点误差容限 |
| 2. 最小传输 | 独立网络适配层；连接/断开、协议版本、消息校验；本地开发服务端 | 两个客户端互发并识别消息，断连与异常不破坏 UI |
| 3. 房间与开赛 | 玩家身份、创建/加入/退出房间、准备、开赛、地图/配置版本 | 两个客户端以相同比赛配置进入，玩家与车辆映射正确 |
| 4. 权威同步 | 优先评估服务器权威；输入上行、服务端模拟、状态快照下行、远端插值 | 服务器判定位置/结果；乱序、延迟与丢包场景有处理 |
| 5. 本地手感 | 本地预测、输入确认、校正后重放；视觉平滑 | 延迟下仍能操作，纠偏误差与频率可观测 |
| 6. 稳定性 | 心跳、重连、重新同步、速率限制、异常输入约束、日志与网络统计 | 高延迟/断线恢复；结果不信任客户端自报 |

传输可从 WebSocket 原型开始评估，但**尚未选型**。不要直接把 node 世界坐标当作协议：先约定模拟坐标、单位、朝向、tick、实体 ID、地图版本与配置版本。道路和碰撞数据应可由权威模拟读取，避免服务端依赖 Cocos UITransform。

如评估确定性锁步，应先证明固定步长、随机源、碰撞与跨运行时数值一致性；当前 CarModel 无法直接证明满足条件。排行榜/账号/持久化也不是当前已实现能力，可在房间原型稳定后再扩展。

## 9. Git 与当前开发状态

### 9.1 当前可获取状态

- 远端身份：`https://github.com/nicepyx/pyxGames.git`。
- 用户最初指定仓库引用为 `main`；**当前实际本地分支为 `work`**。
- 当前 HEAD：`55e3e6a57935508fe6509e6fa76e8090a062bdbf`。
- 本地 `git show-ref` 只显示 `refs/heads/work`；没有可据以说明完整远端分支拓扑的 remote-tracking refs。
- 此前环境准备执行 `git ls-remote origin HEAD` 成功，返回与当前 HEAD 一致的 SHA；这不证明所有远端分支、PR、标签或未合并工作均已整理。
- 编写本文前工作区干净；此次只新增 `PROJECT_HANDOFF.md`，未创建提交、未推送。

### 9.2 当前本地可见提交

提交时间按 Asia/Shanghai 日期列出；标题为原始提交说明。

| 日期 | 提交 | 说明 |
| --- | --- | --- |
| 2026-11-10 | `55e3e6a` | 重构玩法资源并加入赛车玩法 |
| 2026-09-11 | `bf7d408` | 跑通了LoadingScene->MainPanel->LoadPanel->扫雷的流程，重构了架构 |
| 2026-09-10 | `6e67775` | 更新（说明不够具体，不据此推断额外功能） |
| 2026-08-31 | `a828d83` | 完成扫雷核心玩法与HUD |
| 2026-08-31 | `ee47a7a` | Ignore Cocos generated files |
| 2026-08-31 | `6ee9ac6` | Initial Cocos project |

## 10. 环境准备与验证记录

**本次对话已实际验证**：

- GitHub 只读访问成功；Node 24.22.1、npm 11.9.0 可用。
- 仓库外 `/workspace/.pyxgames-tools` 安装 TypeScript 5.9.3，没有更改项目依赖声明。
- 扫雷 `MineGameController.ts` 及其依赖编译通过。
- 一次性 Node 断言验证通过：插旗/取消旗帜、首次点击安全、雷数、失败、重置、胜利、切换难度。该检查没有保存为仓库测试套件，也未覆盖 Cocos UI、相机或赛车。
- 最初检查使用常量随机数，导致首点展开直接获胜，原先预期“继续踩雷失败”的断言不成立；改为带种子的随机序列后检查通过。这是检查前置条件问题，不能记录为已证实的游戏 Bug。

复用已验证的编译命令（从仓库根目录执行）：

```bash
npm install --prefix /workspace/.pyxgames-tools --cache /workspace/.npm-cache \
  --no-audit --no-fund --package-lock=false typescript@5.9.3
/workspace/.pyxgames-tools/node_modules/.bin/tsc \
  --target ES2020 --module commonjs \
  --outDir /workspace/.pyxgames-tools/compiled \
  --rootDir /workspace/pyxGames/assets/scripts/game/minesweeper \
  --strictNullChecks false \
  /workspace/pyxGames/assets/scripts/game/minesweeper/controller/MineGameController.ts
```

**限制**：该命令只验证引擎无关的扫雷子集，不能替代完整工程构建。Node/TypeScript 版本是本次云环境工具版本，不是项目原先声明的版本要求。

当前 Linux 云机器未安装 Cocos Creator；可访问的官方 3.8 安装文档列出 Windows/macOS 安装流程。完整资源导入、生成 temp TS 配置、编辑器预览、赛车运行和发布构建均**未执行**。不能据此宣称这些功能运行通过，也不能仅凭缺少编辑器认定代码有运行故障。

云环境配置接口两次读取失败，后续保存 install_script/start_skill 也返回 INVALID_ARGUMENT，**配置持久化未确认，未发布环境**。本机备用记录位于 `/workspace/setup-notes/pyxGames.md`，不属于仓库，不保证迁移到新任务。

## 11. 下一阶段重构建议

按小步、可验证的顺序推进，保留扫雷现有分层与赛车纯模型的优点：

1. **先建立可运行基线**：在 Creator 3.8.8 中导入、预览 LoadingScene，分别进入两个玩法；记录 Prefab 绑定、控制、相机、重开和退出结果。复现第 7 节问题，区分真实缺陷与静态风险。
2. **补最小测试入口**：为 MineBoard/Controller、CarModel、启动进度和初始化任务建立有意义的测试；记录固定输入与预期状态，避免仅验证“能导入”。测试基础设施另开代码任务实现。
3. **拆赛车调度**：让 PlayerCarController 专注本地输入适配；增加独立比赛/模拟调度对象，统一固定步长；CarView 只消费状态，CameraFollow 只负责表现。
4. **显式依赖与地表接口**：用清晰绑定/初始化替代隐式父链约定，给道路查询定义接口；将可共享地图数据从 Cocos 坐标适配中分离，为离线测试和服务端复用准备。
5. **统一状态边界**：区分可变内部状态与可保存快照，定义 tick、车辆 ID、坐标和输入约束；先支持单机回放，再接入网络。
6. **完善生命周期和资源归属**：补启动取消/销毁保护、输入失焦清理、玩家可见错误与重试、返回大厅；定义 Bundle 缓存/卸载策略。
7. **实现最小双客户端原型**：完成房间和远端车显示后，再做服务器权威、预测/校正；每一步保留延迟与断线测试证据。

不建议现在为未实现需求先引入大型框架或重写全部目录。每次学习迭代应记录：目标、改动文件、关键决策、验证结果、未解决问题，并更新本文的状态标记。

## 12. 新 ChatGPT 学习项目的接续约定

- 以仓库当前代码和本文为起点；如需补充其他聊天设计，请由用户提供原文或导出，不假定助手能跨对话读取。
- 优先阅读 `LoadingScene.ts` → `boot/` → `app/navigation/`，再阅读赛车 CarModel/Controller/View、TrackSystem、CameraFollow，以及扫雷的规则/视图分离范例。
- 用户尚需逐步明确联机目标玩法、人数、目标平台、服务器部署条件与碰撞体验；这些问题不阻止先补单机基线与测试。
- 后续代码任务应将建议转为明确验收标准后再实施；本文中的联机方案和重构顺序属于建议，尚未修改现有行为。
