from argparse import ArgumentParser
from pathlib import Path
from shutil import copyfile

from pypdf import PdfReader
from PIL import Image

parser = ArgumentParser(description="Extrai os ativos aprovados da apresentação Ulysses.")
parser.add_argument("pdf", type=Path, help="PDF aprovado com 19 páginas em 1920×1080")
parser.add_argument("logo", type=Path, help="Logo branca fornecida em WebP")
parser.add_argument("--out", type=Path, default=Path("public/img/ulysses"), help="Diretório de saída")
args = parser.parse_args()

PDF = args.pdf
OUT = args.out
SUPPLIED_LOGO = args.logo
if not PDF.is_file():
    parser.error(f"PDF não encontrado: {PDF}")
if not SUPPLIED_LOGO.is_file():
    parser.error(f"Logo não encontrada: {SUPPLIED_LOGO}")
OUT.mkdir(parents=True, exist_ok=True)

reader = PdfReader(PDF)
if len(reader.pages) != 19:
    raise ValueError(f"Esperadas 19 páginas; recebidas {len(reader.pages)}")

pages = []
for page_number, page in enumerate(reader.pages, start=1):
    if len(page.images) != 1:
        raise ValueError(f"Página {page_number}: esperada uma imagem integral; recebidas {len(page.images)}")
    page_image = page.images[0].image.convert("RGB")
    if page_image.size != (1920, 1080):
        raise ValueError(f"Página {page_number}: esperado 1920×1080; recebido {page_image.size[0]}×{page_image.size[1]}")
    pages.append(page_image)

# As quatro primeiras páginas têm composição aprovada e são preservadas
# integralmente no desktop. O conteúdo semântico continua no HTML e recebe
# uma composição própria no mobile.
for page_number in range(4):
    pages[page_number].save(
        OUT / f"page-{page_number + 1:02d}-approved.webp",
        "WEBP",
        quality=90,
        method=6,
    )

# Recorte sem textos incorporados para a leitura vertical da hero no celular.
pages[0].crop((0, 600, 760, 1080)).save(
    OUT / "hero-mobile.webp", "WEBP", quality=88, method=6
)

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
