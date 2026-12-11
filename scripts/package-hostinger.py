"""
PACOTE PARA HOSPEDAGEM APACHE/LITESPEED (Hostinger, cPanel)

Uso: pnpm run package:hostinger
     (roda o build e depois: python -I scripts/package-hostinger.py)

Saída: release/ulysses-hostinger-v<versão>.zip

O zip contém o conteúdo de dist/ na raiz (index.html, assets/, img/...)
mais o .htaccess da raiz do repositório, que o Vite não copia para dist/.
Na Hostinger: extrair o zip dentro de public_html/ (não numa subpasta).

Caminhos no zip usam "/" para o extrator do servidor (Linux) recriar as
pastas corretamente. Compress-Archive do Windows PowerShell 5.1 grava "\\"
e quebra a extração, por isso o pacote é gerado aqui.
"""
import hashlib
import json
import os
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
HTACCESS = ROOT / ".htaccess"
OUT_DIR = ROOT / "release"
REQUIRED = ["index.html", ".htaccess", "robots.txt", "sitemap.xml"]


def main() -> int:
    if not (DIST / "index.html").is_file():
        print("ERRO: dist/index.html não existe. Rode `pnpm run build` antes.")
        return 1
    if not HTACCESS.is_file():
        print("ERRO: .htaccess não encontrado na raiz do repositório.")
        return 1

    version = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"]
    OUT_DIR.mkdir(exist_ok=True)
    out = OUT_DIR / f"ulysses-hostinger-v{version}.zip"
    tmp = out.with_name(out.name + ".tmp")

    # O .htaccess da raiz substitui qualquer .htaccess que venha em dist/.
    files = sorted(p for p in DIST.rglob("*") if p.is_file() and p != DIST / ".htaccess")
    with zipfile.ZipFile(tmp, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for path in files:
            zf.write(path, path.relative_to(DIST).as_posix())
        zf.write(HTACCESS, ".htaccess")

    with zipfile.ZipFile(tmp) as zf:
        all_names = zf.namelist()
        names = set(all_names)
        bad = [n for n in names if "\\" in n or n.startswith("/") or ".." in n.split("/")]
        missing = [n for n in REQUIRED if n not in names]
        dupes = len(all_names) - len(names)
        ok = not (bad or missing or dupes) and zf.testzip() is None
    if not ok:
        print(f"ERRO: pacote inválido. Caminhos ruins: {bad[:5]} Faltando: {missing} Duplicados: {dupes}")
        tmp.unlink()
        return 1

    try:
        os.replace(tmp, out)
    except PermissionError:
        print(f"ERRO: {out.name} está aberto em outro programa. Feche e rode de novo.")
        tmp.unlink()
        return 1

    digest = hashlib.sha256(out.read_bytes()).hexdigest()
    size_mb = out.stat().st_size / 1_048_576
    print(f"Pacote: {out.relative_to(ROOT).as_posix()}")
    print(f"Arquivos: {len(names)} | Tamanho: {size_mb:.1f} MB")
    print(f"SHA-256: {digest}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
