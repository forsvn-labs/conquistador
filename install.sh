#!/bin/sh
# Install a native release, or verify an offline copy with --from DIRECTORY.
set -eu
version=0.17.0
prefix=${HOME:?}/.local
source_dir=
while [ "$#" -gt 0 ]; do
    case "$1" in
        --from) source_dir=${2:?Expected a release directory} ;;
        --prefix) prefix=${2:?Expected an installation prefix} ;;
        *) echo 'Usage: sh install.sh [--from DIRECTORY] [--prefix PREFIX]' >&2; exit 2 ;;
    esac
    shift 2
done
case "$(uname -s)-$(uname -m)" in
    Darwin-arm64) platform=macos-arm64 ;;
    Linux-x86_64) platform=linux-x86_64 ;;
    Linux-arm64|Linux-aarch64) platform=linux-arm64 ;;
    *) echo 'No native build for this platform.' >&2; exit 1 ;;
esac
asset=conquistador-mcp-$version-$platform
url=https://github.com/forsvn-labs/conquistador/releases/download/v$version
mkdir -p "$prefix/bin"
work=$(mktemp -d "$prefix/bin/.conquistador.XXXXXXXX")
trap 'rm -rf "$work"' EXIT
trap 'exit 1' HUP INT TERM
for file in "$asset.sha256" "$asset"; do
    if [ -n "$source_dir" ]; then
        cp "$source_dir/$file" "$work/$file"
    else
        curl --proto '=https' -fsSL "$url/$file" -o "$work/$file"
    fi
done
if command -v sha256sum >/dev/null; then
    digest=$(sha256sum < "$work/$asset")
else
    digest=$(shasum -a 256 < "$work/$asset")
fi
if [ "$(cat "$work/$asset.sha256")" != "${digest%% *}  $asset" ]; then
    echo 'Release checksum mismatch. Kept the previous executable.' >&2
    exit 1
fi
chmod 755 "$work/$asset"
[ "$("$work/$asset" --version)" = "conquistador-mcp $version" ] || exit 1
target="$prefix/bin/conquistador-mcp"
[ ! -d "$target" ] || exit 1
mv -f "$work/$asset" "$target"
printf '%s\n' "$target"
