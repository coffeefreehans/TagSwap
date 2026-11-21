#!/usr/bin/env python3
"""
TagSwap AI - High Performance FastAPI Server
Run with:
    python backend/server.py
or
    uvicorn backend.server:app --host 0.0.0.0 --port 8000
"""

import os
import sys
import json
import time

# Ensure workspace root and backend are in sys.path
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from typing import Optional, Dict, Any
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

try:
    from backend.tag_swap_service import TagSwapEngine, decode_image, encode_image
except ImportError:
    from tag_swap_service import TagSwapEngine, decode_image, encode_image

app = FastAPI(
    title="TagSwap AI Standalone Server",
    description="Offline Clothing Collar Tag Recognition, In-Situ Size Morphing & Full Tag Swapping Engine",
    version="1.0.0"
)

# Enable CORS for local Next.js and cross-origin clients
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = TagSwapEngine()

# ----------------- Request Models -----------------
class DetectRequest(BaseModel):
    image: str

class SwapSizeRequest(BaseModel):
    image: str
    targetSize: str
    sizeBox: Optional[Dict[str, Any]] = None
    tagBbox: Optional[Dict[str, Any]] = None
    settings: Optional[Dict[str, Any]] = None
    material: Optional[str] = "woven"

class SwapFullTagRequest(BaseModel):
    garmentImage: str
    newTagImage: str
    tagBbox: Optional[Dict[str, Any]] = None
    settings: Optional[Dict[str, Any]] = None

class ConfigUpdateRequest(BaseModel):
    provider: Optional[str] = None
    customApiUrl: Optional[str] = None
    customApiKey: Optional[str] = None
    customModel: Optional[str] = None
    customPrompt: Optional[str] = None
    inpaintRadius: Optional[int] = None
    textureFidelity: Optional[int] = None
    pureWhite: Optional[bool] = None

# ----------------- Endpoints -----------------
@app.get("/health")
def health_check():
    return {
        "status": "online",
        "service": "TagSwap AI Model Server",
        "version": "1.0.0",
        "timestamp": int(time.time() * 1000)
    }

@app.post("/api/tag/detect")
def detect_tag_api(req: DetectRequest):
    try:
        img_np = decode_image(req.image)
        result = engine.detect_tag(img_np)
        return {"success": True, **result}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/tag/swap-size")
def swap_size_api(req: SwapSizeRequest):
    try:
        img_np = decode_image(req.image)
        res = engine.swap_size(img_np, req.targetSize, req.sizeBox, tag_bbox=req.tagBbox)
        
        output_np = res["image"]
        settings = req.settings or {}
        # Apply pure white if requested OR if target is ORIGINAL (blank white background without tag swap)
        if settings.get("pureWhite", False) or str(req.targetSize).strip().upper() in ["ORIGINAL", "ORIG", "原标", "KEEP_ORIGINAL"]:
            flat_shadow = bool(settings.get("flatLayShadow", False))
            output_np = engine.apply_pure_white(output_np, flat_lay_shadow=flat_shadow)

        # Preserve pixel-level fidelity with PNG encoding
        result_b64 = encode_image(output_np, format_ext=".png")
        loupe_b64 = encode_image(res["loupeImage"], format_ext=".png")

        return {
            "success": True,
            "resultImage": result_b64,
            "loupePatchUrl": loupe_b64,
            "targetSize": req.targetSize,
            "mode": "swap_size",
            "fileSizeBytes": len(result_b64)
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/tag/swap-full")
def swap_full_tag_api(req: SwapFullTagRequest):
    try:
        garment_np = decode_image(req.garmentImage)
        new_tag_np = decode_image(req.newTagImage)
        res = engine.swap_full_tag(garment_np, new_tag_np, req.tagBbox)

        output_np = res["image"]
        settings = req.settings or {}
        # Apply pure white if requested OR if target is ORIGINAL (blank white background without tag swap)
        if settings.get("pureWhite", False) or str(req.targetSize).strip().upper() in ["ORIGINAL", "ORIG", "原标", "KEEP_ORIGINAL"]:
            flat_shadow = bool(settings.get("flatLayShadow", False))
            output_np = engine.apply_pure_white(output_np, flat_lay_shadow=flat_shadow)

        # Preserve pixel-level fidelity with PNG encoding
        result_b64 = encode_image(output_np, format_ext=".png")
        loupe_b64 = encode_image(res["loupeImage"], format_ext=".png")

        return {
            "success": True,
            "resultImage": result_b64,
            "loupePatchUrl": loupe_b64,
            "mode": "swap_full_tag",
            "fileSizeBytes": len(result_b64)
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/config")
def get_config_api():
    return {"success": True, "config": engine.load_config()}

@app.post("/api/config")
def update_config_api(req: ConfigUpdateRequest):
    current = engine.load_config()
    data = req.dict(exclude_unset=True)
    current.update(data)
    with open(engine.config_path, "w", encoding="utf-8") as f:
        json.dump(current, f, indent=2, ensure_ascii=False)
    engine.config = current
    return {"success": True, "message": "配置更新成功", "config": current}

if __name__ == "__main__":
    port = int(os.environ.get("AI_PORT", os.environ.get("MODEL_PORT", 8000)))
    print(f"[*] Starting TagSwap AI Model Server on port {port}...")
    uvicorn.run("backend.server:app", host="0.0.0.0", port=port, reload=False)
