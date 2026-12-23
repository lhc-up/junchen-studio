"""对比基线截图与本次运行截图（需要 Pillow + numpy）。

用法：
  python baseline/compare-screenshots.py <golden.png> <actual.png> [--threshold 0.01]

输出最后一行：SCREENSHOT_COMPARE:{"same":true,"diffRatio":0.001,"meanAbs":0.12,...}
差分像素比例（任一通道差 > 16）<= threshold 时退出码为 0。
"""
from __future__ import annotations

import argparse
import json
import sys

import numpy as np
from PIL import Image


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("golden")
    parser.add_argument("actual")
    parser.add_argument("--threshold", type=float, default=0.01)
    args = parser.parse_args()

    a = Image.open(args.golden).convert("RGB")
    b = Image.open(args.actual).convert("RGB")
    if a.size != b.size:
        payload = {
            "same": False,
            "reason": "size-mismatch",
            "goldenSize": list(a.size),
            "actualSize": list(b.size),
            "threshold": args.threshold,
        }
        print("SCREENSHOT_COMPARE:" + json.dumps(payload, ensure_ascii=False))
        return 1

    arr_a = np.asarray(a, dtype=np.int16)
    arr_b = np.asarray(b, dtype=np.int16)
    diff = np.abs(arr_a - arr_b)
    max_channel = diff.max(axis=2)
    changed = max_channel > 16
    diff_ratio = float(changed.mean())
    mean_abs = float(diff.mean())
    payload = {
        "same": diff_ratio <= args.threshold,
        "diffRatio": round(diff_ratio, 6),
        "meanAbs": round(mean_abs, 4),
        "threshold": args.threshold,
        "size": list(a.size),
    }
    print("SCREENSHOT_COMPARE:" + json.dumps(payload, ensure_ascii=False))
    return 0 if payload["same"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
