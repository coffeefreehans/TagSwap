export type Language = 'en' | 'ja' | 'zh_CN' | 'zh_TW' | 'de' | 'fr' | 'es' | 'it' | 'ko';

export interface LanguageOption {
  code: Language;
  name: string;
  flag: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', flag: '🇺🇸', nativeName: 'English' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵', nativeName: '日本語' },
  { code: 'zh_CN', name: 'Simplified Chinese', flag: '🇨🇳', nativeName: '简体中文' },
  { code: 'zh_TW', name: 'Traditional Chinese', flag: '🇭🇰', nativeName: '繁體中文' },
  { code: 'de', name: 'German', flag: '🇩🇪', nativeName: 'Deutsch' },
  { code: 'fr', name: 'French', flag: '🇫🇷', nativeName: 'Français' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸', nativeName: 'Español' },
  { code: 'it', name: 'Italian', flag: '🇮🇹', nativeName: 'Italiano' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷', nativeName: '한국어' },
];

export const translations = {
  en: {
    brandTitle: "TagSwap AI",
    subTitle: "Clothing Tag & Size Processing",
    tagline: "Shoot Once, List All Sizes",
    description: "Neckline tag size modification and e-commerce compliance tool.",
    freeTrialBadge: "Trial: 3 Credits",
    upgradePro: "Upgrade Credits",
    creditsRemaining: "Credits remaining",
    creditsUnit: "credits",
    
    // Steps
    step1Title: "1. Tag Recognition",
    step1Desc: "Auto-locate tag position and size characters",
    step2Title: "2. Target Sizes",
    step2Desc: "Select target sizes and white background settings",
    step3Title: "3. Preview & Export",
    step3Desc: "Inspect magnified details and export files",
    
    // Zoom Loupe
    loupeTitle: "Tag Detail Loupe",
    loupeSubtitle: "Close-up tag inspection & comparison",
    protectedBadge: "PROTECTED 100%",
    editSizeBadge: "EDIT SIZE",
    materialDetected: "Detected Material",
    zoomFactor: "Zoom Factor",
    compareOriginal: "Compare Original Tag",
    showingOriginal: "Showing Original",
    showingInpainted: "Showing Modified",
    
    // Canvas & Preview
    centerCanvasTitle: "Compliance Flat-Lay Preview",
    holdToCompare: "Press & Hold to Compare Original",
    dragDropText: "Drop clothing photo here (or click to browse)",
    dragDropHint: "Supports JPG, PNG, WEBP. Instant YOLOv11 & OCR tag parsing.",
    sampleGarments: "Quick Load Sample Preset:",
    sample1: "Black Tee (EuReKa! Size 8)",
    sample2: "Hoodie (EuReKa! Size L)",
    sample3: "Denim Jacket (EuReKa! Size 10)",
    
    // Controls
    sizeSystemTitle: "Size System",
    systems: {
      US_NUMERIC: "US Numeric (00-20)",
      INTL_ALPHA: "Intl Alpha (XXS-4XL)",
      UK: "UK / AU (4-20)",
      EU: "EU Continental (32-48)",
      JP: "JP / KR (7-15号 / S-3L)",
      CN: "CN China GB/T (150-190)",
      KIDS_AGE: "Kids Age (3M-16Y)",
      KIDS_HEIGHT: "Kids Height (80-160cm)",
      JEANS: "Jeans (W / L Waist x Length)",
      MENS_SUIT: "Suits & Shirts (36R-46R)",
      UK_EU: "UK / EU (4-20 / 32-48)",
      KIDS: "Kids (80-160cm)",
    },
    categoryAdult: "6 Major Global Standards",
    categoryKids: "Kids Apparel",
    categorySpecialty: "Jeans & Suits",
    selectTargetSizes: "Select Target Sizes (Multi-select up to 8)",
    selectAll: "Select All",
    clearAll: "Clear",
    previewingBadge: "Previewing",
    selectedCount: "Selected",
    compositeSizeLink: "Compound Size Sync (e.g., US 8 / EU 38 → US 4 / EU 34)",
    
    // Compliance toggles
    complianceSectionTitle: "Marketplace Compliance Engine",
    pureWhiteLabel: "Pure White #FFFFFF",
    pureWhiteDesc: "Strict RGB(255,255,255) background strip for Amazon/eBay/Google Shopping",
    flatLayShadowLabel: "Flat-Lay Shadow",
    flatLayShadowDesc: "Realistic ambient occlusion contact shadow without harsh cutouts",
    lock100KBLabel: "Lock < 100 KB",
    lock100KBDesc: "ROI selective sharpness + binary-search MozJPEG locking to 85KB~98KB",
    
    // Material presets
    materialTypes: {
      woven: "Woven / Embroidered (Warp & weft threads)",
      satin: "Satin / Care Label (Ink sheen & folds)",
      heat_transfer: "Heat Transfer (Tagless matte print)",
      hangtag: "Paper Hangtag (Printed cardstock)",
    },
    
    // Stats & Lock Meter
    fileSizeGauge: "File Size Lock Gauge",
    lockedStatus: "LOCKED (85~98 KB)",
    unlockedStatus: "UNLOCKED (> 100 KB)",
    marketplaceAudit: "Marketplace Bot Audit",
    auditPassed: "100% Passed (eBay, Poshmark, Mercari, Amazon)",
    
    // Export actions
    exportSingle: "Export Size {size}",
    exportBatch: "Batch Export All ({count} Sizes ZIP)",
    saveToPhotos: "Save to Photos",
    processing: "Synthesizing...",
    generatingSize: "Generating Size {size}...",
    downloadingZip: "Packaging ZIP...",
    
    // Mobile View
    mobileHeaderTitle: "TagSwap AI",
    mobileZoomHeader: "300% Zoom",
    mobilePreviewHeader: "Preview",
    
    // Pricing Modal
    pricingTitle: "Choose Your Scaling Plan",
    pricingSubtitle: "Save hours of reshooting. High-margin tools for serious resellers.",
    monthly: "Monthly",
    annual: "Annual (Save 33%)",
    currencyUSD: "USD ($)",
    currencyJPY: "JPY (¥)",
    plans: {
      free: {
        name: "Free Trial",
        tagline: "Experience the magic",
        price: "$0 / ¥0",
        credits: "3 Credits",
        button: "Current Plan",
        features: [
          "3 Free Size Modifications",
          "Pure White #FFFFFF Stripping",
          "Lock < 100KB Compression",
          "300% Loupe Zoom Check",
          "No Credit Card Required"
        ]
      },
      payg: {
        name: "Pay-As-You-Go",
        tagline: "Weekend Reseller Pack",
        priceUSD: "$9.99",
        priceJPY: "¥1,500",
        credits: "50 Credits ($0.20/ea)",
        button: "Buy Credits Pack",
        features: [
          "50 Size Modification Credits",
          "Credits Never Expire",
          "Pure White + Contact Shadow",
          "High-speed GPU Pipeline",
          "ZIP Batch Export"
        ]
      },
      pro: {
        name: "Pro Reseller",
        tagline: "High-Volume Boutiques",
        priceUSD: "$14.99 / mo",
        priceJPY: "¥2,200 / 月",
        credits: "250 Credits / month",
        button: "Subscribe to Pro",
        badge: "MOST POPULAR",
        features: [
          "250 Credits Refreshed Monthly",
          "Unlimited Pure White Backgrounds",
          "Unlimited <100KB Deadlock Compr.",
          "Batch 8-Size Concurrent Generation",
          "Compound Size Auto-Mapping",
          "Priority GPU Compute Queue",
          "Direct Vendoo / List Perfectly Sync"
        ]
      }
    },
    checkoutSuccess: "Payment processed via Lemon Squeezy! Credits added.",
    close: "Close"
  },
  ja: {
    brandTitle: "TagSwap AI",
    subTitle: "タグスワップ AI（秒改标出海版）",
    tagline: "1枚撮って、全サイズ出品（Shoot Once, List All Sizes）",
    description: "海外多サイズアパレル物販・メルカリ出品者のための AI 領標サイズ無痕改変＆白背景ワークスペース。",
    freeTrialBadge: "無料体験：残り 3 クレジット",
    upgradePro: "Pro プランにアップグレード",
    creditsRemaining: "残りクレジット",
    creditsUnit: "回",
    
    // Steps
    step1Title: "1. タグ自動検出・ロゴ完全保護",
    step1Desc: "ブランド主標（EuReKa!）100%凍結、サイズ数字のみ分離",
    step2Title: "2. サイズ選択＆規約準拠スイッチ",
    step2Desc: "複数サイズ一括生成・白背景・100KB以下死守",
    step3Title: "3. 300%ルーペ確認＆一括書出し",
    step3Desc: "織り目の自然な質感、INADクレームゼロ",
    
    // Zoom Loupe
    loupeTitle: "300% 領標高精細ルーペ拡大鏡",
    loupeSubtitle: "ピクセル保護検証（ブランドロゴ歪みゼロ）",
    protectedBadge: "PROTECTED（保護中）",
    editSizeBadge: "EDIT SIZE（改変領域）",
    materialDetected: "認識された生地・タグ素材",
    zoomFactor: "拡大倍率",
    compareOriginal: "元画像と比較",
    showingOriginal: "元画像を表示中",
    showingInpainted: "生成後を表示中",
    
    // Canvas & Preview
    centerCanvasTitle: "規約準拠・平置きプレビュー",
    holdToCompare: "長押しで元の実写写真と比較",
    dragDropText: "ここに服の写真をドロップ（またはクリックして選択）",
    dragDropHint: "JPG, PNG, WEBP 対応。YOLOv11 & OCR がタグを瞬時に認識します。",
    sampleGarments: "サンプル服を即時読込：",
    sample1: "黒Tシャツ (EuReKa! Size 8)",
    sample2: "パーカー (EuReKa! Size L)",
    sample3: "デニムジャケット (EuReKa! Size 10)",
    
    // Controls
    sizeSystemTitle: "サイズ規格体系",
    systems: {
      US_NUMERIC: "米国数値規格 (US 00-20)",
      INTL_ALPHA: "国際アルファベット (XXS-4XL)",
      UK: "英国・豪州 (UK/AU 4-20)",
      EU: "欧州規格 (EU 32-48 / 独仏伊)",
      JP: "日本・韓国 (7-15号 / S-3L)",
      CN: "中国国家規格 (GB/T 1335)",
      KIDS_AGE: "子供服・欧米年齢制 (3M-16Y)",
      KIDS_HEIGHT: "子供服・欧亜身長制 (80-160cm)",
      JEANS: "デニム・ジーンズ (Wウエスト x L丈)",
      MENS_SUIT: "スーツ・ワイシャツ (36R-46R)",
      UK_EU: "英国/欧州連合 (UK/EU)",
      KIDS: "キッズ規格 (80-160cm)",
    },
    categoryAdult: "世界6大アパレル体系",
    categoryKids: "キッズ・子供服",
    categorySpecialty: "ジーンズ・スーツ",
    selectTargetSizes: "展開サイズを選択（最大8サイズ同時生成）",
    selectAll: "すべて選択",
    clearAll: "選択解除",
    previewingBadge: "プレビュー中",
    selectedCount: "選択済み",
    compositeSizeLink: "複合サイズ連動変換 (例: US 8 / EU 38 → US 4 / EU 34)",
    
    // Compliance toggles
    complianceSectionTitle: "モール出品規約クリアエンジン",
    pureWhiteLabel: "純白背景 #FFFFFF (Pure White)",
    pureWhiteDesc: "Amazon/eBay/Google Shopping 必須の完全白抜き RGB(255,255,255)",
    flatLayShadowLabel: "自然な平置き影 (Flat-Lay Shadow)",
    flatLayShadowDesc: "切り抜き特有の違和感をなくす環境光接触シャドウ",
    lock100KBLabel: "容量厳格ロック < 100 KB",
    lock100KBDesc: "タグROI優先シャープ化＋二分探索 MozJPEG で 85~98KB に確実に圧縮",
    
    // Material presets
    materialTypes: {
      woven: "織りネーム・刺繍（経糸・緯糸の織り目テクスチャ）",
      satin: "プリントサテン・洗濯ネーム（光沢＆シワ感）",
      heat_transfer: "熱転写・タグレス（マットなラバー質感）",
      hangtag: "下げ札・紙タグ（マット紙・印刷インク）",
    },
    
    // Stats & Lock Meter
    fileSizeGauge: "ファイル容量ロックインジケーター",
    lockedStatus: "ロック達成（85~98 KB 規約内）",
    unlockedStatus: "未ロック（100KB 超過の可能性）",
    marketplaceAudit: "ECモール出品ボット自動審査",
    auditPassed: "100% 合格判定（メルカリ、ヤフオク、eBay、Amazon）",
    
    // Export actions
    exportSingle: "サイズ {size} をダウンロード",
    exportBatch: "全 {count} サイズを一括 ZIP 保存",
    saveToPhotos: "写真に保存（Save to Photos）",
    processing: "レンダリング生成中...",
    generatingSize: "サイズ {size} を生成中...",
    downloadingZip: "ZIPファイルを生成中...",
    
    // Mobile View
    mobileHeaderTitle: "TagSwap AI",
    mobileZoomHeader: "300% Zoom",
    mobilePreviewHeader: "Preview",
    
    // Pricing Modal
    pricingTitle: "料金プラン・算力クレジット購入",
    pricingSubtitle: "再撮影の膨大な手間をゼロに。物販セラーの圧倒的時給向上ツール。",
    monthly: "月額払い",
    annual: "年額払い（33% OFF）",
    currencyUSD: "USD ($)",
    currencyJPY: "日本円 (¥)",
    plans: {
      free: {
        name: "フリープラン",
        tagline: "まずは効果を体感",
        price: "$0 / ¥0",
        credits: "3 クレジット付与",
        button: "現在のプラン",
        features: [
          "3回分のサイズ無痕改変",
          "完全白抜き背景 #FFFFFF",
          "100KB以下厳格圧縮",
          "300%ルーペ検証",
          "クレジットカード登録不要"
        ]
      },
      payg: {
        name: "都度購入チケット",
        tagline: "週末副業セラー向け",
        priceUSD: "$9.99",
        priceJPY: "¥1,500",
        credits: "50 クレジット（約¥30/枚）",
        button: "クレジットを購入",
        features: [
          "50回分の改変クレジット",
          "有効期限なし・永久繰越",
          "白背景＋接触シャドウ出力",
          "高速 GPU パイプライン",
          "ZIP一括ダウンロード"
        ]
      },
      pro: {
        name: "プロセラー定額",
        tagline: "専業物販・法人向け",
        priceUSD: "$14.99 / 月",
        priceJPY: "¥2,200 / 月",
        credits: "毎月 250 クレジット付与",
        button: "Proプランに登録",
        badge: "1番人気",
        features: [
          "毎月250クレジット自動付与",
          "無制限の白背景加工",
          "無制限の100KB以下死守圧縮",
          "最大8サイズ同時一括生成",
          "海外・日本サイズ自動マッピング",
          "優先 GPU レンダリング",
          "モール一括出品ツール連携"
        ]
      }
    },
    checkoutSuccess: "Lemon Squeezy 経由での決済が完了しました！クレジットが反映されました。",
    close: "閉じる"
  },
  zh_CN: {
    brandTitle: "TagSwap AI",
    subTitle: "服装领标尺码处理",
    tagline: "拍一件衣服，上架全尺码",
    description: "服装领标尺码修改与电商合规平铺图生成工具。",
    freeTrialBadge: "剩余体验点数",
    upgradePro: "充值点数",
    creditsRemaining: "剩余点数",
    creditsUnit: "点",
    
    // Steps
    step1Title: "1. 领标识别",
    step1Desc: "自动定位领标与尺码字符位置",
    step2Title: "2. 目标尺码设置",
    step2Desc: "选择目标尺码与平铺白底选项",
    step3Title: "3. 细节预览与导出",
    step3Desc: "检视放大细节并导出合规图片",
    
    // Zoom Loupe
    loupeTitle: "领标细节放大镜",
    loupeSubtitle: "领标局部微距预览与比对",
    protectedBadge: "PROTECTED 100%",
    editSizeBadge: "EDIT SIZE",
    materialDetected: "检测到的标牌材质",
    zoomFactor: "放大倍率",
    compareOriginal: "对比原标细节",
    showingOriginal: "当前显示原图",
    showingInpainted: "当前显示改码后",
    
    // Canvas & Preview
    centerCanvasTitle: "合规平铺整衣预览画布",
    holdToCompare: "长按对比拍摄原图",
    dragDropText: "拖拽衣物实拍图至此处（或点击上传）",
    dragDropHint: "支持 JPG, PNG, WEBP。YOLOv11 自动扫描领标位置。",
    sampleGarments: "快捷加载样衣：",
    sample1: "黑色短袖 (EuReKa! 8码)",
    sample2: "连帽卫衣 (EuReKa! L码)",
    sample3: "深蓝夹克 (EuReKa! 10码)",
    
    // Controls
    sizeSystemTitle: "全球尺码规格体系",
    systems: {
      US_NUMERIC: "美标美码 (US 00-20)",
      INTL_ALPHA: "国际字母通用 (XXS-4XL)",
      UK: "英澳标 (UK/AU 4-20)",
      EU: "欧陆标 (EU 32-48 / 德法意)",
      JP: "日韩标 (JP/KR 5-15号 / S-3L)",
      CN: "中国国标 (GB/T 1335 号型制)",
      KIDS_AGE: "童装·欧美年龄制 (3M-16Y)",
      KIDS_HEIGHT: "童装·欧亚身高制 (80-160cm)",
      JEANS: "牛仔裤 (W腰围 x L裤长)",
      MENS_SUIT: "男西装/衬衫 (36R-46R / 15-17\")",
      UK_EU: "英欧联合 (UK/EU 4-20)",
      KIDS: "童装规格 (80-160cm)",
    },
    categoryAdult: "全球 6 大主流成衣体系",
    categoryKids: "童装专门品类",
    categorySpecialty: "牛仔裤与男正装",
    selectTargetSizes: "选择目标衍生尺码（最多单次 8 码并发）",
    selectAll: "全选",
    clearAll: "清空",
    previewingBadge: "当前预览",
    selectedCount: "已勾选",
    compositeSizeLink: "复合尺码联动改写 (例如: US 8 / EU 38 → US 4 / EU 34)",
    
    // Compliance toggles
    complianceSectionTitle: "跨境电商合规导出引擎",
    pureWhiteLabel: "纯白底 #FFFFFF (Pure White)",
    pureWhiteDesc: "Amazon / eBay / Google Shopping 严格要求的 RGB(255,255,255) 首图底色",
    flatLayShadowLabel: "自然平铺接触阴影 (Flat-Lay Shadow)",
    flatLayShadowDesc: "双层物理环境光遮蔽阴影，消除抠图生硬白边",
    lock100KBLabel: "体积死锁 < 100 KB (Lock < 100KB)",
    lock100KBDesc: "领标局部 ROI 锐化保护 + 二分法 MozJPEG 精准锁定在 85KB ~ 98KB",
    
    // Material presets
    materialTypes: {
      woven: "织唛 / 刺绣标",
      satin: "丝印 / 绸缎标",
      heat_transfer: "热转印标",
      hangtag: "纸质吊牌",
    },
    
    // Stats & Lock Meter
    fileSizeGauge: "文件体积死锁仪表盘",
    lockedStatus: "已死锁 (85~98 KB 合规)",
    unlockedStatus: "未锁定 (> 100 KB 易报错)",
    marketplaceAudit: "电商平台首图机器审核",
    auditPassed: "100% 审核通过 (Poshmark, eBay, Mercari, Amazon)",
    
    // Export actions
    exportSingle: "下载 {size} 码成片",
    exportBatch: "批量打包导出全套 ({count} 个尺码 ZIP)",
    saveToPhotos: "保存至相册 (Save to Photos)",
    processing: "AI 图像流水线处理中...",
    generatingSize: "正在生成 {size} 码...",
    downloadingZip: "正在打包标准 ZIP 文件...",
    
    // Mobile View
    mobileHeaderTitle: "TagSwap AI",
    mobileZoomHeader: "300% 领标浮窗",
    mobilePreviewHeader: "成片预览",
    
    // Pricing Modal
    pricingTitle: "点数方案",
    pricingSubtitle: "选择适合您的使用额度方案。",
    monthly: "月付方案",
    annual: "年付优惠（立省 33%）",
    currencyUSD: "美元 ($)",
    currencyJPY: "日元 (¥)",
    plans: {
      free: {
        name: "体验版 (Free Trial)",
        tagline: "免费领略无痕改标",
        price: "$0 / ¥0",
        credits: "3 算力点赠送",
        button: "当前计划",
        features: [
          "赠送 3 次领标无痕改码",
          "纯白底 #FFFFFF 一键抠图",
          "死锁 < 100KB 高清极限压缩",
          "300% 局部放大镜检视",
          "免绑信用卡即开即用"
        ]
      },
      payg: {
        name: "加油包 (Pay-As-You-Go)",
        tagline: "兼职转卖与周末清库存",
        priceUSD: "$9.99",
        priceJPY: "¥1,500",
        credits: "50 算力点 (永不过期)",
        button: "购买算力包",
        features: [
          "50 次改码算力点",
          "算力点永不过期、永久有效",
          "纯白底 + 平铺物理接触阴影",
          "独占 GPU 推理加速通道",
          "一键 ZIP 批量命名导出"
        ]
      },
      pro: {
        name: "Pro 专业订阅 (Pro Reseller)",
        tagline: "精品店、大卖家与店群团队",
        priceUSD: "$14.99 / 月",
        priceJPY: "¥2,200 / 月",
        credits: "每月 250 算力点",
        button: "订阅 Pro 专业版",
        badge: "最受欢迎",
        features: [
          "每月自动发放 250 算力点",
          "无限次纯白底抠图处理",
          "无限次 <100KB 极限死锁压缩",
          "单款 8 尺码极速并发生成",
          "全球复合尺码自动联动转换",
          "最高优先级 GPU 调度管线",
          "支持 Vendoo / List Perfectly 导出"
        ]
      }
    },
    checkoutSuccess: "已通过 Lemon Squeezy 安全完成结算，算力点已到账！",
    close: "关闭"
  },
  zh_TW: {
    brandTitle: "TagSwap AI",
    subTitle: "秒改標出海版 (Global SaaS)",
    tagline: "拍一件衣服，上架全尺碼 (Shoot Once, List All Sizes)",
    description: "專為海外多碼服裝跨境賣家與日本煤爐賣家打造的 AI 領標尺碼無痕裂變與合規純白底工作台。",
    freeTrialBadge: "免費體驗：剩餘 3 算力",
    upgradePro: "升級到 Pro 專業版",
    creditsRemaining: "剩餘算力",
    creditsUnit: "點",
    
    step1Title: "1. 全自動鎖標與品牌凍結",
    step1Desc: "品牌主標（EuReKa!）100%像素凍結，尺碼數字自動分離",
    step2Title: "2. 點選目標尺碼與合規開關",
    step2Desc: "多尺碼並發批量衍生・純白底・死鎖 100KB",
    step3Title: "3. 300% 領標放大鏡檢視與導出",
    step3Desc: "織嘜紗線紋理還原，杜絕貨不對板判罰",
    
    loupeTitle: "300% 領標局部高精放大鏡",
    loupeSubtitle: "像素級凍結驗證（品牌 Logo 零形變）",
    protectedBadge: "PROTECTED 100%",
    editSizeBadge: "EDIT SIZE",
    materialDetected: "檢測到的標牌材質",
    zoomFactor: "放大倍率",
    compareOriginal: "對比原標細節",
    showingOriginal: "當前顯示原圖",
    showingInpainted: "當前顯示改碼後",
    
    centerCanvasTitle: "合規平鋪整衣預覽畫布",
    holdToCompare: "長按對比拍攝原圖",
    dragDropText: "拖拽衣物實拍圖至此處（或點擊上傳）",
    dragDropHint: "支援 JPG, PNG, WEBP。YOLOv11 自動掃描領標位置。",
    sampleGarments: "快捷加載樣衣：",
    sample1: "黑色短袖 (EuReKa! 8碼)",
    sample2: "連帽衛衣 (EuReKa! L碼)",
    sample3: "深藍夾克 (EuReKa! 10碼)",
    
    sizeSystemTitle: "全球尺碼規格體系",
    systems: {
      US_NUMERIC: "美碼美標 (US 00-20)",
      INTL_ALPHA: "國際字母通用 (XXS-4XL)",
      UK: "英澳標 (UK/AU 4-20)",
      EU: "歐陸標 (EU 32-48 / 德法意)",
      JP: "日韓標 (JP/KR 5-15號 / S-3L)",
      CN: "中國國標 (GB/T 1335 號型制)",
      KIDS_AGE: "童裝·歐美年齡制 (3M-16Y)",
      KIDS_HEIGHT: "童裝·歐亞身高制 (80-160cm)",
      JEANS: "牛仔褲 (W腰圍 x L褲長)",
      MENS_SUIT: "男西裝/襯衫 (36R-46R / 15-17\")",
      UK_EU: "英歐聯合 (UK/EU 4-20)",
      KIDS: "童裝規格 (80-160cm)",
    },
    categoryAdult: "全球 6 大主流成衣體系",
    categoryKids: "童裝專門品類",
    categorySpecialty: "牛仔褲與男正裝",
    selectTargetSizes: "選擇目標衍生尺碼（最多單次 8 碼並發）",
    selectAll: "全選",
    clearAll: "清空",
    previewingBadge: "當前預覽",
    selectedCount: "已勾選",
    compositeSizeLink: "複合尺碼聯動改寫 (例如: US 8 / EU 38 → US 4 / EU 34)",
    
    complianceSectionTitle: "跨境電商合規導出引擎",
    pureWhiteLabel: "純白底 #FFFFFF (Pure White)",
    pureWhiteDesc: "Amazon / eBay / Google Shopping 嚴格要求的 RGB(255,255,255) 首圖底色",
    flatLayShadowLabel: "自然平鋪接觸陰影 (Flat-Lay Shadow)",
    flatLayShadowDesc: "雙層物理環境光遮蔽陰影，消除摳圖生硬白邊",
    lock100KBLabel: "體積死鎖 < 100 KB (Lock < 100KB)",
    lock100KBDesc: "領標局部 ROI 銳化保護 + 二分法 MozJPEG 精準鎖定在 85KB ~ 98KB",
    
    materialTypes: {
      woven: "織嘜/刺繡標 (經緯紗線顆粒感與微鋸齒)",
      satin: "絲印/綢緞洗水標 (油墨微光澤與折痕)",
      heat_transfer: "熱轉印無感標 (啞光膠印質感)",
      hangtag: "紙質吊牌 (卡紙纖維平滑質感)",
    },
    
    fileSizeGauge: "文件體積死鎖儀表盤",
    lockedStatus: "已死鎖 (85~98 KB 合規)",
    unlockedStatus: "未鎖定 (> 100 KB 易報錯)",
    marketplaceAudit: "電商平台首圖機器審核",
    auditPassed: "100% 審核通過 (Poshmark, eBay, Mercari, Amazon)",
    
    exportSingle: "下載 {size} 碼成片",
    exportBatch: "批量打包導出全套 ({count} 個尺碼 ZIP)",
    saveToPhotos: "保存至相冊 (Save to Photos)",
    processing: "AI 圖像流水線處理中...",
    generatingSize: "正在生成 {size} 碼...",
    downloadingZip: "正在打包標準 ZIP 文件...",
    
    mobileHeaderTitle: "TagSwap AI",
    mobileZoomHeader: "300% 領標浮窗",
    mobilePreviewHeader: "成片預覽",
    
    pricingTitle: "選擇出海加速方案",
    pricingSubtitle: "省去每件衣服拆包重新打光重拍的繁瑣流程，大幅提升單款利潤率。",
    monthly: "月付方案",
    annual: "年付優惠（立省 33%）",
    currencyUSD: "美元 ($)",
    currencyJPY: "日圓 (¥)",
    plans: {
      free: {
        name: "體驗版 (Free Trial)",
        tagline: "免費領略無痕改標",
        price: "$0 / ¥0",
        credits: "3 算力點贈送",
        button: "當前計劃",
        features: [
          "贈送 3 次領標無痕改碼",
          "純白底 #FFFFFF 一鍵摳圖",
          "死鎖 < 100KB 高清極限壓縮",
          "300% 局部放大鏡檢視",
          "免綁信用卡即開即用"
        ]
      },
      payg: {
        name: "加油包 (Pay-As-You-Go)",
        tagline: "兼職轉賣與週末清庫存",
        priceUSD: "$9.99",
        priceJPY: "¥1,500",
        credits: "50 算力點 (永不過期)",
        button: "購買算力包",
        features: [
          "50 次改碼算力點",
          "算力點永不過期、永久有效",
          "純白底 + 平鋪物理接觸陰影",
          "獨占 GPU 推理加速通道",
          "一鍵 ZIP 批量命名導出"
        ]
      },
      pro: {
        name: "Pro 專業訂閱 (Pro Reseller)",
        tagline: "精品店、大賣家與店群團隊",
        priceUSD: "$14.99 / 月",
        priceJPY: "¥2,200 / 月",
        credits: "每月 250 算力點",
        button: "訂閱 Pro 專業版",
        badge: "最受歡迎",
        features: [
          "每月自動發放 250 算力點",
          "無限次純白底摳圖處理",
          "無限次 <100KB 極限死鎖壓縮",
          "單款 8 尺碼極速並發生成",
          "全球複合尺碼自動聯動轉換",
          "最高優先級 GPU 調度管線",
          "支援 Vendoo / List Perfectly 導出"
        ]
      }
    },
    checkoutSuccess: "已通過 Lemon Squeezy 安全完成結算，算力點已到賬！",
    close: "關閉"
  },
  de: {
    brandTitle: "TagSwap AI",
    subTitle: "Global SaaS Edition",
    tagline: "Einmal fotografieren, alle Größen listen",
    description: "KI-gestützte Größenanpassung für Kleidungsetiketten & reinweißer Hintergrund für globale Mode-Wiederverkäufer.",
    freeTrialBadge: "Kostenlos: 3 Credits",
    upgradePro: "Auf Pro upgraden",
    creditsRemaining: "Verbleibende Credits",
    creditsUnit: "Credits",
    
    step1Title: "1. Etikettenerkennung & Markenschutz",
    step1Desc: "Markenlogo 100% unverändert, Größenziffer isoliert",
    step2Title: "2. Größen wählen & Richtlinien",
    step2Desc: "Mehrgrößen-Stapel & Marktplatz-Konformität",
    step3Title: "3. 300% Lupe prüfen & Export",
    step3Desc: "Lock < 100KB, keine Bildfehler",
    
    loupeTitle: "300% Etiketten-Lupe",
    loupeSubtitle: "Pixel-Freeze-Prüfung (Keine Verzerrung)",
    protectedBadge: "GESCHÜTZT 100%",
    editSizeBadge: "GRÖSSE ÄNDERN",
    materialDetected: "Erkanntes Material",
    zoomFactor: "Vergrößerung",
    compareOriginal: "Mit Original vergleichen",
    showingOriginal: "Original wird angezeigt",
    showingInpainted: "Modifiziert wird angezeigt",
    
    centerCanvasTitle: "Richtlinienkonforme Flat-Lay Vorschau",
    holdToCompare: "Gedrückt halten für Originalvergleich",
    dragDropText: "Kleidungsfoto hier ablegen (oder klicken)",
    dragDropHint: "Unterstützt JPG, PNG, WEBP. Automatische YOLOv11-Erkennung.",
    sampleGarments: "Beispielkleidung laden:",
    sample1: "Schwarzes T-Shirt (Größe 8)",
    sample2: "Hoodie (Größe L)",
    sample3: "Jeansjacke (Größe 10)",
    
    sizeSystemTitle: "Größensystem",
    systems: {
      US_NUMERIC: "US Numerisch (00-20)",
      INTL_ALPHA: "Intl Alpha (XXS-4XL)",
      UK: "UK / AU (4-20)",
      EU: "EU Kontinental (32-48)",
      JP: "JP / KR (7-15号 / S-3L)",
      CN: "CN China GB/T (150-190)",
      KIDS_AGE: "Kinder Alter (3M-16Y)",
      KIDS_HEIGHT: "Kinder Größe (80-160cm)",
      JEANS: "Jeans (W / L Bund x Länge)",
      MENS_SUIT: "Anzüge & Hemden (36R-46R)",
      UK_EU: "UK / EU (4-20 / 32-48)",
      KIDS: "Kinder (80-160cm)",
    },
    categoryAdult: "6 globale Hauptnormen",
    categoryKids: "Kinderbekleidung",
    categorySpecialty: "Jeans & Anzüge",
    selectTargetSizes: "Zielgrößen auswählen (bis zu 8 gleichzeitig)",
    selectAll: "Alle auswählen",
    clearAll: "Löschen",
    previewingBadge: "Vorschau",
    selectedCount: "Ausgewählt",
    compositeSizeLink: "Verbundgrößen-Synchronisation (z.B. US 8 / EU 38 → US 4 / EU 34)",
    
    complianceSectionTitle: "Marktplatz-Konformitäts-Engine",
    pureWhiteLabel: "Reinweiß #FFFFFF",
    pureWhiteDesc: "Strikter RGB(255,255,255) Hintergrund für Amazon/eBay/Google Shopping",
    flatLayShadowLabel: "Flat-Lay Kontaktschatten",
    flatLayShadowDesc: "Realistischer Umgebungslichtschatten ohne harte Kanten",
    lock100KBLabel: "Größe sperren < 100 KB",
    lock100KBDesc: "ROI-Schärfung + MozJPEG-Kompression fixiert auf 85KB~98KB",
    
    materialTypes: {
      woven: "Gewebt / Gestickt (Kett- & Schussfäden)",
      satin: "Satin / Pflegeetikett (Tintenglanz & Falten)",
      heat_transfer: "Thermotransfer (Mattdruck)",
      hangtag: "Kartonanhänger (Glatter Druck)",
    },
    
    fileSizeGauge: "Dateigrößen-Sperranzeige",
    lockedStatus: "GESPERRT (85~98 KB)",
    unlockedStatus: "NICHT GESPERRT (> 100 KB)",
    marketplaceAudit: "Marktplatz-Bot-Audit",
    auditPassed: "100% Bestanden (eBay, Poshmark, Vinted, Amazon)",
    
    exportSingle: "Größe {size} exportieren",
    exportBatch: "Alle ({count} Größen als ZIP) exportieren",
    saveToPhotos: "In Fotos speichern",
    processing: "KI rendert...",
    generatingSize: "Generiere Größe {size}...",
    downloadingZip: "ZIP wird erstellt...",
    
    mobileHeaderTitle: "TagSwap AI",
    mobileZoomHeader: "300% Lupe",
    mobilePreviewHeader: "Vorschau",
    
    pricingTitle: "Wählen Sie Ihren Plan",
    pricingSubtitle: "Sparen Sie Stunden beim Nachfotografieren für eBay & Vinted.",
    monthly: "Monatlich",
    annual: "Jährlich (33% Rabatt)",
    currencyUSD: "USD ($)",
    currencyJPY: "JPY (¥)",
    plans: {
      free: {
        name: "Kostenlose Testversion",
        tagline: "Die Magie ausprobieren",
        price: "0 €",
        credits: "3 Credits",
        button: "Aktueller Plan",
        features: [
          "3 kostenlose Größenänderungen",
          "Reinweißer Hintergrund #FFFFFF",
          "Kompression < 100KB garantiert",
          "300% Lupenprüfung",
          "Keine Kreditkarte erforderlich"
        ]
      },
      payg: {
        name: "Guthaben-Paket",
        tagline: "Für Wochenend-Verkäufer",
        priceUSD: "$9.99",
        priceJPY: "¥1,500",
        credits: "50 Credits",
        button: "Paket kaufen",
        features: [
          "50 Größenänderungs-Credits",
          "Guthaben verfällt nie",
          "Weißer Hintergrund & Schatten",
          "Schnelle GPU-Verarbeitung",
          "ZIP-Stapelexport"
        ]
      },
      pro: {
        name: "Pro Reseller",
        tagline: "Für Großhändler & Boutiquen",
        priceUSD: "$14.99 / Monat",
        priceJPY: "¥2,200 / Monat",
        credits: "250 Credits / Monat",
        button: "Pro abonnieren",
        badge: "BELIEBTESTE",
        features: [
          "250 Credits jeden Monat",
          "Unbegrenzte weiße Hintergründe",
          "Unbegrenzte <100KB Kompression",
          "8 Größen gleichzeitig generieren",
          "Automatische EU/US-Größenanpassung",
          "Priorisierte GPU-Warteschlange",
          "Marktplatz-kompatibler Export"
        ]
      }
    },
    checkoutSuccess: "Zahlung via Lemon Squeezy erfolgreich! Credits hinzugefügt.",
    close: "Schließen"
  },
  fr: {
    brandTitle: "TagSwap AI",
    subTitle: "Édition SaaS Globale",
    tagline: "Photographiez une fois, listez toutes les tailles",
    description: "Atelier IA de métamorphose d'étiquette de col et détourage blanc pur pour vendeurs de mode internationaux.",
    freeTrialBadge: "Essai gratuit : 3 crédits",
    upgradePro: "Passer à Pro",
    creditsRemaining: "Crédits restants",
    creditsUnit: "crédits",
    
    step1Title: "1. Détection auto & Logo protégé",
    step1Desc: "Logo de marque figé à 100%, chiffre de taille isolé",
    step2Title: "2. Choix des tailles & Conformité",
    step2Desc: "Génération par lot & Normes e-commerce",
    step3Title: "3. Vérification Loupe 300% & Export",
    step3Desc: "Taille < 100Ko verrouillée, zéro défaut",
    
    loupeTitle: "Loupe Haute Précision 300%",
    loupeSubtitle: "Vérification sans distorsion de la marque",
    protectedBadge: "PROTÉGÉ 100%",
    editSizeBadge: "MODIFIER TAILLE",
    materialDetected: "Matière détectée",
    zoomFactor: "Facteur de zoom",
    compareOriginal: "Comparer avec l'original",
    showingOriginal: "Affichage original",
    showingInpainted: "Affichage modifié",
    
    centerCanvasTitle: "Aperçu à plat conforme e-commerce",
    holdToCompare: "Maintenir pour comparer avec la photo",
    dragDropText: "Déposez une photo de vêtement ici",
    dragDropHint: "Prend en charge JPG, PNG, WEBP. Détection YOLOv11 instantanée.",
    sampleGarments: "Charger un exemple :",
    sample1: "T-shirt noir (Taille 8)",
    sample2: "Sweat à capuche (Taille L)",
    sample3: "Veste en jean (Taille 10)",
    
    sizeSystemTitle: "Système de tailles",
    systems: {
      US_NUMERIC: "Numérique US (00-20)",
      INTL_ALPHA: "Intl Alpha (XXS-4XL)",
      UK: "UK / AU (4-20)",
      EU: "EU Continental (32-48)",
      JP: "JP / KR (7-15号 / S-3L)",
      CN: "CN Chine GB/T (150-190)",
      KIDS_AGE: "Enfants Âge (3M-16Y)",
      KIDS_HEIGHT: "Enfants Taille (80-160cm)",
      JEANS: "Jeans (W / L Taille x Longueur)",
      MENS_SUIT: "Costumes & Chemises (36R-46R)",
      UK_EU: "UK / EU (4-20 / 32-48)",
      KIDS: "Enfants (80-160cm)",
    },
    categoryAdult: "6 normes mondiales",
    categoryKids: "Mode Enfants",
    categorySpecialty: "Jeans & Costumes",
    selectTargetSizes: "Sélectionnez les tailles cibles (jusqu'à 8 simultanées)",
    selectAll: "Tout sélectionner",
    clearAll: "Effacer",
    previewingBadge: "Aperçu",
    selectedCount: "Sélectionné",
    compositeSizeLink: "Synchronisation double taille (ex. US 8 / EU 38 → US 4 / EU 34)",
    
    complianceSectionTitle: "Moteur de conformité e-commerce",
    pureWhiteLabel: "Blanc Pur #FFFFFF",
    pureWhiteDesc: "Fond strict RGB(255,255,255) requis par Amazon/eBay/Google Shopping",
    flatLayShadowLabel: "Ombre portée naturelle",
    flatLayShadowDesc: "Ombre douce d'occlusion ambiante sans découpe artificielle",
    lock100KBLabel: "Verrouillage < 100 Ko",
    lock100KBDesc: "Netteté sélective ROI + compression MozJPEG verrouillée à 85Ko~98Ko",
    
    materialTypes: {
      woven: "Tissé / Brodé (Fils de chaîne et trame)",
      satin: "Satin / Étiquette d'entretien (Reflet & plis)",
      heat_transfer: "Transfert thermique (Impression mate)",
      hangtag: "Étiquette papier cartonné",
    },
    
    fileSizeGauge: "Jauge de verrouillage de taille de fichier",
    lockedStatus: "VERROUILLÉ (85~98 Ko)",
    unlockedStatus: "NON VERROUILLÉ (> 100 Ko)",
    marketplaceAudit: "Audit automatique de marketplace",
    auditPassed: "100% Validé (Vinted, eBay, Amazon, Mercari)",
    
    exportSingle: "Exporter Taille {size}",
    exportBatch: "Exporter tout ({count} tailles en ZIP)",
    saveToPhotos: "Enregistrer dans Photos",
    processing: "Traitement IA en cours...",
    generatingSize: "Génération de la taille {size}...",
    downloadingZip: "Création de l'archive ZIP...",
    
    mobileHeaderTitle: "TagSwap AI",
    mobileZoomHeader: "Loupe 300%",
    mobilePreviewHeader: "Aperçu",
    
    pricingTitle: "Choisissez votre formule",
    pricingSubtitle: "Économisez des heures de shooting pour Vinted, eBay et boutiques.",
    monthly: "Mensuel",
    annual: "Annuel (-33%)",
    currencyUSD: "USD ($)",
    currencyJPY: "JPY (¥)",
    plans: {
      free: {
        name: "Essai Gratuit",
        tagline: "Découvrez la technologie",
        price: "0 €",
        credits: "3 Crédits offerts",
        button: "Plan actuel",
        features: [
          "3 modifications de taille gratuites",
          "Détourage blanc pur #FFFFFF",
          "Compression < 100Ko verrouillée",
          "Vérification à la loupe 300%",
          "Sans carte bancaire"
        ]
      },
      payg: {
        name: "Pack à la carte",
        tagline: "Pour vendeurs occasionnels",
        priceUSD: "$9.99",
        priceJPY: "¥1,500",
        credits: "50 Crédits",
        button: "Acheter le pack",
        features: [
          "50 crédits de modification",
          "Sans date d'expiration",
          "Fond blanc & ombre portée",
          "GPU haute vitesse",
          "Export groupé en ZIP"
        ]
      },
      pro: {
        name: "Pro Reseller",
        tagline: "Pour boutiques et professionnels",
        priceUSD: "$14.99 / mois",
        priceJPY: "¥2,200 / mois",
        credits: "250 Crédits / mois",
        button: "S'abonner à Pro",
        badge: "LE PLUS POPULAIRE",
        features: [
          "250 crédits renouvelés chaque mois",
          "Fonds blancs illimités",
          "Compression < 100Ko illimitée",
          "8 tailles générées en parallèle",
          "Correspondance auto US/UE/FR",
          "File prioritaire sur GPU",
          "Export compatible plateformes"
        ]
      }
    },
    checkoutSuccess: "Paiement Lemon Squeezy réussi ! Crédits crédités.",
    close: "Fermer"
  },
  es: {
    brandTitle: "TagSwap AI",
    subTitle: "Edición SaaS Global",
    tagline: "Fotografía una vez, publica todas las tallas",
    description: "Estudio de IA para cambio invisible de tallas en etiquetas y fondo blanco puro para vendedores de moda.",
    freeTrialBadge: "Prueba gratis: 3 créditos",
    upgradePro: "Mejorar a Pro",
    creditsRemaining: "Créditos restantes",
    creditsUnit: "créditos",
    
    step1Title: "1. Detección auto & Logo protegido",
    step1Desc: "Logo de marca congelado al 100%, dígito de talla aislado",
    step2Title: "2. Elegir tallas & Normas",
    step2Desc: "Generación por lotes & Normas de marketplace",
    step3Title: "3. Verificar Lupa 300% & Exportar",
    step3Desc: "Bloqueo < 100KB, cero defectos",
    
    loupeTitle: "Lupa de alta definición 300%",
    loupeSubtitle: "Verificación píxel a píxel (Sin deformación)",
    protectedBadge: "PROTEGIDO 100%",
    editSizeBadge: "EDITAR TALLA",
    materialDetected: "Material detectado",
    zoomFactor: "Factor de aumento",
    compareOriginal: "Comparar con original",
    showingOriginal: "Mostrando original",
    showingInpainted: "Mostrando modificado",
    
    centerCanvasTitle: "Vista previa plana conforme e-commerce",
    holdToCompare: "Mantén presionado para comparar con original",
    dragDropText: "Arrastra la foto de la prenda aquí",
    dragDropHint: "Compatible con JPG, PNG, WEBP. Detección instantánea con YOLOv11.",
    sampleGarments: "Cargar prendas de muestra:",
    sample1: "Camiseta negra (Talla 8)",
    sample2: "Sudadera con capucha (Talla L)",
    sample3: "Chaqueta vaquera (Talla 10)",
    
    sizeSystemTitle: "Sistema de tallas",
    systems: {
      US_NUMERIC: "Numérico EE.UU. (00-20)",
      INTL_ALPHA: "Intl Alpha (XXS-4XL)",
      UK: "UK / AU (4-20)",
      EU: "EU Continental (32-48)",
      JP: "JP / KR (7-15号 / S-3L)",
      CN: "CN China GB/T (150-190)",
      KIDS_AGE: "Niños Edad (3M-16Y)",
      KIDS_HEIGHT: "Niños Altura (80-160cm)",
      JEANS: "Vaqueros (W / L Cintura x Largo)",
      MENS_SUIT: "Trajes & Camisas (36R-46R)",
      UK_EU: "UK / EU (4-20 / 32-48)",
      KIDS: "Niños (80-160cm)",
    },
    categoryAdult: "6 normas globales",
    categoryKids: "Ropa Infantil",
    categorySpecialty: "Vaqueros & Trajes",
    selectTargetSizes: "Seleccionar tallas objetivo (hasta 8 simultáneas)",
    selectAll: "Seleccionar todo",
    clearAll: "Limpiar",
    previewingBadge: "Vista previa",
    selectedCount: "Seleccionado",
    compositeSizeLink: "Sincronización de tallas compuestas (ej. US 8 / EU 38 → US 4 / EU 34)",
    
    complianceSectionTitle: "Motor de cumplimiento e-commerce",
    pureWhiteLabel: "Blanco Puro #FFFFFF",
    pureWhiteDesc: "Fondo RGB(255,255,255) estricto requerido por Amazon/eBay/Google Shopping",
    flatLayShadowLabel: "Sombra plana natural",
    flatLayShadowDesc: "Sombra suave de oclusión ambiental sin cortes artificiales",
    lock100KBLabel: "Bloqueo de peso < 100 KB",
    lock100KBDesc: "Nitidez selectiva ROI + compresión MozJPEG bloqueada en 85KB~98KB",
    
    materialTypes: {
      woven: "Tejido / Bordado (Hilos de trama y urdimbre)",
      satin: "Satén / Etiqueta de lavado (Brillo y pliegues)",
      heat_transfer: "Transferencia térmica (Estampado mate)",
      hangtag: "Etiqueta colgante de cartón",
    },
    
    fileSizeGauge: "Medidor de bloqueo de peso de archivo",
    lockedStatus: "BLOQUEADO (85~98 KB)",
    unlockedStatus: "DESBLOQUEADO (> 100 KB)",
    marketplaceAudit: "Auditoría de bots de marketplace",
    auditPassed: "100% Aprobado (Vinted, eBay, Amazon, Mercari)",
    
    exportSingle: "Exportar Talla {size}",
    exportBatch: "Exportar todo ({count} tallas en ZIP)",
    saveToPhotos: "Guardar en Fotos",
    processing: "Procesando con IA...",
    generatingSize: "Generando talla {size}...",
    downloadingZip: "Empaquetando archivo ZIP...",
    
    mobileHeaderTitle: "TagSwap AI",
    mobileZoomHeader: "Lupa 300%",
    mobilePreviewHeader: "Vista previa",
    
    pricingTitle: "Elige tu plan de crecimiento",
    pricingSubtitle: "Ahorra horas de fotografía para Vinted, eBay, Wallapop y boutiques.",
    monthly: "Mensual",
    annual: "Anual (Ahorra 33%)",
    currencyUSD: "USD ($)",
    currencyJPY: "JPY (¥)",
    plans: {
      free: {
        name: "Prueba Gratuita",
        tagline: "Experimenta la tecnología",
        price: "$0 / 0 €",
        credits: "3 Créditos de regalo",
        button: "Plan actual",
        features: [
          "3 modificaciones de talla gratis",
          "Fondo blanco puro #FFFFFF",
          "Compresión < 100KB garantizada",
          "Inspección con lupa al 300%",
          "Sin tarjeta de crédito"
        ]
      },
      payg: {
        name: "Paquete por consumo",
        tagline: "Para vendedores de fin de semana",
        priceUSD: "$9.99",
        priceJPY: "¥1,500",
        credits: "50 Créditos",
        button: "Comprar paquete",
        features: [
          "50 créditos de cambio de talla",
          "Los créditos nunca caducan",
          "Fondo blanco y sombra natural",
          "Procesamiento GPU de alta velocidad",
          "Descarga masiva en ZIP"
        ]
      },
      pro: {
        name: "Pro Reseller",
        tagline: "Para tiendas y revendedores profesionales",
        priceUSD: "$14.99 / mes",
        priceJPY: "¥2,200 / mes",
        credits: "250 Créditos al mes",
        button: "Suscribirse a Pro",
        badge: "MÁS POPULAR",
        features: [
          "250 créditos renovados mensualmente",
          "Fondos blancos ilimitados",
          "Compresión < 100KB ilimitada",
          "Generación de 8 tallas en paralelo",
          "Conversión automática de tallas US/UE",
          "Cola prioritaria en servidores GPU",
          "Compatible con exportación e-commerce"
        ]
      }
    },
    checkoutSuccess: "¡Pago completado con éxito mediante Lemon Squeezy! Créditos añadidos.",
    close: "Cerrar"
  },
  it: {
    brandTitle: "TagSwap AI",
    subTitle: "Edizione SaaS Globale",
    tagline: "Scatta una volta, elenca tutte le taglie",
    description: "Studio AI per cambio invisibile taglie sulle etichette e sfondo bianco puro per venditori di moda.",
    freeTrialBadge: "Prova gratuita: 3 crediti",
    upgradePro: "Passa a Pro",
    creditsRemaining: "Crediti rimanenti",
    creditsUnit: "crediti",
    
    step1Title: "1. Rilevamento auto & Logo protetto",
    step1Desc: "Logo del marchio congelato al 100%, numero taglia isolato",
    step2Title: "2. Scelta taglie & Conformità",
    step2Desc: "Generazione multipla & Norme marketplace",
    step3Title: "3. Verifica Lente 300% & Esporta",
    step3Desc: "Lock < 100KB, zero difetti",
    
    loupeTitle: "Lente d'ingrandimento 300%",
    loupeSubtitle: "Verifica pixel protetti (Nessuna distorsione)",
    protectedBadge: "PROTETTO 100%",
    editSizeBadge: "MODIFICA TAGLIA",
    materialDetected: "Materiale rilevato",
    zoomFactor: "Fattore di zoom",
    compareOriginal: "Confronta con originale",
    showingOriginal: "Mostra originale",
    showingInpainted: "Mostra modificato",
    
    centerCanvasTitle: "Anteprima piatta conforme marketplace",
    holdToCompare: "Tieni premuto per confrontare con foto originale",
    dragDropText: "Trascina qui la foto del vestito (o clicca)",
    dragDropHint: "Supporta JPG, PNG, WEBP. Riconoscimento immediato con YOLOv11.",
    sampleGarments: "Carica capo di prova:",
    sample1: "T-shirt nera (Taglia 8)",
    sample2: "Felpa con cappuccio (Taglia L)",
    sample3: "Giacca di jeans (Taglia 10)",
    
    sizeSystemTitle: "Sistema di taglie",
    systems: {
      US_NUMERIC: "Numerico USA (00-20)",
      INTL_ALPHA: "Intl Alpha (XXS-4XL)",
      UK: "UK / AU (4-20)",
      EU: "EU Continentale (32-48)",
      JP: "JP / KR (7-15号 / S-3L)",
      CN: "CN Cina GB/T (150-190)",
      KIDS_AGE: "Bambini Età (3M-16Y)",
      KIDS_HEIGHT: "Bambini Altezza (80-160cm)",
      JEANS: "Jeans (W / L Vita x Lunghezza)",
      MENS_SUIT: "Abiti & Camicie (36R-46R)",
      UK_EU: "UK / EU (4-20 / 32-48)",
      KIDS: "Bambini (80-160cm)",
    },
    categoryAdult: "6 standard globali",
    categoryKids: "Abbigliamento Bambini",
    categorySpecialty: "Jeans & Completi",
    selectTargetSizes: "Seleziona taglie di destinazione (fino a 8 simultanee)",
    selectAll: "Seleziona tutto",
    clearAll: "Cancella",
    previewingBadge: "Anteprima",
    selectedCount: "Selezionato",
    compositeSizeLink: "Sincronizzazione taglia multipla (es. US 8 / EU 38 → US 4 / EU 34)",
    
    complianceSectionTitle: "Motore di conformità marketplace",
    pureWhiteLabel: "Bianco Puro #FFFFFF",
    pureWhiteDesc: "Sfondo rigoroso RGB(255,255,255) richiesto da Amazon/eBay/Google Shopping",
    flatLayShadowLabel: "Ombra da contatto naturale",
    flatLayShadowDesc: "Ombra morbida di occlusione ambientale senza contorni duri",
    lock100KBLabel: "Blocco peso < 100 KB",
    lock100KBDesc: "Nitidezza selettiva ROI + compressione MozJPEG bloccata a 85KB~98KB",
    
    materialTypes: {
      woven: "Tessuto / Ricamato (Trame e orditi)",
      satin: "Raso / Etichetta di lavaggio (Lucentezza & pieghe)",
      heat_transfer: "Termotrasferibile (Stampa opaca)",
      hangtag: "Cartellino di carta",
    },
    
    fileSizeGauge: "Indicatore di blocco dimensione file",
    lockedStatus: "BLOCCATO (85~98 KB)",
    unlockedStatus: "NON BLOCCATO (> 100 KB)",
    marketplaceAudit: "Audit bot dei marketplace",
    auditPassed: "100% Superato (Vinted, eBay, Amazon, Mercari)",
    
    exportSingle: "Esporta Taglia {size}",
    exportBatch: "Esporta tutto ({count} taglie in ZIP)",
    saveToPhotos: "Salva in Foto",
    processing: "Elaborazione con IA...",
    generatingSize: "Generazione taglia {size}...",
    downloadingZip: "Creazione pacchetto ZIP...",
    
    mobileHeaderTitle: "TagSwap AI",
    mobileZoomHeader: "Lente 300%",
    mobilePreviewHeader: "Anteprima",
    
    pricingTitle: "Scegli il tuo piano",
    pricingSubtitle: "Risparmia ore di riprese fotografiche per Vinted, eBay e boutique.",
    monthly: "Mensile",
    annual: "Annuale (Risparmia 33%)",
    currencyUSD: "USD ($)",
    currencyJPY: "JPY (¥)",
    plans: {
      free: {
        name: "Prova Gratuita",
        tagline: "Scopri le funzionalità",
        price: "0 €",
        credits: "3 Crediti inclusi",
        button: "Piano attuale",
        features: [
          "3 modifiche di taglia gratuite",
          "Sfondo bianco puro #FFFFFF",
          "Compressione < 100KB bloccata",
          "Verifica con lente a 300%",
          "Nessuna carta richiesta"
        ]
      },
      payg: {
        name: "Pacchetto ricaricabile",
        tagline: "Per venditori del weekend",
        priceUSD: "$9.99",
        priceJPY: "¥1,500",
        credits: "50 Crediti",
        button: "Acquista pacchetto",
        features: [
          "50 crediti di modifica taglia",
          "I crediti non scadono mai",
          "Sfondo bianco e ombra naturale",
          "Elaborazione GPU ultra-veloce",
          "Esportazione ZIP di gruppo"
        ]
      },
      pro: {
        name: "Pro Reseller",
        tagline: "Per boutique e rivenditori professionisti",
        priceUSD: "$14.99 / mese",
        priceJPY: "¥2,200 / mese",
        credits: "250 Crediti / mese",
        button: "Abbonati a Pro",
        badge: "PIÙ POPOLARE",
        features: [
          "250 crediti rinnovati ogni mese",
          "Sfondi bianchi illimitati",
          "Compressione < 100KB illimitata",
          "8 taglie generate in parallelo",
          "Conversione automatica taglie US/UE",
          "Coda prioritaria su GPU",
          "Esportazione conforme ai marketplace"
        ]
      }
    },
    checkoutSuccess: "Pagamento completato tramite Lemon Squeezy! Crediti aggiunti.",
    close: "Chiudi"
  },
  ko: {
    brandTitle: "TagSwap AI",
    subTitle: "글로벌 SaaS 에디션 (초고속 라벨 변경)",
    tagline: "옷 한 벌 촬영으로 전 사이즈 리스팅 (Shoot Once, List All Sizes)",
    description: "해외 크로스보더 패션 셀러 및 번개장터·당근·메르카리 리셀러를 위한 AI 넥 라벨 사이즈 무흔 변환 & 규격 순백 배경 스튜디오.",
    freeTrialBadge: "무료 체험: 3 크레딧 남음",
    upgradePro: "Pro 버전으로 업그레이드",
    creditsRemaining: "잔여 크레딧",
    creditsUnit: "크레딧",
    
    step1Title: "1. 라벨 자동 감지 & 로고 보호",
    step1Desc: "브랜드 로고(EuReKa!) 100% 픽셀 동결, 사이즈 숫자 자동 분리",
    step2Title: "2. 사이즈 선택 & 플랫폼 규정",
    step2Desc: "다중 사이즈 일괄 생성・순백 배경・100KB 이하 잠금",
    step3Title: "3. 300% 돋보기 검수 & 내보내기",
    step3Desc: "직조 원사 질감 완벽 재현, 오기재(INAD) 반품 0%",
    
    loupeTitle: "300% 넥 라벨 고배율 돋보기",
    loupeSubtitle: "픽셀 보호 검증 (브랜드 로고 왜곡 0%)",
    protectedBadge: "PROTECTED 100% (보호됨)",
    editSizeBadge: "EDIT SIZE (사이즈 수정)",
    materialDetected: "감지된 라벨 소재",
    zoomFactor: "확대 배율",
    compareOriginal: "원본 라벨과 비교",
    showingOriginal: "원본 표시 중",
    showingInpainted: "수정본 표시 중",
    
    centerCanvasTitle: "규정 준수 평면 배치(Flat-Lay) 미리보기",
    holdToCompare: "길게 눌러 원본 촬영 사진과 비교",
    dragDropText: "옷 사진을 여기에 끌어다 놓으세요 (또는 클릭하여 업로드)",
    dragDropHint: "JPG, PNG, WEBP 지원. YOLOv11이 라벨 위치를 즉시 스캔합니다.",
    sampleGarments: "샘플 의류 불러오기:",
    sample1: "블랙 반팔티 (EuReKa! 8 사이즈)",
    sample2: "후드티 (EuReKa! L 사이즈)",
    sample3: "데님 재킷 (EuReKa! 10 사이즈)",
    
    sizeSystemTitle: "글로벌 사이즈 규격 체계",
    systems: {
      US_NUMERIC: "미국 숫자 체계 (US 00-20)",
      INTL_ALPHA: "국제 알파벳 (XXS-4XL)",
      UK: "영국/호주 규격 (UK/AU 4-20)",
      EU: "유럽 대륙 규격 (EU 32-48)",
      JP: "일본/한국 규격 (7-15호 / S-3L)",
      CN: "중국 국가표준 (GB/T 1335)",
      KIDS_AGE: "아동복·연령제 (3M-16Y)",
      KIDS_HEIGHT: "아동복·신장제 (80-160cm)",
      JEANS: "청바지 (W허리 x L기장)",
      MENS_SUIT: "정장 & 셔츠 (36R-46R)",
      UK_EU: "영국/유럽 연합 (UK/EU)",
      KIDS: "아동복 규격 (80-160cm)",
    },
    categoryAdult: "글로벌 6대 메인 규격",
    categoryKids: "아동복 전문 카테고리",
    categorySpecialty: "청바지 및 남성 정장",
    selectTargetSizes: "변경할 대상 사이즈 선택 (최대 8개 동시 생성)",
    selectAll: "전체 선택",
    clearAll: "선택 해제",
    previewingBadge: "미리보기 중",
    selectedCount: "선택됨",
    compositeSizeLink: "복합 사이즈 연동 변환 (예: US 8 / EU 38 → US 4 / EU 34)",
    
    complianceSectionTitle: "이커머스 규정 준수 엔진",
    pureWhiteLabel: "순백 배경 #FFFFFF (Pure White)",
    pureWhiteDesc: "Amazon / eBay / Google Shopping 필수 RGB(255,255,255) 완전 흰색 배경",
    flatLayShadowLabel: "자연스러운 바닥 접촉 그림자",
    flatLayShadowDesc: "어색한 누끼 테두리를 없애는 부드러운 앰비언트 오클루전 그림자",
    lock100KBLabel: "용량 엄격 잠금 < 100 KB",
    lock100KBDesc: "라벨 ROI 우선 샤프닝 + 이진 탐색 MozJPEG로 85KB~98KB 구간에 정확히 압축",
    
    materialTypes: {
      woven: "직조/자수 라벨 (경사·위사 원사 입체 질감)",
      satin: "프린팅 새틴/케어 라벨 (잉크 은은한 광택 & 주름)",
      heat_transfer: "열전사 무봉제 라벨 (매트한 러버 인쇄)",
      hangtag: "종이 태그/라벨텍 (매끄러운 카드지 질감)",
    },
    
    fileSizeGauge: "파일 용량 잠금 게이지",
    lockedStatus: "잠금 달성 (85~98 KB 규정 통과)",
    unlockedStatus: "미잠금 (100KB 초과 가능성)",
    marketplaceAudit: "쇼핑몰 봇 자동 심사",
    auditPassed: "100% 통과 (eBay, 번개장터, 메르카리, Amazon)",
    
    exportSingle: "{size} 사이즈 다운로드",
    exportBatch: "전체 ({count}개 사이즈 ZIP 압축) 내보내기",
    saveToPhotos: "사진 앨범에 저장 (Save to Photos)",
    processing: "AI 이미지 렌더링 중...",
    generatingSize: "{size} 사이즈 생성 중...",
    downloadingZip: "표준 ZIP 패키징 중...",
    
    mobileHeaderTitle: "TagSwap AI",
    mobileZoomHeader: "300% 돋보기",
    mobilePreviewHeader: "미리보기",
    
    pricingTitle: "성장 요금제 선택",
    pricingSubtitle: "사이즈별 재촬영 시간 낭비를 완전히 제거하고 시급을 극대화하세요.",
    monthly: "월간 결제",
    annual: "연간 결제 (33% 할인)",
    currencyUSD: "USD ($)",
    currencyJPY: "JPY (¥)",
    plans: {
      free: {
        name: "무료 체험판",
        tagline: "마법 같은 효과 체험",
        price: "0원",
        credits: "3 크레딧 증정",
        button: "현재 이용 중인 플랜",
        features: [
          "무료 사이즈 변경 3회",
          "완전 순백 배경 #FFFFFF 처리",
          "100KB 이하 잠금 압축",
          "300% 고배율 돋보기 검수",
          "카드 등록 불필요"
        ]
      },
      payg: {
        name: "종량제 충전팩",
        tagline: "주말 부업 리셀러 추천",
        priceUSD: "$9.99",
        priceJPY: "¥1,500",
        credits: "50 크레딧 (평생 무제한)",
        button: "크레딧 충전하기",
        features: [
          "사이즈 변경 50 크레딧",
          "크레딧 유효기간 없음 (영구 보관)",
          "순백 배경 + 자연스러운 그림자",
          "초고속 GPU 가속 파이프라인",
          "ZIP 일괄 다운로드"
        ]
      },
      pro: {
        name: "Pro 전문 셀러",
        tagline: "전문 의류 쇼핑몰 및 바잉 에이전시",
        priceUSD: "$14.99 / 월",
        priceJPY: "¥2,200 / 월",
        credits: "매월 250 크레딧 지급",
        button: "Pro 플랜 구독하기",
        badge: "가장 인기",
        features: [
          "매월 250 크레딧 정기 충전",
          "무제한 순백 배경 처리",
          "무제한 100KB 이하 잠금 압축",
          "단일 품목 8개 사이즈 동시 생성",
          "글로벌 복합 사이즈 자동 변환",
          "최우선 순위 GPU 연산 큐",
          "이커머스 연동 규격 ZIP 출력"
        ]
      }
    },
    checkoutSuccess: "Lemon Squeezy 결제가 안전하게 완료되었습니다! 크레딧이 충전되었습니다.",
    close: "닫기"
  }
};
