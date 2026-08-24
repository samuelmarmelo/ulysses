from pathlib import Path
from shutil import copyfile

from pypdf import PdfReader
from PIL import Image

PDF = Path("/Users/samuelneves/Downloads/APT - ULYSSES 2026 rev5 (1).pdf")
OUT = Path("public/img/ulysses")
SUPPLIED_LOGO = Path("/Users/samuelneves/Downloads/Logo Ullysses - BRANCO.webp")
OUT.mkdir(parents=True, exist_ok=True)

reader = PdfReader(PDF)
pages = [page.images[0].image.convert("RGB") for page in reader.pages]

# Recortes são derivados exclusivamente das fotografias incorporadas no PDF aprovado.
crops = {
    "hero": (0, (1720, 0, 1920, 1080)),
    "diferenciais": (1, (0, 160, 760, 1080)),
    "atuacao": (2, (450, 220, 1500, 600)),
    "frota": (3, (0, 430, 1920, 1080)),
    "estrutura": (15, (0, 410, 1920, 1080)),
    "setores": (16, (1100, 250, 1920, 1080)),
    "trajetoria": (0, (0, 540, 820, 1080)),
    "contato": (18, (930, 0, 1920, 1080)),
}

# O PDF foi exportado como uma imagem única por página. Estes recortes entram
# por dentro da moldura fotográfica, sem títulos, logos ou fundo do layout.
vessel_photo_box = (981, 384, 1823, 842)
vessels = {
    "bote-caveirao": 4,
    "dona-laura-viii": 5,
    "oceanic-32": 6,
    "mascote": 7,
    "rinter-ii": 8,
    "sd-ceara": 9,
    "caveirao-ii": 10,
    "ulysses-iii": 11,
    "ulysses-iv": 12,
    "ulysses-open": 13,
    "ulysses-v": 14,
}

for name, (page_index, box) in crops.items():
    image = pages[page_index].crop(box)
    image.thumbnail((1600, 1000), Image.Resampling.LANCZOS)
    image.save(OUT / f"{name}.webp", "WEBP", quality=84, method=6)

for name, page_index in vessels.items():
    pages[page_index].crop(vessel_photo_box).save(
        OUT / f"{name}.webp", "WEBP", quality=88, method=6
    )

copyfile(SUPPLIED_LOGO, OUT / "logo-ulysses.webp")

(OUT / "PROVENANCE.md").write_text(
    "# Proveniência dos ativos\n\n"
    "Todos os arquivos WebP desta pasta foram extraídos e recortados do PDF "
    "`APT - ULYSSES 2026 rev5 (1).pdf`, fornecido pelo usuário em 24/08/2026.\n",
    encoding="utf-8",
)
