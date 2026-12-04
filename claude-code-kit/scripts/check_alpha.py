#!/usr/bin/env python3
"""Read an image's real alpha data; never modifies the input file."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys


def alpha_statistics(path: Path) -> dict:
    from PIL import Image

    with Image.open(path) as image:
        image.load()
        original_mode = image.mode
        alpha_channel = "A" in image.getbands()
        transparency_metadata = "transparency" in image.info
        rgba = image.convert("RGBA")
        alpha = rgba.getchannel("A")
        histogram = alpha.histogram()
        minimum, maximum = alpha.getextrema()
        total = image.width * image.height
        transparent = histogram[0]
        opaque = histogram[255]
        translucent = total - transparent - opaque
        foreground = total - transparent
        has_transparency = minimum < 255
        visible = maximum > 0
        return {
            "file": str(path),
            "format": image.format,
            "mode": original_mode,
            "width": image.width,
            "height": image.height,
            "has_alpha_channel": alpha_channel,
            "has_transparency_metadata": transparency_metadata,
            "alpha_min": minimum,
            "alpha_max": maximum,
            "has_transparent_pixels": has_transparency,
            "has_visible_pixels": visible,
            "fully_opaque": minimum == 255,
            "fully_invisible": maximum == 0,
            "total_pixels": total,
            "transparent_pixels": transparent,
            "translucent_pixels": translucent,
            "opaque_pixels": opaque,
            "foreground_pixels": foreground,
            "transparent_percent": round(100 * transparent / total, 4),
            "translucent_percent": round(100 * translucent / total, 4),
            "foreground_bbox": list(alpha.getbbox()) if visible else None,
            "passes_transparency_check": has_transparency and visible,
            "visual_review_required": True,
        }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Verifica transparência real; não altera a imagem."
    )
    parser.add_argument("image", type=Path)
    args = parser.parse_args(argv)
    try:
        result = alpha_statistics(args.image)
    except ImportError:
        print("Instale Pillow com os requisitos do kit.", file=sys.stderr)
        return 2
    except (OSError, ValueError) as error:
        print(json.dumps({"error": "Não foi possível ler a imagem.",
                          "error_type": type(error).__name__}, ensure_ascii=False),
              file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result["passes_transparency_check"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
