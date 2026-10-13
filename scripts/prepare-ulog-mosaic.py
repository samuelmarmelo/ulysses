# Gera as miniaturas do mosaico em movimento do Hero da ULOG (recorte 4:3, 400x300, WebP q55, ~10-25 KB).
# Uso: python scripts/prepare-ulog-mosaic.py "<pasta Fotos ULOG - organizadas>" public/img/ulysses/ulog/mosaico
# Fonte: acervo WEBP lossless. Itens com prefixo "repo:" usam a foto já tratada do site (placa pixelizada).
import sys, os, glob
from PIL import Image, ImageOps

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
NAMES = [
    "colaborador-uniformizado-no-cais-01", "caminhao-munck-com-bote-vista-aerea-01", "colaborador-manutencao-de-ancora-na-oficina-02",
    "operacao-de-munck-no-cais-vista-aerea-02", "colaborador-com-epi-na-oficina-da-base-01", "embarcacao-ulysses-junto-ao-galpao-02",
    "equipe-na-operacao-com-boia-de-sinalizacao-01", "vista-aerea-superior-da-base-ulog-14",
    "icamento-de-bote-com-munck-no-cais-02", "colaborador-uniformizado-no-galpao-da-base-01", "caminhao-munck-com-bote-na-carroceria-05",
    "colaborador-junto-a-boia-vermelha-de-sinalizacao-02", "embarcacao-ulysses-sobre-carreta-na-base-02", "colaborador-uniformizado-no-cais-03",
    "caminhao-munck-icando-bote-em-area-gramada-02", "estacoes-de-trabalho-do-escritorio-01",
    "repo:ulog-icamento-bote-entre-caminhoes", "colaborador-manutencao-de-ancora-na-oficina-07", "operacao-de-munck-no-cais-vista-aerea-01",
    "colaborador-com-epi-na-oficina-da-base-02", "caminhao-munck-com-bote-vista-aerea-03", "colaborador-uniformizado-no-galpao-da-base-04",
    "prancha-inclinada-na-movimentacao-de-embarcacao-05", "area-coberta-de-convivencia-da-base-02",
]
index = {os.path.splitext(os.path.basename(p))[0]: p for p in glob.glob(os.path.join(SRC, "WEBP", "*", "*.webp"))}
repo_dir = os.path.join(os.path.dirname(os.path.abspath(OUT)))
for name in NAMES:
    if name.startswith("repo:"):
        slug = name[5:]
        path = os.path.join(repo_dir, slug + ".webp")
        out_name = slug.replace("ulog-", "")
    else:
        path, out_name = index.get(name), name
    if not path or not os.path.exists(path):
        print("MISSING", name)
        continue
    image = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    # Retratos: recorte 4:3 deslocado para cima (rostos e capacetes ficam no terço superior).
    tile = ImageOps.fit(image, (400, 300), Image.LANCZOS, centering=(0.5, 0.3 if image.height > image.width else 0.5))
    target = os.path.join(OUT, out_name + ".webp")
    tile.save(target, "WEBP", quality=55, method=6)
    print(out_name, os.path.getsize(target) // 1024, "KB")
