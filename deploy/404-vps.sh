#!/usr/bin/env bash
# Met en ligne la page 404 neutre de chinasamy.com et les redirections des adresses inversées
# (/cv/gemini -> /gemini/cv/, /cv/roshni -> /roshni/cv/).
# À lancer depuis /var/www/gemini-cv :  bash deploy/404-vps.sh
# Ajoute seulement le fichier 404.html à côté de la page d'accueil, sans la modifier.
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
NGINX_CONF="${NGINX_CONF:-/etc/nginx/sites-available/chinasamy.com}"
LANDING_DIR="${LANDING_DIR:-/var/www/chinasamy}"
SITE_URL="${SITE_URL:-https://www.chinasamy.com}"

echo "==> 1/3 Page 404"
mkdir -p "$LANDING_DIR"
cp "$APP_DIR/landing/404.html" "$LANDING_DIR/404.html"
chmod 644 "$LANDING_DIR/404.html"
ls -lh "$LANDING_DIR/404.html" | awk '{print "   " $5 "  " $9}'

echo "==> 2/3 Nginx : page 404 et adresses inversées"
if grep -q "Page 404 neutre" "$NGINX_CONF"; then
  echo "   déjà en place"
else
  backup="$NGINX_CONF.avant-404.$(date +%Y%m%d-%H%M%S)"
  cp "$NGINX_CONF" "$backup"
  python3 - "$NGINX_CONF" "$LANDING_DIR" <<'PY'
import re, sys
path, landing = sys.argv[1], sys.argv[2]
text = open(path).read()
block = f"""    # Page 404 neutre
    error_page 404 /404.html;
    location = /404.html {{
        root {landing};
        internal;
    }}
    # Adresses inversées
    location ~ ^/cv/(gemini|roshni)/?$ {{ return 301 /$1/cv/; }}

"""
pattern = re.compile(r"^[ \t]*location\s+/gemini/cv/\s*\{", re.M)
if len(pattern.findall(text)) != 1:
    sys.exit("Bloc /gemini/cv/ introuvable (ou en double) dans la configuration Nginx : rien n'a été modifié.")
open(path, "w").write(pattern.sub(lambda m: block + m.group(0), text))
PY
  if nginx -t; then
    systemctl reload nginx
  else
    cp "$backup" "$NGINX_CONF"
    echo "Configuration Nginx refusée : l'ancienne version a été remise en place." >&2
    exit 1
  fi
fi

echo "==> 3/3 Vérification"
check() { curl -s -o /dev/null -w "   $1 : HTTP %{http_code} %{redirect_url}\n" "$SITE_URL$1" || true; }
check /adresse-qui-n-existe-pas
check /cv/gemini
check /cv/roshni
check /
echo "Terminé. Attendu : 404 pour la première ligne, 301 pour les deux suivantes, 200 pour la dernière."
