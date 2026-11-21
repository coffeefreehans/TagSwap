import { SizeSystem } from '../types';

export interface SizeOption {
  value: string;
  label: string;
  compoundLabel?: string;
}

export interface SizeSystemConfig {
  name: string;
  category: 'adult' | 'kids' | 'specialty';
  defaultOriginal: string;
  defaultTarget: string;
  options: SizeOption[];
}

export const SIZE_SYSTEM_CONFIGS: Record<SizeSystem, SizeSystemConfig> = {
  // 1. 美码 (US Numeric 00-20)
  US_NUMERIC: {
    name: 'US Numeric 美码 (00-20)',
    category: 'adult',
    defaultOriginal: '8',
    defaultTarget: '4',
    options: [
      { value: '00', label: '00', compoundLabel: 'US 00 / EU 30' },
      { value: '0', label: '0', compoundLabel: 'US 0 / EU 32' },
      { value: '2', label: '2', compoundLabel: 'US 2 / EU 34' },
      { value: '4', label: '4', compoundLabel: 'US 4 / EU 36' },
      { value: '6', label: '6', compoundLabel: 'US 6 / EU 38' },
      { value: '8', label: '8', compoundLabel: 'US 8 / EU 40' },
      { value: '10', label: '10', compoundLabel: 'US 10 / EU 42' },
      { value: '12', label: '12', compoundLabel: 'US 12 / EU 44' },
      { value: '14', label: '14', compoundLabel: 'US 14 / EU 46' },
      { value: '16', label: '16', compoundLabel: 'US 16 / EU 48' },
      { value: '18', label: '18', compoundLabel: 'US 18 / EU 50' },
      { value: '20', label: '20', compoundLabel: 'US 20 / EU 52' },
    ],
  },

  // 2. 国际通用字母体系 (Intl Alpha XXS-4XL)
  INTL_ALPHA: {
    name: 'Intl Alpha 国际通用 (XXS-4XL)',
    category: 'adult',
    defaultOriginal: 'L',
    defaultTarget: 'M',
    options: [
      { value: 'XXS', label: 'XXS', compoundLabel: 'XXS / EU 32' },
      { value: 'XS', label: 'XS', compoundLabel: 'XS / EU 34' },
      { value: 'S', label: 'S', compoundLabel: 'S / EU 36' },
      { value: 'M', label: 'M', compoundLabel: 'M / EU 38' },
      { value: 'L', label: 'L', compoundLabel: 'L / EU 40' },
      { value: 'XL', label: 'XL', compoundLabel: 'XL / EU 42' },
      { value: '2XL', label: '2XL', compoundLabel: '2XL / EU 44' },
      { value: '3XL', label: '3XL', compoundLabel: '3XL / EU 46' },
      { value: '4XL', label: '4XL', compoundLabel: '4XL / EU 48' },
    ],
  },

  // 3. 英澳体系 (UK / AU 4-20)
  UK: {
    name: 'UK / AU 英澳标 (4-20)',
    category: 'adult',
    defaultOriginal: 'UK 10',
    defaultTarget: 'UK 8',
    options: [
      { value: 'UK 4', label: 'UK 4', compoundLabel: 'UK 4 / AU 4' },
      { value: 'UK 6', label: 'UK 6', compoundLabel: 'UK 6 / AU 6' },
      { value: 'UK 8', label: 'UK 8', compoundLabel: 'UK 8 / AU 8' },
      { value: 'UK 10', label: 'UK 10', compoundLabel: 'UK 10 / AU 10' },
      { value: 'UK 12', label: 'UK 12', compoundLabel: 'UK 12 / AU 12' },
      { value: 'UK 14', label: 'UK 14', compoundLabel: 'UK 14 / AU 14' },
      { value: 'UK 16', label: 'UK 16', compoundLabel: 'UK 16 / AU 16' },
      { value: 'UK 18', label: 'UK 18', compoundLabel: 'UK 18 / AU 18' },
      { value: 'UK 20', label: 'UK 20', compoundLabel: 'UK 20 / AU 20' },
    ],
  },

  // 4. 欧陆体系 (EU 32-48 / 德法意)
  EU: {
    name: 'EU 欧陆标 (32-48 / 德法意)',
    category: 'adult',
    defaultOriginal: 'EU 38',
    defaultTarget: 'EU 36',
    options: [
      { value: 'EU 32', label: 'EU 32', compoundLabel: 'EU 32 / FR 34' },
      { value: 'EU 34', label: 'EU 34', compoundLabel: 'EU 34 / FR 36' },
      { value: 'EU 36', label: 'EU 36', compoundLabel: 'EU 36 / FR 38' },
      { value: 'EU 38', label: 'EU 38', compoundLabel: 'EU 38 / FR 40' },
      { value: 'EU 40', label: 'EU 40', compoundLabel: 'EU 40 / FR 42' },
      { value: 'EU 42', label: 'EU 42', compoundLabel: 'EU 42 / FR 44' },
      { value: 'EU 44', label: 'EU 44', compoundLabel: 'EU 44 / FR 46' },
      { value: 'EU 46', label: 'EU 46', compoundLabel: 'EU 46 / FR 48' },
      { value: 'EU 48', label: 'EU 48', compoundLabel: 'EU 48 / FR 50' },
    ],
  },

  // 5. 日韩体系 (JP / KR 5-15号 / S-3L)
  JP: {
    name: 'JP / KR 日韩标 (5-15号 / S-3L)',
    category: 'adult',
    defaultOriginal: '9号',
    defaultTarget: '7号',
    options: [
      { value: '5号', label: '5号', compoundLabel: '5号 / KR 44' },
      { value: '7号', label: '7号', compoundLabel: '7号 (S) / KR 55' },
      { value: '9号', label: '9号', compoundLabel: '9号 (M) / KR 66' },
      { value: '11号', label: '11号', compoundLabel: '11号 (L) / KR 77' },
      { value: '13号', label: '13号', compoundLabel: '13号 (LL) / KR 88' },
      { value: '15号', label: '15号', compoundLabel: '15号 (3L)' },
      { value: 'S', label: 'S', compoundLabel: 'S (7号相当)' },
      { value: 'M', label: 'M', compoundLabel: 'M (9号相当)' },
      { value: 'L', label: 'L', compoundLabel: 'L (11号相当)' },
      { value: 'LL', label: 'LL', compoundLabel: 'LL (13号相当)' },
    ],
  },

  // 6. 中国国标 (CN GB/T 1335 号型制)
  CN: {
    name: 'CN 中国国标 (GB/T 1335 号型制)',
    category: 'adult',
    defaultOriginal: '165/88A',
    defaultTarget: '160/84A',
    options: [
      { value: '150/76A', label: '150/76A', compoundLabel: '150/76A (XXS)' },
      { value: '155/80A', label: '155/80A', compoundLabel: '155/80A (XS)' },
      { value: '160/84A', label: '160/84A', compoundLabel: '160/84A (S)' },
      { value: '165/88A', label: '165/88A', compoundLabel: '165/88A (M)' },
      { value: '170/92A', label: '170/92A', compoundLabel: '170/92A (L)' },
      { value: '175/96A', label: '175/96A', compoundLabel: '175/96A (XL)' },
      { value: '180/100A', label: '180/100A', compoundLabel: '180/100A (2XL)' },
      { value: '185/104A', label: '185/104A', compoundLabel: '185/104A (3XL)' },
      { value: '190/108A', label: '190/108A', compoundLabel: '190/108A (4XL)' },
    ],
  },

  // 7. 童装：欧美年龄制 (Kids Age 3M-16Y)
  KIDS_AGE: {
    name: 'Kids 童装·欧美年龄制 (3M-16Y)',
    category: 'kids',
    defaultOriginal: '4T',
    defaultTarget: '3T',
    options: [
      { value: '3M', label: '3M', compoundLabel: '0-3M (60cm)' },
      { value: '6M', label: '6M', compoundLabel: '3-6M (68cm)' },
      { value: '12M', label: '12M', compoundLabel: '9-12M (80cm)' },
      { value: '2T', label: '2T', compoundLabel: '2岁 (90cm)' },
      { value: '3T', label: '3T', compoundLabel: '3岁 (100cm)' },
      { value: '4T', label: '4T', compoundLabel: '4岁 (105cm)' },
      { value: '5', label: '5', compoundLabel: '5岁 (110cm)' },
      { value: '6', label: '6', compoundLabel: '6岁 (116cm)' },
      { value: '7-8Y', label: '7-8Y', compoundLabel: '7-8岁 (128cm)' },
      { value: '10-12Y', label: '10-12Y', compoundLabel: '10-12岁 (140cm)' },
      { value: '14-16Y', label: '14-16Y', compoundLabel: '14-16岁 (158cm)' },
    ],
  },

  // 8. 童装：欧亚身高制 (Kids Height 80-160cm)
  KIDS_HEIGHT: {
    name: 'Kids 童装·欧亚身高制 (80-160cm)',
    category: 'kids',
    defaultOriginal: '110',
    defaultTarget: '120',
    options: [
      { value: '80', label: '80', compoundLabel: '80cm (12M)' },
      { value: '90', label: '90', compoundLabel: '90cm (2T)' },
      { value: '100', label: '100', compoundLabel: '100cm (3T)' },
      { value: '110', label: '110', compoundLabel: '110cm (4T-5)' },
      { value: '120', label: '120', compoundLabel: '120cm (6-7Y)' },
      { value: '130', label: '130', compoundLabel: '130cm (8-9Y)' },
      { value: '140', label: '140', compoundLabel: '140cm (10-11Y)' },
      { value: '150', label: '150', compoundLabel: '150cm (12-13Y)' },
      { value: '160', label: '160', compoundLabel: '160cm (14-15Y)' },
    ],
  },

  // 9. 牛仔裤 (Jeans W/L 腰围x裤长)
  JEANS: {
    name: 'Jeans 牛仔裤 (W腰围 x L裤长)',
    category: 'specialty',
    defaultOriginal: 'W32 L32',
    defaultTarget: 'W30 L32',
    options: [
      { value: 'W28 L30', label: 'W28 L30', compoundLabel: 'W28 / L30 (71x76cm)' },
      { value: 'W29 L30', label: 'W29 L30', compoundLabel: 'W29 / L30 (74x76cm)' },
      { value: 'W30 L30', label: 'W30 L30', compoundLabel: 'W30 / L30 (76x76cm)' },
      { value: 'W30 L32', label: 'W30 L32', compoundLabel: 'W30 / L32 (76x81cm)' },
      { value: 'W31 L32', label: 'W31 L32', compoundLabel: 'W31 / L32 (79x81cm)' },
      { value: 'W32 L32', label: 'W32 L32', compoundLabel: 'W32 / L32 (81x81cm)' },
      { value: 'W33 L32', label: 'W33 L32', compoundLabel: 'W33 / L32 (84x81cm)' },
      { value: 'W34 L32', label: 'W34 L32', compoundLabel: 'W34 / L32 (86x81cm)' },
      { value: 'W36 L32', label: 'W36 L32', compoundLabel: 'W36 / L32 (91x81cm)' },
      { value: 'W38 L34', label: 'W38 L34', compoundLabel: 'W38 / L34 (97x86cm)' },
    ],
  },

  // 10. 男西装/衬衫 (Tailored Suits & Shirts)
  MENS_SUIT: {
    name: 'Suits & Shirts 男西装/衬衫',
    category: 'specialty',
    defaultOriginal: '40R',
    defaultTarget: '38R',
    options: [
      { value: '36R', label: '36R', compoundLabel: '36R / EU 46 (14.5")' },
      { value: '38R', label: '38R', compoundLabel: '38R / EU 48 (15")' },
      { value: '40R', label: '40R', compoundLabel: '40R / EU 50 (15.5")' },
      { value: '42R', label: '42R', compoundLabel: '42R / EU 52 (16")' },
      { value: '44R', label: '44R', compoundLabel: '44R / EU 54 (16.5")' },
      { value: '46R', label: '46R', compoundLabel: '46R / EU 56 (17")' },
      { value: '15"', label: '15" (38cm)', compoundLabel: '15" / 38cm (S)' },
      { value: '15.5"', label: '15.5" (39cm)', compoundLabel: '15.5" / 39cm (M)' },
      { value: '16"', label: '16" (41cm)', compoundLabel: '16" / 41cm (L)' },
      { value: '16.5"', label: '16.5" (42cm)', compoundLabel: '16.5" / 42cm (XL)' },
    ],
  },

  // 兼容别名
  UK_EU: {
    name: 'UK / EU 英欧联合 (4-20 / 32-48)',
    category: 'adult',
    defaultOriginal: 'UK 10',
    defaultTarget: 'UK 8',
    options: [
      { value: 'UK 4', label: 'UK 4', compoundLabel: 'UK 4 / EU 32' },
      { value: 'UK 6', label: 'UK 6', compoundLabel: 'UK 6 / EU 34' },
      { value: 'UK 8', label: 'UK 8', compoundLabel: 'UK 8 / EU 36' },
      { value: 'UK 10', label: 'UK 10', compoundLabel: 'UK 10 / EU 38' },
      { value: 'UK 12', label: 'UK 12', compoundLabel: 'UK 12 / EU 40' },
      { value: 'UK 14', label: 'UK 14', compoundLabel: 'UK 14 / EU 42' },
      { value: 'UK 16', label: 'UK 16', compoundLabel: 'UK 16 / EU 44' },
    ],
  },

  KIDS: {
    name: 'Kids 童装·欧亚身高制 (80-160cm)',
    category: 'kids',
    defaultOriginal: '110',
    defaultTarget: '120',
    options: [
      { value: '80', label: '80', compoundLabel: '80cm (12M)' },
      { value: '90', label: '90', compoundLabel: '90cm (2T)' },
      { value: '100', label: '100', compoundLabel: '100cm (3T)' },
      { value: '110', label: '110', compoundLabel: '110cm (4T-5)' },
      { value: '120', label: '120', compoundLabel: '120cm (6-7Y)' },
      { value: '130', label: '130', compoundLabel: '130cm (8-9Y)' },
      { value: '140', label: '140', compoundLabel: '140cm (10-11Y)' },
      { value: '150', label: '150', compoundLabel: '150cm (12-13Y)' },
      { value: '160', label: '160', compoundLabel: '160cm (14-15Y)' },
    ],
  },
};
