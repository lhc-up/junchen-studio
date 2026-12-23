"""从 branding/logo-source.png 生成应用图标与 NSIS 安装向导图。

用法：python scripts/make-brand-assets.py
产物：
  public/assets/icons/junchen-studio.png   1024x1024 透明底（界面 logo）
  public/assets/icons/junchen-studio.ico   多尺寸 ico（exe / 快捷方式 / 安装包 / 卸载程序）
  branding/*.ico                           安装向导图标
  branding/installerSidebar.bmp            164x314 安装向导侧边图
  branding/installerHeader.bmp             150x57 安装向导顶部图
"""
from __future__ import annotations

import shutil
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "branding" / "logo-source.png"
ICON_DIR = ROOT / "public" / "assets" / "icons"
BRANDING = ROOT / "branding"

MASTER_SIZE = 1024
ICO_SIZES = [16, 24, 32, 48, 64, 128, 256]
PADDING_RATIO = 0.025
BRAND_CN = "峻晨木业"
PRODUCT_CN = "Studio"
BRAND_EN = "JUNCHEN STUDIO"
FONT_BOLD = "C:/Windows/Fonts/msyhbd.ttc"
FONT_REGULAR = "C:/Windows/Fonts/msyh.ttc"
TEXT_DARK = (17, 24, 39)
TEXT_MUTED = (107, 114, 128)
ACCENT = (158, 27, 34)  # 与 logo 中 CJ 的暗红色接近


def crop_logo(source: Image.Image) -> Image.Image:
    """去掉透明留白，缩成 1024x1024 透明底 master。"""
    rgba = source.convert("RGBA")
    alpha = np.array(rgba)[:, :, 3]
    ys, xs = np.where(alpha > 8)
    box = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
    cropped = rgba.crop(box)
    side = max(cropped.size)
    pad = round(side * PADDING_RATIO)
    canvas_side = side + pad * 2
    canvas = Image.new("RGBA", (canvas_side, canvas_side), (0, 0, 0, 0))
    canvas.paste(cropped, ((canvas_side - cropped.width) // 2, (canvas_side - cropped.height) // 2))
    return canvas.resize((MASTER_SIZE, MASTER_SIZE), Image.Resampling.LANCZOS)


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def draw_centered(draw: ImageDraw.ImageDraw, width: int, y: int, text: str, fnt, fill) -> int:
    left, top, right, bottom = draw.textbbox((0, 0), text, font=fnt)
    draw.text(((width - (right - left)) // 2 - left, y - top), text, font=fnt, fill=fill)
    return y + (bottom - top)


def build_sidebar(master: Image.Image) -> Image.Image:
    """安装向导左侧栏保持留白（仅保留顶部红色装饰线），不显示 logo/名称/离线本地版。"""
    w, h = 164, 314
    img = Image.new("RGB", (w, h), (255, 255, 255))
    draw = ImageDraw.Draw(img)
    draw.rectangle((0, 0, w, 4), fill=ACCENT)
    return img


def build_header(master: Image.Image) -> Image.Image:
    w, h = 150, 57
    img = Image.new("RGB", (w, h), (255, 255, 255))
    logo_size = 40
    logo = master.resize((logo_size, logo_size), Image.Resampling.LANCZOS)
    img.paste(logo, (8, (h - logo_size) // 2), logo)
    draw = ImageDraw.Draw(img)
    draw.text((56, 10), BRAND_CN, font=font(FONT_BOLD, 16), fill=TEXT_DARK)
    draw.text((56, 33), PRODUCT_CN, font=font(FONT_REGULAR, 10), fill=TEXT_MUTED)
    return img


def main() -> None:
    if not SOURCE.is_file():
        raise SystemExit(f"找不到 logo 源图：{SOURCE}")
    master = crop_logo(Image.open(SOURCE))
    ICON_DIR.mkdir(parents=True, exist_ok=True)
    BRANDING.mkdir(parents=True, exist_ok=True)

    png_path = ICON_DIR / "junchen-studio.png"
    ico_path = ICON_DIR / "junchen-studio.ico"
    master.save(png_path, "PNG")
    master.save(ico_path, format="ICO", sizes=[(s, s) for s in ICO_SIZES])

    for name in ("installerIcon.ico", "uninstallerIcon.ico", "installerHeaderIcon.ico"):
        shutil.copyfile(ico_path, BRANDING / name)

    build_sidebar(master).save(BRANDING / "installerSidebar.bmp", "BMP")
    build_header(master).save(BRANDING / "installerHeader.bmp", "BMP")

    for path in [png_path, ico_path, BRANDING / "installerSidebar.bmp", BRANDING / "installerHeader.bmp"]:
        size = Image.open(path).size if path.suffix != ".ico" else path.stat().st_size
        print(f"generated {path.relative_to(ROOT)} {size}")


if __name__ == "__main__":
    main()
