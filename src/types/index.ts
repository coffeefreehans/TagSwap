export type SizeSystem =
  | 'US_NUMERIC'
  | 'INTL_ALPHA'
  | 'UK'
  | 'EU'
  | 'JP'
  | 'CN'
  | 'KIDS_AGE'
  | 'KIDS_HEIGHT'
  | 'JEANS'
  | 'MENS_SUIT'
  | 'UK_EU'
  | 'KIDS';

export type TagMaterial = 'woven' | 'satin' | 'heat_transfer' | 'hangtag';
export type TagLayoutType = 'right' | 'bottom' | 'subtab' | 'custom';

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TagDetection {
  tagBbox: BoundingBox;
  brandBox: BoundingBox & { label: string };
  sizeBox: BoundingBox & { originalSize: string };
  material: TagMaterial;
  confidence: number;
  cropSource?: BoundingBox;
  layout?: TagLayoutType;
}

export interface ComplianceSettings {
  pureWhite: boolean;
  flatLayShadow: boolean;
  lock100KB: boolean;
}

export type AIProvider = 'custom' | 'local_neural' | 'gemini' | 'openai' | 'comfyui';

export interface AISettings {
  provider: AIProvider;
  customApiUrl?: string;
  customApiKey?: string;
  customModel?: string;
  customPrompt?: string;
  geminiApiKey?: string;
  geminiModel?: string;
  openaiApiKey?: string;
  openaiBaseUrl?: string;
  comfyuiEndpoint?: string;
  ocrEngine?: 'neural_winocr' | 'opencv_contour';
  inpaintEngine?: 'opencv_telea' | 'generative_diffusion';
  inpaintRadius: number;
  grainPreservation?: number;
  textureFidelity?: number;
  mattingModel?: 'birefnet' | 'u2net' | 'isnet';
}

export interface ProcessedItem {
  size: string;
  dataUrl: string;
  fileSizeBytes: number;
  fileSizeKB: string;
  inLockedRange: boolean; // 85KB ~ 98KB
  loupePatchUrl: string;
  cropSource?: BoundingBox;
  timestamp: number;
}

export interface ProcessingState {
  isProcessing: boolean;
  progress: number;
  currentStep: string;
  selectedSizes: string[];
  activeSize: string;
  results: Record<string, ProcessedItem>;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  priceUSD: string;
  priceJPY: string;
  credits: number;
  badge?: string;
  features: string[];
  popular?: boolean;
}
