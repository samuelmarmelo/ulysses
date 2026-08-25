#!/usr/bin/env bash
set -euo pipefail

source_url="https://ulyssesapoio.com.br/wp-content/uploads/2026/08/ulysses-3.webp"
target="$(cd "$(dirname "$0")/.." && pwd)/public/img/ulysses/atlas/revision/ulysses-iii-2026.webp"
temporary_target="${target}.tmp"

curl --fail --location --silent --show-error "$source_url" -o "$temporary_target"
file "$temporary_target" | grep -q "Web/P image"
mv "$temporary_target" "$target"
