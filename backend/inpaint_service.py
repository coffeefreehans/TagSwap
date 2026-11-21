#!/usr/bin/env python3
"""
TagSwap AI - Real Deep Learning OCR & In-Situ OpenCV Telea Inpainting Service
Bridged directly to TagSwapEngine.
"""

import sys
import json
import os
import base64
import cv2
import numpy as np

# Import core TagSwapEngine
try:
    from backend.tag_swap_service import TagSwapEngine, decode_image, encode_image
except ImportError:
    from tag_swap_service import TagSwapEngine, decode_image, encode_image

def run_inpaint():
    try:
        raw_input = sys.stdin.read().strip().lstrip('\ufeff')
        if not raw_input:
            print(json.dumps({"success": False, "error": "Empty input"}))
            return

        payload = json.loads(raw_input)
        if payload.get("action") == "ping":
            print(json.dumps({"success": True, "pong": True}))
            return

        engine = TagSwapEngine()
        img_b64 = payload.get("image", "")
        if not img_b64:
            print(json.dumps({"success": False, "error": "No image provided"}))
            return

        img = decode_image(img_b64)
        if img is None:
            print(json.dumps({"success": False, "error": "Could not decode image"}))
            return

        # 0. Collar Tag Detection
        if payload.get("action") == "detect":
            detect_res = engine.detect_tag(img)
            print(json.dumps({"success": True, **detect_res}))
            return

        target_size = str(payload.get("targetSize", "M"))
        size_box = payload.get("sizeBox")
        new_tag_b64 = payload.get("newTagImage")

        # 1. Full Tag Swap (if newTagImage provided)
        if new_tag_b64:
            new_tag_img = decode_image(new_tag_b64)
            res = engine.swap_full_tag(img, new_tag_img, payload.get("tagBbox"))
        else:
            # 2. In-situ Size Swap
            res = engine.swap_size(img, target_size, size_box, tag_bbox=payload.get("tagBbox"))

        output_img = res["image"]
        settings = payload.get("settings", {})
        if settings.get("pureWhite", False) or str(target_size).strip().upper() in ["ORIGINAL", "ORIG", "原标", "KEEP_ORIGINAL"]:
            output_img = engine.apply_pure_white(output_img)

        res_full_b64 = encode_image(output_img, format_ext=".png")
        res_loupe_b64 = encode_image(res["loupeImage"], format_ext=".png")

        print(json.dumps({
            "success": True,
            "resultImage": res_full_b64,
            "loupePatchUrl": res_loupe_b64,
            "detectedText": target_size,
            "algorithm": "Deep Neural Network OCR + OpenCV Telea PDE Inpainting",
            "aiPowered": True,
            "fileSizeBytes": len(res_full_b64)
        }))

    except Exception as e:
        print(json.dumps({"success": False, "error": str(e)}))

if __name__ == "__main__":
    run_inpaint()
