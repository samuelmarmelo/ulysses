"""
GERADOR DA IMAGEM OPEN GRAPH (1200×630) — identidade APT rev11

Uso: python scripts/generate-og-image.py
Saída: public/img/<OUTPUT_NAME> (JPEG progressivo, qualidade 86).

Padrão (Obsidian, 20-Conhecimento/Open Graph): a imagem é gerada por
script a partir da arte do projeto. Toda versão nova ganha NOME NOVO,
porque /img/* tem cache imutável de 1 ano no vercel.json e as redes
cacheiam a URL. Ao trocar OUTPUT_NAME, atualizar OG_IMAGE_FILE em
scripts/generate-mpa-seo.mjs e rodar `pnpm run prepare:seo`.
Requer Pillow (lê woff2 diretamente).
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUTPUT_NAME = "og-image-rev14.jpg"
W, H = 1200, 630

BACKGROUND = ROOT / "public/img/ulysses/atlas/hero-fleet-v6.webp"
LOGO = ROOT / "public/img/ulysses/logo-ulysses.webp"
FONT_TITLE = ROOT / "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2"
FONT_BODY = ROOT / "public/fonts/montserrat-400.woff2"
FONT_LABEL = ROOT / "public/fonts/montserrat-600.woff2"

# Textos do slide 1 do APT rev11 e dos diferenciais (slide 2). Nada inventado.
EYEBROW = "APOIO MARÍTIMO · BAÍA DE GUANABARA"
TITLE_LINES = ["Operações marítimas conduzidas", "com inteligência operacional."]
SUBTITLE = "Logística integrada · Frota própria · Estrutura terrestre"
FOOTER = "Niterói · Rio de Janeiro"

WHITE = (255, 255, 255)
AQUA = (0, 173, 215)
MUTED = (214, 224, 236)
VEIL = (3, 18, 31)  # navy neutro dos véus do site (sem tom azul royal)


def cover(image: Image.Image, size: tuple[int, int]) -> Image.Image:
    return ImageOps.fit(image.convert("RGB"), size, Image.LANCZOS, centering=(0.5, 0.46))


def veil(size: tuple[int, int]) -> Image.Image:
    """Véu horizontal: forte à esquerda (texto), leve à direita (frota visível)."""
    w, h = size
    layer = Image.new("RGBA", size)
    px = layer.load()
    for x in range(w):
        t = x / (w - 1)
        # 0–55%: véu quase sólido sob o texto; depois cai até 25% na borda direita.
        alpha = int(255 * (0.88 if t < 0.55 else 0.88 - 0.63 * min(1.0, (t - 0.55) / 0.45)))
        for y in range(h):
            bottom = max(0.0, (y / h - 0.55) / 0.45) * 0.35
            px[x, y] = (*VEIL, min(255, alpha + int(255 * bottom)))
    return layer


def white_logo(path: Path) -> Image.Image:
    logo = Image.open(path).convert("RGBA")
    alpha = logo.getchannel("A")
    solid = Image.new("RGBA", logo.size, (*WHITE, 0))
    solid.putalpha(alpha)
    return solid


def font(path: Path, size: int, variation: dict | None = None) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(path), size)
    if variation:
        try:
            # Ordem dos eixos vem do arquivo (Archivo: Weight, Width); montar pela ordem real.
            names = [a["name"].decode().lower() if isinstance(a["name"], bytes) else str(a["name"]).lower() for a in f.get_variation_axes()]
            values = {"weight": variation.get("wght", 400), "width": variation.get("wdth", 100)}
            f.set_variation_by_axes([values.get(n, 100) for n in names])
        except (OSError, AttributeError):
            pass
    return f


def main() -> None:
    canvas = cover(Image.open(BACKGROUND), (W, H)).filter(ImageFilter.GaussianBlur(0.6))
    canvas = Image.alpha_composite(canvas.convert("RGBA"), veil((W, H)))
    draw = ImageDraw.Draw(canvas)

    left = 72
    canvas.alpha_composite(white_logo(LOGO), (left, 60))

    label = font(FONT_LABEL, 17)
    draw.text((left, 206), EYEBROW, font=label, fill=AQUA, spacing=4)

    draw.rectangle((left, 246, left + 44, 248), fill=AQUA)

    title = font(FONT_TITLE, 54, {"wdth": 108, "wght": 600})
    y = 272
    for line in TITLE_LINES:
        draw.text((left, y), line, font=title, fill=WHITE)
        y += 66

    body = font(FONT_BODY, 24)
    draw.text((left, y + 22), SUBTITLE, font=body, fill=MUTED)

    small = font(FONT_LABEL, 18)
    draw.text((left, H - 64), FOOTER, font=small, fill=MUTED)

    out = ROOT / "public/img" / OUTPUT_NAME
    canvas.convert("RGB").save(out, "JPEG", quality=86, optimize=True, progressive=True)
    print(f"OG gerada: {out.relative_to(ROOT)} ({W}x{H})")


if __name__ == "__main__":
    main()
