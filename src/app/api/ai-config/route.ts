import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const CONFIG_PATH = path.join(process.cwd(), 'backend', 'ai_config.json');

const DEFAULT_CONFIG = {
  provider: 'custom',
  customApiUrl: 'https://api.openai.com/v1',
  customApiKey: '',
  customModel: 'gpt-4o',
  customPrompt: 'Detect the clothing collar tag, erase the old size text, and inpaint the target size matching the tag fabric texture.',
  inpaintRadius: 3,
  textureFidelity: 100,
  pureWhite: true,
  geminiApiKey: '',
  geminiModel: 'gemini-1.5-flash',
  openaiApiKey: '',
  openaiBaseUrl: 'https://api.openai.com/v1',
  comfyuiEndpoint: 'http://127.0.0.1:8188',
  mattingModel: 'birefnet',
};

export async function GET() {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const raw = fs.readFileSync(CONFIG_PATH, 'utf-8');
      const data = JSON.parse(raw);
      return NextResponse.json({ success: true, config: { ...DEFAULT_CONFIG, ...data } });
    }
    return NextResponse.json({ success: true, config: DEFAULT_CONFIG });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message, config: DEFAULT_CONFIG }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const current = fs.existsSync(CONFIG_PATH)
      ? JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'))
      : DEFAULT_CONFIG;

    const merged = {
      ...current,
      ...body,
      updatedAt: new Date().toISOString(),
    };

    fs.writeFileSync(CONFIG_PATH, JSON.stringify(merged, null, 2), 'utf-8');
    return NextResponse.json({ success: true, message: '后端配置已保存', config: merged });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
