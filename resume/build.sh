#!/bin/sh
# resume/resume_{en,ru,gd_en}.html -> site/resume_*.pdf (served at /portfolio/resume_*.pdf). Needs Microsoft Edge.
cd "$(dirname "$0")/.."
for l in en ru gd_en; do
  "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="$(cygpath -w "$PWD/site/resume_$l.pdf")" "file:///$(cygpath -m "$PWD/resume/resume_$l.html")"
done
