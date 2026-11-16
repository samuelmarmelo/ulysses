"""Gera as duas fotos da galeria "História que navega com a gente" (/turismo/#historia).

Fontes (Drive Impactei, sincronizado como G:):
  - Equipe com uniforme Ulysses: G:\\Meu Drive\\2026\\ULYSSES\\mídias\\Enviadas pelo cliente\\
    OUTUBRO 2026 - fotos Ulysses III Novo reformado\\IMG_6611.HEIC (converter para JPG antes).
  - Dia do remo: quadro em 2 s do vídeo G:\\Meu Drive\\2024\\ULYSSES\\Mídias\\4-DEZEMBRO\\CANOAGEM\\IMG_5215.MOV
    (ffmpeg -ss 2 -i IMG_5215.MOV -frames:v 1 5215_2.png).

Uso: python scripts/prepare-historia-photos.py <IMG_6611.jpg> <5215_2.png>
Saída: public/img/ulysses/atlas/tourism/historia-equipe-uniforme.webp e historia-dia-do-remo.webp (1080x1350).
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

OUT = Path(__file__).resolve().parents[1] / "public/img/ulysses/atlas/tourism"
SIZE = (1080, 1350)


def crop_4x5(image: Image.Image, top_ratio: float) -> Image.Image:
    """Recorta 4:5 na largura total; top_ratio posiciona o recorte na altura (0 = topo, 1 = base)."""
    width, height = image.size
    target_h = round(width * 5 / 4)
    if target_h > height:
        target_w = round(height * 4 / 5)
        left = (width - target_w) // 2
        return image.crop((left, 0, left + target_w, height))
    top = round((height - target_h) * top_ratio)
    return image.crop((0, top, width, top + target_h))


def build(source: str, name: str, top_ratio: float) -> None:
    image = ImageOps.exif_transpose(Image.open(source)).convert("RGB")
    image = crop_4x5(image, top_ratio).resize(SIZE, Image.LANCZOS)
    output = OUT / name
    image.save(output, "WEBP", quality=82, method=6)
    print(f"{name}: {image.width}x{image.height}, {output.stat().st_size // 1024} KB")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    build(sys.argv[1], "historia-equipe-uniforme.webp", 1.0)
    build(sys.argv[2], "historia-dia-do-remo.webp", 0.4)
