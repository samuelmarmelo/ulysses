from pathlib import Path
from pypdf import PdfReader
from PIL import Image

PDF = Path("/Users/samuelneves/Downloads/APT - ULYSSES 2026 rev5 (1).pdf")
OUT = Path("public/img/ulysses")
OUT.mkdir(parents=True, exist_ok=True)

reader = PdfReader(PDF)
pages = [page.images[0].image.convert("RGB") for page in reader.pages]

# Recortes são derivados exclusivamente das fotografias incorporadas no PDF aprovado.
crops = {
    "hero": (0, (1720, 0, 1920, 1080)),
    "diferenciais": (1, (0, 160, 760, 1080)),
    "atuacao": (2, (450, 220, 1500, 600)),
    "frota": (3, (0, 430, 1920, 1080)),
    "bote-caveirao": (4, (930, 260, 1920, 930)),
    "dona-laura-viii": (5, (930, 260, 1920, 930)),
    "oceanic-32": (6, (930, 260, 1920, 930)),
    "mascote": (7, (930, 250, 1920, 930)),
    "rinter-ii": (8, (930, 250, 1920, 930)),
    "sd-ceara": (9, (930, 260, 1920, 930)),
    "caveirao-ii": (10, (930, 250, 1920, 930)),
    "ulysses-iii": (11, (930, 250, 1920, 930)),
    "ulysses-iv": (12, (930, 250, 1920, 930)),
    "ulysses-open": (13, (930, 250, 1920, 930)),
    "ulysses-v": (14, (930, 250, 1920, 930)),
    "estrutura": (15, (0, 410, 1920, 1080)),
    "setores": (16, (1100, 250, 1920, 1080)),
    "trajetoria": (0, (0, 540, 820, 1080)),
    "contato": (18, (930, 0, 1920, 1080)),
}

for name, (page_index, box) in crops.items():
    image = pages[page_index].crop(box)
    image.thumbnail((1600, 1000), Image.Resampling.LANCZOS)
    image.save(OUT / f"{name}.webp", "WEBP", quality=84, method=6)

# Marca branca recortada da capa; o mar é removido por luminância e saturação.
logo = pages[0].crop((825, 790, 1135, 930)).convert("RGBA")
pixels = []
for red, green, blue, alpha in logo.getdata():
    brightness = min(red, green, blue)
    spread = max(red, green, blue) - brightness
    if brightness > 150 and spread < 45:
        pixels.append((255, 255, 255, min(255, int((brightness - 150) * 2.45))))
    else:
        pixels.append((255, 255, 255, 0))
logo.putdata(pixels)
logo.save(OUT / "logo-ulysses.webp", "WEBP", lossless=True, method=6)

(OUT / "PROVENANCE.md").write_text(
    "# Proveniência dos ativos\n\n"
    "Todos os arquivos WebP desta pasta foram extraídos e recortados do PDF "
    "`APT - ULYSSES 2026 rev5 (1).pdf`, fornecido pelo usuário em 24/08/2026.\n",
    encoding="utf-8",
)
