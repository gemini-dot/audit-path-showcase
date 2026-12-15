#!/usr/bin/env bash
# Met en ligne le CV de Roshni sur le VPS : https://www.chinasamy.com/roshni/cv
# À lancer depuis /var/www/gemini-cv :  bash deploy/roshni-vps.sh
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
NGINX_CONF="${NGINX_CONF:-/etc/nginx/sites-available/chinasamy.com}"
LANDING_DIR="${LANDING_DIR:-/var/www/chinasamy}"
ASSET_SOURCE="https://id-preview--7ae32406-05bd-4de4-ae40-9827d9101d39.lovable.app/__l5e/assets-v1"
PORT=3002
cd "$APP_DIR"

echo "==> 1/5 Photos et PDF de Roshni"
while read -r id name; do
  target="public/__l5e/assets-v1/$id/$name"
  if [ ! -s "$target" ]; then
    mkdir -p "$(dirname "$target")"
    curl -fsSL -o "$target" "$ASSET_SOURCE/$id/$name"
  fi
  ls -lh "$target" | awk '{print "   " $5 "  " $9}'
done <<'ASSETS'
ad7de5b9-d926-4b55-a4dd-4f1b4579a03b roshni-studio.jpg
1555c8f7-6bd3-411c-8ec0-f0ae89a139e3 roshni-portrait.jpg
80e07723-24c4-44da-b0d3-750722bf8bfb roshni-share.jpg
01c96caa-a17a-482d-9046-2dde44016232 CV_Roshni_CHINASAMY.pdf
ASSETS

echo "==> 2/5 Construction des deux CV"
npm install --legacy-peer-deps --no-audit --no-fund
npm run build:vps
npm run build:vps:roshni

echo "==> 3/5 Démarrage"
pm2 reload gemini-cv
if pm2 describe roshni-cv >/dev/null 2>&1; then
  pm2 reload roshni-cv
else
  if ss -tln | grep -q ":$PORT "; then
    echo "Le port $PORT est déjà utilisé par un autre programme. Arrêt, rien d'autre n'a été modifié." >&2
    exit 1
  fi
  pm2 start ecosystem.config.cjs --only roshni-cv
fi
pm2 save

echo "==> 4/5 Adresse /roshni/cv dans Nginx"
if grep -q "/roshni/cv" "$NGINX_CONF"; then
  echo "   déjà en place"
else
  backup="$NGINX_CONF.avant-roshni.$(date +%Y%m%d-%H%M%S)"
  cp "$NGINX_CONF" "$backup"
  python3 - "$NGINX_CONF" "$PORT" "$APP_DIR" <<'PY'
import re, sys
path, port, app = sys.argv[1], sys.argv[2], sys.argv[3]
text = open(path).read()
block = f"""    # CV de Roshni
    location /roshni/cv/assets/ {{
        alias {app}/.output-roshni/public/assets/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }}
    location = /roshni/cv/favicon-roshni.png {{
        alias {app}/.output-roshni/public/favicon-roshni.png;
    }}
    location = /roshni/cv {{ return 301 /roshni/cv/; }}
    location /roshni/cv/ {{
        proxy_pass http://127.0.0.1:{port};
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }}

"""
pattern = re.compile(r"^[ \t]*location\s+/gemini/cv/\s*\{", re.M)
if not pattern.search(text):
    sys.exit("Bloc /gemini/cv/ introuvable dans la configuration Nginx : rien n'a été modifié.")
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

echo "==> 5/5 Page d'accueil chinasamy.com"
mkdir -p "$LANDING_DIR"
cp landing/index.html landing/gemini-roshni.jpg "$LANDING_DIR/"

echo
curl -s -o /dev/null -w "CV de Roshni : HTTP %{http_code}\n" "http://127.0.0.1:$PORT/roshni/cv/?lang=fr"
echo "Terminé : https://www.chinasamy.com/roshni/cv"
