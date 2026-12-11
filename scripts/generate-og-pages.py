"""
IMAGENS OPEN GRAPH POR PÁGINA (1200×630)

Uso: python scripts/generate-og-pages.py
Saída: public/img/og/<arquivo> (JPEG progressivo, qualidade 84).

Cada página principal e cada embarcação ganha uma imagem de compartilhamento
com a própria foto da página, a marca Ulysses e o nome da página. A home e as
páginas legais continuam com a arte geral (scripts/generate-og-image.py).

Os nomes dos arquivos levam a revisão (-rev1). Versão nova = nome novo, porque
/img/* tem cache imutável de 1 ano no vercel.json e as redes cacheiam a URL.
A revisão vem de OG_PAGE_REV em scripts/generate-mpa-seo.mjs.
Requer Pillow e as fontes do projeto (node_modules + public/fonts).
"""
import importlib.util
import re
import sys
from pathlib import Path

sys.dont_write_bytecode = True  # não deixa scripts/__pycache__ ao importar a arte geral

from PIL import Image, ImageChops, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent.parent
# Revisão lida de OG_PAGE_REV em generate-mpa-seo.mjs (fonte única). Mudou a arte,
# suba a revisão lá (rev1 -> rev2): nome novo fura o cache imutável de /img/*.
_seo = (ROOT / "scripts/generate-mpa-seo.mjs").read_text(encoding="utf8")
REV = re.search(r'const OG_PAGE_REV = "([^"]+)"', _seo).group(1)
W, H = 1200, 630
OUT_DIR = ROOT / "public/img/og"

# Reaproveita fontes, cores e o logo branco da arte geral (mesma identidade).
_spec = importlib.util.spec_from_file_location("og_base", ROOT / "scripts/generate-og-image.py")
og_base = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(og_base)

IMG = ROOT / "public/img/ulysses"

# (arquivo sem revisão, foto da página, rótulo, título, enquadramento vertical 0-1)
PAGES = [
    ("og-operacao", IMG / "atlas/revision/operacao-institucional.webp", "OPERAÇÃO MARÍTIMA", "Operação marítima integrada", 0.5),
    ("og-turismo", IMG / "atlas/revision/oceanic32-turismo.webp", "TURISMO NÁUTICO", "Experiências no mar", 0.5),
    ("og-frota", IMG / "atlas/hero-fleet-v7.webp", "FROTA PRÓPRIA", "Frota Ulysses", 0.46),
    ("og-sobre", IMG / "atlas/revision/ulysses-iii-reformado.webp", "SOBRE A ULYSSES", "Nossa história", 0.5),
    ("og-ulog", IMG / "ulog/ulog-base-patio-galpoes-aerea.webp", "ULOG · ITAIPU, NITERÓI", "Logística terrestre", 0.5),
    ("og-frota-bote-caveirao", IMG / "atlas/bote-caveirao.webp", "FROTA ULYSSES", "Bote Caveirão", 0.5),
    ("og-frota-dona-laura-viii", IMG / "atlas/dona-laura-viii.webp", "FROTA ULYSSES", "Dona Laura VIII", 0.5),
    ("og-frota-oceanic-32", IMG / "atlas/revision/oceanic32-turismo.webp", "FROTA ULYSSES", "Lancha Oceanic 32", 0.5),
    ("og-frota-rinter-ii", IMG / "atlas/frota-2026/rinter-ii.webp", "FROTA ULYSSES", "Rinter II", 0.5),
    ("og-frota-caveirao-iii", IMG / "atlas/sd-ceara.webp", "FROTA ULYSSES", "Caveirão III", 0.5),
    ("og-frota-caveirao-ii", IMG / "atlas/frota-2026/caveirao-ii.webp", "FROTA ULYSSES", "Caveirão II", 0.5),
    ("og-frota-ulysses-iii", IMG / "atlas/revision/ulysses-iii-reformado.webp", "FROTA ULYSSES", "Ulysses III", 0.5),
    ("og-frota-ulysses-iv", IMG / "atlas/frota-2026/ulysses-iv.webp", "FROTA ULYSSES", "Ulysses IV", 0.5),
    ("og-frota-ulysses-v", IMG / "atlas/ulysses-v.webp", "FROTA ULYSSES", "Ulysses V", 0.5),
]


def bottom_veil(size: tuple[int, int]) -> Image.Image:
    """Véu navy só na faixa de baixo (texto) e leve no topo (logo); a foto fica visível."""
    w, h = size
    column = Image.new("L", (1, h))
    for y in range(h):
        t = y / (h - 1)
        top = max(0.0, (0.22 - t) / 0.22) * 0.55
        bottom = max(0.0, (t - 0.38) / 0.62) ** 1.1 * 0.9
        column.putpixel((0, y), int(255 * min(0.92, top + bottom)))
    # Reforço à esquerda, sob o texto, para o rótulo aqua não sumir em fundo azul.
    row = Image.new("L", (w, 1))
    for x in range(w):
        row.putpixel((x, 0), int(255 * max(0.0, (0.6 - x / (w - 1)) / 0.6) * 0.45))
    vertical = column.resize(size)
    horizontal = row.resize(size)
    alpha = ImageChops.add(vertical, horizontal).point(lambda v: min(235, v))
    layer = Image.new("RGBA", size, (*og_base.VEIL, 0))
    layer.putalpha(alpha)
    return layer


def render(photo: Path, eyebrow: str, title: str, centering_y: float) -> Image.Image:
    base = ImageOps.fit(Image.open(photo).convert("RGB"), (W, H), Image.LANCZOS, centering=(0.5, centering_y))
    canvas = Image.alpha_composite(base.convert("RGBA"), bottom_veil((W, H)))
    draw = ImageDraw.Draw(canvas)
    left = 64

    logo = og_base.white_logo(og_base.LOGO)
    logo.thumbnail((260, 72), Image.LANCZOS)
    canvas.alpha_composite(logo, (left, 48))

    draw.text((left, H - 196), eyebrow, font=og_base.font(og_base.FONT_LABEL, 18), fill=og_base.AQUA)
    draw.rectangle((left, H - 160, left + 44, H - 158), fill=og_base.AQUA)
    title_font = og_base.font(og_base.FONT_TITLE, 58, {"wdth": 108, "wght": 600})
    draw.text((left, H - 140), title, font=title_font, fill=og_base.WHITE)
    draw.text((left, H - 58), "Niterói · Rio de Janeiro", font=og_base.font(og_base.FONT_LABEL, 17), fill=og_base.MUTED)
    return canvas.convert("RGB")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for name, photo, eyebrow, title, centering_y in PAGES:
        out = OUT_DIR / f"{name}-{REV}.jpg"
        render(photo, eyebrow, title, centering_y).save(out, "JPEG", quality=84, optimize=True, progressive=True)
        print(f"OG: {out.relative_to(ROOT)} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
