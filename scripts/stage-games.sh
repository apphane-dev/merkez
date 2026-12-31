#!/usr/bin/env bash
set -euo pipefail

release=https://github.com/apphane-dev/atiklar/releases/download/learning-games-1
work=$(mktemp -d)

install_game() {
  local name=$1 digest=$2
  local archive="$work/$name.tar.gz"
  curl -fsSL --retry 3 "$release/$name.tar.gz" -o "$archive"
  echo "$digest  $archive" | sha256sum -c -
  mkdir -p "dist/games/$name"
  tar -xzf "$archive" -C "dist/games/$name"
  test -s "dist/games/$name/index.html"
}

install_game wortlinge f39e16c371c7059ccff37380adba4fbdc47245a913baea7522213de0bb5aad64
install_game zvezdolov 2d664506bc92361703f57aea0eec18a3f0582854f1c0240fa71d7f741c5ac431
