# Converte fotos reais do acervo do cliente (Google Drive 2025/2026) para os slots de frota e serviços.
# Uso: python scripts/prepare-site-photos-2026.py
# Origem: G:\Meu Drive\2025\Ulysses e G:\Meu Drive\2026\ULYSSES (Drive para computador). Arquivos novos, nomes novos:
# os WebP antigos permanecem na pasta (soft delete). Recorte por "cover" com centro ajustável (cx, cy de 0 a 1).
import os, sys
# Pasta local opcional com pillow-heif (fotos HEIC). Sem ela, usa o Pillow do ambiente.
TOOLS = r"C:\Users\Computador\Documents\Ulysses\.image-tools"
if os.path.isdir(TOOLS):
    sys.path.append(TOOLS)
from PIL import Image, ImageOps
try:
    import pillow_heif
    pillow_heif.register_heif_opener()
except Exception:
    pass

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D25 = r"G:\Meu Drive\2025\Ulysses"
D26 = r"G:\Meu Drive\2026\ULYSSES"
FLEET = (1200, 653)     # mesma proporção dos cards de frota atuais (842x458)
SERVICE = (1200, 718)   # mesma proporção dos cards de serviço atuais (1024x613)

JOBS = [
    (os.path.join(D25, "Embarcações", "Caveirão II", "Cópia de IMG_4945.JPG"), "atlas/frota-2026/caveirao-ii.webp", FLEET, (0.5, 0.55)),
    (os.path.join(D25, "Mídias", "4-outubro", "IMG_4963.JPG"), "atlas/frota-2026/rinter-ii.webp", FLEET, (0.5, 0.55)),
    (os.path.join(D26, "mídias", "3- Agosto", "celular iran", "IMG_20260814_112718.jpg.jpeg"), "atlas/frota-2026/ulysses-iv.webp", FLEET, (0.5, 0.5)),
    (os.path.join(D25, "Mídias", "1-MAIO", "IMG_5445.JPG"), "atlas/services-2026/mergulho.webp", SERVICE, (0.5, 0.8)),
    (os.path.join(D26, "mídias", "Enviadas pelo cliente", "ABRIL 2026", "WhatsApp Image 2026-04-08 at 17.53.01 (1).jpeg"), "atlas/services-2026/sinalizacao.webp", SERVICE, (0.5, 0.35)),
    (os.path.join(D26, "mídias", "Enviadas pelo cliente", "JULHO 2026", "24 07", "WhatsApp Image 2026-07-23 at 15.18.02.jpeg"), "atlas/services-2026/transporte.webp", SERVICE, (0.4, 0.55)),
]

for src, rel, size, centering in JOBS:
    out = os.path.join(ROOT, "public", "img", "ulysses", rel)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    image = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    # Fonte menor que o alvo (fotos de WhatsApp): limita o recorte ao tamanho real para não ampliar.
    scale = min(1.0, image.width / size[0], image.height / size[1])
    target = (round(size[0] * scale), round(size[1] * scale))
    tile = ImageOps.fit(image, target, Image.LANCZOS, centering=centering)
    quality = 78
    while True:
        tile.save(out, "WEBP", quality=quality, method=6)
        if os.path.getsize(out) <= 190 * 1024 or quality <= 56:
            break
        quality -= 4
    print(rel, tile.size, os.path.getsize(out) // 1024, "KB")
