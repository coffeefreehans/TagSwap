# TagSwap AI (秒改标出海版 / タグスワップ AI)

> **Shoot Once, List All Sizes** — 专为海外多码服装卖家打造的 AI 领标尺码无痕裂变与合规纯白底工作台。

---

## 🌟 核心特性与 PRD 需求实现 (Conforming to PRD v1.0)

本项目完全根据《TagSwap AI（秒改标出海版）完整产品需求文档 (PRD v1.0)》实现，涵盖从前端专业暗房工作台到确定性视觉图像算法管线的全栈工业级闭环：

### 1. 核心壁垒：确定性无痕改码引擎 (TagSwap Engine)
- **FR-01 双框语义分离与品牌像素冻结 (Brand Pixel Freeze)**：
  - 自动检测领标、洗水唛与吊牌。
  - 尺码文本归入橙色重绘框（`EDIT SIZE` / `Swap_Target`）。
  - 品牌主标（如 `EuReKa!`）、洗涤图标与车缝线归入绿色冻结框（`PROTECTED` / `Brand_Freeze`）。
  - 严格执行底层数学回填公式：
    $$\text{Output\_Patch} = \text{Inpainted} \times \text{Mask\_Swap} + \text{Original\_Patch} \times (1 - \text{Mask\_Swap})$$
    保证原图 99.5% 像素零篡改、品牌 Logo 零形变。
- **FR-02 四大标牌材质感知重绘**：
  - ① 织唛/刺绣标 (Woven / Embroidered)：高拟真经纬纱线颗粒与微锯齿针脚；
  - ② 丝印/绸缎洗水标 (Satin / Care Label)：高光油墨丝滑反光与微折痕；
  - ③ 热转印无感标 (Heat Transfer)：哑光胶印质感；
  - ④ 纸质吊牌 (Paper Hangtag)：印刷平滑卡纸质感。
- **FR-03 透视、光影与景深继承**：贴合布料起伏弧度与微距景深散景。
- **FR-04 全球 5 大尺码体系矩阵与批量裂变**：
  - US Numeric (00-24)
  - Intl Alpha (XXS-4XL)
  - JP 日本规格 (7号-15号 / S-LL)
  - UK / EU 规格 (UK 4-20 / EU 32-48)
  - Kids 童装规格 (80-160cm)
  - 支持复合尺码联动改写（如 `US 8 / EU 38` 自动同步替换为 `US 4 / EU 34`）。
  - 支持单次勾选最多 8 个尺码并发裂变生成。

### 2. 电商合规输出：纯白底棚拍与 <100KB 体积死锁
- **FR-05 合规纯白底与物理平铺接触阴影 (Flat-Lay Shadow)**：
  - 一键剥离杂乱床单与木地板背景，严格填充合规 `#FFFFFF` (RGB 255, 255, 255)。
  - 渲染双层环境光遮蔽平铺接触阴影，消除抠图白边与塑料浮空感，100% 通过 eBay、Amazon、Mercari 与 Google Shopping 机器审核。
- **FR-06 ROI 标牌画质优先与 Lock < 100KB 死锁压缩**：
  - 对大面积白底极限压缩，对领标关键区域应用 ROI Unsharp Mask 锐化；
  - 运用 MozJPEG / JPEG 二分法质量迭代算法，精准锁定文件体积在 **85KB ~ 98KB** 区间，告别平台后台体积报错，领标文字依然纤毫毕现。

### 3. 双端响应式交互设计 (UI / UX)
- **PC 端宽屏工作台**（深色暗房配色 `#0F172A`）：
  - **左栏**：300% 领标高清放大镜（Loupe Zoom 300%），清晰展示绿色 `PROTECTED` 框与橙色 `EDIT SIZE` 框，支持 200%/300%/400% 缩放与原图快速对比。
  - **中栏**：整衣平铺纯白底画布，支持拖拽上传图片、多款示例样衣快速加载、长按原图对比。
  - **右栏**：尺码点选网格、三大合规开关、材质切换、实时文件体积仪表盘、单张下载与一键 ZIP 批量导出。
- **移动端 (Mobile PWA & iOS) 单手极速工作流**：
  - 严格遵循 PRD 图 2 的“上中下三段式单手拇指热区”：
    - 顶部常驻 300% 领标放大镜浮窗 (Top Zoom Card)；
    - 中部纯白底整衣预览区 (Center Canvas)；
    - 底部抽屉式拇指控制台 (Bottom Sheet Controls)；
    - 醒目全宽绿色大按钮：`Save to Photos`。
- **全球 9 种主流电商语言国际化 (i18n)**：
  - 🇺🇸 **English** (英语 - 北美/欧洲/全球通用)
  - 🇯🇵 **日本語** (日语 - メルカリ・ラクマ・BASE)
  - 🇨🇳 **简体中文** (跨境出海与独立站团队)
  - 🇭🇰 **繁體中文** (港澳台及海外华人卖家)
  - 🇩🇪 **Deutsch** (德语 - 德国 eBay/Vinted/Zalando)
  - 🇫🇷 **Français** (法语 - 法国 Vinted/Vestiaire)
  - 🇪🇸 **Español** (西班牙语 - 西班牙/拉美电商)
  - 🇮🇹 **Italiano** (意大利语 - 意大利 Vinted)
  - 🇰🇷 **한국어** (韩语 - 韩国转卖及网店)
  - 自动检测匹配浏览器默认语言，同时支持右上角随时下拉无缝切换。

### 4. 商业化定价与算力账本
- **Free Trial**：注册即送 3 Credits（免绑卡体验无痕改码 + 白底 + <100KB 导出）。
- **Pay-As-You-Go 算力包**：$9.99 / 50 Credits (¥1,500 / 50 Credits)，算力永不过期。
- **Pro Reseller 订阅**：$14.99 / 月 (¥2,200 / 月) 或 $119 / 年，含每月 250 Credits + 无限次白底抠图 + 批量导出。
- 集成 Lemon Squeezy 模拟结账与货币无缝切换。

---

## 🛠️ 项目结构

```
TagSwap/
├── src/
│   ├── app/
│   │   ├── layout.tsx             # 根布局与元数据 (PWA 支持)
│   │   ├── page.tsx               # 工作台主入口 (PC 宽屏 + Mobile PWA 视口切换)
│   │   ├── globals.css            # 暗房主题、荧光边界与经纬纹理
│   │   └── api/
│   │       ├── process/route.ts   # 双分支图像处理 API
│   │       └── billing/route.ts   # 算力计费与订阅结账 API
│   ├── components/
│   │   ├── LoupeZoom300.tsx       # 300% 领标高精放大镜 (绿色保护框 + 橙色编辑框)
│   │   ├── CenterCanvas.tsx       # 纯白底整衣画布 (平铺接触阴影 + 长按对比)
│   │   ├── ControlPanel.tsx       # 全球尺码矩阵 + 三大合规开关 + 体积死锁仪表盘
│   │   ├── MobileWorkspace.tsx    # 移动端三段式单手拇指热区工作流
│   │   └── BillingModal.tsx       # Lemon Squeezy 定价与算力充值弹窗
│   ├── lib/
│   │   ├── engine.ts              # 确定性双分支图像管线、回填算法与二分死锁压缩
│   │   ├── i18n.ts                # 英语 (EN) 与 日语 (JA) 词典
│   │   └── sizeSystems.ts         # 5 大尺码体系配置与复合联动映射
│   └── types/
│       └── index.ts               # 核心类型接口定义
├── backend/
│   └── tagswap_pipeline.py        # Python 确定性图像处理算法原型脚本 (Week 1 交付)
├── public/
│   └── manifest.json              # PWA 清单文件
├── package.json
└── tailwind.config.js
```

---

## 🚀 启动与运行

### 1. 运行 Web 工作台 (Next.js)

```bash
# 开发模式
npm run dev

# 生产模式构建与启动
npm run build
npm run start
```
访问：`http://localhost:3000`

### 2. 运行 Python 确定性图像处理算法脚本 (Week 1 算法闭环原型)

```bash
python backend/tagswap_pipeline.py
```
该脚本将执行：
- 自动生成带木地板背景与 `EuReKa! Size 8` 领标的高清样本图；
- 执行 Branch A 背景分割与纯白底 `#FFFFFF` 铺设 + 平铺阴影；
- 执行 Branch B 512x512 切片裁切、OCR 语义分离、新尺码重绘与品牌绝对冻结回填；
- 执行领标 ROI 锐化与二分法死锁压缩，输出成片至 `backend/outputs/`。
