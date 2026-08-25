from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image


ASSETS = {
    "transporte": "https://ulyssesapoio.com.br/wp-content/uploads/2025/01/transporte-1024x613-1.jpg",
    "mergulho": "https://ulyssesapoio.com.br/wp-content/uploads/2025/01/mergulho2-1024x613-1.jpg",
    "salvatagem": "https://ulyssesapoio.com.br/wp-content/uploads/2025/01/salvatagem-1024x613-1.jpg",
    "monitoramento": "https://ulyssesapoio.com.br/wp-content/uploads/2025/01/meio-ambiente-1024x613-1.jpg",
    "batimetria": "https://ulyssesapoio.com.br/wp-content/uploads/2025/01/batimetria-1024x613-1.jpg",
    "sinalizacao": "https://ulyssesapoio.com.br/wp-content/uploads/2025/01/sinalizacao-1024x613-1.jpg",
}

OUTPUT_DIRECTORY = Path(__file__).resolve().parents[1] / "public/img/ulysses/atlas/services"
OUTPUT_DIRECTORY.mkdir(parents=True, exist_ok=True)

for slug, source_url in ASSETS.items():
    request = Request(source_url, headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(request, timeout=30) as response:
        source_bytes = response.read()
    image = Image.open(BytesIO(source_bytes)).convert("RGB")
    output = OUTPUT_DIRECTORY / f"{slug}.webp"
    image.save(output, "WEBP", quality=86, method=6)
    print(f"{slug}: {image.width}x{image.height} -> {output.name}")
