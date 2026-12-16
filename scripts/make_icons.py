#!/usr/bin/env python3
"""Generate PNG app icons that match assets/logo.svg (requires Pillow)."""

from pathlib import Path

from PIL import Image, ImageDraw


OUT = Path(__file__).resolve().parent.parent / "assets"


def rounded(draw: ImageDraw.ImageDraw, box, radius, fill=None, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def make_icon(size: int, rounded_background: bool = True) -> Image.Image:
    scale = size / 512
    work = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    bg = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    bgd = ImageDraw.Draw(bg)
    if rounded_background:
        rounded(bgd, [0, 0, size - 1, size - 1], round(150 * scale), fill=(215, 244, 93, 255))
    else:
        bgd.rectangle([0, 0, size, size], fill=(215, 244, 93, 255))
    work.alpha_composite(bg)

    def layer():
        return Image.new("RGBA", (size, size), (0, 0, 0, 0))

    # Back card — rotated counter-clockwise, ink navy.
    back = layer()
    d = ImageDraw.Draw(back)
    rounded(d, [106 * scale, 92 * scale, 356 * scale, 428 * scale], round(62 * scale), fill=(23, 25, 39, 255))
    rounded(d, [158 * scale, 168 * scale, 276 * scale, 181 * scale], round(6 * scale), fill=(215, 244, 93, 255))
    rounded(d, [158 * scale, 218 * scale, 252 * scale, 231 * scale], round(6 * scale), fill=(215, 244, 93, 255))
    back = back.rotate(11, resample=Image.Resampling.BICUBIC, center=(256 * scale, 256 * scale))
    work.alpha_composite(back)

    # Front card — rotated clockwise, warm white with dark outline.
    front = layer()
    d = ImageDraw.Draw(front)
    rounded(d, [156 * scale, 84 * scale, 407 * scale, 430 * scale], round(64 * scale), fill=(255, 253, 248, 255), outline=(23, 25, 39, 255), width=max(2, round(25 * scale)))
    rounded(d, [216 * scale, 180 * scale, 340 * scale, 198 * scale], round(9 * scale), fill=(23, 25, 39, 255))
    rounded(d, [216 * scale, 229 * scale, 329 * scale, 247 * scale], round(9 * scale), fill=(23, 25, 39, 255))
    rounded(d, [216 * scale, 278 * scale, 306 * scale, 296 * scale], round(9 * scale), fill=(23, 25, 39, 255))
    d.ellipse([300 * scale, 336 * scale, 348 * scale, 384 * scale], fill=(79, 70, 229, 255))
    front = front.rotate(-7, resample=Image.Resampling.BICUBIC, center=(256 * scale, 256 * scale))
    work.alpha_composite(front)
    return work


def main() -> None:
    make_icon(192).save(OUT / "icon-192.png")
    make_icon(512).save(OUT / "icon-512.png")
    make_icon(512, rounded_background=False).save(OUT / "icon-maskable-512.png")
    print("Generated icon-192.png, icon-512.png and icon-maskable-512.png")


if __name__ == "__main__":
    main()
