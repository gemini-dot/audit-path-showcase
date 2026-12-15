#!/usr/bin/env bash
# Met en ligne le portail familial : https://www.chinasamy.com/family
# À lancer depuis /var/www/gemini-cv :  bash deploy/family-vps.sh
# Ne copie que dans le dossier family/ : la page d'accueil de chinasamy.com n'est pas touchée.
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
LANDING_DIR="${LANDING_DIR:-/var/www/chinasamy}"
TARGET="$LANDING_DIR/family"

mkdir -p "$TARGET"
cp "$APP_DIR/landing/family/index.html" "$APP_DIR/landing/family/famille-chinasamy.jpg" "$TARGET/"
chmod 755 "$TARGET"
chmod 644 "$TARGET/index.html" "$TARGET/famille-chinasamy.jpg"
ls -lh "$TARGET" | awk 'NR>1 {print "   " $5 "  " $9}'

echo
curl -s -o /dev/null -w "Portail familial : HTTP %{http_code}\n" "https://www.chinasamy.com/family/" || true
echo "Terminé : https://www.chinasamy.com/family"
