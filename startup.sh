#!/bin/bash
set -e

cd /var/www/html/front
npm run start &

cd /var/www/html/back
symfony serve -d --listen-ip=0.0.0.0

exec nginx -g "daemon off;"
